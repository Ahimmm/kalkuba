const KEYS=["tag", "dash", "search", "all", "open", "biz", "bizd", "farm", "farmd", "cbiz", "cfarm", "back", "note", "items", "item", "qty", "price", "cost", "addItem", "remove", "vars", "addVar", "vname", "amount", "type", "tMonth", "tUnit", "tPct", "tOnce", "loc", "locNote", "lCampus", "lCity", "lHome", "lMarket", "lVillage", "demand", "rent", "util", "wage", "other", "setup", "summary", "revenue", "cogs", "opex", "profit", "margin", "capital", "bep", "payback", "months", "never", "compare", "location", "area", "areaCost", "stock", "unitPrice", "totalCost", "totalRev", "export", "import", "reset", "confirm", "badFile", "lang", "zone", "zcn", "zus", "zeu", "preview", "now", "team", "teamNote", "name", "role", "contact", "copy", "copied", "unset", "consult", "hello", "ask", "send", "thinking", "offline", "online", "fail", "faq", "q1", "a1", "q2", "a2", "theme", "empty", "sample", "calc", "svc", "menu", "weather", "region", "humid", "wind", "rain", "wxNA", "wxPrev", "wxAuto", "wClear", "wPartly", "wCloud", "wFog", "wRain", "wStorm", "wSnow", "moon", "wxSrc", "plant", "plantD", "live", "liveD", "fish", "fishD", "pond", "pondD", "commodity", "areaVal", "areaUnit", "pattern", "square", "tri", "legowo", "rowGap", "plantGap", "wideGap", "usable", "spare", "seedPrice", "population", "seedlings", "yieldPlant", "outAmt", "outUnit", "priceUnit", "harvestW", "animal", "heads", "days", "feedDay", "forageDay", "feedPrice", "foragePrice", "headPrice", "mortality", "otherCost", "outHead", "outDay", "feedTotal", "forageTotal", "density", "survival", "seedW", "sizeG", "fcr", "seeds", "species", "ref", "category", "age", "question", "photos", "submit", "answer", "follow", "noPhoto", "owner"];
const I18N={"id":["Bahasa Indonesia","Isi angkanya, lihat peluang usahanya","Dashboard","Cari kalkulator","Semua","Buka","Perhitungan Usaha","Barang, biaya lain, dan simulasi lokasi","Hasil Panen","Estimasi profit satu musim tanam","Usaha","Pertanian","Kembali","Angka awal hanya contoh. Ganti dengan data Anda.","Barang yang dijual","Nama barang","Terjual per bulan","Harga jual","Modal per unit","Tambah barang","Hapus","Variabel lainnya","Tambah variabel","Nama variabel","Nilai","Jenis","Per bulan","Per unit terjual","% dari pendapatan","Sekali di awal","Simulasi lokasi usaha","Angka lokasi adalah contoh, bukan data pasar. Silakan ubah.","Dekat kampus","Pusat kota","Perumahan","Pasar tradisional","Desa","Faktor pembeli (1 = normal)","Sewa per bulan","Listrik dan air","Gaji","Biaya bulanan lain","Renovasi dan peralatan (sekali)","Ringkasan","Pendapatan per bulan","Modal barang","Biaya operasional","Profit per bulan","Margin","Modal yang disiapkan (awal + bulan pertama)","Pendapatan titik impas per bulan","Balik modal","bulan","Belum tercapai","Bandingkan lokasi","Lokasi","Luas lahan (hektar)","Biaya per hektar","Jumlah panen","Harga per satuan","Total biaya","Total pendapatan","Ekspor","Impor","Reset","Tekan lagi untuk reset","File tidak valid","Bahasa","Waktu dan tempat","Tiongkok","Amerika","Eropa","Coba jam lain","Jam asli","Tim pembuat","Dikelola oleh pemilik situs.","Nama","Peran","Hubungi kami","Salin","Tersalin","Belum diisi","Konsultan Tani","Halo! Saya Tani Ceria 🌱 Mau tanya apa soal pertanian hari ini?","Tulis pertanyaan pertanian","Kirim","Sedang berpikir…","Mode panduan: jawaban siap pakai, bukan AI.","Mode AI. Periksa kembali saran penting.","Belum bisa menjawab. Coba lagi.","Pertanyaan umum","Apakah gratis?","Ya, tanpa akun.","Apakah hasilnya pasti?","Tidak. Ini estimasi dari angka yang Anda isi.","Tema","Kalkulator tidak ditemukan","Produk contoh","Kalkulator","Layanan Konsultasi","Menu","Ramalan cuaca","Wilayah","Kelembapan","Angin","Peluang hujan","Ramalan langsung tidak tersedia di tampilan ini. Aktif pada website yang di-hosting dan terhubung internet.","Pratinjau langit (bukan ramalan)","Ikuti ramalan","Cerah","Cerah berawan","Berawan","Kabut","Hujan","Badai petir","Salju","Cahaya bulan","Data cuaca","Jumlah Tanaman","Populasi tanaman dan bibit per luas lahan","Peternakan","Kebutuhan pakan, biaya, dan hasil ternak","Perikanan","Kebutuhan bibit dan pakan kolam","Pertambakan","Benur, bibit, pakan, dan hasil tambak","Komoditas","Luas lahan","Satuan luas","Pola tanam","Persegi","Segitiga","Jajar legowo 2:1","Jarak antarbaris (cm)","Jarak dalam baris (cm)","Jarak lorong (cm)","Lahan terpakai (%)","Cadangan sulam (%)","Harga bibit per batang","Populasi tanaman","Bibit disiapkan","Hasil per tanaman (kg)","Berat hasil","Satuan berat","Harga per","Total hasil panen","Jenis ternak","Jumlah ternak (ekor)","Lama periode (hari)","Pakan per ekor per hari (kg)","Hijauan per ekor per hari (kg)","Harga pakan per kg","Harga hijauan per kg","Harga bibit per ekor","Kematian (%)","Biaya lain","Hasil per ekor saat panen (kg)","Hasil per ekor per hari (kg)","Total pakan","Total hijauan","Padat tebar (ekor/m²)","Tingkat hidup (%)","Berat bibit (g)","Berat panen per ekor (g)","FCR (rasio pakan)","Bibit dibutuhkan (ekor)","Jenis ikan atau udang","Angka awal adalah acuan umum yang perlu disesuaikan dengan kondisi Anda dan saran penyuluh.","Bidang","Umur (hari)","Pertanyaan atau keluhan","Foto (maksimal 3)","Minta penjelasan","Jawaban","Pertanyaan lanjutan","Foto tidak dapat dibaca di sini.","Dikelola oleh pemilik situs."],"en":["English","Enter your numbers, see your business potential","Dashboard","Search calculators","All","Open","Business Calculator","Items, other costs and location simulation","Harvest Estimate","Profit estimate for one planting season","Business","Farming","Back","Starting numbers are examples. Replace them with yours.","Items sold","Item name","Units sold per month","Selling price","Cost per unit","Add item","Remove","Other variables","Add variable","Variable name","Value","Type","Per month","Per unit sold","% of revenue","One-time","Location simulation","Location figures are examples, not market data. Edit them freely.","Near campus","City centre","Residential area","Traditional market","Village","Buyer factor (1 = normal)","Monthly rent","Electricity and water","Wages","Other monthly costs","Fit-out and equipment (one-time)","Summary","Monthly revenue","Cost of goods","Operating costs","Monthly profit","Margin","Capital to prepare (setup + first month)","Break-even revenue per month","Payback period","months","Not reached","Compare locations","Location","Land area (hectares)","Cost per hectare","Harvest amount","Price per unit","Total cost","Total revenue","Export","Import","Reset","Press again to reset","Invalid file","Language","Time and place","China","America","Europe","Try another hour","Real time","Creators","Managed by the site owner.","Name","Role","Contact us","Copy","Copied","Not filled in yet","Farm Consultant","Hi! I am Tani Ceria 🌱 What would you like to ask about farming today?","Type your farming question","Send","Thinking…","Guide mode: prepared answers, not AI.","AI mode. Double-check important advice.","Could not answer. Please try again.","FAQ","Is it free?","Yes, no account needed.","Are the results certain?","No. They are estimates from your numbers.","Theme","No calculator found","Sample product","Calculators","Consultation Service","Menu","Weather forecast","Region","Humidity","Wind","Chance of rain","Live forecast is not available in this view. It works on the hosted website with internet access.","Sky preview (not a forecast)","Follow forecast","Clear","Partly cloudy","Cloudy","Fog","Rain","Thunderstorm","Snow","Moonlight","Weather data","Plant Count","Plant population and seedlings per land area","Livestock","Feed needs, cost and output","Fish Farming","Fingerlings and feed for ponds","Brackish Ponds","Stock, feed and yield for shrimp or milkfish ponds","Commodity","Land area","Area unit","Planting pattern","Square","Triangle","2:1 row system","Row spacing (cm)","In-row spacing (cm)","Wide aisle (cm)","Usable land (%)","Replanting reserve (%)","Price per seedling","Plant population","Seedlings to prepare","Yield per plant (kg)","Output weight","Weight unit","Price per","Total harvest","Livestock type","Number of animals","Period (days)","Feed per animal per day (kg)","Forage per animal per day (kg)","Feed price per kg","Forage price per kg","Price per young animal","Mortality (%)","Other costs","Output per animal at harvest (kg)","Output per animal per day (kg)","Total feed","Total forage","Stocking density (per m²)","Survival rate (%)","Stocking weight (g)","Harvest size per animal (g)","FCR (feed ratio)","Stock needed","Fish or shrimp type","Starting figures are general references. Adjust them to your conditions and extension advice.","Field","Age (days)","Question or problem","Photos (up to 3)","Get explanation","Answer","Follow-up question","Photos cannot be read here.","Managed by the site owner."],"zh":["中文","输入数字，看清经营前景","首页","搜索计算器","全部","打开","经营计算器","商品、其他费用和选址模拟","收成估算","一个种植季的利润估算","经营","农业","返回","初始数字仅为示例，请换成您的数据。","销售商品","商品名称","月销量","售价","单位成本","添加商品","删除","其他变量","添加变量","变量名称","数值","类型","每月","每售出一件","营业额百分比","一次性","经营选址模拟","选址数字为示例，并非市场数据，可自行修改。","大学附近","市中心","住宅区","传统市场","乡村","客流系数（1 = 正常）","月租金","水电费","工资","其他月度费用","装修和设备（一次性）","汇总","月营业额","商品成本","运营费用","月利润","利润率","需准备资金（启动 + 首月）","每月盈亏平衡营业额","回本周期","个月","无法实现","选址对比","地点","土地面积（公顷）","每公顷成本","收成数量","单价","总成本","总收入","导出","导入","重置","再按一次即可重置","文件无效","语言","时间与地点","中国","美国","欧洲","预览其他时间","实时时间","制作团队","由网站所有者管理。","姓名","角色","联系我们","复制","已复制","尚未填写","农业顾问","你好！我是 Tani Ceria 🌱 今天想问什么农业问题？","输入农业问题","发送","思考中…","指南模式：预设答案，并非人工智能。","AI 模式。重要建议请再次核实。","暂时无法回答，请重试。","常见问题","免费吗？","免费，无需账号。","结果是确定的吗？","不是，仅根据您输入的数字估算。","主题","未找到计算器","示例商品","计算器","咨询服务","菜单","天气预报","地区","湿度","风速","降雨概率","此视图无法获取实时预报。部署联网的网站后可用。","天空预览（非预报）","跟随预报","晴","少云","多云","雾","雨","雷暴","雪","月光","天气数据","种植株数","按面积计算株数和种苗","畜牧","饲料需求、成本和产量","水产养殖","鱼塘鱼苗和饲料","咸水塘养殖","虾塘等的苗种、饲料和产量","作物","土地面积","面积单位","种植方式","正方形","三角形","宽窄行 2:1","行距（厘米）","株距（厘米）","宽行距（厘米）","可用土地（%）","补苗余量（%）","每株苗价","植株总数","需备苗数","单株产量（公斤）","产出重量","重量单位","单价按","总收成","畜禽种类","数量（头/只）","周期（天）","每头每日饲料（公斤）","每头每日青料（公斤）","饲料单价（公斤）","青料单价（公斤）","幼畜单价","死亡率（%）","其他费用","出栏时单头产量（公斤）","单头日产量（公斤）","饲料总量","青料总量","放养密度（尾/㎡）","成活率（%）","苗种重量（克）","收获规格（克）","饵料系数","所需苗种","鱼虾种类","初始数值为一般参考，请按实际情况和农技建议调整。","领域","日龄（天）","问题或症状","照片（最多3张）","获取解答","回答","追问","此处无法读取照片。","由网站所有者管理。"],"ja":["日本語","数字を入力して、事業の可能性を確かめよう","ホーム","計算ツールを検索","すべて","開く","事業計算","商品・その他の費用・立地シミュレーション","収穫見積もり","一作期の利益見積もり","事業","農業","戻る","最初の数値は例です。ご自身の数値に置き換えてください。","販売する商品","商品名","月間販売数","販売価格","1個あたり原価","商品を追加","削除","その他の項目","項目を追加","項目名","値","種類","毎月","販売1個ごと","売上の%","初回のみ","立地シミュレーション","立地の数値は例で市場データではありません。自由に編集できます。","大学の近く","市中心部","住宅地","伝統市場","農村","集客係数（1＝標準）","月額家賃","水道光熱費","人件費","その他の月額費用","内装・設備（初回）","まとめ","月間売上","商品原価","運営費","月間利益","利益率","準備資金（初期費用＋初月）","月間損益分岐売上","投資回収期間","か月","到達しません","立地を比較","立地","土地面積（ヘクタール）","1ヘクタールの費用","収穫量","単価","総費用","総売上","書き出し","読み込み","リセット","もう一度押すとリセット","無効なファイルです","言語","時間と場所","中国","アメリカ","ヨーロッパ","別の時刻を試す","現在時刻","制作チーム","サイト管理者が管理します。","名前","役割","お問い合わせ","コピー","コピーしました","未入力","農業相談","こんにちは！Tani Ceriaです🌱 今日は農業の何を聞きたいですか？","農業の質問を入力","送信","考え中…","ガイドモード：用意された回答でAIではありません。","AIモード。大切な助言は確認してください。","回答できませんでした。もう一度お試しください。","よくある質問","無料ですか？","はい、登録不要です。","結果は確実ですか？","いいえ、入力値による見積もりです。","テーマ","計算ツールが見つかりません","サンプル商品","計算ツール","相談サービス","メニュー","天気予報","地域","湿度","風速","降水確率","この表示ではリアルタイム予報を利用できません。公開サイトでネット接続時に使えます。","空のプレビュー（予報ではありません）","予報に合わせる","晴れ","晴れ時々曇り","曇り","霧","雨","雷雨","雪","月の明るさ","気象データ","植栽本数","面積あたりの株数と苗","畜産","飼料量・費用・生産量","養殖","池の稚魚と飼料","汽水養殖","エビ池などの種苗・飼料・収量","作物","土地面積","面積単位","植え方","正方形","三角形","2条並木植え","条間（cm）","株間（cm）","広い通路（cm）","利用可能率（%）","補植予備（%）","苗1本の価格","植栽株数","準備する苗","1株の収量（kg）","生産重量","重量単位","価格の単位","総収穫量","家畜の種類","頭数・羽数","期間（日）","1頭1日の飼料（kg）","1頭1日の粗飼料（kg）","飼料価格（kg）","粗飼料価格（kg）","子畜1頭の価格","死亡率（%）","その他の費用","出荷時の1頭あたり量（kg）","1頭1日の生産量（kg）","飼料合計","粗飼料合計","放養密度（尾/㎡）","生残率（%）","種苗重量（g）","出荷サイズ（g）","増肉係数","必要な種苗","魚・エビの種類","初期値は一般的な目安です。条件や普及指導に合わせて調整してください。","分野","日齢","質問や症状","写真（3枚まで）","説明を依頼","回答","追加の質問","ここでは写真を読み取れません。","サイト管理者が管理します。"],"es":["Español","Escribe tus cifras y mira el potencial de tu negocio","Inicio","Buscar calculadoras","Todas","Abrir","Calculadora de negocio","Productos, otros costos y simulación de ubicación","Estimación de cosecha","Ganancia estimada de una temporada","Negocio","Agricultura","Volver","Las cifras iniciales son ejemplos. Cámbialas por las tuyas.","Productos en venta","Nombre del producto","Unidades vendidas al mes","Precio de venta","Costo por unidad","Añadir producto","Quitar","Otras variables","Añadir variable","Nombre de la variable","Valor","Tipo","Por mes","Por unidad vendida","% de los ingresos","Pago único","Simulación de ubicación","Las cifras de ubicación son ejemplos, no datos de mercado. Edítalas.","Cerca del campus","Centro de la ciudad","Zona residencial","Mercado tradicional","Pueblo","Factor de clientes (1 = normal)","Alquiler mensual","Luz y agua","Sueldos","Otros costos mensuales","Reforma y equipo (único)","Resumen","Ingresos mensuales","Costo de la mercancía","Costos operativos","Ganancia mensual","Margen","Capital necesario (inicio + primer mes)","Ingresos de equilibrio al mes","Recuperación de la inversión","meses","No se alcanza","Comparar ubicaciones","Ubicación","Superficie (hectáreas)","Costo por hectárea","Cantidad cosechada","Precio por unidad","Costo total","Ingreso total","Exportar","Importar","Reiniciar","Pulsa otra vez para reiniciar","Archivo no válido","Idioma","Hora y lugar","China","América","Europa","Probar otra hora","Hora real","Creadores","Gestionado por el propietario.","Nombre","Función","Contáctanos","Copiar","Copiado","Aún sin completar","Asesor agrícola","¡Hola! Soy Tani Ceria 🌱 ¿Qué quieres preguntar hoy sobre agricultura?","Escribe tu pregunta agrícola","Enviar","Pensando…","Modo guía: respuestas preparadas, no es IA.","Modo IA. Verifica los consejos importantes.","No se pudo responder. Inténtalo de nuevo.","Preguntas frecuentes","¿Es gratis?","Sí, sin cuenta.","¿Los resultados son seguros?","No. Son estimaciones a partir de tus cifras.","Tema","No se encontraron calculadoras","Producto de ejemplo","Calculadoras","Servicio de asesoría","Menú","Pronóstico del tiempo","Región","Humedad","Viento","Probabilidad de lluvia","El pronóstico en vivo no está disponible aquí. Funciona en el sitio publicado con internet.","Vista del cielo (no es pronóstico)","Seguir pronóstico","Despejado","Parcialmente nublado","Nublado","Niebla","Lluvia","Tormenta","Nieve","Luz lunar","Datos del tiempo","Número de plantas","Población y plantones por superficie","Ganadería","Alimento, costos y producción","Piscicultura","Alevines y alimento para estanques","Estanques salobres","Siembra, alimento y rendimiento","Cultivo","Superficie","Unidad de área","Marco de plantación","Cuadrado","Triángulo","Hileras 2:1","Entre hileras (cm)","Entre plantas (cm)","Pasillo ancho (cm)","Terreno útil (%)","Reserva de reposición (%)","Precio por plantón","Población de plantas","Plantones necesarios","Rendimiento por planta (kg)","Peso producido","Unidad de peso","Precio por","Cosecha total","Tipo de ganado","Número de animales","Periodo (días)","Alimento por animal al día (kg)","Forraje por animal al día (kg)","Precio del alimento por kg","Precio del forraje por kg","Precio por cría","Mortalidad (%)","Otros costos","Producción por animal al final (kg)","Producción diaria por animal (kg)","Alimento total","Forraje total","Densidad (por m²)","Supervivencia (%)","Peso de siembra (g)","Talla de cosecha (g)","FCA (conversión)","Crías necesarias","Tipo de pez o camarón","Las cifras iniciales son referencias generales. Ajústalas a tus condiciones.","Área","Edad (días)","Pregunta o problema","Fotos (máximo 3)","Pedir explicación","Respuesta","Otra pregunta","Aquí no se pueden leer fotos.","Gestionado por el propietario."],"ms":["Bahasa Melayu","Isi angka, lihat potensi perniagaan anda","Papan utama","Cari kalkulator","Semua","Buka","Kiraan Perniagaan","Barang, kos lain dan simulasi lokasi","Anggaran Tuaian","Anggaran untung satu musim tanaman","Perniagaan","Pertanian","Kembali","Angka permulaan hanyalah contoh. Gantikan dengan data anda.","Barang dijual","Nama barang","Unit terjual sebulan","Harga jual","Kos seunit","Tambah barang","Buang","Pemboleh ubah lain","Tambah pemboleh ubah","Nama pemboleh ubah","Nilai","Jenis","Sebulan","Setiap unit terjual","% daripada hasil","Sekali sahaja","Simulasi lokasi perniagaan","Angka lokasi ialah contoh, bukan data pasaran. Sila ubah.","Dekat kampus","Pusat bandar","Kawasan perumahan","Pasar tradisional","Kampung","Faktor pembeli (1 = biasa)","Sewa sebulan","Elektrik dan air","Gaji","Kos bulanan lain","Ubah suai dan peralatan (sekali)","Ringkasan","Hasil sebulan","Kos barang","Kos operasi","Untung sebulan","Margin","Modal perlu disediakan (awal + bulan pertama)","Hasil pulang modal sebulan","Tempoh pulang modal","bulan","Tidak tercapai","Banding lokasi","Lokasi","Keluasan tanah (hektar)","Kos sehektar","Jumlah tuaian","Harga seunit","Jumlah kos","Jumlah hasil","Eksport","Import","Set semula","Tekan sekali lagi untuk set semula","Fail tidak sah","Bahasa","Masa dan tempat","China","Amerika","Eropah","Cuba jam lain","Masa sebenar","Pembuat","Diurus oleh pemilik laman.","Nama","Peranan","Hubungi kami","Salin","Disalin","Belum diisi","Perunding Tani","Hai! Saya Tani Ceria 🌱 Apa soalan pertanian anda hari ini?","Taip soalan pertanian","Hantar","Sedang berfikir…","Mod panduan: jawapan sedia ada, bukan AI.","Mod AI. Semak semula nasihat penting.","Tidak dapat menjawab. Cuba lagi.","Soalan lazim","Adakah percuma?","Ya, tanpa akaun.","Adakah keputusan pasti?","Tidak. Ia anggaran daripada angka anda.","Tema","Kalkulator tidak ditemui","Produk contoh","Kalkulator","Khidmat Rundingan","Menu","Ramalan cuaca","Wilayah","Kelembapan","Angin","Peluang hujan","Ramalan langsung tiada di paparan ini. Ia berfungsi di laman yang dihoskan dengan internet.","Pratonton langit (bukan ramalan)","Ikut ramalan","Cerah","Separa mendung","Mendung","Kabus","Hujan","Ribut petir","Salji","Cahaya bulan","Data cuaca","Bilangan Tanaman","Populasi dan anak benih mengikut keluasan","Ternakan","Keperluan makanan, kos dan hasil","Perikanan","Benih dan makanan kolam","Kolam Air Payau","Benih, makanan dan hasil kolam","Komoditi","Keluasan tanah","Unit keluasan","Corak tanaman","Segi empat","Segi tiga","Barisan 2:1","Jarak baris (cm)","Jarak pokok (cm)","Lorong lebar (cm)","Tanah digunakan (%)","Simpanan sulam (%)","Harga anak benih","Populasi tanaman","Anak benih diperlukan","Hasil sepokok (kg)","Berat hasil","Unit berat","Harga setiap","Jumlah tuaian","Jenis ternakan","Bilangan ekor","Tempoh (hari)","Makanan seekor sehari (kg)","Rumput seekor sehari (kg)","Harga makanan sekilo","Harga rumput sekilo","Harga anak seekor","Kematian (%)","Kos lain","Hasil seekor semasa tuai (kg)","Hasil seekor sehari (kg)","Jumlah makanan","Jumlah rumput","Kepadatan (ekor/m²)","Kadar hidup (%)","Berat benih (g)","Saiz tuaian (g)","FCR","Benih diperlukan","Jenis ikan atau udang","Angka awal ialah rujukan umum. Sesuaikan dengan keadaan anda.","Bidang","Umur (hari)","Soalan atau masalah","Gambar (maksimum 3)","Minta penjelasan","Jawapan","Soalan susulan","Gambar tidak dapat dibaca di sini.","Diurus oleh pemilik laman."],"th":["ไทย","ใส่ตัวเลข แล้วดูโอกาสธุรกิจของคุณ","หน้าหลัก","ค้นหาเครื่องคำนวณ","ทั้งหมด","เปิด","คำนวณธุรกิจ","สินค้า ค่าใช้จ่ายอื่น และจำลองทำเล","ประเมินผลเก็บเกี่ยว","ประเมินกำไรหนึ่งฤดูปลูก","ธุรกิจ","เกษตร","กลับ","ตัวเลขเริ่มต้นเป็นเพียงตัวอย่าง โปรดใส่ข้อมูลของคุณ","สินค้าที่ขาย","ชื่อสินค้า","จำนวนขายต่อเดือน","ราคาขาย","ต้นทุนต่อหน่วย","เพิ่มสินค้า","ลบ","ตัวแปรอื่น","เพิ่มตัวแปร","ชื่อตัวแปร","ค่า","ประเภท","ต่อเดือน","ต่อหน่วยที่ขาย","% ของรายได้","ครั้งเดียว","จำลองทำเลธุรกิจ","ตัวเลขทำเลเป็นตัวอย่าง ไม่ใช่ข้อมูลตลาด แก้ไขได้","ใกล้มหาวิทยาลัย","ใจกลางเมือง","ย่านที่พักอาศัย","ตลาดสด","หมู่บ้าน","ตัวคูณลูกค้า (1 = ปกติ)","ค่าเช่าต่อเดือน","ค่าไฟและน้ำ","ค่าจ้าง","ค่าใช้จ่ายรายเดือนอื่น","ตกแต่งและอุปกรณ์ (ครั้งเดียว)","สรุป","รายได้ต่อเดือน","ต้นทุนสินค้า","ค่าดำเนินการ","กำไรต่อเดือน","อัตรากำไร","เงินทุนที่ต้องเตรียม (เริ่มต้น + เดือนแรก)","รายได้จุดคุ้มทุนต่อเดือน","ระยะคืนทุน","เดือน","ไม่ถึง","เปรียบเทียบทำเล","ทำเล","พื้นที่ (เฮกตาร์)","ต้นทุนต่อเฮกตาร์","ปริมาณผลผลิต","ราคาต่อหน่วย","ต้นทุนรวม","รายได้รวม","ส่งออก","นำเข้า","รีเซ็ต","กดอีกครั้งเพื่อรีเซ็ต","ไฟล์ไม่ถูกต้อง","ภาษา","เวลาและสถานที่","จีน","อเมริกา","ยุโรป","ลองเวลาอื่น","เวลาจริง","ผู้จัดทำ","ดูแลโดยเจ้าของเว็บไซต์","ชื่อ","บทบาท","ติดต่อเรา","คัดลอก","คัดลอกแล้ว","ยังไม่ได้กรอก","ที่ปรึกษาการเกษตร","สวัสดี! ฉันคือ Tani Ceria 🌱 วันนี้อยากถามเรื่องเกษตรอะไร","พิมพ์คำถามเกษตร","ส่ง","กำลังคิด…","โหมดคู่มือ: คำตอบสำเร็จรูป ไม่ใช่ AI","โหมด AI โปรดตรวจสอบคำแนะนำสำคัญ","ตอบไม่ได้ ลองอีกครั้ง","คำถามที่พบบ่อย","ใช้ฟรีไหม","ฟรี ไม่ต้องมีบัญชี","ผลลัพธ์แน่นอนไหม","ไม่ เป็นการประเมินจากตัวเลขของคุณ","ธีม","ไม่พบเครื่องคำนวณ","สินค้าตัวอย่าง","เครื่องคำนวณ","บริการให้คำปรึกษา","เมนู","พยากรณ์อากาศ","พื้นที่","ความชื้น","ลม","โอกาสฝน","ไม่มีพยากรณ์สดในมุมมองนี้ ใช้ได้บนเว็บไซต์ที่เผยแพร่และต่ออินเทอร์เน็ต","ตัวอย่างท้องฟ้า (ไม่ใช่พยากรณ์)","ตามพยากรณ์","แจ่มใส","มีเมฆบางส่วน","มีเมฆมาก","หมอก","ฝน","พายุฝนฟ้าคะนอง","หิมะ","แสงจันทร์","ข้อมูลอากาศ","จำนวนต้นพืช","จำนวนต้นและกล้าต่อพื้นที่","ปศุสัตว์","อาหาร ต้นทุน และผลผลิต","ประมง","ลูกปลาและอาหาร","บ่อน้ำกร่อย","ลูกพันธุ์ อาหาร และผลผลิต","พืช","พื้นที่ดิน","หน่วยพื้นที่","รูปแบบปลูก","สี่เหลี่ยม","สามเหลี่ยม","แถวคู่ 2:1","ระยะระหว่างแถว (ซม.)","ระยะระหว่างต้น (ซม.)","ทางเดินกว้าง (ซม.)","พื้นที่ใช้ได้ (%)","สำรองปลูกซ่อม (%)","ราคากล้าต่อต้น","จำนวนต้น","กล้าที่ต้องเตรียม","ผลผลิตต่อต้น (กก.)","น้ำหนักผลผลิต","หน่วยน้ำหนัก","ราคาต่อ","ผลผลิตรวม","ชนิดสัตว์","จำนวนตัว","ระยะเวลา (วัน)","อาหารต่อตัวต่อวัน (กก.)","หญ้าต่อตัวต่อวัน (กก.)","ราคาอาหารต่อกก.","ราคาหญ้าต่อกก.","ราคาลูกสัตว์ต่อตัว","อัตราตาย (%)","ค่าใช้จ่ายอื่น","ผลผลิตต่อตัวเมื่อจับ (กก.)","ผลผลิตต่อตัวต่อวัน (กก.)","อาหารรวม","หญ้ารวม","ความหนาแน่น (ตัว/ตร.ม.)","อัตรารอด (%)","น้ำหนักลูกพันธุ์ (ก.)","ขนาดจับ (ก.)","FCR","ลูกพันธุ์ที่ต้องใช้","ชนิดปลาหรือกุ้ง","ตัวเลขเริ่มต้นเป็นค่าอ้างอิงทั่วไป โปรดปรับตามสภาพจริง","สาขา","อายุ (วัน)","คำถามหรือปัญหา","รูปภาพ (ไม่เกิน 3)","ขอคำอธิบาย","คำตอบ","คำถามต่อ","อ่านรูปที่นี่ไม่ได้","ดูแลโดยเจ้าของเว็บไซต์"],"vi":["Tiếng Việt","Nhập số liệu, xem tiềm năng kinh doanh","Trang chính","Tìm máy tính","Tất cả","Mở","Tính toán kinh doanh","Hàng hóa, chi phí khác và mô phỏng địa điểm","Ước tính thu hoạch","Ước tính lãi một vụ mùa","Kinh doanh","Nông nghiệp","Quay lại","Số ban đầu chỉ là ví dụ. Hãy thay bằng số của bạn.","Hàng bán","Tên hàng","Số bán mỗi tháng","Giá bán","Giá vốn mỗi đơn vị","Thêm hàng","Xóa","Biến số khác","Thêm biến số","Tên biến số","Giá trị","Loại","Mỗi tháng","Mỗi đơn vị bán","% doanh thu","Một lần","Mô phỏng địa điểm kinh doanh","Số liệu địa điểm là ví dụ, không phải dữ liệu thị trường. Có thể sửa.","Gần trường đại học","Trung tâm thành phố","Khu dân cư","Chợ truyền thống","Làng quê","Hệ số khách (1 = bình thường)","Tiền thuê mỗi tháng","Điện nước","Lương","Chi phí tháng khác","Sửa sang và thiết bị (một lần)","Tổng kết","Doanh thu tháng","Giá vốn hàng","Chi phí vận hành","Lãi tháng","Tỷ suất lãi","Vốn cần chuẩn bị (ban đầu + tháng đầu)","Doanh thu hòa vốn mỗi tháng","Thời gian hoàn vốn","tháng","Không đạt","So sánh địa điểm","Địa điểm","Diện tích (hecta)","Chi phí mỗi hecta","Sản lượng thu hoạch","Giá mỗi đơn vị","Tổng chi phí","Tổng doanh thu","Xuất","Nhập","Đặt lại","Nhấn lần nữa để đặt lại","Tệp không hợp lệ","Ngôn ngữ","Thời gian và địa điểm","Trung Quốc","Mỹ","Châu Âu","Xem giờ khác","Giờ thực","Người thực hiện","Do chủ trang quản lý.","Tên","Vai trò","Liên hệ","Sao chép","Đã sao chép","Chưa điền","Tư vấn nông nghiệp","Xin chào! Mình là Tani Ceria 🌱 Hôm nay bạn muốn hỏi gì về nông nghiệp?","Nhập câu hỏi nông nghiệp","Gửi","Đang suy nghĩ…","Chế độ hướng dẫn: câu trả lời soạn sẵn, không phải AI.","Chế độ AI. Hãy kiểm tra lại lời khuyên quan trọng.","Chưa trả lời được. Hãy thử lại.","Câu hỏi thường gặp","Có miễn phí không?","Có, không cần tài khoản.","Kết quả có chắc chắn không?","Không. Đây là ước tính từ số bạn nhập.","Giao diện","Không tìm thấy máy tính","Sản phẩm mẫu","Máy tính","Dịch vụ tư vấn","Menu","Dự báo thời tiết","Khu vực","Độ ẩm","Gió","Khả năng mưa","Không có dự báo trực tiếp ở đây. Hoạt động trên trang web đã đăng và có mạng.","Xem thử bầu trời (không phải dự báo)","Theo dự báo","Quang đãng","Ít mây","Nhiều mây","Sương mù","Mưa","Dông","Tuyết","Ánh trăng","Dữ liệu thời tiết","Số cây trồng","Mật độ cây và cây giống theo diện tích","Chăn nuôi","Thức ăn, chi phí và sản lượng","Nuôi cá","Cá giống và thức ăn","Ao nước lợ","Giống, thức ăn và sản lượng","Cây trồng","Diện tích","Đơn vị diện tích","Kiểu trồng","Ô vuông","Tam giác","Hàng kép 2:1","Hàng cách hàng (cm)","Cây cách cây (cm)","Lối rộng (cm)","Đất sử dụng (%)","Dự phòng trồng dặm (%)","Giá mỗi cây giống","Số cây","Cây giống cần","Năng suất mỗi cây (kg)","Khối lượng thu","Đơn vị khối lượng","Giá theo","Tổng thu hoạch","Loại vật nuôi","Số con","Thời gian (ngày)","Thức ăn mỗi con mỗi ngày (kg)","Cỏ mỗi con mỗi ngày (kg)","Giá thức ăn/kg","Giá cỏ/kg","Giá con giống","Tỷ lệ chết (%)","Chi phí khác","Sản lượng mỗi con khi xuất (kg)","Sản lượng mỗi con mỗi ngày (kg)","Tổng thức ăn","Tổng cỏ","Mật độ thả (con/m²)","Tỷ lệ sống (%)","Cỡ giống (g)","Cỡ thu hoạch (g)","FCR","Số giống cần","Loại cá hoặc tôm","Số ban đầu chỉ để tham khảo. Hãy điều chỉnh theo điều kiện thực tế.","Lĩnh vực","Tuổi (ngày)","Câu hỏi hoặc vấn đề","Ảnh (tối đa 3)","Nhận giải thích","Trả lời","Hỏi thêm","Không đọc được ảnh ở đây.","Do chủ trang quản lý."],"fil":["Filipino","Ilagay ang mga numero at tingnan ang potensyal ng negosyo","Dashboard","Maghanap ng kalkulador","Lahat","Buksan","Kalkulador ng Negosyo","Paninda, ibang gastos at simulasyon ng lokasyon","Tantiya ng Ani","Tantiyang kita sa isang taniman","Negosyo","Pagsasaka","Bumalik","Halimbawa lang ang unang numero. Palitan ng sa iyo.","Mga paninda","Pangalan ng paninda","Nabebenta bawat buwan","Presyo ng benta","Puhunan bawat piraso","Magdagdag ng paninda","Alisin","Iba pang baryable","Magdagdag ng baryable","Pangalan ng baryable","Halaga","Uri","Bawat buwan","Bawat nabentang piraso","% ng kita sa benta","Isang beses","Simulasyon ng lokasyon","Halimbawa ang mga numero ng lokasyon, hindi datos ng merkado. Maaaring baguhin.","Malapit sa kampus","Sentro ng lungsod","Subdibisyon","Palengke","Baryo","Salik ng mamimili (1 = normal)","Upa bawat buwan","Kuryente at tubig","Sahod","Iba pang buwanang gastos","Pag-aayos at kagamitan (isang beses)","Buod","Buwanang benta","Puhunan sa paninda","Gastos sa operasyon","Buwanang tubo","Porsiyento ng tubo","Kapital na ihahanda (simula + unang buwan)","Bentang tabla bawat buwan","Panahon ng pagbawi ng puhunan","buwan","Hindi naaabot","Ihambing ang lokasyon","Lokasyon","Lawak ng lupa (ektarya)","Gastos bawat ektarya","Dami ng ani","Presyo bawat yunit","Kabuuang gastos","Kabuuang benta","I-export","I-import","I-reset","Pindutin muli para i-reset","Hindi wastong file","Wika","Oras at lugar","Tsina","Amerika","Europa","Subukan ang ibang oras","Totoong oras","Mga gumawa","Pinamamahalaan ng may-ari.","Pangalan","Tungkulin","Kontakin kami","Kopyahin","Nakopya","Wala pang laman","Tagapayo sa Sakahan","Kumusta! Ako si Tani Ceria 🌱 Ano ang tanong mo sa pagsasaka ngayon?","I-type ang tanong sa pagsasaka","Ipadala","Nag-iisip…","Mode ng gabay: nakahandang sagot, hindi AI.","Mode na AI. Suriin muli ang mahahalagang payo.","Hindi makasagot. Subukan muli.","Mga madalas itanong","Libre ba ito?","Oo, walang account.","Tiyak ba ang resulta?","Hindi. Tantiya ito mula sa iyong numero.","Tema","Walang nahanap","Halimbawang produkto","Mga Kalkulador","Serbisyong Konsultasyon","Menu","Taya ng panahon","Rehiyon","Halumigmig","Hangin","Tsansa ng ulan","Walang live na taya rito. Gumagana sa naka-host na website na may internet.","Preview ng langit (hindi taya)","Sundan ang taya","Maaliwalas","Bahagyang maulap","Maulap","Hamog","Ulan","Bagyong may kidlat","Niyebe","Liwanag ng buwan","Datos ng panahon","Bilang ng Tanim","Populasyon at punla bawat lawak","Paghahayupan","Pakain, gastos at ani","Palaisdaan","Similya at pakain","Palaisdaang Maalat-alat","Similya, pakain at ani","Pananim","Lawak ng lupa","Yunit ng lawak","Ayos ng tanim","Parisukat","Tatsulok","Dobleng hanay 2:1","Pagitan ng hanay (cm)","Pagitan ng tanim (cm)","Malapad na daan (cm)","Magagamit na lupa (%)","Reserbang punla (%)","Presyo ng punla","Dami ng tanim","Punlang ihahanda","Ani bawat tanim (kg)","Bigat ng ani","Yunit ng bigat","Presyo bawat","Kabuuang ani","Uri ng hayop","Bilang ng hayop","Tagal (araw)","Pakain bawat hayop kada araw (kg)","Damo bawat hayop kada araw (kg)","Presyo ng pakain/kg","Presyo ng damo/kg","Presyo ng batang hayop","Pagkamatay (%)","Ibang gastos","Ani bawat hayop (kg)","Ani bawat hayop kada araw (kg)","Kabuuang pakain","Kabuuang damo","Densidad (bawat m²)","Antas ng buhay (%)","Bigat ng similya (g)","Laki sa ani (g)","FCR","Similyang kailangan","Uri ng isda o hipon","Pangkalahatang sanggunian ang mga unang numero. Iakma sa iyong kalagayan.","Larangan","Edad (araw)","Tanong o problema","Larawan (hanggang 3)","Humingi ng paliwanag","Sagot","Dagdag na tanong","Hindi mabasa ang larawan dito.","Pinamamahalaan ng may-ari."],"my":["မြန်မာ","ကိန်းဂဏန်းထည့်ပြီး လုပ်ငန်းအလားအလာကို ကြည့်ပါ","ပင်မ","ဂဏန်းတွက်စက် ရှာရန်","အားလုံး","ဖွင့်ရန်","လုပ်ငန်းတွက်ချက်မှု","ကုန်ပစ္စည်း၊ အခြားစရိတ်နှင့် တည်နေရာ စမ်းသပ်ချက်","ရိတ်သိမ်းမှု ခန့်မှန်း","စိုက်ရာသီတစ်ခု၏ အမြတ်ခန့်မှန်း","လုပ်ငန်း","စိုက်ပျိုးရေး","နောက်သို့","အစဂဏန်းများသည် နမူနာဖြစ်သည်။ သင့်ဒေတာဖြင့် အစားထိုးပါ။","ရောင်းသည့်ပစ္စည်း","ပစ္စည်းအမည်","တစ်လ ရောင်းရမှု","ရောင်းဈေး","တစ်ခုချင်း အရင်း","ပစ္စည်းထည့်ရန်","ဖျက်ရန်","အခြားကိန်းရှင်များ","ကိန်းရှင်ထည့်ရန်","ကိန်းရှင်အမည်","တန်ဖိုး","အမျိုးအစား","လစဉ်","ရောင်းရသည့် တစ်ခုစီ","ဝင်ငွေ၏ %","တစ်ကြိမ်တည်း","လုပ်ငန်းတည်နေရာ စမ်းသပ်ချက်","တည်နေရာဂဏန်းများသည် နမူနာသာဖြစ်ပြီး ဈေးကွက်ဒေတာ မဟုတ်ပါ။ ပြင်နိုင်သည်။","တက္ကသိုလ်အနီး","မြို့လယ်","လူနေရပ်ကွက်","ရိုးရာဈေး","ကျေးရွာ","ဝယ်သူအချိုး (1 = ပုံမှန်)","လစဉ်ငှားခ","မီးနှင့်ရေ","လုပ်ခ","အခြားလစဉ်စရိတ်","ပြင်ဆင်ခနှင့် ကိရိယာ (တစ်ကြိမ်)","အကျဉ်းချုပ်","လစဉ်ဝင်ငွေ","ကုန်ပစ္စည်းအရင်း","လည်ပတ်စရိတ်","လစဉ်အမြတ်","အမြတ်နှုန်း","ပြင်ဆင်ရမည့် ငွေရင်း (အစ + ပထမလ)","အရင်းကြေ လစဉ်ဝင်ငွေ","အရင်းပြန်ရချိန်","လ","မရောက်နိုင်ပါ","တည်နေရာ နှိုင်းယှဉ်ရန်","တည်နေရာ","မြေဧရိယာ (ဟက်တာ)","တစ်ဟက်တာ စရိတ်","ရိတ်သိမ်းပမာဏ","တစ်ယူနစ်ဈေး","စရိတ်စုစုပေါင်း","ဝင်ငွေစုစုပေါင်း","ထုတ်ရန်","သွင်းရန်","ပြန်စရန်","ပြန်စရန် ထပ်နှိပ်ပါ","ဖိုင်မမှန်ပါ","ဘာသာစကား","အချိန်နှင့် နေရာ","တရုတ်","အမေရိက","ဥရောပ","အခြားအချိန် ကြည့်ရန်","လက်ရှိအချိန်","ဖန်တီးသူများ","Managed by the site owner.","အမည်","တာဝန်","ဆက်သွယ်ရန်","ကူးရန်","ကူးပြီး","မဖြည့်ရသေးပါ","စိုက်ပျိုးရေး အကြံပေး","မင်္ဂလာပါ! ကျွန်ုပ်သည် Tani Ceria ပါ 🌱 ယနေ့ စိုက်ပျိုးရေးအကြောင်း ဘာမေးချင်ပါသလဲ။","စိုက်ပျိုးရေး မေးခွန်းရိုက်ပါ","ပို့ရန်","စဉ်းစားနေသည်…","လမ်းညွှန်စနစ်: ကြိုပြင်ထားသော အဖြေ၊ AI မဟုတ်ပါ။","AI စနစ်။ အရေးကြီးအကြံကို ပြန်စစ်ပါ။","မဖြေနိုင်ပါ။ ထပ်ကြိုးစားပါ။","မေးလေ့ရှိသော မေးခွန်းများ","အခမဲ့လား။","ဟုတ်ကဲ့၊ အကောင့်မလိုပါ။","ရလဒ် သေချာပါသလား။","မသေချာပါ။ သင့်ဂဏန်းမှ ခန့်မှန်းချက်ဖြစ်သည်။","အသွင်","ဂဏန်းတွက်စက် မတွေ့ပါ","နမူနာ ကုန်ပစ္စည်း","Calculators","Consultation Service","Menu","Weather forecast","Region","Humidity","Wind","Chance of rain","Live forecast is not available in this view. It works on the hosted website with internet access.","Sky preview (not a forecast)","Follow forecast","Clear","Partly cloudy","Cloudy","Fog","Rain","Thunderstorm","Snow","Moonlight","Weather data","Plant Count","Plant population and seedlings per land area","Livestock","Feed needs, cost and output","Fish Farming","Fingerlings and feed for ponds","Brackish Ponds","Stock, feed and yield for shrimp or milkfish ponds","Commodity","Land area","Area unit","Planting pattern","Square","Triangle","2:1 row system","Row spacing (cm)","In-row spacing (cm)","Wide aisle (cm)","Usable land (%)","Replanting reserve (%)","Price per seedling","Plant population","Seedlings to prepare","Yield per plant (kg)","Output weight","Weight unit","Price per","Total harvest","Livestock type","Number of animals","Period (days)","Feed per animal per day (kg)","Forage per animal per day (kg)","Feed price per kg","Forage price per kg","Price per young animal","Mortality (%)","Other costs","Output per animal at harvest (kg)","Output per animal per day (kg)","Total feed","Total forage","Stocking density (per m²)","Survival rate (%)","Stocking weight (g)","Harvest size per animal (g)","FCR (feed ratio)","Stock needed","Fish or shrimp type","Starting figures are general references. Adjust them to your conditions and extension advice.","Field","Age (days)","Question or problem","Photos (up to 3)","Get explanation","Answer","Follow-up question","Photos cannot be read here.","Managed by the site owner."],"km":["ខ្មែរ","បញ្ចូលតួលេខ ហើយមើលសក្តានុពលអាជីវកម្ម","ទំព័រដើម","ស្វែងរកម៉ាស៊ីនគិតលេខ","ទាំងអស់","បើក","គណនាអាជីវកម្ម","ទំនិញ ចំណាយផ្សេង និងសាកល្បងទីតាំង","ប៉ាន់ស្មានការប្រមូលផល","ប៉ាន់ស្មានចំណេញមួយរដូវដាំ","អាជីវកម្ម","កសិកម្ម","ត្រឡប់","តួលេខដំបូងជាឧទាហរណ៍។ សូមប្តូរជាទិន្នន័យរបស់អ្នក។","ទំនិញលក់","ឈ្មោះទំនិញ","ចំនួនលក់ក្នុងមួយខែ","តម្លៃលក់","ថ្លៃដើមក្នុងមួយឯកតា","បន្ថែមទំនិញ","លុប","អថេរផ្សេងទៀត","បន្ថែមអថេរ","ឈ្មោះអថេរ","តម្លៃ","ប្រភេទ","ក្នុងមួយខែ","ក្នុងមួយឯកតាលក់","% នៃចំណូល","ម្តងគត់","សាកល្បងទីតាំងអាជីវកម្ម","តួលេខទីតាំងជាឧទាហរណ៍ មិនមែនទិន្នន័យទីផ្សារ។ អាចកែបាន។","ជិតសាកលវិទ្យាល័យ","កណ្តាលក្រុង","តំបន់លំនៅឋាន","ផ្សារប្រពៃណី","ភូមិ","កត្តាអតិថិជន (1 = ធម្មតា)","ថ្លៃជួលក្នុងមួយខែ","ភ្លើង និងទឹក","ប្រាក់ឈ្នួល","ចំណាយប្រចាំខែផ្សេង","ជួសជុល និងឧបករណ៍ (ម្តងគត់)","សង្ខេប","ចំណូលប្រចាំខែ","ថ្លៃដើមទំនិញ","ចំណាយប្រតិបត្តិការ","ចំណេញប្រចាំខែ","អត្រាចំណេញ","ដើមទុនត្រូវរៀបចំ (ដំបូង + ខែទីមួយ)","ចំណូលរួចថ្លៃដើមក្នុងមួយខែ","រយៈពេលសងដើម","ខែ","មិនអាចសម្រេច","ប្រៀបធៀបទីតាំង","ទីតាំង","ផ្ទៃដី (ហិកតា)","ចំណាយក្នុងមួយហិកតា","បរិមាណប្រមូលផល","តម្លៃក្នុងមួយឯកតា","ចំណាយសរុប","ចំណូលសរុប","នាំចេញ","នាំចូល","កំណត់ឡើងវិញ","ចុចម្តងទៀតដើម្បីកំណត់ឡើងវិញ","ឯកសារមិនត្រឹមត្រូវ","ភាសា","ពេលវេលា និងទីកន្លែង","ចិន","អាមេរិក","អឺរ៉ុប","សាកម៉ោងផ្សេង","ម៉ោងពិត","អ្នកបង្កើត","Managed by the site owner.","ឈ្មោះ","តួនាទី","ទាក់ទងយើង","ចម្លង","បានចម្លង","មិនទាន់បំពេញ","ទីប្រឹក្សាកសិកម្ម","សួស្តី! ខ្ញុំគឺ Tani Ceria 🌱 ថ្ងៃនេះចង់សួរអ្វីអំពីកសិកម្ម?","វាយសំណួរកសិកម្ម","ផ្ញើ","កំពុងគិត…","របៀបណែនាំ៖ ចម្លើយរៀបចំទុក មិនមែន AI។","របៀប AI។ សូមពិនិត្យដំបូន្មានសំខាន់ៗ។","មិនអាចឆ្លើយបាន។ សូមសាកម្តងទៀត។","សំណួរញឹកញាប់","ឥតគិតថ្លៃទេ?","បាទ មិនត្រូវការគណនី។","លទ្ធផលប្រាកដទេ?","ទេ។ វាជាការប៉ាន់ស្មានពីតួលេខរបស់អ្នក។","រូបរាង","រកមិនឃើញ","ផលិតផលគំរូ","Calculators","Consultation Service","Menu","Weather forecast","Region","Humidity","Wind","Chance of rain","Live forecast is not available in this view. It works on the hosted website with internet access.","Sky preview (not a forecast)","Follow forecast","Clear","Partly cloudy","Cloudy","Fog","Rain","Thunderstorm","Snow","Moonlight","Weather data","Plant Count","Plant population and seedlings per land area","Livestock","Feed needs, cost and output","Fish Farming","Fingerlings and feed for ponds","Brackish Ponds","Stock, feed and yield for shrimp or milkfish ponds","Commodity","Land area","Area unit","Planting pattern","Square","Triangle","2:1 row system","Row spacing (cm)","In-row spacing (cm)","Wide aisle (cm)","Usable land (%)","Replanting reserve (%)","Price per seedling","Plant population","Seedlings to prepare","Yield per plant (kg)","Output weight","Weight unit","Price per","Total harvest","Livestock type","Number of animals","Period (days)","Feed per animal per day (kg)","Forage per animal per day (kg)","Feed price per kg","Forage price per kg","Price per young animal","Mortality (%)","Other costs","Output per animal at harvest (kg)","Output per animal per day (kg)","Total feed","Total forage","Stocking density (per m²)","Survival rate (%)","Stocking weight (g)","Harvest size per animal (g)","FCR (feed ratio)","Stock needed","Fish or shrimp type","Starting figures are general references. Adjust them to your conditions and extension advice.","Field","Age (days)","Question or problem","Photos (up to 3)","Get explanation","Answer","Follow-up question","Photos cannot be read here.","Managed by the site owner."],"lo":["ລາວ","ໃສ່ຕົວເລກ ແລ້ວເບິ່ງໂອກາດທຸລະກິດ","ໜ້າຫຼັກ","ຄົ້ນຫາເຄື່ອງຄິດໄລ່","ທັງໝົດ","ເປີດ","ຄິດໄລ່ທຸລະກິດ","ສິນຄ້າ ຄ່າໃຊ້ຈ່າຍອື່ນ ແລະ ຈຳລອງທີ່ຕັ້ງ","ປະເມີນຜົນເກັບກ່ຽວ","ປະເມີນກຳໄລໜຶ່ງລະດູປູກ","ທຸລະກິດ","ກະສິກຳ","ກັບຄືນ","ຕົວເລກເລີ່ມຕົ້ນເປັນຕົວຢ່າງ. ກະລຸນາປ່ຽນເປັນຂໍ້ມູນຂອງທ່ານ.","ສິນຄ້າທີ່ຂາຍ","ຊື່ສິນຄ້າ","ຈຳນວນຂາຍຕໍ່ເດືອນ","ລາຄາຂາຍ","ຕົ້ນທຶນຕໍ່ໜ່ວຍ","ເພີ່ມສິນຄ້າ","ລຶບ","ຕົວແປອື່ນ","ເພີ່ມຕົວແປ","ຊື່ຕົວແປ","ຄ່າ","ປະເພດ","ຕໍ່ເດືອນ","ຕໍ່ໜ່ວຍທີ່ຂາຍ","% ຂອງລາຍຮັບ","ຄັ້ງດຽວ","ຈຳລອງທີ່ຕັ້ງທຸລະກິດ","ຕົວເລກທີ່ຕັ້ງເປັນຕົວຢ່າງ ບໍ່ແມ່ນຂໍ້ມູນຕະຫຼາດ. ແກ້ໄຂໄດ້.","ໃກ້ມະຫາວິທະຍາໄລ","ໃຈກາງເມືອງ","ເຂດທີ່ຢູ່ອາໄສ","ຕະຫຼາດພື້ນເມືອງ","ໝູ່ບ້ານ","ຕົວຄູນລູກຄ້າ (1 = ປົກກະຕິ)","ຄ່າເຊົ່າຕໍ່ເດືອນ","ຄ່າໄຟ ແລະ ນ້ຳ","ຄ່າແຮງງານ","ຄ່າໃຊ້ຈ່າຍລາຍເດືອນອື່ນ","ຕົກແຕ່ງ ແລະ ອຸປະກອນ (ຄັ້ງດຽວ)","ສະຫຼຸບ","ລາຍຮັບຕໍ່ເດືອນ","ຕົ້ນທຶນສິນຄ້າ","ຄ່າດຳເນີນງານ","ກຳໄລຕໍ່ເດືອນ","ອັດຕາກຳໄລ","ທຶນທີ່ຕ້ອງກຽມ (ເລີ່ມຕົ້ນ + ເດືອນທຳອິດ)","ລາຍຮັບຄຸ້ມທຶນຕໍ່ເດືອນ","ໄລຍະຄືນທຶນ","ເດືອນ","ບໍ່ເຖິງ","ປຽບທຽບທີ່ຕັ້ງ","ທີ່ຕັ້ງ","ເນື້ອທີ່ (ເຮັກຕາ)","ຕົ້ນທຶນຕໍ່ເຮັກຕາ","ປະລິມານຜົນຜະລິດ","ລາຄາຕໍ່ໜ່ວຍ","ຕົ້ນທຶນລວມ","ລາຍຮັບລວມ","ສົ່ງອອກ","ນຳເຂົ້າ","ຣີເຊັດ","ກົດອີກຄັ້ງເພື່ອຣີເຊັດ","ໄຟລ໌ບໍ່ຖືກຕ້ອງ","ພາສາ","ເວລາ ແລະ ສະຖານທີ່","ຈີນ","ອາເມລິກາ","ເອີຣົບ","ລອງເວລາອື່ນ","ເວລາຈິງ","ຜູ້ສ້າງ","Managed by the site owner.","ຊື່","ບົດບາດ","ຕິດຕໍ່ພວກເຮົາ","ສຳເນົາ","ສຳເນົາແລ້ວ","ຍັງບໍ່ໄດ້ຕື່ມ","ທີ່ປຶກສາກະສິກຳ","ສະບາຍດີ! ຂ້ອຍແມ່ນ Tani Ceria 🌱 ມື້ນີ້ຢາກຖາມຫຍັງເລື່ອງກະສິກຳ?","ພິມຄຳຖາມກະສິກຳ","ສົ່ງ","ກຳລັງຄິດ…","ໂໝດຄູ່ມື: ຄຳຕອບກຽມໄວ້ ບໍ່ແມ່ນ AI.","ໂໝດ AI. ກະລຸນາກວດຄຳແນະນຳສຳຄັນ.","ຕອບບໍ່ໄດ້. ລອງອີກຄັ້ງ.","ຄຳຖາມທີ່ພົບເລື້ອຍ","ຟຣີບໍ?","ຟຣີ ບໍ່ຕ້ອງມີບັນຊີ.","ຜົນແນ່ນອນບໍ?","ບໍ່. ເປັນການປະເມີນຈາກຕົວເລກຂອງທ່ານ.","ຮູບແບບ","ບໍ່ພົບເຄື່ອງຄິດໄລ່","ສິນຄ້າຕົວຢ່າງ","Calculators","Consultation Service","Menu","Weather forecast","Region","Humidity","Wind","Chance of rain","Live forecast is not available in this view. It works on the hosted website with internet access.","Sky preview (not a forecast)","Follow forecast","Clear","Partly cloudy","Cloudy","Fog","Rain","Thunderstorm","Snow","Moonlight","Weather data","Plant Count","Plant population and seedlings per land area","Livestock","Feed needs, cost and output","Fish Farming","Fingerlings and feed for ponds","Brackish Ponds","Stock, feed and yield for shrimp or milkfish ponds","Commodity","Land area","Area unit","Planting pattern","Square","Triangle","2:1 row system","Row spacing (cm)","In-row spacing (cm)","Wide aisle (cm)","Usable land (%)","Replanting reserve (%)","Price per seedling","Plant population","Seedlings to prepare","Yield per plant (kg)","Output weight","Weight unit","Price per","Total harvest","Livestock type","Number of animals","Period (days)","Feed per animal per day (kg)","Forage per animal per day (kg)","Feed price per kg","Forage price per kg","Price per young animal","Mortality (%)","Other costs","Output per animal at harvest (kg)","Output per animal per day (kg)","Total feed","Total forage","Stocking density (per m²)","Survival rate (%)","Stocking weight (g)","Harvest size per animal (g)","FCR (feed ratio)","Stock needed","Fish or shrimp type","Starting figures are general references. Adjust them to your conditions and extension advice.","Field","Age (days)","Question or problem","Photos (up to 3)","Get explanation","Answer","Follow-up question","Photos cannot be read here.","Managed by the site owner."],"tet":["Tetun","Hatama númeru no haree potensiál negósiu","Pájina prinsipál","Buka kalkuladora","Hotu","Loke","Kálkulu Negósiu","Sasán, kustu seluk no simulasaun fatin","Estimativa Koleita","Estimativa lukru ba tempu kuda ida","Negósiu","Agrikultura","Fila","Númeru inisiál mak ezemplu de'it. Troka ho Ita-nia dadus.","Sasán atu fa'an","Naran sasán","Fa'an kada fulan","Presu fa'an","Kustu kada unidade","Aumenta sasán","Hasai","Variavel seluk","Aumenta variavel","Naran variavel","Valór","Tipu","Kada fulan","Kada unidade ne'ebé fa'an","% husi rendimentu","Dala ida de'it","Simulasaun fatin negósiu","Númeru fatin mak ezemplu, laós dadus merkadu. Bele muda.","Besik universidade","Sentru sidade","Área hela-fatin","Merkadu tradisionál","Suku","Fatór kliente (1 = normál)","Aluga kada fulan","Eletrisidade no bee","Saláriu","Kustu mensál seluk","Hadi'a no ekipamentu (dala ida)","Rezumu","Rendimentu fulan","Kustu sasán","Kustu operasaun","Lukru fulan","Marjen","Kapitál atu prepara (inísiu + fulan dahuluk)","Rendimentu atu taka kustu kada fulan","Tempu fila kapitál","fulan","La to'o","Kompara fatin","Fatin","Luan rai (ektare)","Kustu kada ektare","Kuantidade koleita","Presu kada unidade","Kustu totál","Rendimentu totál","Esporta","Importa","Hahú fali","Hanehan fali atu hahú fali","Arkivu la válidu","Lian","Tempu no fatin","Xina","Amérika","Europa","Koko oras seluk","Oras loloos","Ema ne'ebé halo","Managed by the site owner.","Naran","Knaar","Kontaktu ami","Kopia","Kopia ona","Seidauk prienxe","Konsultór Agríkola","Olá! Ha'u Tani Ceria 🌱 Ohin Ita hakarak husu saida kona-ba agrikultura?","Hakerek pergunta agrikultura","Haruka","Hanoin hela…","Modu gia: resposta prontu, laós AI.","Modu AI. Verifika fali konsellu importante.","La bele hatán. Koko fali.","Pergunta baibain","Gratuitu ka?","Sin, la presiza konta.","Rezultadu serteza ka?","Lae. Ne'e estimativa husi Ita-nia númeru.","Tema","La hetan kalkuladora","Produtu ezemplu","Calculators","Consultation Service","Menu","Weather forecast","Region","Humidity","Wind","Chance of rain","Live forecast is not available in this view. It works on the hosted website with internet access.","Sky preview (not a forecast)","Follow forecast","Clear","Partly cloudy","Cloudy","Fog","Rain","Thunderstorm","Snow","Moonlight","Weather data","Plant Count","Plant population and seedlings per land area","Livestock","Feed needs, cost and output","Fish Farming","Fingerlings and feed for ponds","Brackish Ponds","Stock, feed and yield for shrimp or milkfish ponds","Commodity","Land area","Area unit","Planting pattern","Square","Triangle","2:1 row system","Row spacing (cm)","In-row spacing (cm)","Wide aisle (cm)","Usable land (%)","Replanting reserve (%)","Price per seedling","Plant population","Seedlings to prepare","Yield per plant (kg)","Output weight","Weight unit","Price per","Total harvest","Livestock type","Number of animals","Period (days)","Feed per animal per day (kg)","Forage per animal per day (kg)","Feed price per kg","Forage price per kg","Price per young animal","Mortality (%)","Other costs","Output per animal at harvest (kg)","Output per animal per day (kg)","Total feed","Total forage","Stocking density (per m²)","Survival rate (%)","Stocking weight (g)","Harvest size per animal (g)","FCR (feed ratio)","Stock needed","Fish or shrimp type","Starting figures are general references. Adjust them to your conditions and extension advice.","Field","Age (days)","Question or problem","Photos (up to 3)","Get explanation","Answer","Follow-up question","Photos cannot be read here.","Managed by the site owner."]};
/* Wilayah: [id, nama, tema latar, zona waktu, lintang, bujur] */
const WIB='Asia/Jakarta',WITA='Asia/Makassar',WIT='Asia/Jayapura';
const idr=(id,name,tz,lat,lon)=>[id,name,'id',tz,lat,lon];
const REGIONS=[
 idr('sby','Surabaya, Jawa Timur',WIB,-7.25,112.75),idr('mlg','Malang, Jawa Timur',WIB,-7.98,112.63),idr('jbr','Jember, Jawa Timur',WIB,-8.17,113.70),idr('bwi','Banyuwangi, Jawa Timur',WIB,-8.22,114.37),
 idr('bna','Banda Aceh, Aceh',WIB,5.55,95.32),idr('mdn','Medan, Sumatera Utara',WIB,3.59,98.67),idr('pdg','Padang, Sumatera Barat',WIB,-.95,100.35),idr('pku','Pekanbaru, Riau',WIB,.51,101.45),
 idr('tpi','Tanjungpinang, Kepulauan Riau',WIB,.92,104.45),idr('jmb','Jambi',WIB,-1.61,103.61),idr('plg','Palembang, Sumatera Selatan',WIB,-2.99,104.76),idr('pgp','Pangkalpinang, Bangka Belitung',WIB,-2.13,106.11),
 idr('bkl','Bengkulu',WIB,-3.80,102.27),idr('bdl','Bandar Lampung, Lampung',WIB,-5.43,105.26),idr('jkt','Jakarta',WIB,-6.20,106.85),idr('srg','Serang, Banten',WIB,-6.12,106.15),
 idr('bdg','Bandung, Jawa Barat',WIB,-6.92,107.61),idr('smg','Semarang, Jawa Tengah',WIB,-6.97,110.42),idr('yog','Yogyakarta, DI Yogyakarta',WIB,-7.80,110.37),
 idr('ptk','Pontianak, Kalimantan Barat',WIB,-.03,109.33),idr('plk','Palangka Raya, Kalimantan Tengah',WIB,-2.21,113.92),
 idr('bjb','Banjarbaru, Kalimantan Selatan',WITA,-3.44,114.84),idr('smd','Samarinda, Kalimantan Timur',WITA,-.50,117.15),idr('tjs','Tanjung Selor, Kalimantan Utara',WITA,2.84,117.37),
 idr('dps','Denpasar, Bali',WITA,-8.65,115.22),idr('mtr','Mataram, Nusa Tenggara Barat',WITA,-8.58,116.12),idr('kpg','Kupang, Nusa Tenggara Timur',WITA,-10.18,123.61),
 idr('mks','Makassar, Sulawesi Selatan',WITA,-5.15,119.43),idr('mmj','Mamuju, Sulawesi Barat',WITA,-2.68,118.89),idr('kdi','Kendari, Sulawesi Tenggara',WITA,-3.97,122.51),
 idr('plu','Palu, Sulawesi Tengah',WITA,-.90,119.87),idr('gto','Gorontalo',WITA,.54,123.06),idr('mdo','Manado, Sulawesi Utara',WITA,1.47,124.84),
 idr('amb','Ambon, Maluku',WIT,-3.70,128.18),idr('sff','Sofifi, Maluku Utara',WIT,.74,127.56),idr('jpr','Jayapura, Papua',WIT,-2.53,140.72),
 idr('mkw','Manokwari, Papua Barat',WIT,-.86,134.06),idr('soq','Sorong, Papua Barat Daya',WIT,-.88,131.26),idr('mrk','Merauke, Papua Selatan',WIT,-8.49,140.40),
 idr('nbr','Nabire, Papua Tengah',WIT,-3.37,135.50),idr('wmn','Wamena, Papua Pegunungan',WIT,-4.10,138.95),
 ['tyo','Tokyo','jp','Asia/Tokyo',35.68,139.69],['osa','Osaka','jp','Asia/Tokyo',34.69,135.50],['spk','Sapporo','jp','Asia/Tokyo',43.06,141.35],
 ['pek','Beijing','cn','Asia/Shanghai',39.90,116.41],['sha','Shanghai','cn','Asia/Shanghai',31.23,121.47],['can','Guangzhou','cn','Asia/Shanghai',23.13,113.26],
 ['was','Washington, D.C.','us','America/New_York',38.91,-77.04],['nyc','New York','us','America/New_York',40.71,-74.01],['sfo','San Francisco','us','America/Los_Angeles',37.77,-122.42],
 ['par','Paris','eu','Europe/Paris',48.86,2.35],['rom','Roma','eu','Europe/Rome',41.90,12.50],['ams','Amsterdam','eu','Europe/Amsterdam',52.37,4.90],['lon','London','eu','Europe/London',51.51,-.13]
];

