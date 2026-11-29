// Cloudflare Pages Function: /api/konsultasi
// Variabel lingkungan: ANTHROPIC_API_KEY (wajib, simpan sebagai Secret), MODEL (opsional)
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
export const onRequestGet = ({ env }) => json({ ready: !!env.ANTHROPIC_API_KEY });
export async function onRequestPost({ request, env }) {
  if (!env.ANTHROPIC_API_KEY) return json({ error: 'AI belum diaktifkan' }, 503);
  if (request.headers.get('origin') !== new URL(request.url).origin) return json({ error: 'ditolak' }, 403);
  const raw = await request.text();
  if (raw.length > 3_000_000) return json({ error: 'data terlalu besar' }, 413);
  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: 'format salah' }, 400); }
  const messages = (Array.isArray(body.history) ? body.history : []).slice(-11)
    .filter(m => ['user', 'assistant'].includes(m?.role) && typeof m.content === 'string' && m.content)
    .map(m => ({ role: m.role, content: m.content.slice(0, 3000) }));
  while (messages.length && messages[0].role !== 'user') messages.shift();
  const last = messages.at(-1);
  if (!last || last.role !== 'user') return json({ error: 'pertanyaan kosong' }, 400);
  const images = (Array.isArray(body.images) ? body.images : []).slice(0, 3).filter(d => typeof d === 'string' && d);
  if (images.length) last.content = [...images.map(data => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data } })), { type: 'text', text: last.content }];
  const system = `You are "Tani Ceria", a cheerful and informative consultant for crops, plantations, livestock, fisheries and brackish-water ponds. Answer in ${String(body.language || 'Bahasa Indonesia').slice(0, 30)} unless the user writes in another language. Plain text without markdown. Explain likely causes, what to check and next steps. Say what you cannot tell from the data or photos. Only discuss farming and agribusiness. Never invent prices. For pesticides or animal medicine, tell the user to follow labels and consult an extension officer or veterinarian.`;
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: env.MODEL || 'claude-haiku-5-5', max_tokens: 1200, system, messages })
  });
  if (!res.ok) return json({ error: 'layanan AI gagal' }, 502);
  const out = await res.json();
  const reply = (out.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n');
  return reply ? json({ reply }) : json({ error: 'jawaban kosong' }, 502);
}