/* Jarak tanam acuan umum (cm): [id, nama ID, nama EN, pola, antarbaris, dalam baris, lorong] */
const PLANTS=[
 ['padi','Padi (tegel)','Rice (square)','square',25,25,0],['legowo','Padi jajar legowo 2:1','Rice 2:1 rows','legowo',25,12.5,50],['jagung','Jagung','Maize','square',70,20,0],['kedelai','Kedelai','Soybean','square',40,15,0],
 ['cabai','Cabai','Chilli','square',70,60,0],['tomat','Tomat','Tomato','square',70,50,0],['bawang','Bawang merah','Shallot','square',20,15,0],['kentang','Kentang','Potato','square',70,30,0],['singkong','Singkong','Cassava','square',100,100,0],
 ['kopiA','Kopi arabika','Arabica coffee','square',250,250,0],['kopiR','Kopi robusta','Robusta coffee','square',250,250,0],['kakao','Kakao','Cocoa','square',300,300,0],['sawit','Kelapa sawit','Oil palm','tri',900,900,0],['kelapa','Kelapa','Coconut','tri',900,900,0],
 ['karet','Karet','Rubber','square',600,300,0],['teh','Teh','Tea','square',120,75,0],['pisang','Pisang','Banana','square',300,300,0],['jeruk','Jeruk','Citrus','square',500,500,0],['apel','Apel','Apple','square',350,350,0],['mangga','Mangga','Mango','square',800,800,0],['durian','Durian','Durian','square',1000,1000,0]
];
/* Ternak: pakan dan hasil per ekor (acuan awal). mode 'end' = hasil saat panen, 'day' = hasil harian */
const L_=(id,n,en,feed,forage,days,mode,out)=>({id,n,en,feed,forage,days,mode,out});
const ANIMALS=[
 L_('broiler','Ayam pedaging','Broiler chicken',.09,0,35,'end',1.8),L_('petelur','Ayam petelur (telur)','Laying hen (eggs)',.115,0,30,'day',.048),L_('kampung','Ayam kampung','Village chicken',.07,0,75,'end',1),
 L_('bebek','Bebek pedaging','Meat duck',.12,0,60,'end',1.4),L_('puyuh','Puyuh (telur)','Quail (eggs)',.022,0,30,'day',.008),L_('kambing','Kambing','Goat',.4,3.5,90,'end',30),L_('domba','Domba','Sheep',.4,3.5,90,'end',30),
 L_('sapi','Sapi potong','Beef cattle',4,30,120,'end',400),L_('perah','Sapi perah (susu)','Dairy cow (milk)',6,35,30,'day',12),L_('kerbau','Kerbau','Buffalo',3,35,120,'end',400),L_('kelinci','Kelinci','Rabbit',.08,.3,90,'end',2.2)
];
/* Ikan dan tambak: padat tebar/m², tingkat hidup %, berat bibit g, berat panen g, FCR */
const F_=(id,n,en,density,survival,seedW,sizeG,fcr,seedPrice,price)=>({id,n,en,density,survival,seedW,sizeG,fcr,seedPrice,price});
const FISH=[F_('lele','Lele','Catfish',100,85,5,125,1.1,200,22000),F_('nila','Nila','Tilapia',20,80,10,250,1.5,300,28000),F_('gurame','Gurame','Gourami',5,80,50,500,1.8,2000,45000),F_('patin','Patin','Pangasius',15,85,10,600,1.6,400,18000),F_('mas','Ikan mas','Carp',10,80,10,250,1.6,400,28000)];
const PONDS=[F_('vaname','Udang vaname','Whiteleg shrimp',80,80,.02,15,1.4,60,65000),F_('windu','Udang windu','Tiger prawn',20,70,.02,30,1.7,70,95000),F_('bandeng','Bandeng','Milkfish',2,85,5,300,1.8,300,25000),F_('nilaT','Nila salin','Saline tilapia',10,80,10,300,1.5,300,26000),F_('kepiting','Kepiting bakau','Mud crab',1,60,50,250,3,3000,80000)];
const UNITS={g:.001,ons:.1,kg:1,ton:1000}; // dalam kilogram (1 ons = 100 g)
const AREAS={'m²':1,are:100,ha:10000};
/* ===== Latar berlapis: langit, benda langit, awan sesuai cuaca, situs, kota, sawah, jalan, pohon, angin ===== */
const Scene=(()=>{
const bg=document.getElementById('sky'),fx=document.getElementById('wind');
const c=bg.getContext('2d'),f=fx.getContext('2d');
const still=matchMedia('(prefers-reduced-motion: reduce)');
let W=0,H=0,D=1,u=1,theme='id',hour=12,wx='partly',south=true,gust=0,wt=0,last=0;
let layers=[],key='',clouds=[],cloudKey='',comets=[],nextComet=1,winds=[],planes=[],flash=0,cam=null,P;

// jam, langit atas, tengah, kaki, cahaya sekitar, kekuatan cahaya sekitar
const KEYS=[[0,'#050a24','#101a48','#26306a','#101a46',.72],[4.5,'#141a45','#3b2f6e','#8a5b8e','#252458',.62],
[6,'#5b6fc4','#e79ac0','#ffd09a','#c77a9a',.3],[8,'#3d95ea','#86ccf7','#e2f5ff','#ffffff',0],[12,'#1678de','#58b3f3','#c8ecff','#ffffff',0],
[15,'#3b86d8','#97c6ee','#ffe7c2','#ffd9a0',.08],[17,'#7a68b8','#f288a8','#ffbd80','#e8709a',.34],[18.3,'#2f2a70','#9a4f98','#ff8a7a','#6a3478',.48],
[19.5,'#0b1235','#232262','#55418a','#151d50',.66],[24,'#050a24','#101a48','#26306a','#101a46',.72]];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const css=(a,al=1)=>`rgba(${a[0]|0},${a[1]|0},${a[2]|0},${al})`;
function palette(h){
 let i=0;while(h>KEYS[i+1][0])i++;
 const a=KEYS[i],b=KEYS[i+1],t=(h-a[0])/(b[0]-a[0]),m=j=>mix(rgb(a[j]),rgb(b[j]),t);
 let top=m(1),mid=m(2),low=m(3);const grey={cloudy:.55,fog:.6,rain:.7,storm:.85,snow:.55}[wx]||0;
 if(grey){const g=night()>.5?[38,44,66]:wx==='storm'?[78,88,108]:[148,160,176];top=mix(top,g,grey);mid=mix(mid,g,grey);low=mix(low,g,grey*.7)}
 return {top,mid,low,amb:m(4),k:a[5]+(b[5]-a[5])*t};
}
// warna benda: dicampur cahaya sekitar dan kabut jarak
const tone=(hex,haze=0,shade=0)=>{let x=rgb(hex);if(shade>0)x=mix(x,[20,18,50],shade);else if(shade<0)x=mix(x,[255,250,235],-shade);
 x=mix(x,P.amb,P.k);return css(mix(x,P.low,haze))};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const night=()=>hour<5?1:hour<6.3?(6.3-hour)/1.3:hour<17.6?0:hour<19.4?(hour-17.6)/1.8:1;

/* ---- alat gambar (g = konteks aktif) ---- */
let g=c;
const box=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
const dot=(x,y,r,col)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=col;g.fill()};
const poly=(p,col)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=col;g.fill()};
const line=(p,col,w)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=col;g.lineWidth=w;g.stroke()};
const vgrad=(y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
const dome=(x,y,r,col)=>{g.beginPath();g.arc(x,y,r,Math.PI,0);g.closePath();g.fillStyle=col;g.fill()};
function ridge(base,amp,freq,seed,col){
 const p=[[-80,H+80]];for(let x=-80;x<=W+80;x+=10)p.push([x,base-amp*(.55*Math.sin(x*freq+seed)+.3*Math.sin(x*freq*2.7+seed*3)+.1*Math.sin(x*freq*7+seed)+.5)]);
 p.push([W+80,H+80]);poly(p,col);
}
function windows(x,y,w,h,seed,style){
 const n=night(),on=(i,j)=>n>.3&&rnd(seed+i*13+j*7)>.42,col=(i,j)=>on(i,j)?(rnd(i+j+seed)>.8?`rgba(160,225,255,${n})`:`rgba(255,212,125,${n})`):'rgba(255,255,255,.34)';
 if(style===1){for(let j=0,py=y+7*u;py<y+h-7*u;py+=9*u,j++)box(x+3*u,py,w-6*u,3*u,col(0,j))}
 else if(style===2){for(let i=0,px=x+5*u;px<x+w-6*u;px+=9*u,i++)box(px,y+8*u,3*u,h-14*u,col(i,0))}
 else if(style===3){for(let j=0,py=y+12*u;py<y+h-10*u;py+=16*u,j++)for(let i=0,px=x+8*u;px<x+w-6*u;px+=13*u,i++){dome(px,py,3*u,col(i,j));box(px-3*u,py,6*u,5*u,col(i,j))}}
 else for(let i=0,px=x+5*u;px<x+w-7*u;px+=10*u,i++)for(let j=0,py=y+7*u;py<y+h-8*u;py+=12*u,j++)box(px,py,5*u,6*u,col(i,j));
}
const HUES={id:['#f6c8a8','#8fd0c4','#f2a5b5','#fff0cf','#a9c4ef','#d6b6e8','#f7d774'],us:['#ffb3c6','#9fe0d8','#c9b4f4','#ffe3b0','#8fbdf0','#ff9e8a','#f4f0ff'],
 eu:['#e8c39a','#d98f7a','#f1e0bd','#b9a7b8','#a8bfa0','#e5ad73','#cdd3de'],cn:['#f3e3cc','#e8c8a8','#f7efe2','#d9b8a0'],jp:['#f7e9e4']};
// satu gedung dengan bentuk bervariasi, gradasi, dan sisi bayangan
function building(x,base,w,h,seed,haze,shape){
 const hue=HUES[theme][Math.floor(rnd(seed*3)*HUES[theme].length)],y=base-h;
 const face=vgrad(y,base,tone(hue,haze,-.18),tone(hue,haze,.28)),side=tone(hue,haze,.38),trim=tone(hue,haze,-.35);
 const body=(bx,by,bw,bh)=>{box(bx,by,bw,bh,face);box(bx+bw*.78,by,bw*.22,bh,side);box(bx,by,bw,2*u,trim)};
 const win=(bx,by,bw,bh)=>{if(haze<.55)windows(bx,by,bw,bh,seed,Math.floor(rnd(seed+5)*3))};
 if(shape===0){body(x,y,w,h);win(x,y,w*.8,h);box(x+w*.2,y-6*u,w*.25,6*u,side);line([[x+w*.65,y],[x+w*.65,y-16*u]],side,1.5*u)}
 else if(shape===1){let cw=w,cx=x,cy=base;[.55,.28,.17].forEach(r=>{const ch=h*r;body(cx,cy-ch,cw,ch);win(cx,cy-ch,cw*.8,ch);cy-=ch;cx+=cw*.14;cw*=.72});box(x+w*.48,cy-22*u,2*u,22*u,trim)}
 else if(shape===2){g.beginPath();g.moveTo(x,base);g.lineTo(x,y+w/2);g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.lineTo(x+w,base);g.fillStyle=face;g.fill();win(x+2,y+w*.4,w-4,h-w*.4)}
 else if(shape===3){poly([[x,base],[x,y+24*u],[x+w,y],[x+w,base]],face);box(x+w*.78,y+8*u,w*.22,h-8*u,side);win(x,y+26*u,w*.8,h-26*u);line([[x,y+24*u],[x+w,y]],trim,2*u)}
 else if(shape===4){body(x,y+h*.35,w,h*.65);poly([[x-4*u,y+h*.35],[x+w/2,y+h*.35-24*u],[x+w+4*u,y+h*.35]],tone('#b5564a',haze));win(x,y+h*.35,w*.8,h*.65)}
 else if(shape===5){body(x,y+22*u,w,h-22*u);dome(x+w/2,y+22*u,w*.32,tone('#4fa59a',haze));box(x+w/2-1,y+22*u-w*.32-12*u,2*u,12*u,trim);win(x,y+22*u,w*.8,h-22*u)}
 else{for(let k=0;k<Math.floor(h/(14*u));k++){const by=base-(k+1)*14*u;body(x-(k%2)*3*u,by,w,12*u);box(x+4*u,by+4*u,w*.65,5*u,night()>.3&&rnd(seed+k)>.4?'rgba(255,212,125,.9)':'rgba(255,255,255,.35)')}}
}
function skyline(base,seed,haze,minH,maxH,gap,shapes){
 for(let i=0,x=-60;x<W+60;i++){const s=seed+i*7,w=(28+rnd(s)*38)*u,h=(minH+rnd(s+1)*(maxH-minH))*u;
  building(x,base,w,h,s,haze,shapes[Math.floor(rnd(s+2)*shapes.length)]);x+=w+rnd(s+4)*gap*u}
}

/* ---- gunung dan situs bersejarah (skala k) ---- */
function mountain(cx,base,w,h,col,snow){
 const m=()=>{g.beginPath();g.moveTo(cx-w,base);g.quadraticCurveTo(cx-w*.36,base-h*.35,cx-w*.11,base-h);g.lineTo(cx-w*.04,base-h*.97);g.lineTo(cx+w*.03,base-h);g.lineTo(cx+w*.11,base-h);g.quadraticCurveTo(cx+w*.36,base-h*.35,cx+w,base)};
 m();g.fillStyle=vgrad(base-h,base,col,tone('#7f8fc0',.55));g.fill();
 if(snow){g.save();m();g.clip();poly([[cx-w,base-h-20],[cx+w,base-h-20],[cx+w,base-h*.68],[cx+w*.2,base-h*.74],[cx+w*.12,base-h*.55],[cx+w*.05,base-h*.72],[cx-w*.03,base-h*.58],[cx-w*.1,base-h*.73],[cx-w*.19,base-h*.62],[cx-w*.25,base-h*.7],[cx-w,base-h*.66]],tone('#ffffff',.08));g.restore()}
}
function karst(base){
 for(let layer=0;layer<2;layer++)for(let i=0;i<9;i++){const s=i+layer*31,x=i*W/8+rnd(s)*60-20,w=(26+rnd(s+1)*34)*u,h=H*(.14+rnd(s+2)*.2)*(layer?.75:1),col=tone(layer?'#3f7f74':'#7295b8',layer?.25:.45);
  g.beginPath();g.moveTo(x-w,base);g.bezierCurveTo(x-w*.5,base-h*.3,x-w*.65,base-h,x,base-h);g.bezierCurveTo(x+w*.55,base-h*1.02,x+w*.35,base-h*.4,x+w,base);g.fillStyle=vgrad(base-h,base,col,tone('#b7d3d6',.6));g.fill()}
}
function greatWall(base){
 const y=x=>base-H*.07-Math.sin(x*.008+1)*H*.045-Math.sin(x*.021)*H*.018;
 ridge(base,H*.06,.008,1,tone('#4d8a62',.22));
 const top=[];for(let x=-20;x<=W+20;x+=8)top.push([x,y(x)]);
 poly([...top,...top.slice().reverse().map(([x,v])=>[x,v+17*u])],tone('#c9a47c',.12));
 for(let x=-20;x<W+20;x+=9*u)box(x,y(x)-5*u,5*u,6*u,tone('#d9b68c',.1));
 line(top.map(([x,v])=>[x,v+9*u]),tone('#8f6f55',.15),1.5*u);
 for(let x=W*.08;x<W;x+=Math.max(150,W/5)){const v=y(x);box(x-17*u,v-34*u,34*u,48*u,tone('#d4b087',.08));box(x+7*u,v-34*u,10*u,48*u,tone('#a98763',.1));
  for(let i=-2;i<2;i++)box(x+i*10*u+1,v-41*u,6*u,8*u,tone('#d4b087',.08));dome(x-5*u,v-14*u,5*u,tone('#4a3328'));box(x-10*u,v-14*u,10*u,12*u,tone('#4a3328'))}
}
function pagoda(x,base,k){let w=46*k,y=base;for(let i=0;i<5;i++){box(x-w/2,y-17*k,w,17*k,tone('#f0dfc4',.1));box(x-4*k,y-13*k,8*k,13*k,night()>.3?'#ffcb70':tone('#8f2f33'));
 g.beginPath();g.moveTo(x-w*.85,y-20*k);g.quadraticCurveTo(x,y-9*k,x+w*.85,y-20*k);g.quadraticCurveTo(x+w*.3,y-23*k,x,y-30*k);g.quadraticCurveTo(x-w*.3,y-23*k,x-w*.85,y-20*k);g.fillStyle=tone('#a9393a',.05);g.fill();y-=24*k;w*=.83}box(x-1.5*k,y-18*k,3*k,16*k,tone('#e0b050'))}
function cathedral(x,base,k){
 const s=tone('#d8c4a8',.12),d=tone('#9c8470',.12),r=tone('#5d6a86',.12),gl=night()>.3?'#ffcf70':tone('#4a4f78');
 poly([[x-52*k,base-72*k],[x,base-118*k],[x+52*k,base-72*k]],r);box(x-52*k,base-74*k,104*k,74*k,s);
 [-70,42].forEach(o=>{box(x+o*k,base-135*k,28*k,135*k,s);box(x+(o+20)*k,base-135*k,8*k,135*k,d);poly([[x+(o-2)*k,base-135*k],[x+(o+14)*k,base-195*k],[x+(o+30)*k,base-135*k]],r);
  [0,1,2].forEach(j=>{dome(x+(o+14)*k,base-(112-j*34)*k,5*k,gl);box(x+(o+9)*k,base-(112-j*34)*k,10*k,14*k,gl)})});
 dot(x,base-58*k,15*k,gl);for(let a=0;a<8;a++)line([[x,base-58*k],[x+Math.cos(a*.785)*15*k,base-58*k+Math.sin(a*.785)*15*k]],s,1.2*k);
 [-26,0,26].forEach(o=>{dome(x+o*k,base-18*k,9*k,d);box(x+(o-9)*k,base-18*k,18*k,18*k,d)});
}
function colosseum(x,base,k){
 poly([[x-75*k,base],[x-75*k,base-66*k],[x+15*k,base-70*k],[x+22*k,base-52*k],[x+45*k,base-50*k],[x+52*k,base-30*k],[x+75*k,base-28*k],[x+75*k,base]],vgrad(base-70*k,base,tone('#e6c89a',.08),tone('#b08a66',.1)));
 for(let row=0;row<3;row++)for(let i=0;i<10;i++){const px=x+(-66+i*14)*k,py=base-(row*20+13)*k;if(px>x+(row===2?10:row===1?38:70)*k)continue;dome(px,py,4.5*k,tone('#5a4036'));box(px-4.5*k,py,9*k,9*k,tone('#5a4036'))}
}
function eiffel(x,base,k){const col=tone('#6e5a58',.25);
 g.beginPath();g.moveTo(x-42*k,base);g.quadraticCurveTo(x-10*k,base-60*k,x-4*k,base-170*k);g.lineTo(x+4*k,base-170*k);g.quadraticCurveTo(x+10*k,base-60*k,x+42*k,base);g.lineTo(x+24*k,base);g.quadraticCurveTo(x,base-48*k,x-24*k,base);g.fillStyle=col;g.fill();
 box(x-25*k,base-52*k,50*k,5*k,col);box(x-13*k,base-98*k,26*k,4*k,col);box(x-1*k,base-190*k,2*k,22*k,col)}
function windmill(x,base,k){poly([[x-17*k,base],[x-10*k,base-52*k],[x+10*k,base-52*k],[x+17*k,base]],tone('#d9a27a',.1));dome(x,base-52*k,11*k,tone('#7a4a40'));
 for(let a=.6;a<7;a+=1.571)poly([[x,base-54*k],[x+Math.cos(a)*40*k,base-54*k+Math.sin(a)*40*k],[x+Math.cos(a+.3)*38*k,base-54*k+Math.sin(a+.3)*38*k]],tone('#fff3e0',.1))}
function liberty(x,base,k){const gr=tone('#79c2ad',.08),gd=tone('#4e9283',.08),stone=tone('#d6c3a6',.1);
 box(x-30*k,base-20*k,60*k,20*k,stone);box(x-20*k,base-62*k,40*k,44*k,stone);box(x+8*k,base-62*k,12*k,44*k,tone('#a8957c',.1));
 poly([[x-17*k,base-62*k],[x-9*k,base-118*k],[x+8*k,base-118*k],[x+18*k,base-62*k]],gr);poly([[x+2*k,base-118*k],[x+8*k,base-118*k],[x+18*k,base-62*k],[x+7*k,base-62*k]],gd);
 dot(x,base-126*k,8*k,gr);for(let a=-2.7;a<=-.4;a+=.38)line([[x+Math.cos(a)*7*k,base-126*k+Math.sin(a)*7*k],[x+Math.cos(a)*17*k,base-126*k+Math.sin(a)*17*k]],gr,2*k);
 line([[x+6*k,base-112*k],[x+23*k,base-148*k]],gr,6*k);box(x+19*k,base-156*k,9*k,7*k,gd);dot(x+23.5*k,base-162*k,6*k,night()>.3?'#ffd35c':tone('#f5b740'));poly([[x-13*k,base-100*k],[x-23*k,base-96*k],[x-12*k,base-82*k]],gd)}
function capitol(x,base,k){const w=tone('#f3eee6',.12),d=tone('#b9b2c4',.12);box(x-80*k,base-34*k,160*k,34*k,w);for(let i=-74;i<76;i+=11)box(x+i*k,base-27*k,3*k,27*k,d);
 box(x-30*k,base-56*k,60*k,22*k,w);for(let i=-26;i<28;i+=9)box(x+i*k,base-53*k,3*k,16*k,d);dome(x,base-56*k,27*k,w);box(x-5*k,base-94*k,10*k,13*k,w);box(x-1*k,base-108*k,2*k,14*k,d)}
function obelisk(x,base,k){poly([[x-10*k,base],[x-6*k,base-180*k],[x,base-195*k],[x+6*k,base-180*k],[x+10*k,base]],tone('#eae2d2',.22));poly([[x,base-195*k],[x+6*k,base-180*k],[x+10*k,base],[x,base]],tone('#b8acb0',.22))}
function goldenGate(x,base,k){const r=tone('#d8533f',.18);[-80,80].forEach(o=>{box(x+(o-8)*k,base-120*k,5*k,120*k,r);box(x+(o+4)*k,base-120*k,5*k,120*k,r);[118,92,64].forEach(v=>box(x+(o-8)*k,base-v*k,17*k,5*k,r))});
 box(x-140*k,base-38*k,280*k,6*k,r);g.beginPath();g.moveTo(x-140*k,base-40*k);g.quadraticCurveTo(x-105*k,base-55*k,x-80*k,base-118*k);g.quadraticCurveTo(x,base-5*k,x+80*k,base-118*k);g.quadraticCurveTo(x+105*k,base-55*k,x+140*k,base-40*k);g.strokeStyle=r;g.lineWidth=2.5*k;g.stroke();
 for(let i=-66;i<70;i+=13){const t=(i+80)/160,cy=base-(118*((1-t)**2+t*t)+2*t*(1-t)*5)*k;line([[x+i*k,cy],[x+i*k,base-36*k]],r,k)}}
function monas(x,base,k){const w=tone('#efe8dc',.2);poly([[x-30*k,base],[x-22*k,base-20*k],[x+22*k,base-20*k],[x+30*k,base]],w);poly([[x-9*k,base-20*k],[x-4*k,base-150*k],[x+4*k,base-150*k],[x+9*k,base-20*k]],w);box(x-12*k,base-157*k,24*k,7*k,w);
 poly([[x-7*k,base-157*k],[x-5*k,base-172*k],[x,base-180*k],[x+6*k,base-170*k],[x+7*k,base-157*k]],night()>.3?'#ffd35c':tone('#f0b93a'))}
function candi(x,base,k){const s=tone('#8d8494',.15),s2=tone('#6d6478',.15);const bell=(bx,by,r)=>{dome(bx,by,r,s);box(bx-1*k,by-r-9*k,2*k,9*k,s2);box(bx-r,by-2*k,r*2,3*k,s2)};
 [[75,16],[56,16],[38,16]].forEach(([w,h],i)=>{const y=base-i*h*k;box(x-w*k,y-h*k,w*2*k,h*k,i%2?s2:s);for(let q=-w+9;q<w-5;q+=19)bell(x+q*k,y-h*k,6*k)});bell(x,base-48*k,23*k)}

function trunkLine(x,base,top,col,w,bend){g.beginPath();g.moveTo(x,base);g.quadraticCurveTo(x+bend*.3,base-top*.55,x+bend,base-top);g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.stroke()}

/* ---- sawah dan komoditas ---- */
const CROPS={id:['paddy','palm','paddy'],jp:['paddy','paddy','paddy'],cn:['paddy','tea','paddy'],us:['corn','wheat','corn'],eu:['wheat','vine','sun']};
function fields(top,bottom){
 const list=CROPS[theme],n=list.length,span=W+200;
 for(let i=0;i<n;i++){
  const crop=list[i],x0=-100+i*span/n,x1=x0+span/n,k0=(x0-W/2)*.45,k1=(x1-W/2)*.45;
  const col={paddy:['#bfe36a','#4f9f45'],palm:['#6fae4c','#2f6b39'],tea:['#7fbf62','#2f7348'],corn:['#c8d45a','#6d8b32'],wheat:['#ffe08a','#d49a38'],vine:['#b0a35a','#7a5a3c'],sun:['#c9c25a','#6f8a34']}[crop];
  poly([[x0,top],[x1,top],[x1+k1,bottom],[x0+k0,bottom]],vgrad(top,bottom,tone(col[0],.22),tone(col[1])));
  if(crop==='paddy'){for(let t=.18;t<1;t+=.22){const y=top+(bottom-top)*t*t+3*u;line([[x0+k0*t*t,y],[x1+k1*t*t,y]],tone('#a6e4f0',.1),2.2*u+t*2*u)}}
  for(let r=1;r<8;r++){const t=r/8,y=top+(bottom-top)*t*t*.98+2,f=t*t,sz=(1.5+t*7)*u,step=sz*2.2;
   for(let x=x0+k0*f+sz;x<x1+k1*f-sz;x+=step){
    if(crop==='paddy'){line([[x-sz*.5,y-sz],[x,y],[x+sz*.5,y-sz]],tone('#2f7d36',0,.05),1.2*u);if(t>.55)dot(x+sz*.4,y-sz,1.3*u,tone('#f5d65a'))}
    else if(crop==='tea')dome(x,y,sz,tone(r%2?'#3f8f4a':'#57a954'));
    else if(crop==='corn'){line([[x,y],[x,y-sz*2]],tone('#4d7a2a'),1.4*u);line([[x-sz,y-sz*1.5],[x,y-sz],[x+sz,y-sz*1.7]],tone('#7fab3a'),1.4*u);dot(x,y-sz*2,sz*.28,tone('#ffd24a'))}
    else if(crop==='wheat'){line([[x,y],[x+sz*.3,y-sz*1.3]],tone('#b9842c'),u);dot(x+sz*.3,y-sz*1.4,sz*.26,tone('#ffdc7a'))}
    else if(crop==='vine'){line([[x,y],[x,y-sz]],tone('#6b4a30'),1.5*u);dot(x,y-sz,sz*.55,tone('#5f8f3f'));dot(x+sz*.2,y-sz*.7,sz*.22,tone('#6e3f86'))}
    else if(crop==='sun'){line([[x,y],[x,y-sz*1.5]],tone('#4d7a2a'),u);dot(x,y-sz*1.6,sz*.55,tone('#ffcc2e'));dot(x,y-sz*1.6,sz*.22,tone('#6b4320'))}
    else{const h=sz*2.6;line([[x,y],[x,y-h]],tone('#6b4a30'),sz*.35);for(let a=0;a<6;a++){const an=-Math.PI+a*.63;g.beginPath();g.moveTo(x,y-h);g.quadraticCurveTo(x+Math.cos(an)*sz,y-h-sz,x+Math.cos(an)*sz*1.7,y-h+sz*.2+Math.sin(an)*sz*.5);g.strokeStyle=tone('#2f7a3c');g.lineWidth=sz*.3;g.stroke()}x+=sz*1.6}
   }}
  line([[x0,top],[x0+k0,bottom]],tone('#8a6a45'),3*u);
 }
}

/* ---- susun lapisan (digambar sekali, lalu digeser untuk efek kedalaman) ---- */
const horizon=()=>H*.74;
function paint(i){
 const b=horizon(),k=u*(W<600?.72:1);
 if(i===0){ // pegunungan jauh
  if(theme==='jp'){ridge(b,H*.07,.004,3,tone('#8f9fd0',.5));mountain(W*.52,b+10,Math.min(W*.55,620*u),H*.46,tone('#6a6fb8',.18),true)}
  else if(theme==='cn')karst(b+8);
  else{ridge(b,H*.17,.0042,theme==='eu'?8:theme==='us'?5:2,tone(theme==='us'?'#a883b8':'#6f8ec0',.5));
   if(theme==='id')mountain(W*.26,b,Math.min(W*.4,430*u),H*.36,tone('#566ca8',.3),false);
   ridge(b+6,H*.09,.007,6,tone(theme==='eu'?'#6f9a78':'#5f8f9a',.38))}
 }else if(i===1){ // situs bersejarah dan kota jauh
  if(theme==='cn'){greatWall(b+12)}
  else if(theme==='jp'){ridge(b+14,H*.05,.009,2,tone('#7fae8a',.25))}
  else{skyline(b+4,theme.charCodeAt(0),.44,50,theme==='eu'?95:170,6,theme==='eu'?[4,5,0]:[0,1,2,3]);
   if(theme==='id'){monas(W*.7,b+8,k);candi(W*.9,b+10,k*.9);candi(W*.07,b+10,k*.7)}
   if(theme==='us'){goldenGate(W*.2,b+10,k);obelisk(W*.62,b+8,k);capitol(W*.46,b+10,k*.85);liberty(W*.84,b+10,k*1.05)}
   if(theme==='eu'){eiffel(W*.9,b+8,k);cathedral(W*.52,b+8,k);colosseum(W*.17,b+12,k);windmill(W*.73,b+10,k)}}
 }else if(i===2){ // kota dekat
  ridge(b+34*u,H*.025,.008,9,tone('#4f9460',.08));
  if(theme==='cn'){for(let n=0,x=20;x<W;n++){if(n%5===2){pagoda(x+20*u,b+30*u,u*.9);x+=100*u}else{const w=(34+rnd(n)*26)*u,h=(20+rnd(n+2)*20)*u;building(x,b+30*u,w,h,n,.05,4);x+=w+(24+rnd(n+8)*50)*u}}}
  else if(theme!=='jp'){for(let n=0,x=-20;x<W;n++){const w=(36+rnd(n+90)*40)*u;
    if(theme==='us'||rnd(n+91)>.3){const sh=theme==='eu'?[4,5,4]:theme==='us'?[0,1,2,6]:[0,4,6,5,1];building(x,b+30*u,w,(36+rnd(n+92)*(theme==='eu'?50:80))*u*(rnd(n+93)>.82?1.6:1),n+200,0,sh[Math.floor(rnd(n+94)*sh.length)])}
    x+=w+(8+rnd(n+95)*60)*u}}
 }else{ // sawah dan jalan
  fields(b+30*u,H*.93);
  box(-100,H*.925,W+200,H*.09,vgrad(H*.925,H,tone('#5b6074'),tone('#2f3246')));box(-100,H*.925,W+200,3*u,tone('#d8c7a8'));
  for(let x=-80;x<W+80;x+=56*u)box(x,H*.962,28*u,3*u,tone('#fff0b8'));
 }
}
function build(){
 P=palette(hour);
 for(let i=0;i<4;i++){const cv=layers[i]||(layers[i]=document.createElement('canvas'));cv.width=(W+160)*D;cv.height=(H+80)*D;
  g=cv.getContext('2d');g.setTransform(D,0,0,D,80*D,0);g.clearRect(-80,0,W+160,H+80);paint(i)}
 g=c;
}

/* ---- awan ---- */
function sprite(type,seed,dark){
 const s=document.createElement('canvas'),big=type==='cb';s.width=big?520:420;s.height=big?460:type==='stratus'?120:type==='cirrus'?140:230;const x=s.getContext('2d');
 const puff=(px,py,r,a=1)=>{const q=x.createRadialGradient(px-r*.25,py-r*.4,r*.1,px,py,r);const hi=dark?[168,176,196]:[255,255,255],lo=dark?[82,90,116]:[214,226,246];
  q.addColorStop(0,css(hi,a));q.addColorStop(.65,css(mix(hi,lo,.6),a*.92));q.addColorStop(1,css(lo,0));x.fillStyle=q;x.beginPath();x.arc(px,py,r,0,7);x.fill()};
 const R=n=>rnd(seed*17+n);
 if(type==='cumulus'){for(let i=0;i<34;i++){const t=R(i),r=24+R(i+50)*38*Math.sin(Math.PI*(.12+t*.76));puff(50+t*320,170-R(i+99)*95*Math.sin(Math.PI*t),r)}x.clearRect(0,200,420,30)}
 else if(type==='cb'){ // kumulonimbus: menara tinggi, puncak landasan, dasar gelap
  for(let i=0;i<70;i++){const t=R(i),y=400-t*270;puff(260+(R(i+90)-.5)*(250-t*120),y,34+R(i+40)*38)}
  for(let i=0;i<40;i++)puff(60+R(i+200)*400,105+(R(i+240)-.5)*40,30+R(i+260)*30,.9);
  const q=x.createLinearGradient(0,260,0,440);q.addColorStop(0,'rgba(30,36,64,0)');q.addColorStop(1,'rgba(30,36,64,.82)');x.globalCompositeOperation='source-atop';x.fillStyle=q;x.fillRect(0,0,520,460)}
 else if(type==='alto'){for(let i=0;i<55;i++){const px=30+R(i)*360,py=45+R(i+60)*105+Math.sin(px*.03)*16;x.save();x.translate(px,py);x.scale(1.7,1);puff(0,0,6+R(i+30)*12,.62);x.restore()}}
 else if(type==='cirrus'){x.lineCap='round';for(let i=0;i<26;i++){x.strokeStyle=`rgba(255,255,255,${.12+R(i)*.3})`;x.lineWidth=1+R(i+7)*4;const px=R(i+1)*200,py=30+R(i+2)*90;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+90,py-26,px+120+R(i+3)*90,py-20-R(i+4)*20);x.stroke()}}
 else{for(let i=0;i<40;i++){x.save();x.translate(30+R(i)*360,60+(R(i+5)-.5)*40);x.scale(2.4,1);puff(0,0,18+R(i+8)*20,.75);x.restore()}}
 return s;
}
const SKY={clear:[['cirrus',3],['cumulus',1]],partly:[['cirrus',2],['alto',2],['cumulus',5]],cloudy:[['stratus',5],['alto',3],['cumulus',5]],fog:[['stratus',9]],
 rain:[['stratus',6],['cumulus',5],['cb',1]],storm:[['cb',3],['stratus',5],['cumulus',3]],snow:[['stratus',7],['cumulus',3]]};
function makeClouds(){
 const dark=wx==='storm'||wx==='rain';clouds=[];let n=0;
 SKY[wx].forEach(([type,count])=>{for(let i=0;i<count;i++,n++)clouds.push({type,img:sprite(type,n+1,dark||(wx==='cloudy'&&type==='stratus')),
  x:(i+rnd(n)*.8)/count*(W+500)-250,y:type==='cb'?H*(.13+rnd(n+3)*.1):type==='cirrus'?H*(.02+rnd(n+4)*.12):H*(.05+rnd(n+5)*.3),
  s:(type==='cb'?1+rnd(n+6)*.35:.4+rnd(n+6)*.65)*u,v:type==='cirrus'?3:5+rnd(n+7)*9})});
}

/* ---- benda langit ---- */
const phase=()=>{const d=(Date.now()-Date.UTC(2000,0,6,18,14))/864e5;return((d/29.530588853)%1+1)%1};
const light=()=>(1-Math.cos(2*Math.PI*phase()))/2;
function moon(n){
 const p=phase(),ha=((hour-12-p*24)%24+36)%24-12; // sudut jam: bulan di atas ufuk bila |ha| < 6
 if(Math.abs(ha)>6.2)return;
 const x=W*(.5+ha/14),y=H*.62-Math.cos(ha/12.4*Math.PI)*H*.46,r=24*u,al=(.3+.7*n)*(wx==='storm'||wx==='rain'?.35:1);
 c.save();c.globalAlpha=al;
 const gl=c.createRadialGradient(x,y,r,x,y,r*4);gl.addColorStop(0,`rgba(215,228,255,${.35*light()*n})`);gl.addColorStop(1,'rgba(215,228,255,0)');dot(x,y,r*4,gl);
 c.translate(x,y);if(south)c.scale(-1,1);
 dot(0,0,r,`rgba(90,100,140,${.35*n})`);
 const e=Math.cos(2*Math.PI*p),wax=p<.5;if(!wax)c.scale(-1,1);
 c.beginPath();c.arc(0,0,r,-Math.PI/2,Math.PI/2);c.ellipse(0,0,Math.abs(e)*r,r,0,Math.PI/2,-Math.PI/2,e>0);c.closePath();c.fillStyle='#f6f3dc';c.fill();
 c.clip();[[.35,-.35,.2],[.55,.25,.15],[0,.45,.17],[-.35,-.1,.22],[.15,.05,.1]].forEach(([a,b,s])=>dot(a*r,b*r,s*r,'rgba(150,146,130,.35)'));
 c.restore();
}
const PLANETS=[[.13,.2,3.6,'#fff6c8'],[.78,.12,3,'#ff9a76'],[.66,.3,3.4,'#ffe2b0'],[.3,.08,2.8,'#ffd98a'],[.9,.34,2.4,'#9fd8ff']];
function sky(dt){
 const n=night(),dim=['cloudy','rain','storm','fog','snow'].includes(wx)?.25:1;
 box(0,0,W,H,vgrad(0,H*.8,css(P.top),css(P.low)));
 const q=c.createLinearGradient(0,0,0,H*.75);q.addColorStop(0,css(P.top));q.addColorStop(.55,css(P.mid));q.addColorStop(1,css(P.low));box(0,0,W,H,q);
 if(n>0){
  for(let i=0;i<190;i++){const a=n*dim*(.4+.6*Math.abs(Math.sin(wt*(.4+rnd(i)*1.6)+i)));dot(rnd(i+1)*W,rnd(i+2)*H*.66,.4+rnd(i+3)*1.2,`rgba(255,250,235,${a})`)}
  PLANETS.forEach(([px,py,r,col],i)=>{const x=px*W,y=py*H,a=n*dim;c.globalAlpha=a;const gl=c.createRadialGradient(x,y,0,x,y,r*6);gl.addColorStop(0,col);gl.addColorStop(.25,col+'66');gl.addColorStop(1,col+'00');dot(x,y,r*6,gl);dot(x,y,r*u,col);
   const s=r*(4+Math.sin(wt*2+i))*u;line([[x-s,y],[x+s,y]],col+'88',.8);line([[x,y-s],[x,y+s]],col+'88',.8);
   if(i===3){c.beginPath();c.ellipse(x,y,r*2.4,r*.8,-.4,0,7);c.strokeStyle=col;c.lineWidth=1.2;c.stroke()}c.globalAlpha=1});
  nextComet-=dt;
  if(n>.7&&dim===1&&nextComet<0&&!still.matches){comets.push({x:W*(.25+Math.random()*.85),y:H*(.02+Math.random()*.25),v:260+Math.random()*240,life:1});nextComet=1.5+Math.random()*3.5}
  comets=comets.filter(m=>m.life>0);comets.forEach(m=>{m.x-=m.v*dt;m.y+=m.v*dt*.42;m.life-=dt*.55;const t=c.createLinearGradient(m.x,m.y,m.x+130,m.y-55);t.addColorStop(0,`rgba(255,255,255,${m.life*n})`);t.addColorStop(1,'rgba(130,190,255,0)');line([[m.x,m.y],[m.x+130,m.y-55]],t,2.4);dot(m.x,m.y,2.4,`rgba(255,255,255,${m.life*n})`)});
 }
 if(hour>5.6&&hour<18.4){
  const t=(hour-5.6)/12.8,x=W*(.08+.84*t),y=H*.68-Math.sin(Math.PI*t)*H*.54,low=1-Math.sin(Math.PI*t),r=(24+low*22)*u;
  c.globalAlpha=dim<1?.3:1;const col=low>.6?'#ffd0a0':low>.35?'#ffd978':'#fff6c0';
  const gl=c.createRadialGradient(x,y,r*.5,x,y,r*6);gl.addColorStop(0,low>.5?'rgba(255,160,110,.75)':'rgba(255,245,180,.6)');gl.addColorStop(1,'rgba(255,200,140,0)');dot(x,y,r*6,gl);dot(x,y,r,col);c.globalAlpha=1;
 }
 moon(n);
}
function drawClouds(dt){
 const n=night(),span=W+600;
 clouds.forEach(o=>{if(!still.matches)o.x+=o.v*dt*(1+gust*14);if(o.x>W+150)o.x-=span;
  c.globalAlpha=(1-n*.68)*(o.type==='fog'?.7:.95);c.drawImage(o.img,o.x,o.y-(cam?cam.lift*60:0),o.img.width*o.s,o.img.height*o.s)});
 c.globalAlpha=1;
 if(P.k>.2){c.globalCompositeOperation='source-atop';c.globalCompositeOperation='source-over'}
 if(wx==='storm'){flash-=dt;if(flash<-3-Math.random()*5&&!still.matches)flash=.22;
  if(flash>0){const cb=clouds.find(o=>o.type==='cb'&&o.x>0&&o.x<W-100);if(cb){let x=cb.x+260*cb.s,y=cb.y+360*cb.s;const p=[[x,y]];for(let i=0;i<7;i++){x+=(Math.random()-.5)*40;y+=H*.045;p.push([x,y])}line(p,'#fff8d0',2.5)}box(0,0,W,H,`rgba(220,225,255,${flash*.9})`)}}
}
function plane(dt){
 if(night()>.5||wx==='storm'||wx==='rain'||still.matches)return;
 if(!planes.length)planes=[{x:W*.22,y:H*.3,v:46,s:1},{x:-W*.7,y:H*.1,v:30,s:.65}];
 planes.forEach(p=>{p.x+=p.v*dt*(W<600?.7:1);if(p.x>W+520){p.x=-200-Math.random()*400;p.y=H*(.07+Math.random()*.28)}
  const s=p.s*u,y=p.y-(p.x/W)*H*.05,dy=H*.05/W;
  [-3,3].forEach(o=>{const len=420*s,t=c.createLinearGradient(p.x-len,0,p.x,0);t.addColorStop(0,'rgba(255,255,255,0)');t.addColorStop(1,'rgba(255,255,255,.92)');
   line([[p.x-len,y+len*dy+o*s*2.2],[p.x-22*s,y+22*s*dy+o*s]],t,3*s)});
  c.save();c.translate(p.x,y);c.rotate(-Math.atan(dy));c.scale(s,s);
  poly([[-4,0],[-14,13],[-8,13],[8,1]],'#b9c6dd');poly([[-24,0],[-18,-4],[14,-4],[26,0],[14,4],[-18,4]],'#fbfdff');poly([[-22,-3],[-29,-14],[-23,-14],[-13,-3]],'#e4574f');poly([[-2,1],[-12,-9],[-7,-9],[10,0]],'#dbe4f2');
  for(let i=-12;i<12;i+=5)box(i,-1.5,2,2,'#4a6a99');c.restore()});
}
/* ---- pohon dan lampu jalan (hidup, bergerak tertiup angin) ---- */
function tree(x,y,s,i){
 const w=still.matches?0:Math.sin(wt*1.7+x*.015)*(.05+gust*.1)+gust*.34;g=c;
 const palm=theme==='id'||(theme==='us'&&i%3!==2),sak=theme==='jp';
 const th=s*(palm?118:sak?62:56),bend=w*th*.55+(palm?(i%2?10:-8)*s:0);
 trunkLine(x,y,th,tone(sak?'#5a3b3f':'#6b4636'),s*(palm?7:8),bend);
 c.save();c.translate(x+bend,y-th);c.rotate(w*.6);
 if(palm){for(let a=0;a<9;a++){const an=-Math.PI*1.12+a*Math.PI*1.24/8,len=s*(48+rnd(i+a)*18),ex=Math.cos(an)*len+w*40*s,ey=Math.sin(an)*len*.55+len*.34+Math.sin(wt*4+a)*gust*5;
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(ex*.5,ey*.5-len*.55,ex,ey);g.quadraticCurveTo(ex*.5,ey*.5-len*.18,0,5*s);g.fillStyle=tone(a%2?'#1f6f4a':'#2f8f55');g.fill()}dot(0,3*s,5*s,tone('#8a5a2c'))}
 else if(theme==='eu'&&i%2){g.beginPath();g.ellipse(w*20,-s*26,s*13,s*46,w*.3,0,7);g.fillStyle=tone('#24573f');g.fill()}
 else if(theme==='cn'&&i%2){for(let k=0;k<3;k++)poly([[-s*(34-k*8)+w*k*10,-k*s*17+s*10],[s*(34-k*8)+w*k*10,-k*s*17+s*10],[w*(k+1)*18,-k*s*17-s*20]],tone(k%2?'#2f7a55':'#256344'))}
 else{const cols=sak?['#ff9fc0','#ffc2d6','#f786ae','#ffdbe7']:['#2f8a4c','#3fa558','#23723f','#5cba62'];
  [[0,-10,26],[-24,4,19],[24,2,20],[-12,-28,18],[16,-26,19],[0,8,20],[-34,-12,13],[34,-14,13]].forEach(([a,b,r],k)=>dot(a*s+Math.sin(wt*3+k+i)*(1+gust*5),b*s,r*s,tone(cols[k%4])));
  if(sak)for(let k=0;k<34;k++)dot((rnd(k+i)-.5)*82*s+Math.sin(wt*3+k)*gust*5,(rnd(k+i+40)-.65)*58*s,2*s,tone(k%2?'#fff0f5':'#ee6f9d'))}
 c.restore();
}
function lamp(x){
 g=c;const y=H*.94,h=Math.min(130*u,H*.17),n=night(),a=Math.max(n,wx==='storm'?.7:0);
 line([[x,y],[x,y-h],[x+7*u,y-h-9*u],[x+24*u,y-h-9*u]],tone('#2b3350'),3.5*u);box(x+18*u,y-h-10*u,13*u,6*u,tone('#1f2640'));box(x-4*u,y-6*u,8*u,7*u,tone('#1f2640'));
 const lx=x+24.5*u,ly=y-h-3*u;dot(lx,ly,3.5*u,a>.25?'#fff1b0':'#e8ecf4');
 if(a>.25){const cone=c.createLinearGradient(0,ly,0,y+14*u);cone.addColorStop(0,`rgba(255,222,140,${.42*a})`);cone.addColorStop(1,'rgba(255,222,140,0)');poly([[lx-5*u,ly],[lx+5*u,ly],[lx+46*u,y+14*u],[lx-46*u,y+14*u]],cone);
  const gl=c.createRadialGradient(lx,ly,0,lx,ly,26*u);gl.addColorStop(0,`rgba(255,225,150,${.8*a})`);gl.addColorStop(1,'rgba(255,225,150,0)');dot(lx,ly,26*u,gl)}
}
function precip(){
 if(wx==='rain'||wx==='storm'){c.strokeStyle='rgba(205,225,255,.5)';c.lineWidth=1.2;c.beginPath();
  for(let i=0;i<(wx==='storm'?260:160);i++){const x=(rnd(i)*(W+200)+wt*(90+gust*600))%(W+200)-100,y=(rnd(i+7)*H+wt*(620+rnd(i+3)*260))%H;c.moveTo(x,y);c.lineTo(x+4+gust*18,y+17)}c.stroke()}
 if(wx==='snow')for(let i=0;i<140;i++)dot((rnd(i)*W+Math.sin(wt+i)*30+wt*12)%W,(rnd(i+7)*H+wt*(35+rnd(i+3)*45))%H,1+rnd(i+9)*2.2,'rgba(255,255,255,.85)');
 if(wx==='fog')box(0,H*.4,W,H*.6,vgrad(H*.4,H*.9,'rgba(225,232,240,0)','rgba(225,232,240,.6)'));
}
function draw(dt){
 const k=[Math.round(hour*8),wx,theme,W,H].join();if(k!==key){key=k;build()}
 const ck=wx+W;if(ck!==cloudKey){cloudKey=ck;makeClouds()}
 g=c;P=palette(hour);
 // kamera: saat pindah wilayah, menengadah ke awan lalu turun ke tempat baru
 let lift=0;
 if(cam){cam.t+=dt/1.7;if(cam.t>=.5&&cam.swap){cam.swap();cam.swap=null;P=palette(hour);return}lift=Math.pow(Math.sin(Math.PI*Math.min(1,cam.t)),2);cam.lift=lift;if(cam.t>=1)cam=null}
 sky(dt);drawClouds(dt);plane(dt);
 const drift=still.matches?0:Math.sin(wt*.07);
 [[.12,4],[.28,10],[.55,18],[.9,28]].forEach(([depth,amp],i)=>{
  const z=1+lift*depth*.55,x=drift*amp,y=lift*H*(.25+depth*.95);
  c.save();c.translate(W/2,H*.75);c.scale(z,z);c.translate(-W/2,-H*.75);c.drawImage(layers[i],x-80,y,W+160,H+80);c.restore();
  if(i===2||i===3){c.save();c.translate(x,y);
   if(i===2)for(let n=0,px=30;px<W+40;n++){if(theme!=='cn'||n%2)tree(px,horizon()+36*u,(.34+rnd(n+30)*.22)*u,n+3);px+=(theme==='jp'?55:100+rnd(n+50)*120)*u}
   else{for(let px=60*u;px<W;px+=210*u)lamp(px);
    tree(W*.025,H*.945,1.15*u,1);tree(W*.975,H*.945,1.3*u,2);if(W>800){tree(W*.115,H*.95,.85*u,4);tree(W*.89,H*.95,.9*u,7)}}
   c.restore()}
 });
 if(lift>.05){c.globalAlpha=lift*.85;clouds.slice(0,6).forEach((o,i)=>c.drawImage(o.img,(i*W/5)-200+Math.sin(i)*60,H*(.75-lift*(.4+rnd(i)*.5)),520*u*(1+lift),230*u*(1+lift)));c.globalAlpha=1}
 precip();
}
/* ---- angin: garis bergelombang di kiri, melingkar di ujung kanan ---- */
function windPath(s){
 const p=[],L=s.l,r=s.r;
 for(let i=0;i<=40;i++){const t=i/40;p.push([t*L,Math.sin(t*Math.PI*3)*s.a*(1-t)])}
 for(let i=1;i<=44;i++){const t=i/44,an=Math.PI/2-t*Math.PI*1.75*s.dir,rr=r*(1-t*.55);p.push([L+Math.cos(an)*rr*s.dir,(-r*s.dir)+Math.sin(an)*rr*s.dir])}
 return p;
}
function drawWind(dt){
 f.clearRect(0,0,W,H);if(still.matches)return;
 const strong=gust>.04,want=strong?26:wx==='storm'?6:3;
 if(winds.length<want&&Math.random()<(strong?1:.02))for(let k=0;k<(strong?3:1);k++){const l=(110+Math.random()*190)*u;winds.push({x:-l-Math.random()*(strong?500:100),y:Math.random()*H,l,r:(10+Math.random()*16)*u,a:5+Math.random()*9,dir:1,t:0,v:(strong?900:170)+Math.random()*220,leaf:Math.random()<.5})}
 winds=winds.filter(s=>s.x<W+40);
 winds.forEach(s=>{s.t+=dt;s.x+=s.v*dt*(1+gust*.6);const p=windPath(s),head=Math.min(p.length,Math.floor(s.t*(strong?260:90))+8),from=Math.max(0,head-70);
  f.lineCap='round';f.strokeStyle=`rgba(255,255,255,${.38+gust*.45})`;f.lineWidth=1.4+gust*1.6;f.beginPath();
  for(let i=from;i<head;i++){const [x,y]=p[i];i===from?f.moveTo(s.x+x,s.y+y):f.lineTo(s.x+x,s.y+y)}f.stroke();
  if(s.leaf){const [x,y]=p[Math.min(head,p.length)-1];f.save();f.translate(s.x+x+8,s.y+y);f.rotate(s.t*9);f.beginPath();f.ellipse(0,0,7,3.2,0,0,7);f.fillStyle={jp:'#ffb0cb',cn:'#8fd06a',eu:'#f0a844',us:'#7fd09a',id:'#7cc84e'}[theme];f.fill();f.restore()}});
}
function frame(ts){
 requestAnimationFrame(frame);
 const dt=Math.min(.08,(ts-last)/1000||.016);if(dt<.03)return;last=ts;
 if(!still.matches)wt+=dt*(1+gust*2);gust=Math.max(0,gust-dt*.6);
 draw(dt);drawWind(dt);
}
function size(){
 D=Math.min(1.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;u=Math.max(.62,Math.min(1.35,H/820));
 [bg,fx].forEach(e=>{e.width=W*D;e.height=H*D;e.getContext('2d').setTransform(D,0,0,D,0,0)});key='';planes=[];draw(0);
}
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>120)size()},150)});
return {start(){size();requestAnimationFrame(frame)},
 set(o){if(o.theme)theme=o.theme;if(o.hour!==undefined)hour=o.hour;if(o.wx)wx=o.wx;if(o.south!==undefined)south=o.south},
 gust(v=1){if(!still.matches)gust=Math.max(gust,v)},
 travel(fn){if(still.matches){fn();return}gust=1;cam={t:0,lift:0,swap:fn}},
 moonLight:()=>Math.round(light()*100)};
})();
/* ===== Aplikasi: halaman, kalkulator, cuaca, konsultasi ===== */
const MULTI=!!window.SITE_PAGE; // true pada versi hosting (satu file per sub halaman)
const PRESETS={
 lCampus:{demand:1.2,rent:1500000,util:400000,wage:1800000,other:200000,setup:5000000},
 lCity:{demand:1.5,rent:4000000,util:700000,wage:2500000,other:400000,setup:9000000},
 lHome:{demand:.9,rent:900000,util:300000,wage:1500000,other:150000,setup:3500000},
 lMarket:{demand:1.3,rent:1800000,util:350000,wage:1600000,other:350000,setup:4000000},
 lVillage:{demand:.65,rent:400000,util:200000,wage:1000000,other:100000,setup:2000000}
};
const LOCALE={id:'id-ID',en:'en-GB',zh:'zh-CN',ja:'ja-JP',es:'es-ES',ms:'ms-MY',th:'th-TH',vi:'vi-VN',fil:'fil-PH',my:'my-MM',km:'km-KH',lo:'lo-LA',tet:'pt-TL'};
const CALCS=[['usaha','🏪','biz','bizd','cbiz'],['panen','🌾','farm','farmd','cfarm'],['tanaman','🌱','plant','plantD','cfarm'],['ternak','🐄','live','liveD','cfarm'],['ikan','🐟','fish','fishD','cfarm'],['tambak','🦐','pond','pondD','cfarm']];
const PAGES=['home',...CALCS.map(x=>x[0]),'konsultasi','personbehind'];

const $=s=>document.querySelector(s);
const store={get(k,d){try{return JSON.parse(localStorage.getItem('hc3:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('hc3:'+k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
const num=v=>Math.max(0,Number(v)||0);
let lang=store.get('lang','id');if(!I18N[lang])lang='id';
let region=REGIONS.find(r=>r[0]===store.get('region','sby'))||REGIONS[0];
let uiMode=store.get('ui','auto'),preview=null,wxPick='auto',query='',view='home',S,weather=null;
const t=k=>I18N[lang][KEYS.indexOf(k)+1];
const nm=(a,b)=>lang==='id'||lang==='ms'?a:b;
const fmt=(n,d=0)=>Number(n).toLocaleString(LOCALE[lang],{maximumFractionDigits:d});
const money=n=>(n<0?'-':'')+'Rp '+fmt(Math.abs(Math.round(n)));
const weight=kg=>`${fmt(kg,2)} kg<br><small>${fmt(kg/1000,3)} ton</small>`;

/* ---------- waktu, cuaca, latar ---------- */
function zoneHour(){
 if(preview!==null)return preview;
 const p=new Intl.DateTimeFormat('en-GB',{timeZone:region[3],hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
 const g=k=>Number(p.find(x=>x.type===k).value);return g('hour')+g('minute')/60;
}
const zoneTag=()=>({[WIB]:'WIB',[WITA]:'WITA',[WIT]:'WIT'})[region[3]]||new Intl.DateTimeFormat('en-GB',{timeZone:region[3],timeZoneName:'shortOffset'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName').value;
const wxKind=code=>code>=95?'storm':code>=85?'snow':code>=80?'rain':code>=71&&code<=77?'snow':code>=51?'rain':code>=45?'fog':code===3?'cloudy':code>=1?'partly':'clear';
const WXNAME={clear:'wClear',partly:'wPartly',cloudy:'wCloud',fog:'wFog',rain:'wRain',storm:'wStorm',snow:'wSnow'};
const WXICON={clear:'☀️',partly:'⛅',cloudy:'☁️',fog:'🌫️',rain:'🌧️',storm:'⛈️',snow:'❄️'};
const sceneWx=()=>wxPick!=='auto'?wxPick:weather?.id===region[0]&&weather.data?wxKind(weather.data.current.weather_code):'partly';
async function loadWeather(){
 const id=region[0];
 if(weather?.id===id&&Date.now()-weather.at<9e5){showWeather();return}
 weather={id,at:Date.now(),data:null,loading:true};showWeather();
 try{
  const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${region[4]}&longitude=${region[5]}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5`,{signal:AbortSignal.timeout(9000)});
  if(!r.ok)throw 0;const data=await r.json();if(!data.current||!data.daily)throw 0;
  if(weather.id===id)weather={id,at:Date.now(),data};
 }catch{if(weather.id===id)weather={id,at:Date.now()-84e4,data:null}}
 showWeather();tick();
}
function showWeather(){
 const el=$('#wx');if(!el)return;const d=weather?.data;
 if(!d){el.innerHTML=`<p class="muted">${weather?.loading?'…':t('wxNA')}</p>`;return}
 const cur=d.current,k=wxKind(cur.weather_code);
 el.innerHTML=`<div class="now"><span>${WXICON[k]}</span><div><b>${fmt(cur.temperature_2m)}°C</b><br>${t(WXNAME[k])}</div></div>
 <p class="muted">${t('humid')} ${fmt(cur.relative_humidity_2m)}% · ${t('wind')} ${fmt(cur.wind_speed_10m)} km/h</p>
 <div class="days">${d.daily.time.map((day,i)=>{const dk=wxKind(d.daily.weather_code[i]),rain=d.daily.precipitation_probability_max?.[i];return `<div><b>${new Date(day+'T12:00').toLocaleDateString(LOCALE[lang],{weekday:'short',day:'numeric'})}</b><span title="${t(WXNAME[dk])}">${WXICON[dk]}</span>${fmt(d.daily.temperature_2m_max[i])}° / ${fmt(d.daily.temperature_2m_min[i])}°<small>${t('rain')} ${rain==null?'–':fmt(rain)+'%'}</small></div>`}).join('')}</div>
 <p class="muted"><small>${t('wxSrc')}: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a> (CC BY 4.0)</small></p>`;
}
function tick(){
 const h=zoneHour();Scene.set({theme:region[2],hour:h,wx:sceneWx(),south:region[4]<0});
 document.documentElement.dataset.ui=uiMode==='auto'?(h>=6&&h<16.5?'light':'dark'):uiMode;
 if($('#clock')){
  const total=Math.round(h*60)%1440;
  $('#clock').textContent=String(Math.floor(total/60)).padStart(2,'0')+':'+String(total%60).padStart(2,'0');
  $('#zlabel').textContent=`${region[1]} · ${zoneTag()}`;
  $('#date').textContent=new Date().toLocaleDateString(LOCALE[lang],{timeZone:region[3],weekday:'long',day:'numeric',month:'long',year:'numeric'});
  $('#moon').textContent=`🌙 ${t('moon')}: ${Scene.moonLight()}%`;
  $('#slide').value=h;$('#real').setAttribute('aria-pressed',preview===null);
 }
}
function setRegion(id){
 const r=REGIONS.find(x=>x[0]===id);if(!r)return;
 $('main').classList.add('blow');
 Scene.travel(()=>{region=r;preview=null;wxPick='auto';store.set('region',id);tick();render();loadWeather();$('main').classList.remove('blow')});
}

/* ---------- navigasi ---------- */
function pageFromURL(){
 const h=location.hash.slice(1);if(MULTI){return window.SITE_PAGE}
 return PAGES.includes(h)?h:'home';
}
const href=p=>MULTI?(p==='home'?'index.html':p+'.html'):'#'+p;
function go(p){
 if(p===view){Scene.gust(.7);return}
 if(MULTI){Scene.gust(1);$('main').classList.add('blow');setTimeout(()=>location.href=href(p),420)}else location.hash=p;
}
function shell(){
 document.documentElement.lang=lang;
 const links=[['home','dash'],['usaha','calc'],['konsultasi','svc'],['personbehind','team']];
 const groups={id:'Indonesia',jp:I18N[lang][0]==='日本語'?'日本':'Japan / 日本',cn:t('zcn'),us:t('zus'),eu:t('zeu')};
 $('#top').innerHTML=`<a class="brand" href="${href('home')}" data-go="home">🌾 HitungCuan</a>
 <button id="more" aria-label="${t('menu')}" aria-expanded="false" aria-controls="menu">⋮</button>
 <nav id="menu">${links.map(([p,k])=>`<a class="btn" href="${href(p)}" data-go="${p}">${t(k)}</a>`).join('')}
 <select id="lang" aria-label="${t('lang')}">${Object.keys(I18N).map(k=>`<option value="${k}" ${k===lang?'selected':''}>${I18N[k][0]}</option>`).join('')}</select>
 <select id="region" aria-label="${t('region')}">${Object.entries(groups).map(([g,label])=>`<optgroup label="${label}">${REGIONS.filter(r=>r[2]===g).map(r=>`<option value="${r[0]}" ${r===region?'selected':''}>${r[1]}</option>`).join('')}</optgroup>`).join('')}</select>
 <button id="ui" title="${t('theme')}">${t('theme')}: ${{auto:'Auto',light:'☀️',dark:'🌙'}[uiMode]}</button></nav>`;
 const open=v=>{$('#menu').classList.toggle('open',v);$('#more').setAttribute('aria-expanded',v)};
 $('#more').onclick=()=>{open(!$('#menu').classList.contains('open'));Scene.gust(.4)};
 $('#top').onclick=e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();open(false);go(a.dataset.go)}};
 $('#lang').onchange=e=>{lang=e.target.value;store.set('lang',lang);Scene.gust(.6);shell();render();chatShell();contact();tick();showWeather()};
 $('#region').onchange=e=>{open(false);setRegion(e.target.value)};
 $('#ui').onclick=()=>{uiMode={auto:'light',light:'dark',dark:'auto'}[uiMode];store.set('ui',uiMode);shell();open(true);tick()};
}
function render(){
 view=pageFromURL();
 const calc=CALCS.find(x=>x[0]===view);
 if(view==='home')home();else if(calc)calcPage(calc);else if(view==='konsultasi')consultPage();else teamPage();
 tick();
}

/* ---------- dashboard ---------- */
function home(){
 $('main').innerHTML=`<div class="dash"><section class="panel clockbox"><div class="clock" id="clock"></div><div id="zlabel"></div><div id="date" class="muted"></div><div id="moon" class="muted"></div>
 <label>${t('preview')}<input id="slide" type="range" min="0" max="23.75" step="0.25"></label><button id="real">${t('now')}</button></section>
 <section class="panel"><h2>${t('weather')}</h2><div id="wx" aria-live="polite"></div>
 <label>${t('wxPrev')}<select id="wxpick"><option value="auto">${t('wxAuto')}</option>${Object.keys(WXNAME).map(k=>`<option value="${k}" ${wxPick===k?'selected':''}>${t(WXNAME[k])}</option>`).join('')}</select></label></section></div>
 <div class="peek"><h1>${t('tag')}</h1></div>
 <section class="panel"><h2>${t('calc')}</h2><input id="search" type="search" placeholder="${t('search')} ( / )" aria-label="${t('search')}" value="${esc(query)}"><div class="grid" id="cards"></div></section>
 <section class="panel"><h2>${t('faq')}</h2><details><summary>${t('q1')}</summary><p>${t('a1')}</p></details><details><summary>${t('q2')}</summary><p>${t('a2')}</p></details></section>`;
 const list=()=>{
  const found=[...CALCS,['konsultasi','🧑‍🌾','svc','question']].filter(x=>(t(x[2])+' '+t(x[3])).toLowerCase().includes(query.toLowerCase()));
  $('#cards').innerHTML=found.map(([id,i,n,d])=>`<a class="card" href="${href(id)}" data-go="${id}"><span class="ico">${i}</span><h3>${t(n)}</h3><span class="muted">${t(d)}</span><span class="open">${t('open')} →</span></a>`).join('')||`<p>${t('empty')}</p>`;
 };
 $('#search').oninput=e=>{query=e.target.value;list()};
 $('#slide').oninput=e=>{preview=Number(e.target.value);tick()};
 $('#slide').onchange=()=>Scene.gust(.8);
 $('#real').onclick=()=>{preview=null;Scene.gust(1);tick()};
 $('#wxpick').onchange=e=>{wxPick=e.target.value;Scene.gust(1);tick()};
 list();showWeather();
}

/* ---------- kalkulator ---------- */
const sale=(amount,unit,price,priceUnit)=>({amount,unit,price,priceUnit});
const DEFAULTS={
 usaha:()=>({loc:'lCampus',items:[{name:t('sample'),qty:600,price:12000,cost:6000}],vars:[],places:structuredClone(PRESETS)}),
 panen:()=>({area:1,areaCost:8000000,rows:[{name:'Gabah',...sale(5,'ton',7000,'kg')}]}),
 tanaman:()=>({rows:[plantRow('padi')]}),
 ternak:()=>animalState('broiler'),
 ikan:()=>pondState(FISH[0]),
 tambak:()=>pondState(PONDS[0])
};
function plantRow(id){const p=PLANTS.find(x=>x[0]===id)||PLANTS[0];return {crop:p[0],area:1,areaUnit:'ha',pattern:p[3],a:p[4],b:p[5],gap:p[6]||50,usable:100,spare:10,seedPrice:0,yieldPlant:0,price:0,priceUnit:'kg',other:0}}
function animalState(id){const a=ANIMALS.find(x=>x.id===id)||ANIMALS[0];return {kind:a.id,heads:100,days:a.days,feed:a.feed,forage:a.forage,feedPrice:8500,foragePrice:a.forage?500:0,headPrice:0,mortality:3,other:0,out:a.out,price:0,priceUnit:'kg',outUnit:'kg'}}
function pondState(s){return {kind:s.id,area:100,density:s.density,survival:s.survival,seedW:s.seedW,sizeG:s.sizeG,fcr:s.fcr,seedPrice:s.seedPrice,feedPrice:12000,other:0,price:s.price,priceUnit:'kg'}}

function simulate(s,key){
 const p=s.places[key];let units=0,revenue=0,cogs=0;
 s.items.forEach(i=>{const q=num(i.qty)*num(p.demand);units+=q;revenue+=q*num(i.price);cogs+=q*num(i.cost)});
 let perUnit=0,pct=0,monthly=0,once=0;
 s.vars.forEach(v=>{const a=num(v.amount);if(v.type==='tUnit')perUnit+=a;else if(v.type==='tPct')pct+=a;else if(v.type==='tOnce')once+=a;else monthly+=a});
 const variable=perUnit*units+pct/100*revenue,fixed=num(p.rent)+num(p.util)+num(p.wage)+num(p.other)+monthly,opex=variable+fixed,profit=revenue-cogs-opex,invest=num(p.setup)+once,ratio=revenue?(cogs+variable)/revenue:1;
 return {revenue,cogs,opex,profit,margin:revenue?profit/revenue*100:0,capital:invest+cogs+opex,bep:ratio<1?fixed/(1-ratio):null,payback:profit>0?invest/profit:null};
}
const perKg=(price,unit)=>num(price)/(UNITS[unit]||1);
function calcPlant(r){
 const a=num(r.a)/100,b=num(r.b)/100,gap=num(r.gap)/100;
 const cell=r.pattern==='tri'?a*a*Math.sqrt(3)/2:r.pattern==='legowo'?(a+gap)/2*b:a*b;
 const area=num(r.area)*AREAS[r.areaUnit]*Math.min(100,num(r.usable))/100;
 const pop=cell?Math.floor(area/cell+1e-6):0,seedlings=Math.ceil(pop*(1+num(r.spare)/100)-1e-6),kg=pop*num(r.yieldPlant);
 const cost=seedlings*num(r.seedPrice)+num(r.other),rev=kg*perKg(r.price,r.priceUnit);return {pop,seedlings,kg,cost,rev};
}
function calcAnimal(s){
 const a=ANIMALS.find(x=>x.id===s.kind),heads=num(s.heads),days=num(s.days),dead=Math.min(100,num(s.mortality))/100,alive=heads*(1-dead),avg=heads*(1-dead/2); // kematian tersebar: pakan memakai rata-rata populasi
 const feed=avg*days*num(s.feed),forage=avg*days*num(s.forage),kg=a.mode==='day'?avg*days*num(s.out):alive*num(s.out);
 const cost=feed*num(s.feedPrice)+forage*num(s.foragePrice)+heads*num(s.headPrice)+num(s.other),rev=kg*perKg(s.price,s.priceUnit);return {feed,forage,kg,cost,rev};
}
function calcPond(s){
 const seeds=Math.ceil(num(s.area)*num(s.density)-1e-6),alive=seeds*Math.min(100,num(s.survival))/100,kg=alive*num(s.sizeG)/1000;
 const feed=Math.max(0,alive*(num(s.sizeG)-num(s.seedW))/1000)*num(s.fcr),cost=seeds*num(s.seedPrice)+feed*num(s.feedPrice)+num(s.other),rev=kg*perKg(s.price,s.priceUnit);return {seeds,feed,kg,cost,rev};
}
function clean(page,d){
 const base=DEFAULTS[page]();if(!d||typeof d!=='object')return base;
 const obj=x=>x&&typeof x==='object';
 if(page==='usaha'){if(Array.isArray(d.items))base.items=d.items.filter(obj);if(Array.isArray(d.vars))base.vars=d.vars.filter(obj);if(PRESETS[d.loc])base.loc=d.loc;for(const k in PRESETS)Object.assign(base.places[k],d.places?.[k]);return base}
 if(page==='panen'){if(Array.isArray(d.rows))base.rows=d.rows.filter(obj);base.area=d.area??base.area;base.areaCost=d.areaCost??base.areaCost;return base}
 if(page==='tanaman'){if(Array.isArray(d.rows))base.rows=d.rows.filter(obj).map(r=>({...plantRow(r.crop),...r,areaUnit:AREAS[r.areaUnit]?r.areaUnit:'ha'}));return base}
 const list=page==='ternak'?ANIMALS:page==='ikan'?FISH:PONDS,found=list.find(x=>x.id===d.kind);
 return found?{...(page==='ternak'?animalState(found.id):pondState(found)),...d}:base;
}
const input=(label,attr,value,type='number')=>`<label>${label}<input ${type==='number'?'type="number" min="0" step="any" inputmode="decimal"':'type="text"'} ${attr} value="${esc(value)}"></label>`;
const select=(label,attr,value,options)=>`<label>${label}<select ${attr}>${options.map(([v,n])=>`<option value="${v}" ${v===value?'selected':''}>${n}</option>`).join('')}</select></label>`;
const unitOpts=()=>Object.keys(UNITS).map(u=>[u,u]);
const stat=(l,v,c='')=>`<div><span class="muted">${l}</span><b class="${c}">${v}</b></div>`;
const sign=n=>n<0?'bad':'good';
const money3=(cost,rev)=>stat(t('totalCost'),money(cost))+stat(t('totalRev'),money(rev))+stat(t('profit'),money(rev-cost),sign(rev-cost))+stat(t('margin'),fmt(rev?(rev-cost)/rev*100:0,1)+'%',sign(rev-cost));
const del=(list,i)=>`<button data-act="del" data-l="${list}" data-i="${i}">✕ ${t('remove')}</button>`;
const add=(act,label)=>`<button class="primary" data-act="${act}">＋ ${label}</button>`;
const tabs=cur=>`<nav class="tabs" aria-label="${t('calc')}">${CALCS.map(([id,i,n])=>`<a class="btn ${id===cur?'primary':''}" href="${href(id)}" data-go="${id}">${i} ${t(n)}</a>`).join('')}</nav>`;
function calcPage([id,icon,name,desc]){
 S=clean(id,store.get(id));
 $('main').innerHTML=`${tabs(id)}<section class="panel"><h1>${icon} ${t(name)}</h1><p class="muted">${t(desc)}. ${t(id==='usaha'||id==='panen'?'note':'ref')}</p>
 <div class="row"><button data-act="export">${t('export')}</button><label class="row">${t('import')}<input type="file" accept=".json" id="imp"></label><button data-act="reset">${t('reset')}</button></div><p id="err" class="bad" role="alert"></p></section><div id="form"></div>`;
 form();
}
function form(){
 const F=(k,label,extra='')=>input(label,`data-k="${k}" ${extra}`,S[k]);
 let html='';
 if(view==='usaha'){
  const p=S.places[S.loc];
  html=`<section class="panel"><h2>${t('items')}</h2>${S.items.map((it,i)=>`<div class="line fields">${input(t('item'),`data-l="items" data-i="${i}" data-k="name"`,it.name,'text')}${['qty','price','cost'].map(k=>input(t(k),`data-l="items" data-i="${i}" data-k="${k}"`,it[k])).join('')}${del('items',i)}</div>`).join('')}${add('addItem',t('addItem'))}</section>
  <section class="panel"><h2>${t('vars')}</h2>${S.vars.map((v,i)=>`<div class="line fields">${input(t('vname'),`data-l="vars" data-i="${i}" data-k="name"`,v.name,'text')}${input(t('amount'),`data-l="vars" data-i="${i}" data-k="amount"`,v.amount)}${select(t('type'),`data-l="vars" data-i="${i}" data-k="type"`,v.type,['tMonth','tUnit','tPct','tOnce'].map(k=>[k,t(k)]))}${del('vars',i)}</div>`).join('')}${add('addVar',t('addVar'))}</section>
  <section class="panel"><h2>📍 ${t('loc')}</h2><p class="muted">${t('locNote')}</p><div class="row">${Object.keys(PRESETS).map(k=>`<button data-act="loc" data-v="${k}" aria-pressed="${k===S.loc}">${t(k)}</button>`).join('')}</div><div class="fields">${['demand','rent','util','wage','other','setup'].map(k=>input(t(k),`data-p="${k}"`,p[k])).join('')}</div></section>
  <section class="panel" aria-live="polite"><h2>${t('summary')}</h2><div class="stats" id="out"></div></section>
  <section class="panel"><h2>${t('compare')}</h2><div class="scroll"><table><thead><tr>${['location','revenue','profit','capital','payback'].map(k=>`<th>${t(k)}</th>`).join('')}</tr></thead><tbody id="cmp"></tbody></table></div></section>`;
 }else if(view==='panen'){
  html=`<section class="panel"><div class="fields">${F('area',t('area'))}${F('areaCost',t('areaCost'))}</div></section><section class="panel">${S.rows.map((r,i)=>{const d=k=>`data-l="rows" data-i="${i}" data-k="${k}"`;
   return `<div class="line fields">${input(t('commodity'),d('name'),r.name,'text')}${input(t('outAmt'),d('amount'),r.amount)}${select(t('outUnit'),d('unit'),r.unit,unitOpts())}${input(t('price'),d('price'),r.price)}${select(t('priceUnit'),d('priceUnit'),r.priceUnit,unitOpts())}${del('rows',i)}</div>`}).join('')}${add('addRow',t('addItem'))}</section>
   <section class="panel" aria-live="polite"><h2>${t('summary')}</h2><div class="stats" id="out"></div></section>`;
 }else if(view==='tanaman'){
  html=S.rows.map((r,i)=>{const d=k=>`data-l="rows" data-i="${i}" data-k="${k}"`,n=(k,l)=>input(t(l),d(k),r[k]);
   return `<section class="panel"><div class="fields">${select(t('commodity'),d('crop'),r.crop,PLANTS.map(p=>[p[0],nm(p[1],p[2])]))}${n('area','areaVal')}${select(t('areaUnit'),d('areaUnit'),r.areaUnit,Object.keys(AREAS).map(a=>[a,a]))}${select(t('pattern'),d('pattern'),r.pattern,[['square',t('square')],['tri',t('tri')],['legowo',t('legowo')]])}
   ${n('a','rowGap')}${r.pattern==='tri'?'':n('b','plantGap')}${r.pattern==='legowo'?n('gap','wideGap'):''}${n('usable','usable')}${n('spare','spare')}${n('seedPrice','seedPrice')}${n('other','otherCost')}${n('yieldPlant','yieldPlant')}${n('price','price')}${select(t('priceUnit'),d('priceUnit'),r.priceUnit,unitOpts())}</div>
   <div class="stats out" aria-live="polite" id="out${i}"></div>${S.rows.length>1?del('rows',i):''}</section>`}).join('')+`<div class="pad">${add('addPlant',t('addItem'))}</div>`;
 }else if(view==='ternak'){
  const a=ANIMALS.find(x=>x.id===S.kind);
  html=`<section class="panel"><div class="fields">${select(t('animal'),'data-k="kind"',S.kind,ANIMALS.map(x=>[x.id,nm(x.n,x.en)]))}${F('heads',t('heads'))}${F('days',t('days'))}${F('mortality',t('mortality'))}${F('feed',t('feedDay'))}${F('feedPrice',t('feedPrice'))}${F('forage',t('forageDay'))}${F('foragePrice',t('foragePrice'))}${F('headPrice',t('headPrice'))}${F('other',t('otherCost'))}${F('out',t(a.mode==='day'?'outDay':'outHead'))}${F('price',t('price'))}${select(t('priceUnit'),'data-k="priceUnit"',S.priceUnit,unitOpts())}</div></section>
  <section class="panel" aria-live="polite"><h2>${t('summary')}</h2><div class="stats" id="out"></div></section>`;
 }else{
  const list=view==='ikan'?FISH:PONDS;
  html=`<section class="panel"><div class="fields">${select(t('species'),'data-k="kind"',S.kind,list.map(x=>[x.id,nm(x.n,x.en)]))}${F('area',t('areaVal')+' (m²)')}${F('density',t('density'))}${F('survival',t('survival'))}${F('seedW',t('seedW'))}${F('sizeG',t('sizeG'))}${F('fcr',t('fcr'))}${F('seedPrice',t('headPrice'))}${F('feedPrice',t('feedPrice'))}${F('other',t('otherCost'))}${F('price',t('price'))}${select(t('priceUnit'),'data-k="priceUnit"',S.priceUnit,unitOpts())}</div></section>
  <section class="panel" aria-live="polite"><h2>${t('summary')}</h2><div class="stats" id="out"></div></section>`;
 }
 $('#form').innerHTML=html;results();
}
function results(){
 const months=r=>r.payback===null?t('never'):fmt(r.payback,1)+' '+t('months');
 if(view==='usaha'){
  const r=simulate(S,S.loc);
  $('#out').innerHTML=stat(t('revenue'),money(r.revenue))+stat(t('cogs'),money(r.cogs))+stat(t('opex'),money(r.opex))+stat(t('profit'),money(r.profit),sign(r.profit))+stat(t('margin'),fmt(r.margin,1)+'%',sign(r.profit))+stat(t('capital'),money(r.capital))+stat(t('bep'),r.bep===null?t('never'):money(r.bep))+stat(t('payback'),months(r));
  $('#cmp').innerHTML=Object.keys(PRESETS).map(k=>{const x=simulate(S,k);return `<tr class="${k===S.loc?'sel':''}"><td>${t(k)}</td><td>${money(x.revenue)}</td><td class="${sign(x.profit)}">${money(x.profit)}</td><td>${money(x.capital)}</td><td>${months(x)}</td></tr>`}).join('');
 }else if(view==='panen'){
  let kg=0,rev=0;S.rows.forEach(r=>{const w=num(r.amount)*(UNITS[r.unit]||1);kg+=w;rev+=w*perKg(r.price,r.priceUnit)});
  $('#out').innerHTML=stat(t('harvestW'),weight(kg))+money3(num(S.area)*num(S.areaCost),rev);
 }else if(view==='tanaman')S.rows.forEach((r,i)=>{const x=calcPlant(r);$('#out'+i).innerHTML=stat(t('population'),fmt(x.pop))+stat(t('seedlings'),fmt(x.seedlings))+stat(t('harvestW'),weight(x.kg))+money3(x.cost,x.rev)});
 else if(view==='ternak'){const x=calcAnimal(S);$('#out').innerHTML=stat(t('feedTotal'),weight(x.feed))+stat(t('forageTotal'),weight(x.forage))+stat(t('harvestW'),weight(x.kg))+money3(x.cost,x.rev)}
 else{const x=calcPond(S);$('#out').innerHTML=stat(t('seeds'),fmt(x.seeds))+stat(t('feedTotal'),weight(x.feed))+stat(t('harvestW'),weight(x.kg))+money3(x.cost,x.rev)}
}
const isCalc=()=>CALCS.some(x=>x[0]===view);
function onEdit(e){
 const d=e.target.dataset;if(!isCalc()||(!d.k&&!d.p))return;const v=e.target.value;
 if(d.k==='kind'){if(e.type!=='change')return;const keep=S;S=view==='ternak'?animalState(v):pondState((view==='ikan'?FISH:PONDS).find(x=>x.id===v));if(view!=='ternak')S.area=keep.area;store.set(view,S);Scene.gust(.6);form();return}
 if(d.k==='crop'){if(e.type!=='change')return;const old=S.rows[d.i];S.rows[d.i]={...plantRow(v),area:old.area,areaUnit:old.areaUnit};store.set(view,S);Scene.gust(.6);form();return}
 if(d.p)S.places[S.loc][d.p]=v;else if(d.l)S[d.l][d.i][d.k]=v;else S[d.k]=v;
 store.set(view,S);if(d.k==='pattern'){if(e.type==='change')form()}else results();
}
async function exportFile(){
 const filename=view+'.json',data=JSON.stringify(S,null,1);
 if(window.claude?.use){const dl=await window.claude.use('downloads');if(dl){try{await dl.save({filename,data})}catch(e){if(e.code!=='declined')$('#err').textContent=e.code}return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function onClick(e){
 const link=e.target.closest('[data-go]');if(link){e.preventDefault();go(link.dataset.go);return}
 const b=e.target.closest('[data-act]');if(!b||!isCalc())return;
 const a=b.dataset.act,save=()=>{store.set(view,S);Scene.gust(.6);form()};
 if(a==='export')exportFile();
 else if(a==='reset'){if(b.dataset.armed){store.set(view,null);Scene.gust(1);render()}else{b.dataset.armed=1;b.textContent=t('confirm');b.classList.add('primary');setTimeout(()=>{delete b.dataset.armed;b.textContent=t('reset');b.classList.remove('primary')},3500)}}
 else if(a==='addItem'){S.items.push({name:'',qty:'',price:'',cost:''});save()}
 else if(a==='addVar'){S.vars.push({name:'',amount:'',type:'tMonth'});save()}
 else if(a==='addRow'){S.rows.push({name:'',...sale('','kg','','kg')});save()}
 else if(a==='addPlant'){S.rows.push(plantRow('jagung'));save()}
 else if(a==='del'){S[b.dataset.l].splice(Number(b.dataset.i),1);save()}
 else if(a==='loc'){S.loc=b.dataset.v;Scene.gust(1);store.set(view,S);form()}
}

/* ---------- tim pembuat (hanya bisa diubah pemilik lewat config.js) ---------- */
const SILHOUETTE='<svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M100 14c34 0 52 27 52 62 0 26-10 47-25 59l3 22c38 9 62 33 68 70l8 73H-6l8-73c6-37 30-61 68-70l3-22C58 123 48 102 48 76c0-35 18-62 52-62z" fill="currentColor"/></svg>';
function teamPage(){
 $('main').innerHTML=`<section class="panel"><h1>${t('team')}</h1><p class="muted">${t('owner')}</p></section><div class="team">${CONFIG.team.map(m=>`<article class="person"><div class="frame"><div class="back"></div><div class="cut">${/^(data:image\/|[\w./-]+\.(png|webp|jpe?g)$)/i.test(m.photo)?`<img src="${esc(m.photo)}" alt="${esc(m.name)}">`:SILHOUETTE}</div></div><h3>${esc(m.name)}</h3><p class="muted">${esc(m.role)}</p></article>`).join('')}</div>`;
}

/* ---------- konsultasi: AI (halaman Claude atau server), atau panduan ---------- */
const GUIDE=[
 [/padi|rice|sawah|gabah/i,'🌾 Padi: pakai benih bersertifikat, atur jarak tanam (misalnya jajar legowo), dan lakukan pengairan berselang. Dosis pupuk mengikuti uji tanah atau saran PPL.','🌾 Rice: use certified seed, space plants well and alternate wetting and drying. Base fertiliser on a soil test.'],
 [/pupuk|fertil|kompos/i,'🌱 Pemupukan: tepat jenis, dosis, waktu, dan cara. Uji tanah dulu supaya tidak boros.','🌱 Fertiliser: right source, rate, time and place. Test the soil first.'],
 [/hama|penyakit|pest|disease|wereng|ulat/i,'🐛 Hama dan penyakit: amati rutin, kenali penyebabnya, jaga kebersihan lahan, manfaatkan musuh alami. Pestisida pilihan terakhir dan ikuti label.','🐛 Pests: scout often, identify the cause, keep the field clean. Pesticide last, follow the label.'],
 [/ayam|sapi|kambing|domba|bebek|ternak|chicken|cattle|goat/i,'🐄 Ternak: sediakan air bersih, kandang berventilasi dan kering, pisahkan yang sakit, dan hubungi dokter hewan bila ada kematian atau gejala menular.','🐄 Livestock: clean water, dry ventilated housing, isolate sick animals and call a vet for deaths or contagious signs.'],
 [/ikan|lele|nila|udang|tambak|kolam|fish|shrimp|pond/i,'🐟 Perairan: cek oksigen, pH, dan amonia; jangan memberi pakan berlebih; kurangi pakan saat air memburuk atau hujan deras.','🐟 Ponds: check oxygen, pH and ammonia; do not overfeed; cut feed when water worsens or after heavy rain.'],
 [/hidroponik|hydroponic/i,'💧 Hidroponik: mulai dari sayuran daun, pantau pH sekitar 5,5–6,5, nutrisi, dan cahaya.','💧 Hydroponics: start with leafy greens; watch pH around 5.5–6.5, nutrients and light.'],
 [/jual|pasar|harga|modal|usaha|market|sell|price/i,'💰 Pemasaran: hitung biaya per unit dulu, bandingkan saluran penjualan, dan coba skala kecil. Kalkulator di web ini bisa membantu.','💰 Marketing: know your unit cost, compare channels and test small. The calculators here can help.']
];
function guide(q){const g=GUIDE.find(x=>x[0].test(q));return g?nm(g[1],g[2]):nm('😊 Topik panduan: padi, pupuk, hama, ternak, perairan, hidroponik, dan pemasaran. Untuk kasus khusus, tanyakan ke penyuluh pertanian (PPL).','😊 Guide topics: rice, fertiliser, pests, livestock, ponds, hydroponics and marketing. Ask a local extension officer for specific cases.')}
let sample=null,imagesOK=false,serverAI=MULTI&&/^https?:/.test(location.protocol)?null:false,busy=false,turns=[],consult={log:[],photos:[]};
if(window.claude?.use)window.claude.use('sample').then(async s=>{sample=s;if(s){const l=await s.limits().catch(()=>null);imagesOK=!!l?.images}mode()});
else if(serverAI===null)fetch(CONFIG.aiEndpoint).then(r=>r.json()).then(j=>{serverAI=!!j.ready;mode()}).catch(()=>{serverAI=false});
function mode(){document.querySelectorAll('.mode').forEach(m=>m.textContent=t(sample||serverAI?'online':'offline'))}
const rules=()=>`You are "Tani Ceria", a cheerful and informative consultant for crops, plantations, livestock, fisheries and brackish-water ponds. Answer in ${I18N[lang][0]} unless the user writes in another language. Plain text without markdown. Explain likely causes, what to check and practical next steps. Use any photos and data given; say what you cannot tell from them. Only discuss farming and agribusiness. Never invent prices. For pesticides or animal medicine, tell the user to follow labels and consult an extension officer or veterinarian.`;
// mengembalikan {text, ai, photos}
async function ask(history,photos,onText){
 const q=history.at(-1).content;
 if(sample){
  try{const o={cache:false,modelTier:photos.length?'default':'quick',onText:({text})=>onText(text)};if(photos.length&&imagesOK)o.images=photos;
   const r=await sample([{role:'user',content:rules()},...history.slice(-11)],o);return {text:r.text,ai:true,photos:!!o.images}}
  catch(e){if(!['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e.code))return {text:t('fail')};sample=null;mode()}
 }else if(serverAI){
  try{const images=await Promise.all(photos.map(b=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.readAsDataURL(b)})));
   const r=await fetch(CONFIG.aiEndpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({history:history.slice(-11),images,language:I18N[lang][0]})});
   const j=await r.json();if(!r.ok||!j.reply)throw 0;return {text:j.reply,ai:true,photos:photos.length>0}}
  catch{return {text:t('fail')}}
 }
 return {text:guide(q),ai:false,photos:false};
}
const shrink=file=>new Promise((ok,no)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const s=Math.min(1,1200/Math.max(img.width,img.height)),cv=document.createElement('canvas');cv.width=img.width*s;cv.height=img.height*s;cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);cv.toBlob(b=>b?ok(b):no(),'image/jpeg',.82)};img.onerror=()=>{URL.revokeObjectURL(url);no()};img.src=url});
const msgEl=(text,me)=>{const d=document.createElement('div');d.className='msg'+(me?' me':'');d.textContent=text;return d};
function consultPage(){
 consult.photos=[];
 $('main').innerHTML=`<section class="panel"><h1>🧑‍🌾 ${t('svc')}</h1><p class="muted mode"></p>
 <form id="cform"><div class="fields">${select(t('category'),'id="c_cat"','',[['crop',t('cfarm')],['livestock',t('live')],['fish',t('fish')],['pond',t('pond')]])}
 <label>${t('commodity')}<input id="c_com" maxlength="80"></label><label>${t('areaVal')}<input id="c_area" maxlength="40" placeholder="500 m²"></label><label>${t('age')}<input id="c_age" type="number" min="0"></label></div>
 <label>${t('question')}<textarea id="c_q" rows="4" maxlength="1500" required></textarea></label>
 <label>${t('photos')}<input id="c_photo" type="file" accept="image/*" multiple></label><div class="thumbs" id="thumbs"></div><button class="primary">${t('submit')}</button></form></section>
 <section class="panel" id="result" hidden><h2>${t('answer')}</h2><div id="clog" aria-live="polite"></div><form id="fform" class="row"><input id="f_q" maxlength="800" placeholder="${t('follow')}" aria-label="${t('follow')}"><button class="primary">${t('send')}</button></form></section>`;
 mode();
 $('#c_photo').onchange=async e=>{
  const files=[...e.target.files].slice(0,3);consult.photos=[];$('#thumbs').textContent='';
  for(const f of files){try{const b=await shrink(f);consult.photos.push(b);const i=new Image();i.src=URL.createObjectURL(b);i.alt=f.name;$('#thumbs').append(i)}catch{$('#thumbs').append(msgEl(t('badFile')))}}
 };
 const run=async(content,shown,photos)=>{
  if(busy)return;busy=true;$('#result').hidden=false;const log=$('#clog');log.append(msgEl(shown,true));const out=msgEl(t('thinking'));log.append(out);out.scrollIntoView({block:'nearest'});
  const msg={role:'user',content},r=await ask([...consult.log,msg],photos,x=>out.textContent=x);
  out.textContent=r.text+(photos.length&&!r.photos?'\n\n📷 '+t('noPhoto'):'');if(r.ai)consult.log.push(msg,{role:'assistant',content:r.text});busy=false;
 };
 $('#cform').onsubmit=e=>{
  e.preventDefault();const q=$('#c_q').value.trim();if(!q)return;consult.log=[];$('#clog').textContent='';Scene.gust(.8);
  const wx=weather?.data?`\nCurrent weather: ${weather.data.current.temperature_2m} C, humidity ${weather.data.current.relative_humidity_2m}%`:'';
  const data=`Category: ${$('#c_cat').value}\nCommodity: ${$('#c_com').value||'-'}\nArea: ${$('#c_area').value||'-'}\nAge in days: ${$('#c_age').value||'-'}\nRegion: ${region[1]}${wx}\nPhotos attached: ${consult.photos.length}\nQuestion: ${q}`;
  run(data,q,consult.photos);
 };
 $('#fform').onsubmit=e=>{e.preventDefault();const q=$('#f_q').value.trim();if(!q)return;$('#f_q').value='';run(q,q,[])};
}
function chatShell(){
 $('#fab').innerHTML='🧑‍🌾 <span>'+t('consult')+'</span>';
 $('#chat').innerHTML=`<div class="chead"><span class="ico">🧑‍🌾</span><div><b>Tani Ceria</b><small class="mode"></small></div><button id="close" aria-label="✕">✕</button></div><div id="log" aria-live="polite"></div>
 <a class="btn" id="full" href="${href('konsultasi')}">📷 ${t('svc')} →</a><form id="ask"><input id="q" autocomplete="off" maxlength="600" placeholder="${t('ask')}" aria-label="${t('ask')}"><button class="primary">${t('send')}</button></form>`;
 mode();const log=$('#log'),put=(x,me)=>{const d=msgEl(x,me);log.append(d);log.scrollTop=1e9;return d};put(t('hello'));turns.forEach(m=>put(m.content,m.role==='user'));
 $('#close').onclick=()=>{$('#chat').hidden=true;$('#fab').focus()};
 $('#full').onclick=e=>{e.preventDefault();$('#chat').hidden=true;go('konsultasi')};
 $('#ask').onsubmit=async e=>{e.preventDefault();const q=$('#q').value.trim();if(!q||busy)return;busy=true;$('#q').value='';put(q,true);const out=put(t('thinking')),msg={role:'user',content:q};
  const r=await ask([...turns,msg],[],x=>{out.textContent=x;log.scrollTop=1e9});out.textContent=r.text;turns.push(msg,{role:'assistant',content:r.text});busy=false;log.scrollTop=1e9};
}
function contact(){
 const wa=CONFIG.whatsapp.replace(/\D/g,''),mail=CONFIG.email;
 const row=(label,value,link)=>`<div class="row"><b>${label}:</b>${value?`<a class="val" href="${esc(link)}" target="_blank" rel="noopener">${esc(value)}</a><button data-copy="${esc(value)}">${t('copy')}</button>`:`<span class="muted">${t('unset')}</span>`}</div>`;
 $('#contact').innerHTML=`<h2>${t('contact')}</h2>${row('💬 WhatsApp',wa&&'+'+wa,'https://wa.me/'+wa)}${row('✉️ Email',mail,'mailto:'+mail)}`;
 $('#contact').onclick=async e=>{const v=e.target.dataset.copy;if(!v)return;try{await navigator.clipboard.writeText(v);e.target.textContent=t('copied')}catch{getSelection().selectAllChildren(e.target.previousElementSibling)}};
}
$('#fab').onclick=()=>{const c=$('#chat');c.hidden=!c.hidden;Scene.gust(.5);if(!c.hidden)$('#q').focus()};
$('main').addEventListener('input',onEdit);
$('main').addEventListener('change',onEdit);
$('main').addEventListener('click',onClick);
$('main').addEventListener('change',async e=>{
 if(e.target.id!=='imp')return;
 try{const d=JSON.parse(await e.target.files[0].text());const ok=view==='usaha'?Array.isArray(d.items):view==='panen'||view==='tanaman'?Array.isArray(d.rows):typeof d.kind==='string';if(!ok)throw 0;store.set(view,clean(view,d));Scene.gust(1);render()}
 catch{$('#err').textContent=t('badFile')}
});
if(!MULTI)addEventListener('hashchange',()=>{Scene.gust(1);$('main').classList.add('blow');setTimeout(()=>{render();$('main').classList.remove('blow');scrollTo(0,0)},380)});
addEventListener('keydown',e=>{
 if(e.key==='Escape'){$('#chat').hidden=true;$('#menu').classList.remove('open')}
 if(e.key!=='/'||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)||!$('#search'))return;
 e.preventDefault();$('#search').focus();
});
view=pageFromURL();shell();Scene.set({theme:region[2],hour:zoneHour(),wx:sceneWx(),south:region[4]<0});render();chatShell();contact();Scene.start();loadWeather();
setInterval(tick,5000);setInterval(loadWeather,9e5);
