/* =====================================================================
   DATA SITUS — Danny Mamesah · Project Studio
   ---------------------------------------------------------------------
   Semua isi situs diatur dari file ini. Tidak perlu mengubah HTML.

   ARTIKEL (window.ARTICLES) — satu artikel = satu video panjang YouTube
     id        ID video YouTube (bagian setelah ?v= pada link video)
     slug      alamat artikel: huruf kecil + tanda hubung, harus unik
     title     judul artikel
     date      tanggal tayang, format TTTT-BB-HH
     duration  durasi video dalam detik
     country   kunci negara dari window.COUNTRIES (atau null)
     city      nama kota / lokasi
     category  kunci kategori dari window.CATEGORIES
     excerpt   ringkasan 1–2 kalimat (tampil di kartu & di bawah judul)
     body      isi artikel. Setiap item boleh berupa:
                 "teks"                         -> paragraf
                 { h: "Subjudul" }              -> subjudul
                 { list: ["poin 1", "poin 2"] } -> daftar
                 { quote: "kutipan" }           -> kutipan
                 { img: "assets/img/foto.jpg", caption: "keterangan" } -> foto
     image     (opsional) foto sendiri, mis. "assets/img/st-andrews.jpg".
               Jika kosong, situs memakai cuplikan dari video YouTube.
     still     (opsional) cuplikan video yang dipakai: maxres1 | maxres2 | maxres3
     vertical  (opsional) true jika cuplikan video direkam vertikal
     playlist  (opsional) ID playlist YouTube (bagian setelah list= pada link),
               video lalu diputar di dalam playlist + muncul tombol "Tonton playlist lengkap"

   SLIDE UTAMA (window.HERO) — gambar besar bergeser di halaman utama
     slug      slug artikel yang ditampilkan
     label     nama pendek di tombol navigasi slide
     image     (opsional) foto lain untuk slide ini:
                 "assets/img/foto.jpg"  atau  { id: 'ID video', still: 'maxres2' }
                 Foto tegak (mis. still 'oar1' dari Shorts) otomatis tampil sebagai kartu potret.

   VIDEO SINGKAT (window.SHORTS) — YouTube Shorts, tampil sebagai video saja
   ===================================================================== */

window.SITE = {
  name: 'Danny Mamesah',
  studio: "Danny's Project Studio",
  tagline: 'Catatan perjalanan dalam tulisan dan video',
  channelUrl: 'https://www.youtube.com/@dannymamesahstudio',
  instagramUrl: 'https://www.instagram.com/dannymamesah/',
  instagramHandle: '@dannymamesah',
  about:
    'Kumpulan film dokumentasi perjalanan dan kegiatan bersama kawan-kawan, sahabat, keluarga, dan kunjungan pekerjaan. Seputar destinasi, kuliner, events, Vespa, Harley Davidson, Moto Guzzi, budaya, dan olahraga.',
  topics: ['Destinasi', 'Kuliner', 'Events', 'Vespa', 'Harley Davidson', 'Moto Guzzi', 'Budaya', 'Olahraga'],
};

/* Negara: cover = foto tegak untuk kartu destinasi,
   banner = foto mendatar untuk bagian atas halaman negara (opsional). */
window.COUNTRIES = {
  mesir:      { name: 'Mesir', blurb: 'Piramida Giza, mumi firaun, dan napak tilas sejarah Islam di Kairo.', cover: { image: 'assets/img/piramida-giza.jpg' }, banner: { id: 'oBNSym5Wccw', still: 'maxres3' } },
  amerika:    { name: 'Amerika Serikat', blurb: 'Dari Times Square dan Harvard sampai Hollywood dan Miami Open.', cover: { id: 'KwF7X0uuEZ4', still: 'oardefault' }, banner: { id: 'E3rCxGVV3WE', still: 'maxres1' } },
  inggris:    { name: 'Inggris', blurb: 'London, Brighton, dan budaya Mods yang masih hidup.', cover: { id: 'IJjygDXQLb8', still: 'oardefault' }, banner: { id: 'doUrZbBnED8', still: 'maxres1' } },
  irlandia:   { name: 'Irlandia', blurb: 'Temple Bar, Guinness, Jameson, dan Titanic Belfast.', cover: { id: 'rWg4186j2TY', still: 'oardefault' }, banner: { id: 'mlHUCAMkUfI', still: 'maxres2' } },
  uea:        { name: 'Uni Emirat Arab', blurb: 'Istana kepresidenan, Ferrari World, dan petualangan daging onta.', cover: { id: 'XxKHfLL-g4w', still: 'oardefault' }, banner: { id: '6wctwf3QuKw', still: 'maxres1' } },
  skotlandia: { name: 'Skotlandia', blurb: 'St Andrews, kota tempat lahirnya golf.', cover: { id: '-Hg09FwQbS4', still: 'maxres2' }, banner: { id: 'aTkVF-SiFa4', still: 'maxres1' } },
  indonesia:  { name: 'Indonesia', blurb: 'Dari Istana Negara dan Vespa World Days Bali sampai Danau Kelimutu di Flores.', cover: { id: 'fgSj4RwsrPY', still: 'oardefault' }, banner: { id: 'Syv-jTi1Xlk', still: 'maxres3' } },
  austria:    { name: 'Austria', blurb: 'The Alp Days: ribuan Vespa berkumpul di kaki Pegunungan Alpen.', cover: { id: 'wwmHdZ1xxgk', still: 'maxres2' }, banner: { id: '6lqCKCfAF3Q', still: 'maxres1' } },
  prancis:    { name: 'Prancis', blurb: 'Sore di bawah Menara Eiffel.', cover: { id: 'DAsu0ZiJhPw', still: 'oardefault' } },
  italia:     { name: 'Italia', blurb: 'Museum Vespa pribadi di bawah tanah kota Milan.', cover: { id: '3evj-xGA4uY', still: 'oardefault' } },
  hongaria:   { name: 'Hongaria', blurb: 'Budapest dari bus wisata dan Sungai Danube, lalu Vespa World Days 2019 di Zánka.', cover: { id: 'nmrimB4uDZo', still: 'maxres2' }, banner: { id: 'URrl_HiwpHQ', still: 'maxres1' } },
  ceko:       { name: 'Ceko', blurb: 'Praha: Astronomical Clock, Charles Bridge, dan Katedral St. Vitus.', cover: { id: '8eTCamUKm1Q', still: 'maxres2' } },
  jerman:     { name: 'Jerman', blurb: 'Vespa World Days 2017 di Celle dan singgah di Munich.', cover: { id: '6MgeG-ecuL0', still: 'maxres2' } },
  belanda:    { name: 'Belanda', blurb: 'Amsterdam dan Volendam, kota keju di pesisir Belanda.', cover: { id: '9mYd-pLGgfI', still: 'maxres2' } },
  swiss:      { name: 'Swiss', blurb: 'Vespa World Days 2023: bertemu ribuan pecinta Vespa dari seluruh dunia.', cover: { id: 'trlu4AiLGCI', still: 'maxres2' } },
  spanyol:    { name: 'Spanyol', blurb: 'Arena matador Las Ventas di Madrid dan malam-malam Ibiza.', cover: { id: '_M2X0Q5vHw8', still: 'maxres2' }, banner: { id: 'tHQZ1FAQhk8', still: 'maxres1' } },
  portugal:   { name: 'Portugal', blurb: 'Euro Vespa Days 2022: parade, gala dinner, dan malam penganugerahan.', cover: { id: 'IF7kbsGGEY0', still: 'maxres2' } },
  tiongkok:   { name: 'Tiongkok', blurb: 'Beijing: Great Wall, Forbidden City, kuliner, dan kereta cepat ke Shandong.', cover: { id: 'aBIGScZFMs4', still: 'maxres2' }, banner: { id: 'hbbagOoV5so', still: 'maxres1' } },
  arabsaudi:  { name: 'Arab Saudi', blurb: 'Masjid Nabawi di Madinah dan perjalanan umroh mandiri.', cover: { id: 'Xq0H5ItEEUE', still: 'maxres2' } },
  malaysia:   { name: 'Malaysia', blurb: 'Peresmian Vespa Club Malaysia dan gathering 2019.', cover: { id: 'SLaIs781T4Q', still: 'maxres2' } },
  filipina:   { name: 'Filipina', blurb: 'Grand Vespa Days 2023 di Manila.', cover: { id: 'D6maLNpnBZM', still: 'maxres2' } },
  australia:  { name: 'Australia', blurb: 'Wisuda di RMIT University, Melbourne.', cover: { id: '9hT-7naUvYo', still: 'maxres2' } },
};

window.HERO = [
  { slug: 'piramida-dan-sphinx-giza-mesir', label: 'Piramida Giza' },
  { slug: 'mumi-firaun-museum-peradaban-mesir', label: 'Museum Mesir' },
  { slug: 'qasr-al-watan-istana-kepresidenan-abu-dhabi', label: 'Qasr Al Watan' },
  { slug: 'washington-dc-le-meridien-lincoln-memorial', label: 'Washington DC' },
  { slug: 'the-alp-days-2019', label: 'The Alp Days 2019' },
  { slug: 'vespa-world-days-2022-bali', label: 'Vespa World Days' },
  { slug: 'harvard-university-kampus-impian-dunia', label: 'Harvard', image: { id: 'prNpMcCLFYw', still: 'oar1' } },
];

window.CATEGORIES = {
  jalan:    { name: 'Jalan-jalan' },
  kuliner:  { name: 'Kuliner & Minuman' },
  budaya:   { name: 'Budaya & Sejarah' },
  otomotif: { name: 'Otomotif & Mods', blurb: 'Vespa, Harley Davidson, Moto Guzzi, dan budaya Mods: roda dua selalu jadi alasan untuk berangkat.' },
  olahraga: { name: 'Olahraga' },
};

window.ARTICLES = [
  {
    id: 'aTkVF-SiFa4', slug: 'jalan-jalan-st-andrews-ready-to-golf',
    title: 'Jalan-Jalan di St Andrews, Skotlandia: Ready to Golf!',
    date: '2026-09-10', duration: 292, country: 'skotlandia', city: 'St Andrews', category: 'olahraga', still: 'maxres1',
    excerpt: 'Menikmati suasana kota tempat lahirnya golf sambil berburu perlengkapan golf yang ikonik.',
    body: [
      'Berada di tempat lahirnya olahraga golf dunia seperti St Andrews rasanya kurang lengkap kalau belum keliling mencari perlengkapan golf yang ikonik.',
      "Di video kali ini, saya mengajak kalian jalan-jalan santai menikmati suasana kota St Andrews di Skotlandia sambil berburu beberapa peralatan dan aksesori golf baru. Sekarang semuanya sudah lengkap, and I'm ready to golf!",
    ],
  },
  {
    id: '-Hg09FwQbS4', slug: 'tiba-di-st-andrews-menginap-di-rusacks-hotel',
    title: 'Akhirnya Tiba di St Andrews dan Menginap di Rusacks Hotel',
    date: '2026-09-09', duration: 452, country: 'skotlandia', city: 'St Andrews', category: 'jalan', still: 'maxres2',
    excerpt: 'Dari bandara menuju St Andrews, lalu check-in di Rusacks, hotel ikonik yang berdiri tepat di samping Old Course.',
    body: [
      'Akhirnya kami tiba di St Andrews, Skotlandia! Setelah mendarat dan sempat menikmati suasana bandara, perjalanan berlanjut menuju St Andrews, kota yang sangat terkenal sebagai salah satu tempat paling bersejarah dalam dunia golf.',
      'Kali ini kami menginap di Rusacks St Andrews, hotel ikonik yang lokasinya sangat istimewa, tepat di samping Old Course. Dari hotel, kita bisa melihat langsung hamparan lapangan golf legendaris, termasuk area 18th hole.',
      'Ikuti perjalanan kami dari saat tiba di Skotlandia, perjalanan menuju St Andrews, sampai akhirnya check-in dan menikmati suasana Rusacks Hotel.',
    ],
  },
  {
    id: 'bFxcVNU-Cvk', slug: 'keliling-brighton-jump-the-gun-quadrophenia-alley',
    title: 'Keliling Brighton: Jump The Gun dan Quadrophenia Alley, Jejak Film Mods (1979)',
    date: '2026-09-08', duration: 393, country: 'inggris', city: 'Brighton', category: 'otomotif', still: 'maxres3',
    excerpt: 'Menyusuri Quadrophenia Alley dan sudut-sudut Brighton yang lekat dengan film legendaris dan budaya Mods.',
    body: [
      'Kali ini kami keliling Brighton, Inggris, dan menyusuri salah satu lokasi yang punya sejarah kuat dengan budaya Mods serta film legendaris Quadrophenia (1979).',
      'Kami mengunjungi Quadrophenia Alley, melihat berbagai jejak yang berkaitan dengan film, budaya Mod, fashion, hingga ikon skuter yang begitu identik dengan kehidupan anak muda Inggris era tersebut.',
      'Buat penggemar film Quadrophenia, The Who, dan sejarah subkultur Mods, kawasan ini punya atmosfer yang unik dan terasa seperti membawa kita kembali ke Brighton di era 1960–1970-an.',
    ],
  },
  {
    id: 'gwe8rIN5E2c', slug: 'modfather-clothing-brighton',
    title: 'Kiblat Pakaian Mods di Brighton: Bertemu Anak Pendiri Modfather',
    date: '2026-09-08', duration: 353, country: 'inggris', city: 'Brighton', category: 'otomotif', still: 'maxres2',
    excerpt: 'Masuk ke Modfather Clothing di North Laine, toko yang jadi rujukan gaya berpakaian para Mods.',
    body: [
      'Selamat datang di Modfather Clothing Brighton! Kali ini kita masuk dan melihat langsung salah satu toko pakaian paling ikonis untuk pencinta subkultur Mods.',
      'Berlokasi di kawasan North Laine, Brighton, Modfather Clothing adalah tempat berkumpulnya mode, musik, dan gaya hidup skuter klasik. Di sini ada deretan koleksi jaket parka, kemeja button-down, kaos polo rajut, hingga aksesori otentik khas Inggris.',
    ],
  },
  {
    id: 'WeMu4cvsrJA', slug: 'dari-indonesia-ke-brighton',
    title: 'Menuju Tempat Kelahiran Mods: Dari Indonesia, Transit Hong Kong, Berlabuh di Brighton',
    date: '2026-09-08', duration: 256, country: 'inggris', city: 'Brighton', category: 'jalan', still: 'maxres1',
    excerpt: 'Rute panjang melintasi benua: berangkat dari tanah air, transit di Hong Kong, lalu menuju kota pantai Brighton.',
    body: [
      'Dari Indonesia menuju rumahnya para Mods di Brighton, Inggris! Perjalanan kali ini sangat spesial karena menempuh rute panjang melintasi benua.',
      'Mulai dari keberangkatan di tanah air, cerita seru saat transit di Hong Kong, hingga akhirnya mendarat di Inggris dan langsung menuju kota pantai Brighton. Di kota inilah sejarah subkultur Mods dimulai pada tahun 1960-an.',
    ],
  },
  {
    id: '10IFeBwb7Yg', slug: 'whisky-tasting-markas-diageo',
    title: 'Whisky Tasting: Terbang Langsung ke Markas Diageo',
    date: '2026-09-05', duration: 223, country: null, city: 'Markas Diageo', category: 'kuliner', still: 'maxres1',
    excerpt: 'Terbang langsung menuju markas Diageo, salah satu produsen minuman terbesar di dunia, untuk sesi whisky tasting.',
    body: [],
  },
  {
    id: 'FsMv1sCmmRk', slug: 'washington-dc-le-meridien-lincoln-memorial',
    title: 'Menyusuri Washington DC dari Le Méridien ke Lincoln Memorial',
    date: '2026-09-05', duration: 592, country: 'amerika', city: 'Washington DC', category: 'jalan', still: 'maxres2',
    excerpt: 'Berjalan kaki dari hotel Le Méridien menyusuri pusat kota hingga Lincoln Memorial.',
    body: [],
  },
  {
    id: '6wctwf3QuKw', slug: 'qasr-al-watan-istana-kepresidenan-abu-dhabi',
    title: 'Qasr Al Watan: Megahnya Istana Kepresidenan Abu Dhabi',
    date: '2026-09-03', duration: 497, country: 'uea', city: 'Abu Dhabi', category: 'budaya', still: 'maxres1',
    excerpt: 'Menjelajahi ruang-ruang megah istana kepresidenan Abu Dhabi dan koleksi hadiah diplomatik dari berbagai negara.',
    body: [
      'Kali ini kami berkesempatan mengunjungi Qasr Al Watan, salah satu bangunan paling megah di Abu Dhabi, Uni Emirat Arab.',
      'Bukan hanya melihat kemegahan arsitektur istana, kami juga menjelajahi berbagai ruangan dan area di dalamnya, serta melihat koleksi hadiah diplomatik dari berbagai negara di dunia yang menjadi bagian dari hubungan dan pertukaran budaya antarnegara.',
      'Dari detail arsitektur yang luar biasa, ruangan-ruangan megah, hingga berbagai benda bersejarah dan hadiah kenegaraan, kunjungan ini memberikan pengalaman yang benar-benar berbeda.',
      { h: 'Yang akan Anda lihat di video ini' },
      { list: [
        'Kemegahan Qasr Al Watan dari luar hingga ke dalam',
        'Bagian dalam Istana Kepresidenan Abu Dhabi',
        'Arsitektur dan dekorasi istana yang luar biasa',
        'Koleksi hadiah diplomatik dari berbagai negara',
      ] },
    ],
  },
  {
    id: 'doUrZbBnED8', slug: 'the-bike-shed-london',
    title: 'The Bike Shed London: Surga Pecinta Motor di Tengah Kota',
    date: '2026-09-01', duration: 313, country: 'inggris', city: 'London', category: 'otomotif', still: 'maxres1',
    excerpt: 'Kafe, bar, galeri, barbershop, dan parkir motor indoor di bawah lengkung rel kereta Shoreditch.',
    body: [
      'Lokasinya di 384 Old Street, Shoreditch, London, dan tempat ini bukan sekadar kafe. Di dalam kompleksnya ada restoran, bar, toko apparel dan perlengkapan motor, galeri, barbershop, tattoo studio, serta parkir motor indoor.',
      'Yang menarik, Bike Shed menyebut dirinya sebagai "common ground" bagi orang-orang yang menyukai dunia roda dua, termasuk yang tidak mengendarai motor. Tempat ini mulai beroperasi sebagai venue permanen di Shoreditch pada 2015, di empat railway arches yang direnovasi.',
    ],
  },
  {
    id: 'yFwvjF0QzGw', slug: 'ace-cafe-london',
    title: 'Ace Cafe London: Titik Kumpul Para Bikers',
    date: '2026-09-01', duration: 354, country: 'inggris', city: 'London', category: 'otomotif', still: 'maxres3',
    excerpt: 'Berkunjung ke kafe legendaris yang lekat dengan sejarah dan budaya biker di Inggris.',
    body: [
      'Kali ini saya berkunjung ke Ace Cafe London, salah satu tempat ikonik yang lekat dengan sejarah dan budaya biker di Inggris.',
      'Bukan sekadar kafe biasa, Ace Cafe punya atmosfer yang berbeda: motor, mobil, musik, dan para pecinta otomotif bertemu dalam satu tempat. Di sini saya ingin melihat langsung seperti apa suasana tempat yang sudah begitu dikenal di kalangan biker dari berbagai negara.',
    ],
  },
  {
    id: 'rrtgVin2gz8', slug: 'museum-titanic-belfast',
    title: 'Suasana Museum Titanic di Belfast',
    date: '2026-08-31', duration: 298, country: 'irlandia', city: 'Belfast', category: 'budaya', still: 'maxres1',
    excerpt: 'Museum yang berdiri di bekas galangan kapal tempat RMS Titanic dibangun.',
    body: [
      'Titanic Belfast adalah museum ikonik di kota Belfast, Irlandia Utara, yang menceritakan sejarah pembangunan dan pelayaran kapal RMS Titanic.',
      'Museum ini berdiri di lokasi bekas galangan kapal tempat Titanic dibangun, lengkap dengan berbagai pameran tentang kehidupan di Belfast, proses pembuatannya, hingga kisah pelayaran Titanic.',
    ],
  },
  {
    id: 'mlHUCAMkUfI', slug: 'keliling-dublin-big-bus-hop-on-hop-off',
    title: 'Keliling Kota Dublin Naik Big Bus Hop-On Hop-Off',
    date: '2026-08-30', duration: 321, country: 'irlandia', city: 'Dublin', category: 'jalan', still: 'maxres2',
    excerpt: 'Melihat arsitektur dan tempat bersejarah Dublin dari atas bus tingkat beratap terbuka.',
    body: [
      'Mengisi waktu di Dublin, Irlandia, dengan cara terbaik: ikut city tour naik Big Bus Hop-On Hop-Off!',
      'Seru sekali bisa keliling melihat keindahan arsitektur kota, melewati tempat-tempat bersejarah, dan menikmati suasana Dublin dari atas bus tingkat beratap terbuka.',
    ],
  },
  {
    id: 'IjprLI0rgbE', slug: 'jameson-distillery-tour-dublin',
    title: 'Masuk ke Pabrik Whiskey Legendaris Irlandia: Jameson Distillery Tour',
    date: '2026-08-30', duration: 524, country: 'irlandia', city: 'Dublin', category: 'kuliner', still: 'maxres1',
    excerpt: 'Tur interaktif di Jameson Distillery Bow St., tempat lahirnya salah satu whiskey paling terkenal di dunia.',
    body: [
      'Tidak lengkap ke Dublin kalau belum mampir ke sini!',
      'Hari ini agenda kami fokus menjelajahi Jameson Distillery Bow St., tempat lahirnya salah satu whiskey paling terkenal di dunia sejak ratusan tahun lalu. Turnya interaktif, tempatnya estetik, dan kita bisa belajar banyak hal seputar sejarahnya di Irlandia.',
    ],
  },
  {
    id: 'iRqV2o8fVVs', slug: 'tiba-di-dublin',
    title: "Dublin, Irlandia: I'm Coming!",
    date: '2026-08-29', duration: 300, country: 'irlandia', city: 'Dublin', category: 'jalan', still: 'maxres1',
    excerpt: 'Hari pertama di Dublin, dari bandara menuju pusat kota.',
    body: [],
  },
  {
    id: 'H-knOlwnYnA', slug: 'guinness-storehouse-dublin',
    title: 'Menjelajahi Guinness Storehouse, Dublin',
    date: '2026-08-29', duration: 1076, country: 'irlandia', city: 'Dublin', category: 'kuliner', still: 'maxres1',
    excerpt: 'Tujuh lantai museum interaktif berbentuk gelas pint raksasa, dengan Gravity Bar di puncaknya.',
    body: [
      "Tempat ini adalah bekas pabrik fermentasi bir hitam legendaris Irlandia setinggi tujuh lantai yang kini diubah menjadi museum interaktif raksasa. Lokasinya berada di St. James's Gate, Dublin.",
      'Bagian dalam gedungnya unik karena dirancang menyerupai gelas pint raksasa. Di puncaknya terdapat Gravity Bar, bar kaca 360 derajat tempat pengunjung bisa menikmati kota Dublin dari ketinggian.',
    ],
  },
  {
    id: '2eOSspToabs', slug: 'lari-pagi-irvine-spectrum-center',
    title: 'Lari Pagi di Irvine Spectrum Center, California',
    date: '2026-08-28', duration: 190, country: 'amerika', city: 'Irvine', category: 'olahraga', still: 'maxres1', vertical: true,
    excerpt: 'Memulai hari dengan lari pagi di salah satu pusat belanja populer di California.',
    body: [],
  },
  {
    id: 'u91Vy7sdw9I', slug: 'huntington-beach-california',
    title: 'Akhirnya ke Huntington Beach',
    date: '2026-08-28', duration: 367, country: 'amerika', city: 'Huntington Beach', category: 'jalan', still: 'maxres3', vertical: true,
    excerpt: 'Menikmati suasana pantai dan dermaga Huntington Beach di California.',
    body: [],
  },
  {
    id: '-6KR8F6fFc4', slug: 'kunjungan-kerja-harvard-business-school',
    title: 'Kunjungan Kerja ke Harvard Business School',
    date: '2026-08-27', duration: 228, country: 'amerika', city: 'Boston', category: 'jalan', still: 'maxres2', vertical: true,
    excerpt: 'Kunjungan kerja sekaligus silaturahmi, bertukar pikiran seputar dunia bisnis global.',
    body: [
      'Kunjungan kerja sekaligus silaturahmi ke Harvard Business School. Banyak bertukar pikiran dan belajar hal baru seputar dunia bisnis global hari ini.',
    ],
  },
  {
    id: 'TZrJ7WIUYM4', slug: 'betsy-ross-house-philadelphia',
    title: 'Berkunjung ke Betsy Ross House, Rumah Penjahit Bendera Amerika Pertama',
    date: '2026-08-27', duration: 185, country: 'amerika', city: 'Philadelphia', category: 'budaya', still: 'maxres1', vertical: true,
    excerpt: 'Menelusuri sejarah bendera Amerika di rumah Betsy Ross, Philadelphia.',
    body: [],
  },
  {
    id: 'cBrOz-L76EM', slug: 'reading-terminal-market-philadelphia',
    title: 'Jalan-jalan ke Reading Terminal Market, Hard Rock Cafe & Pendawa Market',
    date: '2026-08-27', duration: 392, country: 'amerika', city: 'Philadelphia', category: 'kuliner', still: 'maxres1', vertical: true,
    excerpt: 'Mampir ke pasar bersejarah Reading Terminal Market dan Hard Rock Cafe di Philadelphia.',
    body: [],
  },
  {
    id: 'ZR1E9ptrV5A', slug: 'washington-dc-white-house-lincoln-memorial',
    title: 'Jalan-jalan di Washington DC: White House dan Lincoln Memorial',
    date: '2026-08-27', duration: 308, country: 'amerika', city: 'Washington DC', category: 'jalan', still: 'maxres2', vertical: true,
    excerpt: 'Dari Gedung Putih hingga Lincoln Memorial, menyusuri ikon-ikon ibu kota Amerika.',
    body: [],
  },
  {
    id: 'ZDJrK-fcS2k', slug: 'cek-harga-pasar-amerika',
    title: 'Market Visit: Cek Harga Pasar Amerika Setelah Kebijakan Baru Trump',
    date: '2026-08-26', duration: 468, country: 'amerika', city: null, category: 'jalan', still: 'maxres1', vertical: true,
    excerpt: 'Mampir ke Costco, PGA Tour Superstore, dan Dave & Buster\'s untuk melihat harga-harga terbaru.',
    body: [
      'Tiga tempat yang kami datangi di video ini:',
      { list: [
        'Costco: jaringan grosir terbesar di Amerika yang terkenal karena semua barang dijual dalam ukuran jumbo, dan pengunjung wajib memiliki kartu membership.',
        'PGA Tour Superstore: toko ritel perlengkapan golf terbesar dan terlengkap di Amerika. Surga bagi para pencinta golf.',
        "Dave & Buster's: tempat hiburan populer yang menggabungkan restoran besar dengan arena permainan arcade untuk orang dewasa.",
      ] },
    ],
  },
  {
    id: '37oQTYK5Na8', slug: 'hollywood-walk-of-fame-amoeba-music',
    title: 'Hollywood: Walk of Fame, Amoeba Music & Harry Potter Show',
    date: '2026-08-25', duration: 231, country: 'amerika', city: 'Los Angeles', category: 'jalan', still: 'maxres2', vertical: true,
    excerpt: 'Menyusuri Hollywood Walk of Fame, toko musik Amoeba, hingga pertunjukan Harry Potter.',
    body: [],
  },
  {
    id: 'KSnKrGa-Poo', slug: 'mendarat-di-la-santa-monica',
    title: 'Mendarat di LA: Jalan-jalan Sore di Santa Monica Yacht Harbor',
    date: '2026-08-25', duration: 206, country: 'amerika', city: 'Los Angeles', category: 'jalan', still: 'maxres3', vertical: true,
    excerpt: 'Rute hari pertama di Amerika: suasana pantai California dan jejak sejarah Route 66.',
    body: [],
  },
  {
    id: '4LLgqnUvhgY', slug: 'hut-ri-81-istana-negara',
    title: 'HUT RI ke-81 di Istana Negara',
    date: '2026-08-21', duration: 378, country: 'indonesia', city: 'Jakarta', category: 'budaya', still: 'maxres3',
    excerpt: 'Suasana perayaan Hari Ulang Tahun ke-81 Republik Indonesia di Istana Negara.',
    body: [],
  },
  {
    id: 'JxbYYaw61IQ', slug: 'harvard-university-kampus-impian-dunia',
    title: 'Harvard University: Kampus Impian Dunia',
    date: '2026-04-19', duration: 203, country: 'amerika', city: 'Cambridge', category: 'budaya', still: 'maxres1', vertical: true,
    excerpt: 'Menjelajahi lingkungan kampus, bangunan bersejarah, hingga Harvard Business School.',
    body: [
      'Akhirnya bisa menginjakkan kaki di salah satu kampus paling terkenal di dunia: Harvard University!',
      'Di video ini saya mengajak kamu menjelajahi suasana Harvard, mulai dari lingkungan kampus, bangunan bersejarah, hingga Harvard Business School. Seperti apa sebenarnya suasana kampus yang melahirkan begitu banyak tokoh dan pemimpin dunia?',
      'Bukan hanya melihat dari foto atau internet, kali ini saya melihatnya langsung dari dekat. Ada banyak hal menarik yang ternyata berbeda dari bayangan saya sebelumnya.',
    ],
  },
  {
    id: 'xAb3EWMAc-o', slug: 'transit-dubai-emirates-a380-business-class',
    title: 'Transit Dubai, Terbang ke London dengan Business Class Emirates A380',
    date: '2026-04-17', duration: 297, country: 'uea', city: 'Dubai', category: 'jalan', still: 'maxres2', vertical: true,
    excerpt: 'Transit di Dubai, lalu melanjutkan penerbangan ke London di kelas bisnis Emirates A380.',
    body: [],
  },
  {
    id: 'E3rCxGVV3WE', slug: 'keliling-miami-hard-rock-terrace',
    title: 'Keliling Miami: Makan Unik dan Berakhir di Hard Rock Terrace',
    date: '2026-04-15', duration: 361, country: 'amerika', city: 'Miami', category: 'kuliner', still: 'maxres1',
    excerpt: 'Berkeliling Miami, mencoba makanan unik, dan menutup hari di Hard Rock Terrace.',
    body: [],
  },
  {
    id: '0J8xmnqRTtQ', slug: 'espanola-way-miami',
    title: 'Hidden Gem Miami: Española Way dan Makan Malam',
    date: '2026-04-14', duration: 200, country: 'amerika', city: 'Miami', category: 'kuliner', still: 'maxres2',
    excerpt: 'Menyusuri Española Way yang hidup di malam hari, lalu makan malam di sana.',
    body: [],
  },
  {
    id: 'G58drdouivg', slug: 'miami-open-hard-rock-stadium',
    title: 'Pertama Kali Nonton Miami Open di Hard Rock Stadium',
    date: '2026-04-14', duration: 417, country: 'amerika', city: 'Miami', category: 'olahraga', still: 'maxres1',
    excerpt: 'Pengalaman pertama menonton tenis secara langsung, dengan atmosfer stadion yang luar biasa.',
    body: [
      'Akhirnya kesampaian juga merasakan langsung serunya Miami Open di Hard Rock Stadium, Miami!',
      'Ini adalah pengalaman pertama saya menonton pertandingan tenis secara langsung di salah satu venue olahraga terbesar di Miami. Bukan cuma pertandingannya yang seru, tapi atmosfer stadionnya benar-benar luar biasa. Dari suasana penonton, kemegahan stadion, sampai energi yang terasa sepanjang pertandingan, semuanya memberikan pengalaman yang berbeda dibanding menonton dari layar.',
      'Di video ini saya mengajak kalian melihat suasana Hard Rock Stadium dari dalam, mulai dari perjalanan masuk, kondisi stadion, area penonton, hingga atmosfer saat pertandingan berlangsung.',
    ],
  },
  {
    id: 'Syv-jTi1Xlk', slug: 'vespa-world-days-2022-bali',
    title: 'Vespa World Days 2022 Bali: Dari Mimpi, Akhirnya Terwujud demi Indonesia',
    date: '2025-07-05', duration: 249, country: 'indonesia', city: 'Bali', category: 'otomotif', still: 'maxres3',
    excerpt: 'Di balik terselenggaranya Vespa World Days Bali, event Vespa internasional pertama di Asia.',
    body: [
      'Bahagia bisa menjadi bagian dari perjalanan besar di balik terselenggaranya Vespa World Days (VWD) Bali, event Vespa internasional pertama di Asia.',
      'Dengan waktu persiapan yang sangat singkat, kami berusaha mewujudkan sesuatu yang belum pernah ada sebelumnya: menghadirkan ribuan pecinta Vespa dari seluruh dunia ke Pulau Dewata. Acara yang seharusnya digelar tahun 2020 akhirnya mundur ke 2022 karena Covid-19.',
      'Event ini bukan tanpa kekurangan. Namun dengan segala keterbatasan, tim dan komunitas kami berjuang sekuat tenaga untuk menghadirkan pengalaman tak terlupakan bagi semua peserta.',
      { quote: 'Ini bukan hanya soal Vespa, tapi tentang semangat, persaudaraan, dan mimpi yang menjadi nyata.' },
      'Terima kasih untuk semua yang hadir, mendukung, dan percaya bahwa Bali layak menjadi tuan rumah sejarah ini.',
    ],
  },
  {
    id: '6lqCKCfAF3Q', slug: 'the-alp-days-2019', playlist: 'PLKdbeN7DZ0hbK_2BHrwyJoMHkS_vbMC31',
    title: 'The Alp Days 2019: Sensasi Naik Vespa di Pegunungan Alpen',
    date: '2025-06-30', duration: 700, country: 'austria', city: 'Grossglockner', category: 'otomotif', still: 'maxres1',
    excerpt: 'Berkendara Vespa di jalur pegunungan Grossglockner, gunung tertinggi di Austria, dalam The Alp Days ke-10.',
    body: [
      'The Alp Days ke-10 pada tahun 2019 membawa kami berkendara Vespa di Grossglockner, gunung tertinggi di Austria.',
      'The Alp Days adalah perayaan tahunan Vespa terbesar di Eropa yang diadakan di Zell am See, Austria, sejak tahun 2010. Acara ini menarik lebih dari 5.000 penggemar Vespa dari berbagai negara untuk berkumpul dan menikmati keindahan pegunungan Alpen sambil berkendara dengan skuter klasik mereka.',
      'Video ini adalah pembuka playlist The Alp Days 2019 di channel kami. Ada sepuluh video yang mendokumentasikan perjalanan ini, dari unboxing goodie bag, aksi freestyle Vespa, perjalanan ke Bendungan Kaprun, sampai bendera Indonesia berkibar di acara penyambutan.',
    ],
  },
  {
    id: 'WFEzy_B2m60', slug: 'piramida-dan-sphinx-giza-mesir',
    title: 'Melihat Langsung Piramida dan Sphinx di Giza, Keajaiban Dunia yang Legendaris',
    date: '2026-10-17', duration: 751, country: 'mesir', city: 'Giza', category: 'jalan', still: 'maxres2',
    image: 'assets/img/piramida-giza.jpg', // frame foto dari menit 6:07 pada video
    excerpt: 'Akhirnya sampai di Piramida Giza, salah satu tempat paling legendaris di dunia, dan melihat kemegahannya dari dekat.',
    body: [
      'Akhirnya sampai juga di salah satu tempat paling legendaris di dunia: Piramida Giza, Mesir!',
      'Selama ini kita mungkin hanya melihat Piramida Mesir lewat buku sejarah, televisi, atau foto di internet. Kali ini, saya berkesempatan datang langsung dan menyaksikan kemegahan bangunan bersejarah yang telah berdiri selama ribuan tahun.',
      'Piramida Giza adalah salah satu peninggalan peradaban Mesir Kuno yang paling terkenal. Berdiri megah di tengah hamparan gurun, bangunan raksasa ini menyimpan banyak cerita tentang sejarah, kebudayaan, dan kemampuan manusia pada masa lampau.',
      'Dalam video ini kita melihat suasana kawasan Piramida Giza dari dekat, menikmati pemandangan piramida yang ikonik, dan merasakan pengalaman berada langsung di salah satu destinasi wisata paling terkenal di dunia. Rasanya tentu berbeda dibandingkan hanya melihatnya melalui layar.',
    ],
  },
  {
    id: 'oBNSym5Wccw', slug: 'mumi-firaun-museum-peradaban-mesir',
    title: 'Melihat Mumi Firaun Asli di Museum Peradaban Mesir, Kairo',
    date: '2026-10-17', duration: 804, country: 'mesir', city: 'Kairo', category: 'budaya', still: 'maxres3',
    excerpt: 'Menyaksikan mumi para raja dan ratu Mesir Kuno di National Museum of Egyptian Civilization (NMEC).',
    body: [
      "Di Museum of Egyptian Civilization (NMEC), Kairo, tersimpan 22 mumi kerajaan: 18 raja atau firaun dan 4 ratu. Mumi-mumi ini dipindahkan ke sana melalui prosesi megah bernama The Pharaohs' Golden Parade.",
      'Di antaranya adalah mumi Ramses II, Seti I, Thutmose III, dan Ratu Hatshepsut.',
      { h: 'Catatan sejarah' },
      { list: [
        'Tidak semua artefak firaun dipindahkan ke NMEC. Egyptian Museum di Tahrir tetap menjadi museum bersejarah dengan koleksi Mesir Kuno.',
        '1902 adalah tahun pembukaan museum lama, sedangkan 2021 adalah tahun pemindahan mumi kerajaan ke NMEC.',
      ] },
    ],
  },
  {
    id: 'Y88PpJhBUKY', slug: 'siwa-essence-oils-giza',
    title: 'Parfum Khas Mesir: Mampir ke Siwa Essence Oils, Giza',
    date: '2026-10-17', duration: 236, country: 'mesir', city: 'Giza', category: 'jalan', still: 'maxres2',
    excerpt: 'Mampir ke toko minyak wangi Siwa Essence Oils di Giza untuk mengenal parfum khas Mesir.',
    body: [],
  },
  {
    id: 'mvm9OcmOdrY', slug: 'city-tour-kairo-sungai-nil',
    title: 'City Tour Kairo: Menyusuri Sungai Nil dan Kota Bersejarah Mesir',
    date: '2026-10-16', duration: 324, country: 'mesir', city: 'Kairo', category: 'jalan', still: 'maxres2',
    excerpt: 'Berkeliling Kairo, menyusuri Sungai Nil dan kawasan kota bersejarah Mesir.',
    body: [],
  },
  {
    id: 'geJAUz7t-bw', slug: 'makam-imam-syafii-masjid-amr-bin-ash-kairo',
    title: "Berkunjung ke Makam Imam Syafi'i dan Masjid Tertua Amr bin Ash di Kairo",
    date: '2026-10-16', duration: 377, country: 'mesir', city: 'Kairo', category: 'budaya', still: 'maxres2',
    excerpt: "Napak tilas sejarah Islam di Kairo: makam Imam Syafi'i dan masjid pertama di benua Afrika.",
    body: [
      "Perjalanan di Kairo kali ini terasa sangat spesial dan penuh emosi. Kita berkunjung ke Makam Imam Syafi'i dan Masjid Amr bin Ash untuk napak tilas sejarah Islam yang sangat lekat dengan masyarakat Indonesia.",
      "Destinasi pertama adalah kompleks pemakaman Imam Syafi'i, ulama besar pendiri mazhab fikih yang mayoritas kita ikuti di tanah air. Di sini kita melihat langsung kubah kayu bersejarah yang menaungi tempat peristirahatan terakhir sang Imam.",
      "Perjalanan berlanjut ke kawasan Fustat (Kairo Lama) untuk mengunjungi Masjid Amr bin Ash, masjid pertama yang dibangun di seluruh benua Afrika oleh sahabat Rasulullah SAW pada tahun 641–642 Masehi. Masjid ini sudah berdiri kokoh lebih dari 1.400 tahun, dan menjadi tempat Imam Syafi'i mengajar ratusan tahun lalu.",
    ],
  },
  {
    id: 'VJigbh8L6R0', slug: 'indonesia-ke-mesir-rute-bandara-kairo',
    title: 'Indonesia ke Mesir: Rute ke Bandara Kairo dan Menyusuri Sejarah Kota',
    date: '2026-10-15', duration: 279, country: 'mesir', city: 'Kairo', category: 'jalan', still: 'maxres2',
    excerpt: 'Awal perjalanan ke Mesir: rute dari Indonesia menuju bandara Kairo.',
    body: [],
  },
  {
    id: 'piSW55NDLKg', slug: 'keliling-chicago-naik-corvette-biru-starbucks-reserve',
    title: 'Keliling Chicago Naik Corvette Biru: Starbucks Reserve Roastery dan Belanja Outlet',
    date: '2026-12-21', duration: 858, country: 'amerika', city: 'Chicago', category: 'jalan',
    excerpt: 'Keliling Chicago naik Corvette biru, Juli 2023: mampir ke Starbucks Reserve Roastery, belanja di outlet, dan menikmati jalanan kota.',
    body: [
      'Keliling Chicago naik Corvette biru, Juli 2023: mampir ke Starbucks Reserve Roastery, belanja di outlet, dan menikmati jalanan kota.',
    ],
  },
  {
    id: 'mUdYmjujGjg', slug: 'chicago-seharian-kandang-bulls-united-center-sarapan-diner',
    title: 'Chicago Seharian: Kandang Bulls United Center, Sarapan Diner Amerika, dan Jalan-jalan Kota',
    date: '2026-12-21', duration: 782, country: 'amerika', city: 'Chicago', category: 'olahraga',
    excerpt: 'Seharian di Chicago, Juli 2023: ke United Center, kandang Chicago Bulls, makan di diner Amerika, dan jalan-jalan keliling kota.',
    body: [
      'Seharian di Chicago, Juli 2023: ke United Center, kandang Chicago Bulls, makan di diner Amerika, dan jalan-jalan keliling kota.',
    ],
  },
  {
    id: 'WJhIPR4Eb40', slug: 'dari-milwaukee-ke-chicago-pabrik-harley-davidson-dealer',
    title: 'Dari Milwaukee ke Chicago: Pabrik Harley-Davidson, Dealer Chicago, dan Sosis Polish Malam',
    date: '2026-12-21', duration: 588, country: 'amerika', city: 'Chicago', category: 'otomotif',
    excerpt: 'Dari Milwaukee ke Chicago, Juli 2023: kunjungan ke pabrik Harley-Davidson, city ride, piknik bersama teman-teman Indonesia, mampir ke dealer Harley Chicago, lalu sosis Polish di malam hari.',
    body: [
      'Dari Milwaukee ke Chicago, Juli 2023: kunjungan ke pabrik Harley-Davidson, city ride, piknik bersama teman-teman Indonesia, mampir ke dealer Harley Chicago, lalu sosis Polish di malam hari.',
    ],
  },
  {
    id: 'VHPyWL41yPU', slug: 'harley-davidson-homecoming-2023-di-milwaukee-festival-dan',
    title: 'Harley-Davidson Homecoming 2023 di Milwaukee: Festival dan Pesta Jalanan',
    date: '2026-12-21', duration: 856, country: 'amerika', city: 'Milwaukee', category: 'otomotif',
    excerpt: 'Perjalanan ke Milwaukee, Amerika, Juli 2023, merayakan 120th Anniversary Harley-Davidson di Homecoming Festival.',
    body: [
      'Perjalanan ke Milwaukee, Amerika, Juli 2023, merayakan 120th Anniversary Harley-Davidson di Homecoming Festival. Parade motor, suasana festival, dan pesta jalanan sampai malam bersama Dokter Imam dan teman-teman komunitas.',
    ],
  },
  {
    id: 'SV5_d9u8g_A', slug: 'los-angeles-2021-dari-tokyo-tiba-di-lax-walk-of-fame-dan-hard',
    title: 'Los Angeles 2021: Dari Tokyo Tiba di LAX, Walk of Fame dan Hard Rock Cafe',
    date: '2026-12-20', duration: 855, country: 'amerika', city: 'Los Angeles', category: 'jalan',
    excerpt: 'Perjalanan di Los Angeles tahun 2021: dari Tokyo tiba di bandara LAX, berjalan di Hollywood Walk of Fame, lalu makan di Hard Rock Cafe. Selamat menonton!',
    body: [
      'Perjalanan di Los Angeles tahun 2021: dari Tokyo tiba di bandara LAX, berjalan di Hollywood Walk of Fame, lalu makan di Hard Rock Cafe. Selamat menonton!',
    ],
  },
  {
    id: 'DZWPC8KZvT4', slug: 'main-golf-di-st-andrews-castle-course-swilcan-bridge-dan',
    title: 'Main Golf di St Andrews: Castle Course, Swilcan Bridge, dan Jigger Inn',
    date: '2026-12-20', duration: 569, country: 'skotlandia', city: 'St Andrews', category: 'olahraga',
    excerpt: 'Hari kedua di St Andrews, Skotlandia, 2 Mei 2023. Bermain golf di Castle Course dengan pemandangan tebing dan laut, berjalan di Old Course, makan siang di clubhouse, lalu malam hari di…',
    body: [
      'Hari kedua di St Andrews, Skotlandia, 2 Mei 2023. Bermain golf di Castle Course dengan pemandangan tebing dan laut, berjalan di Old Course, makan siang di clubhouse, lalu malam hari di Jigger Inn. Selamat menonton!',
    ],
  },
  {
    id: 'GrLUBlBPeVk', slug: 'seru-nonton-chicago-marathon-2023-lalu-pulang',
    title: 'Seru! Nonton Chicago Marathon 2023 lalu Pulang',
    date: '2026-12-19', duration: 1879, country: 'amerika', city: 'Chicago', category: 'olahraga',
    excerpt: 'Hari ke-6 di Chicago, 8 Oktober 2023. Menonton Bank of America Chicago Marathon dari pinggir lintasan, berjalan di jalan yang ditutup, berfoto di Grant Park dan Millennium Park, lalu pulang.',
    body: [
      'Hari ke-6 di Chicago, 8 Oktober 2023. Menonton Bank of America Chicago Marathon dari pinggir lintasan, berjalan di jalan yang ditutup, berfoto di Grant Park dan Millennium Park, lalu pulang.',
    ],
  },
  {
    id: 'pgHw9iXTGvI', slug: 'henry-ford-museum-mobil-klasik-dan-lokomotif-raksasa',
    title: 'Henry Ford Museum. Mobil Klasik & Lokomotif Raksasa',
    date: '2026-12-18', duration: 933, country: 'amerika', city: 'Dearborn', category: 'budaya',
    excerpt: 'Hari keempat di Amerika: keliling The Henry Ford Museum di Dearborn, dari mobil klasik, mobil kepresidenan, sampai lokomotif raksasa.',
    body: [
      'Hari keempat di Amerika: keliling The Henry Ford Museum di Dearborn, dari mobil klasik, mobil kepresidenan, sampai lokomotif raksasa.',
    ],
  },
  {
    id: 'l_CraoiH3Jg', slug: 'detroit-motown-museum-harley-davidson-dan-stadion-tigers',
    title: 'Detroit! Motown Museum, Harley-Davidson, dan Stadion Tigers',
    date: '2026-12-18', duration: 697, country: 'amerika', city: 'Detroit', category: 'budaya',
    excerpt: 'Hari ketiga di Amerika: road trip ke Detroit, mengunjungi Motown Museum, dealer Harley-Davidson, dan stadion Tigers Comerica Park.',
    body: [
      'Hari ketiga di Amerika: road trip ke Detroit, mengunjungi Motown Museum, dealer Harley-Davidson, dan stadion Tigers Comerica Park.',
    ],
  },
  {
    id: 'ZNvTa_Sxb7w', slug: 'jalan-jalan-di-chicago-dan-berburu-di-pga-tour-superstore',
    title: 'Jalan-jalan di Chicago dan Berburu di PGA Tour Superstore',
    date: '2026-12-18', duration: 383, country: 'amerika', city: 'Chicago', category: 'olahraga',
    excerpt: 'Hari kedua di Amerika: jalan-jalan di Chicago dan berburu perlengkapan golf di PGA Tour Superstor',
    body: [
      'Hari kedua di Amerika: jalan-jalan di Chicago dan berburu perlengkapan golf di PGA Tour Superstor',
    ],
  },
  {
    id: 'QWh1piv4NDo', slug: 'balik-ke-chicago-makan-di-lou-mitchell-s-route-66-dan-malam',
    title: "Balik ke Chicago: Makan di Lou Mitchell's Route 66 dan Malam Mingguan",
    date: '2026-12-18', duration: 727, country: 'amerika', city: 'Chicago', category: 'kuliner',
    excerpt: 'Hari kelima di Amerika: kembali ke Chicago, makan di Lou Mitchell restoran Route 66, lalu malam mingguan di kota.',
    body: [
      'Hari kelima di Amerika: kembali ke Chicago, makan di Lou Mitchell restoran Route 66, lalu malam mingguan di kota.',
    ],
  },
  {
    id: 'DiVZQ5ZbrEU', slug: 'tiba-di-amerika-masuk-museum-harley-davidson-di-milwaukee',
    title: 'Tiba di Amerika! Masuk Museum Harley-Davidson di Milwaukee',
    date: '2026-12-18', duration: 797, country: 'amerika', city: 'Milwaukee', category: 'otomotif',
    excerpt: 'Hari pertama di Amerika: tiba di Chicago, lalu berkunjung ke Museum Harley-Davidson di Milwaukee.',
    body: [
      'Hari pertama di Amerika: tiba di Chicago, lalu berkunjung ke Museum Harley-Davidson di Milwaukee.',
    ],
  },
  {
    id: '0BUM5YA5eYs', slug: 'anniversary-pertama-law-riders-indonesia-inauguration-ride',
    title: 'Anniversary Pertama Law Riders Indonesia: Inauguration Ride 2022 dan Malam Konser',
    date: '2026-12-17', duration: 582, country: 'indonesia', city: null, category: 'otomotif',
    excerpt: 'Anniversary pertama Law Riders Indonesia: Inauguration Ride 2022 pada 22 Oktober dan malam konser anniversary festival pada 30 Oktober.',
    body: [
      'Anniversary pertama Law Riders Indonesia: Inauguration Ride 2022 pada 22 Oktober dan malam konser anniversary festival pada 30 Oktober.',
    ],
  },
  {
    id: 'pMXTNLOcjWU', slug: 'makan-steak-di-michael-jordan-s-steak-house-chicago',
    title: "Makan Steak di Michael Jordan's Steak House, Chicago",
    date: '2026-12-16', duration: 1037, country: 'amerika', city: 'Chicago', category: 'kuliner',
    excerpt: "Hari ke-7 perjalanan ke Amerika (16 Oktober 2022): mampir ke Global Market & Food Hall, menyusuri jalanan kota Chicago, lalu makan steak di Michael Jordan's Steak House.",
    body: [
      "Hari ke-7 perjalanan ke Amerika (16 Oktober 2022): mampir ke Global Market & Food Hall, menyusuri jalanan kota Chicago, lalu makan steak di Michael Jordan's Steak House.",
    ],
  },
  {
    id: 'kU4iz8-R1uw', slug: 'pulang-ke-indonesia-hari-terakhir-di-amerika',
    title: 'Pulang ke Indonesia: Hari Terakhir di Amerika',
    date: '2026-12-16', duration: 320, country: 'amerika', city: null, category: 'jalan',
    excerpt: 'Hari terakhir perjalanan ke Amerika (20-21 Oktober 2022): suasana di bandara, menunggu di terminal, keliling melihat toko-toko, sampai naik ke pesawat untuk pulang ke Indonesia.',
    body: [
      'Hari terakhir perjalanan ke Amerika (20-21 Oktober 2022): suasana di bandara, menunggu di terminal, keliling melihat toko-toko, sampai naik ke pesawat untuk pulang ke Indonesia.',
    ],
  },
  {
    id: 'iSmC-8U3BZ4', slug: 'terbang-ke-new-york-malam-pertama-di-times-square',
    title: 'Terbang ke New York! Malam Pertama di Times Square',
    date: '2026-12-16', duration: 1025, country: 'amerika', city: 'New York', category: 'jalan',
    excerpt: 'Hari ke-8 perjalanan ke Amerika (17 Oktober 2022): terbang dari Chicago ke New York, tiba malam hari, lalu berjalan di Times Square dan mampir ke Hard Rock Cafe.',
    body: [
      'Hari ke-8 perjalanan ke Amerika (17 Oktober 2022): terbang dari Chicago ke New York, tiba malam hari, lalu berjalan di Times Square dan mampir ke Hard Rock Cafe.',
    ],
  },
  {
    id: 'gCq0kcPDAdk', slug: 'berangkat-ke-amerika-tiba-di-chicago-dan-di-titik-awal-route',
    title: 'Berangkat ke Amerika! Tiba di Chicago dan di Titik Awal Route 66',
    date: '2026-12-16', duration: 713, country: 'amerika', city: 'Chicago', category: 'jalan',
    excerpt: 'Perjalanan panjang ke Amerika: berangkat dari bandara, naik pesawat, transit di Jepang, sampai tiba di Chicago, 10 Oktober 2022.',
    body: [
      'Perjalanan panjang ke Amerika: berangkat dari bandara, naik pesawat, transit di Jepang, sampai tiba di Chicago, 10 Oktober 2022.',
      'Kami melewati check-in dan gate bandara, terbang bersama ANA, transit, lalu mendarat di Chicago. Dari bandara kami naik mobil menuju pusat kota, melewati gedung-gedung tinggi Chicago, makan malam bersama, dan beristirahat di hotel.',
      'Perjalanan Amerika Oktober 2022, hari pertama dari 11 hari.',
    ],
  },
  {
    id: 'ZuQTlWpusYg', slug: 'tiba-di-dubai-keliling-madinat-jumeirah-dan-makan-malam-di-ce',
    title: 'Tiba di Dubai! Keliling Madinat Jumeirah dan Makan Malam di Ce La Vi',
    date: '2026-12-16', duration: 447, country: 'uea', city: 'Dubai', category: 'jalan',
    excerpt: 'Hari pertama perjalanan di Dubai, 17 Juni 2022. Keliling Madinat Jumeirah dan makan malam di Ce La Vi.',
    body: [
      'Hari pertama perjalanan di Dubai, 17 Juni 2022. Keliling Madinat Jumeirah dan makan malam di Ce La Vi.',
    ],
  },
  {
    id: 'VyYr62ElsGM', slug: 'visit-produk-mayora-di-toko-asia-amerika',
    title: 'Visit Produk Mayora di Toko Asia Amerika',
    date: '2026-12-16', duration: 762, country: 'amerika', city: 'Wisconsin', category: 'jalan',
    excerpt: 'Hari ke-6 perjalanan ke Amerika (15 Oktober 2022): berkunjung ke toko Asian Foods di Wisconsin untuk melihat langsung produk-produk Indonesia yang dijual di sana, termasuk produk Mayora…',
    body: [
      'Hari ke-6 perjalanan ke Amerika (15 Oktober 2022): berkunjung ke toko Asian Foods di Wisconsin untuk melihat langsung produk-produk Indonesia yang dijual di sana, termasuk produk Mayora seperti Kopiko, Beng-Beng dan Danisa.',
    ],
  },
  {
    id: 'RdyHUdjLixQ', slug: 'gold-souk-dubai-es-krim-susu-unta-dan-makan-siang-di-puncak',
    title: 'Gold Souk Dubai, Es Krim Susu Unta, dan Makan Siang di Puncak Burj Khalifa',
    date: '2026-12-16', duration: 613, country: 'uea', city: 'Dubai', category: 'jalan',
    excerpt: 'Hari kedua di Dubai, 18 Juni 2022. Gold Souk, es krim susu unta, dan makan siang di Burj Khalifa.',
    body: [
      'Hari kedua di Dubai, 18 Juni 2022. Gold Souk, es krim susu unta, dan makan siang di Burj Khalifa.',
    ],
  },
  {
    id: 'MKflzLdqu2k', slug: 'sarapan-di-lou-mitchell-s-restoran-legendaris-route-66-di',
    title: "Sarapan di Lou Mitchell's, Restoran Legendaris Route 66 di Chicago",
    date: '2026-12-16', duration: 297, country: 'amerika', city: 'Chicago', category: 'kuliner',
    excerpt: "Sarapan di Lou Mitchell's, diner legendaris di Route 66 Chicago, lalu road trip menuju dealer Harley-Davidson, 13 Oktober 2022.",
    body: [
      "Sarapan di Lou Mitchell's, diner legendaris di Route 66 Chicago, lalu road trip menuju dealer Harley-Davidson, 13 Oktober 2022.",
      'Kami masuk ke restoran yang sudah berdiri sejak 1923, menikmati sarapannya, membawa pulang placemat Route 66, kemudian berkendara keluar kota sampai tiba di dealer Harley-Davidson.',
      'Perjalanan Amerika Oktober 2022, hari ke-4 dari 11 hari.',
    ],
  },
  {
    id: 'MAQK34vH2p8', slug: 'petik-apel-dan-labu-di-kebun-musim-gugur-amerika',
    title: 'Petik Apel dan Labu di Kebun Musim Gugur Amerika',
    date: '2026-12-16', duration: 270, country: 'amerika', city: 'Kebun Apel Leffel Roots', category: 'jalan',
    excerpt: 'Petik apel dan melihat ladang labu di kebun apel musim gugur Amerika, Leffel Roots Apple Orchard, 14 Oktober 2022.',
    body: [
      'Petik apel dan melihat ladang labu di kebun apel musim gugur Amerika, Leffel Roots Apple Orchard, 14 Oktober 2022.',
      'Kami berkendara dari Chicago menuju kebun apel, mampir di toko hasil kebun yang penuh apel dan labu, lalu berjalan keliling kebun dan ladang di tengah pemandangan musim gugur.',
      'Perjalanan Amerika Oktober 2022, hari ke-5 dari 11 hari.',
    ],
  },
  {
    id: 'BgCrA5fRx8k', slug: 'golf-di-jumeirah-golf-estates-dan-malam-di-atlantis-the-palm',
    title: 'Golf di Jumeirah Golf Estates dan Malam di Atlantis The Palm',
    date: '2026-12-16', duration: 377, country: 'uea', city: 'Dubai', category: 'olahraga',
    excerpt: 'Hari keempat di Dubai, 20 Juni 2022. Golf di Jumeirah Golf Estates dan malam di Atlantis The Palm.',
    body: [
      'Hari keempat di Dubai, 20 Juni 2022. Golf di Jumeirah Golf Estates dan malam di Atlantis The Palm.',
    ],
  },
  {
    id: 'AlcS4nexZOw', slug: 'road-trip-ke-boston-dan-keliling-kampus-harvard',
    title: 'Road Trip ke Boston dan Keliling Kampus Harvard',
    date: '2026-12-16', duration: 1562, country: 'amerika', city: 'Boston', category: 'budaya',
    excerpt: 'Hari ke-9 perjalanan ke Amerika (18 Oktober 2022): road trip dari New York ke Boston, sarapan di perjalanan, lalu berkeliling Harvard Square dan kampus Harvard.',
    body: [
      'Hari ke-9 perjalanan ke Amerika (18 Oktober 2022): road trip dari New York ke Boston, sarapan di perjalanan, lalu berkeliling Harvard Square dan kampus Harvard. Malamnya kembali ke New York dan mencoba kuliner The Halal Guys.',
    ],
  },
  {
    id: '5HncDQ4rEM8', slug: 'keliling-chicago-patung-michael-jordan-dan-cloud-gate-the-bean',
    title: 'Keliling Chicago: Patung Michael Jordan dan Cloud Gate The Bean',
    date: '2026-12-16', duration: 1138, country: 'amerika', city: 'Chicago', category: 'jalan',
    excerpt: 'Seharian keliling Chicago: Hamburger University, Madhouse Team Store dan patung Michael Jordan di United Center, sampai Cloud Gate The Bean di Millennium Park, 12 Oktober 2022.',
    body: [
      'Seharian keliling Chicago: Hamburger University, Madhouse Team Store dan patung Michael Jordan di United Center, sampai Cloud Gate The Bean di Millennium Park, 12 Oktober 2022.',
      'Kami mulai pagi di hotel, berkendara ke Hamburger University, mampir makan, lalu mengunjungi Madhouse Team Store di United Center, melihat patung Michael Jordan, memilih jersey Chicago Bulls, dan menutup hari berfoto di depan Cloud Gate yang berkilau.',
      'Perjalanan Amerika Oktober 2022, hari ke-3 dari 11 hari.',
    ],
  },
  {
    id: 'L_f1C3y-roc', slug: 'seharian-di-new-york-patung-liberty-brooklyn-bridge-dan-9-11',
    title: 'Seharian di New York: Patung Liberty, Brooklyn Bridge, dan 9/11 Memorial',
    date: '2026-12-15', duration: 2826, country: 'amerika', city: 'New York', category: 'jalan',
    excerpt: 'Hari ke-10 perjalanan Om Danny di Amerika, 19 Oktober 2022: seharian di New York, dari naik ferry ke Patung Liberty, menyeberangi Brooklyn Bridge, sampai malam di 9/11 Memorial.',
    body: [
      'Hari ke-10 perjalanan Om Danny di Amerika, 19 Oktober 2022: seharian di New York, dari naik ferry ke Patung Liberty, menyeberangi Brooklyn Bridge, sampai malam di 9/11 Memorial.',
      'Dokumentasi perjalanan Amerika, 10-21 Oktober 2022.',
    ],
  },
  {
    id: '81maa0NHPdI', slug: 'london-6-mei-2023-suasana-penobatan-raja-charles-iii-hard',
    title: 'London 6 Mei 2023: Suasana Penobatan Raja Charles III, Hard Rock Cafe, dan Zebra Cross Abbey Road',
    date: '2026-12-15', duration: 641, country: 'inggris', city: 'London', category: 'budaya',
    excerpt: 'Satu hari di London pada 6 Mei 2023, hari penobatan Raja Charles III. Di video ini kami merekam suasana kota yang penuh bendera Union Jack, lalu mampir ke Hard Rock Cafe, dan menyeberang di…',
    body: [
      'Satu hari di London pada 6 Mei 2023, hari penobatan Raja Charles III. Di video ini kami merekam suasana kota yang penuh bendera Union Jack, lalu mampir ke Hard Rock Cafe, dan menyeberang di zebra cross Abbey Road yang terkenal dari cover album The Beatles.',
      'Penobatan Raja Charles III dan Ratu Camilla berlangsung di Westminster Abbey, London, pada Sabtu 6 Mei 2023. Charles menjadi Raja sejak 8 September 2022, dan upacara ini adalah penobatan resminya.',
      "Tempat yang dikunjungi: - Jalan-jalan di London yang dihiasi bendera Union Jack - Hard Rock Cafe - Zebra cross Abbey Road, di depan Abbey Road Studios (St John's Wood), tempat foto sampul album Abbey Road (The Beatles, 1969)",
      'Kalau video ini bermanfaat, tekan like dan subscribe supaya tidak ketinggalan perjalanan berikutnya.',
    ],
  },
  {
    id: '8-wWIWjaMNs', slug: 'road-trip-ke-milwaukee-masuk-museum-harley-davidson',
    title: 'Road Trip ke Milwaukee: Masuk Museum Harley-Davidson!',
    date: '2026-12-15', duration: 2233, country: 'amerika', city: 'Milwaukee', category: 'otomotif',
    excerpt: 'Road trip dari Chicago ke Milwaukee dan masuk ke Museum Harley-Davidson, 11 Oktober 2022.',
    body: [
      'Road trip dari Chicago ke Milwaukee dan masuk ke Museum Harley-Davidson, 11 Oktober 2022.',
      'Kami berangkat dari Chicago, tiba di museum, makan siang, lalu berkeliling melihat motor-motor legendaris dari tahun 1900-an, dinding mesin, koleksi klasik, toko Harley-Davidson dan patung Evel Knievel, sebelum menutup hari dengan jalan malam di Chicago.',
      'Perjalanan Amerika Oktober 2022, hari ke-2 dari 11 hari.',
    ],
  },
  {
    id: 'z8yDbMtEhZQ', slug: 'ghprs-forum-2026-day-3-delegasi-internasional-dan-kunjungan',
    title: 'GHPRS Forum 2026 – Day 3! Delegasi Internasional & Kunjungan ke Booth Mayora di Bali',
    date: '2026-12-05', duration: 520, country: 'indonesia', city: 'Bali', category: 'jalan',
    excerpt: 'GHPRS Forum 2026 – Day 3! Delegasi Internasional & Kunjungan ke Booth Mayora di Bali. Direkam di Bali, Indonesia.',
    body: [
      'GHPRS Forum 2026 – Day 3! Delegasi Internasional & Kunjungan ke Booth Mayora di Bali. Direkam di Bali, Indonesia.',
    ],
  },
  {
    id: '6lvCMxwim-8', slug: 'ghprs-forum-2026-day-4-bali-declaration-2026-dan-lahirnya',
    title: 'GHPRS Forum 2026 – Day 4! Bali Declaration 2026 & Lahirnya Global FDA di Bali',
    date: '2026-12-05', duration: 518, country: 'indonesia', city: 'Bali', category: 'jalan',
    excerpt: 'GHPRS Forum 2026 – Day 4! Bali Declaration 2026 & Lahirnya Global FDA di Bali. Direkam di Bali, Indonesia.',
    body: [
      'GHPRS Forum 2026 – Day 4! Bali Declaration 2026 & Lahirnya Global FDA di Bali. Direkam di Bali, Indonesia.',
    ],
  },
  {
    id: '8TFNm4AcRZo', slug: 'ghprs-forum-2026-day-2-diplomasi-kesehatan-dunia-dan',
    title: 'GHPRS Forum 2026 – Day 2! Diplomasi Kesehatan Dunia & Pertemuan Delegasi Internasional di Bali',
    date: '2026-12-03', duration: 991, country: 'indonesia', city: 'Bali', category: 'jalan',
    excerpt: 'GHPRS Forum 2026 – Day 2! Diplomasi Kesehatan Dunia & Pertemuan Delegasi Internasional di Bali. Direkam di Bali, Indonesia.',
    body: [
      'GHPRS Forum 2026 – Day 2! Diplomasi Kesehatan Dunia & Pertemuan Delegasi Internasional di Bali. Direkam di Bali, Indonesia.',
    ],
  },
  {
    id: '1i-zHsohcVE', slug: 'grand-opening-ghprs-2026-sambutan-delegasi-internasional-dan',
    title: 'Grand Opening GHPRS 2026! Sambutan Delegasi Internasional & Pameran Produk Mayora di Bali',
    date: '2026-12-03', duration: 608, country: 'indonesia', city: 'Bali', category: 'jalan',
    excerpt: 'Grand Opening GHPRS 2026! Sambutan Delegasi Internasional & Pameran Produk Mayora di Bali. Direkam di Bali, Indonesia.',
    body: [
      'Grand Opening GHPRS 2026! Sambutan Delegasi Internasional & Pameran Produk Mayora di Bali. Direkam di Bali, Indonesia.',
    ],
  },
  {
    id: 'yY8vcMLwxZ0', slug: 'day-2-persiapan-global-health-products-regulatory-science',
    title: 'Day 2 - Persiapan Global Health Products Regulatory Science Forum 2026 | Menuju Forum Internasional',
    date: '2026-12-01', duration: 549, country: 'indonesia', city: 'Bali', category: 'jalan',
    excerpt: 'Day 2 - Persiapan Global Health Products Regulatory Science Forum 2026 | Menuju Forum Internasional. Direkam di Bali, Indonesia.',
    body: [
      'Day 2 - Persiapan Global Health Products Regulatory Science Forum 2026 | Menuju Forum Internasional. Direkam di Bali, Indonesia.',
    ],
  },
  {
    id: 'th9mZxVXsNY', slug: 'persiapan-global-health-products-regulatory-science-forum',
    title: 'Persiapan Global Health Products Regulatory Science Forum 2026 | Menuju Forum Internasional',
    date: '2026-11-30', duration: 927, country: 'indonesia', city: 'Bali', category: 'jalan',
    excerpt: 'Persiapan Global Health Products Regulatory Science Forum 2026 | Menuju Forum Internasional. Direkam di Bali, Indonesia.',
    body: [
      'Persiapan Global Health Products Regulatory Science Forum 2026 | Menuju Forum Internasional. Direkam di Bali, Indonesia.',
    ],
  },
  {
    id: 'zfv0mGngZRM', slug: 'vespa-rally-internasional-audax-300-km-roma-dan-castelli',
    title: 'Vespa Rally Internasional! Audax 300 KM Roma & Castelli Romani 2023',
    date: '2026-11-29', duration: 632, country: 'italia', city: 'Roma', category: 'otomotif',
    excerpt: 'Acara berlangsung pada 29 April 2023, diselenggarakan oleh Vespa Club Sermoneta bersama Moto Club Innocenti. Pesertanya berasal dari berbagai negara',
    body: [
      'Acara berlangsung pada 29 April 2023, diselenggarakan oleh Vespa Club Sermoneta bersama Moto Club Innocenti. Pesertanya berasal dari berbagai negara',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: '2H41PcvhHQk', slug: 'day-2-di-roma-menuju-vespa-rally-roma',
    title: 'Day 2 di Roma. Menuju Vespa Rally Roma',
    date: '2026-11-29', duration: 431, country: 'italia', city: 'Roma', category: 'otomotif',
    excerpt: 'Day 2 di Roma. Menuju Vespa Rally Roma. Direkam di Roma, Italia.',
    body: [
      'Day 2 di Roma. Menuju Vespa Rally Roma. Direkam di Roma, Italia.',
    ],
  },
  {
    id: 'MLaVZos_4_E', slug: 'road-to-italy-terbang-dari-indonesia-untuk-mengikuti-vespa',
    title: 'Road TO Italy! Terbang dari Indonesia untuk Mengikuti Vespa Rally Internasional! 2023',
    date: '2026-11-28', duration: 685, country: 'italia', city: 'Roma', category: 'otomotif',
    excerpt: 'PETUALANGAN KE ITALIA! Perjalanan Indonesia – Roma, Demi Vespa Rally 2023!',
    body: [
      'PETUALANGAN KE ITALIA! Perjalanan Indonesia – Roma, Demi Vespa Rally 2023!',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: 'tHQZ1FAQhk8', slug: 'terbaik-ini-o-beach-pool-party-di-san-antonio-ibiza',
    title: 'Terbaik ini O Beach Pool Party! di San Antonio Ibiza',
    date: '2026-11-26', duration: 696, country: 'spanyol', city: 'Ibiza', category: 'jalan',
    excerpt: 'Terbaik ini O Beach Pool Party! di San Antonio Ibiza. Direkam di Ibiza, Spanyol.',
    body: [
      'Terbaik ini O Beach Pool Party! di San Antonio Ibiza. Direkam di Ibiza, Spanyol.',
    ],
  },
  {
    id: '_M2X0Q5vHw8', slug: 'melihat-langsung-matador-dan-banteng-di-las-ventas-madrid',
    title: 'Melihat langsung Matador & Banteng di Las Ventas Madrid',
    date: '2026-11-25', duration: 692, country: 'spanyol', city: 'Madrid', category: 'budaya',
    excerpt: 'Melihat langsung Matador & Banteng di Las Ventas Madrid. Direkam di Madrid, Spanyol.',
    body: [
      'Melihat langsung Matador & Banteng di Las Ventas Madrid. Direkam di Madrid, Spanyol.',
    ],
  },
  {
    id: 'NpqGDZpCJOA', slug: 'ibiza-nightlife-di-ushuala-dan-di-amnnesia',
    title: 'Ibiza Nightlife di Ushuala dan di Amnnesia',
    date: '2026-11-25', duration: 943, country: 'spanyol', city: 'Ibiza', category: 'jalan',
    excerpt: 'Ibiza Nightlife di Ushuala dan di Amnnesia. Direkam di Ibiza, Spanyol.',
    body: [
      'Ibiza Nightlife di Ushuala dan di Amnnesia. Direkam di Ibiza, Spanyol.',
    ],
  },
  {
    id: 'ADnNsZoBCp8', slug: 'dari-madrid-ke-ibiza',
    title: 'Dari Madrid ke Ibiza',
    date: '2026-11-25', duration: 699, country: 'spanyol', city: 'Ibiza', category: 'jalan',
    excerpt: 'Dari Madrid ke Ibiza. Direkam di Ibiza, Spanyol.',
    body: [
      'Dari Madrid ke Ibiza. Direkam di Ibiza, Spanyol.',
    ],
  },
  {
    id: 'DPfcR4PjteA', slug: 'dari-portugal-ke-madrid-menuju-arena-matador',
    title: 'Dari Portugal Ke Madrid menuju Arena Matador',
    date: '2026-11-22', duration: 305, country: 'spanyol', city: 'Madrid', category: 'jalan',
    excerpt: 'Dari Portugal Ke Madrid menuju Arena Matador. Direkam di Madrid, Spanyol.',
    body: [
      'Dari Portugal Ke Madrid menuju Arena Matador. Direkam di Madrid, Spanyol.',
    ],
  },
  {
    id: '9mYd-pLGgfI', slug: 'amsterdam-calling-go',
    title: 'Amsterdam Calling! Go!',
    date: '2026-11-22', duration: 915, country: 'belanda', city: 'Amsterdam', category: 'jalan',
    excerpt: 'Amsterdam Calling! Go! Direkam di Amsterdam, Belanda.',
    body: [
      'Amsterdam Calling! Go! Direkam di Amsterdam, Belanda.',
    ],
  },
  {
    id: 'cC7i3IwQ0NY', slug: 'gala-dinner-dan-malam-penganurahan-di-euro-vespa-days-2022',
    title: 'Gala Dinner dan Malam Penganurahan di Euro Vespa Days 2022 Portugal',
    date: '2026-11-21', duration: 260, country: 'portugal', city: null, category: 'otomotif',
    excerpt: 'Gala Dinner dan Malam Penganurahan di Euro Vespa Days 2022 Portugal. Direkam di Portugal.',
    body: [
      'Gala Dinner dan Malam Penganurahan di Euro Vespa Days 2022 Portugal. Direkam di Portugal.',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: 'oRa839vwRxk', slug: 'day-2-euro-vespa-days-2022-portugal',
    title: 'Day 2 - Euro Vespa Days 2022 Portugal',
    date: '2026-11-20', duration: 986, country: 'portugal', city: null, category: 'otomotif',
    excerpt: 'Day 2 - Euro Vespa Days 2022 Portugal. Direkam di Portugal.',
    body: [
      'Day 2 - Euro Vespa Days 2022 Portugal. Direkam di Portugal.',
    ],
  },
  {
    id: 'cK3-c60Dk_k', slug: 'indonesia-ke-portugal-euro-vespa-days-2020-22',
    title: 'Indonesia ke Portugal - Euro Vespa Days 2020/22',
    date: '2026-11-20', duration: 551, country: 'portugal', city: null, category: 'otomotif',
    excerpt: 'Indonesia ke Portugal - Euro Vespa Days 2020/22. Direkam di Portugal.',
    body: [
      'Indonesia ke Portugal - Euro Vespa Days 2020/22. Direkam di Portugal.',
    ],
  },
  {
    id: 'IF7kbsGGEY0', slug: 'parade-vespa-di-euro-vespa-days-2022-portugal',
    title: 'Parade Vespa di Euro Vespa Days 2022 Portugal',
    date: '2026-11-20', duration: 563, country: 'portugal', city: null, category: 'otomotif',
    excerpt: 'Parade Vespa di Euro Vespa Days 2022 Portugal. Direkam di Portugal.',
    body: [
      'Parade Vespa di Euro Vespa Days 2022 Portugal. Direkam di Portugal.',
    ],
  },
  {
    id: 'D6maLNpnBZM', slug: 'grand-vespa-days-2023-phillipiness-manila',
    title: 'Grand Vespa Days 2023 Phillipiness - Manila',
    date: '2026-11-19', duration: 600, country: 'filipina', city: 'Manila', category: 'otomotif',
    excerpt: 'Grand Vespa Days 2023 Phillipiness - Manila. Direkam di Manila, Filipina.',
    body: [
      'Grand Vespa Days 2023 Phillipiness - Manila. Direkam di Manila, Filipina.',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: '9hT-7naUvYo', slug: 'denissa-graduation-2023-rmit-university-melbourne',
    title: 'Denissa Graduation 2023 | RMIT University Melbourne',
    date: '2026-11-17', duration: 491, country: 'australia', city: 'Melbourne', category: 'jalan',
    excerpt: 'Denissa Graduation 2023 | RMIT University Melbourne. Direkam di Melbourne, Australia.',
    body: [
      'Denissa Graduation 2023 | RMIT University Melbourne. Direkam di Melbourne, Australia.',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: 'zLtp9Y2ZTQo', slug: 'lawri-rally-27-30-september-2023-yogyakarta',
    title: 'Lawri Rally | 27 -30 September 2023, Yogyakarta',
    date: '2026-11-16', duration: 348, country: 'indonesia', city: 'Yogyakarta', category: 'otomotif',
    excerpt: 'Lawri Rally | 27 -30 September 2023, Yogyakarta. Direkam di Yogyakarta, Indonesia.',
    body: [
      'Lawri Rally | 27 -30 September 2023, Yogyakarta. Direkam di Yogyakarta, Indonesia.',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: 'ZOfuYDVIR5A', slug: 'frc-goes-to-lombok-mandalika-race-day-dan-gili-trawangan',
    title: 'FRC Goes to Lombok - Mandalika Race Day & Gili Trawangan',
    date: '2026-11-16', duration: 618, country: 'indonesia', city: 'Lombok', category: 'otomotif',
    excerpt: 'FRC Goes to Lombok - Mandalika Race Day & Gili Trawangan. Direkam di Lombok, Indonesia.',
    body: [
      'FRC Goes to Lombok - Mandalika Race Day & Gili Trawangan. Direkam di Lombok, Indonesia.',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: 'trlu4AiLGCI', slug: 'vespa-world-days-2023-switzerland-bertemu-ribuan-pecinta',
    title: 'Vespa World Days 2023 Switzerland – Bertemu Ribuan Pecinta Vespa dari Seluruh Dunia!',
    date: '2026-11-15', duration: 1256, country: 'swiss', city: null, category: 'otomotif',
    excerpt: 'Vespa World Days 2023 Switzerland – Bertemu Ribuan Pecinta Vespa dari Seluruh Dunia! Direkam di Swiss.',
    body: [
      'Vespa World Days 2023 Switzerland – Bertemu Ribuan Pecinta Vespa dari Seluruh Dunia! Direkam di Swiss.',
    ],
  },
  {
    id: 'E6_mkBvZwtc', slug: 'lawri-goes-to-bali',
    title: 'LAWRI Goes To Bali',
    date: '2026-11-15', duration: 577, country: 'indonesia', city: 'Bali', category: 'otomotif',
    excerpt: 'LAWRI Goes To Bali. Direkam di Bali, Indonesia.',
    body: [
      'LAWRI Goes To Bali. Direkam di Bali, Indonesia.',
      'Video arsip (late post) dari tahun 2022.',
    ],
  },
  {
    id: '_hMqKWKX3vU', slug: 'umroh-mandiri-penuh-cerita-jeddah-madinah-masjid-nabawi',
    title: 'Umroh Mandiri Penuh Cerita! Jeddah, Madinah, Masjid Nabawi hingga Masjidil Haram',
    date: '2026-11-13', duration: 1231, country: 'arabsaudi', city: 'Madinah', category: 'budaya',
    excerpt: 'Umroh Mandiri Penuh Cerita! Jeddah, Madinah, Masjid Nabawi hingga Masjidil Haram. Direkam di Madinah, Arab Saudi.',
    body: [
      'Umroh Mandiri Penuh Cerita! Jeddah, Madinah, Masjid Nabawi hingga Masjidil Haram. Direkam di Madinah, Arab Saudi.',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: 'vuu6jDiOEGE', slug: 'dubai-expo-2020-hari-pertama',
    title: 'Dubai Expo 2020 - Hari Pertama',
    date: '2026-11-12', duration: 252, country: 'uea', city: 'Dubai', category: 'jalan',
    excerpt: 'Dubai Expo 2020 - Hari Pertama. Direkam di Dubai, Uni Emirat Arab.',
    body: [
      'Dubai Expo 2020 - Hari Pertama. Direkam di Dubai, Uni Emirat Arab.',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: 'WrR3fZa9G7w', slug: 'kemegahan-global-village-dubai-makan-di-hell-s-kitchen-gordon',
    title: 'Kemegahan Global Village Dubai! Makan di Hell’S Kitchen Gordon Ramsay',
    date: '2026-11-10', duration: 413, country: 'uea', city: 'Dubai', category: 'kuliner',
    excerpt: 'Kemegahan Global Village Dubai! Makan di Hell’S Kitchen Gordon Ramsay. Direkam di Dubai, Uni Emirat Arab.',
    body: [
      'Kemegahan Global Village Dubai! Makan di Hell’S Kitchen Gordon Ramsay. Direkam di Dubai, Uni Emirat Arab.',
      'Video arsip (late post) dari tahun 2022.',
    ],
  },
  {
    id: 'eU1Luj2K9ao', slug: 'safari-gurun-dubai-serunya-naik-mobil-off-road-unta-dan-makan',
    title: 'Safari Gurun Dubai! Serunya Naik Mobil Off-Road, Unta & Makan Malam di Tengah Gurun Pasir',
    date: '2026-11-09', duration: 449, country: 'uea', city: 'Dubai', category: 'jalan',
    excerpt: 'Safari Gurun Dubai! Serunya Naik Mobil Off-Road, Unta & Makan Malam di Tengah Gurun Pasir. Direkam di Dubai, Uni Emirat Arab.',
    body: [
      'Safari Gurun Dubai! Serunya Naik Mobil Off-Road, Unta & Makan Malam di Tengah Gurun Pasir. Direkam di Dubai, Uni Emirat Arab.',
    ],
  },
  {
    id: 'lt59GzbxsYw', slug: 'dubai-expo-2020-hari-ke-2',
    title: 'Dubai Expo 2020 - Hari ke 2',
    date: '2026-11-08', duration: 554, country: 'uea', city: 'Dubai', category: 'jalan',
    excerpt: 'Dubai Expo 2020 - Hari ke 2. Direkam di Dubai, Uni Emirat Arab.',
    body: [
      'Dubai Expo 2020 - Hari ke 2. Direkam di Dubai, Uni Emirat Arab.',
      'Video ini diunggah belakangan sebagai arsip (late post).',
    ],
  },
  {
    id: 'yHhwGxYfrf0', slug: 'the-clan-id-touring-medan-padang',
    title: 'The Clan ID | Touring Medan - Padang',
    date: '2026-11-07', duration: 890, country: 'indonesia', city: 'Padang', category: 'otomotif',
    excerpt: 'The Clan ID | Touring Medan - Padang. Direkam di Padang, Indonesia.',
    body: [
      'The Clan ID | Touring Medan - Padang. Direkam di Padang, Indonesia.',
    ],
  },
  {
    id: 'JnmsMOitEpI', slug: 'flashback-the-clan-touring-mandalika-moto-gp-2022',
    title: 'Flashback -The Clan Touring Mandalika Moto GP 2022',
    date: '2026-11-07', duration: 770, country: 'indonesia', city: 'Lombok', category: 'otomotif',
    excerpt: 'Flashback -The Clan Touring Mandalika Moto GP 2022. Direkam di Lombok, Indonesia.',
    body: [
      'Flashback -The Clan Touring Mandalika Moto GP 2022. Direkam di Lombok, Indonesia.',
    ],
  },
  {
    id: 'q0-mdBs3mag', slug: 'perjalanan-dinas-ke-china-naik-g-train-dari-beijing-menuju',
    title: 'Perjalanan Dinas ke China: Naik G-Train dari Beijing Menuju Pabrik di Shandong',
    date: '2026-10-30', duration: 396, country: 'tiongkok', city: 'Shandong', category: 'jalan',
    excerpt: 'Perjalanan Dinas ke China: Naik G-Train dari Beijing Menuju Pabrik di Shandong. Direkam di Shandong, Tiongkok.',
    body: [
      'Perjalanan Dinas ke China: Naik G-Train dari Beijing Menuju Pabrik di Shandong. Direkam di Shandong, Tiongkok.',
    ],
  },
  {
    id: 'N1PpZIC3XpE', slug: 'go-home-penerbangan-beijing-ke-indonesia-transit-di-hong-kong',
    title: 'GO HOME! Penerbangan Beijing ke Indonesia, Transit di Hong Kong',
    date: '2026-10-30', duration: 268, country: 'tiongkok', city: 'Beijing', category: 'jalan',
    excerpt: 'GO HOME! Penerbangan Beijing ke Indonesia, Transit di Hong Kong. Direkam di Beijing, Tiongkok.',
    body: [
      'GO HOME! Penerbangan Beijing ke Indonesia, Transit di Hong Kong. Direkam di Beijing, Tiongkok.',
    ],
  },
  {
    id: 'hbbagOoV5so', slug: 'keliling-melihat-forbiden-city-di-beijing',
    title: 'Keliling Melihat Forbiden City di Beijing',
    date: '2026-10-28', duration: 439, country: 'tiongkok', city: 'Beijing', category: 'budaya',
    excerpt: 'Keliling Melihat Forbiden City di Beijing. Direkam di Beijing, Tiongkok.',
    body: [
      'Keliling Melihat Forbiden City di Beijing. Direkam di Beijing, Tiongkok.',
    ],
  },
  {
    id: 'aR3YFeDSwkQ', slug: 'restoran-chaofu-linyuan-di-beijing-survey-untuk-lokasi-acara',
    title: 'Restoran Chaofu Linyuan di Beijing. Survey untuk lokasi acara dinner',
    date: '2026-10-28', duration: 306, country: 'tiongkok', city: 'Beijing', category: 'kuliner',
    excerpt: 'Restoran Chaofu Linyuan di Beijing. Survey untuk lokasi acara dinner. Direkam di Beijing, Tiongkok.',
    body: [
      'Restoran Chaofu Linyuan di Beijing. Survey untuk lokasi acara dinner. Direkam di Beijing, Tiongkok.',
    ],
  },
  {
    id: 'LO9jOfuqkcA', slug: 'suasana-pagi-di-jl-pintu-besar-daerah-forbiden-city-di-beijing',
    title: 'Suasana Pagi di Jl. Pintu Besar daerah Forbiden City di Beijing',
    date: '2026-10-28', duration: 217, country: 'tiongkok', city: 'Beijing', category: 'jalan',
    excerpt: 'Suasana Pagi di Jl. Pintu Besar daerah Forbiden City di Beijing. Direkam di Beijing, Tiongkok.',
    body: [
      'Suasana Pagi di Jl. Pintu Besar daerah Forbiden City di Beijing. Direkam di Beijing, Tiongkok.',
    ],
  },
  {
    id: '-dIaxOBwlKE', slug: 'pengalaman-kuliner-unik-di-restoran-99-years-beijing',
    title: 'Pengalaman Kuliner Unik di Restoran 99 Years. BEIJING!',
    date: '2026-10-28', duration: 457, country: 'tiongkok', city: 'Beijing', category: 'kuliner',
    excerpt: 'Pengalaman Kuliner Unik di Restoran 99 Years. BEIJING! Direkam di Beijing, Tiongkok.',
    body: [
      'Pengalaman Kuliner Unik di Restoran 99 Years. BEIJING! Direkam di Beijing, Tiongkok.',
    ],
  },
  {
    id: 'aBIGScZFMs4', slug: 'menaklukkan-great-wall-of-china-tembok-raksasa-china-yang',
    title: 'Menaklukkan Great Wall of China! Tembok Raksasa China yang Mendunia',
    date: '2026-10-27', duration: 760, country: 'tiongkok', city: 'Beijing', category: 'budaya',
    excerpt: 'Menaklukkan Great Wall of China! Tembok Raksasa China yang Mendunia. Direkam di Beijing, Tiongkok.',
    body: [
      'Menaklukkan Great Wall of China! Tembok Raksasa China yang Mendunia. Direkam di Beijing, Tiongkok.',
    ],
  },
  {
    id: 'OMRpxI0hCVE', slug: 'perjalanan-menuju-beijing-dari-indonesia-bandara-ke-bandara',
    title: 'Perjalanan Menuju Beijing! Dari Indonesia, Bandara ke Bandara hingga Tiba di Tiongkok',
    date: '2026-10-27', duration: 379, country: 'tiongkok', city: 'Beijing', category: 'jalan',
    excerpt: 'Perjalanan Menuju Beijing! Dari Indonesia, Bandara ke Bandara hingga Tiba di Tiongkok. Direkam di Beijing, Tiongkok.',
    body: [
      'Perjalanan Menuju Beijing! Dari Indonesia, Bandara ke Bandara hingga Tiba di Tiongkok. Direkam di Beijing, Tiongkok.',
    ],
  },
  {
    id: 'Xq0H5ItEEUE', slug: 'bersyukur-keliling-masjid-nabawi-madinah-yang-indah-dan-penuh',
    title: 'Bersyukur Keliling Masjid Nabawi, Madinah yang Indah dan Penuh Dengan Berkah.',
    date: '2026-10-25', duration: 254, country: 'arabsaudi', city: 'Madinah', category: 'budaya',
    excerpt: 'Bersyukur Keliling Masjid Nabawi, Madinah yang Indah dan Penuh Dengan Berkah. Direkam di Madinah, Arab Saudi.',
    body: [
      'Bersyukur Keliling Masjid Nabawi, Madinah yang Indah dan Penuh Dengan Berkah. Direkam di Madinah, Arab Saudi.',
    ],
  },
  {
    id: 'QpOrhXCzw9I', slug: 'menjelajahi-alexandria-perpustakaan-megah-dan-benteng-qaitbay',
    title: 'Menjelajahi Alexandria! Perpustakaan Megah & Benteng Qaitbay, Jejak Sejarah Mesir',
    date: '2026-10-23', duration: 558, country: 'mesir', city: 'Alexandria', category: 'budaya',
    excerpt: 'Menjelajahi Alexandria! Perpustakaan Megah & Benteng Qaitbay, Jejak Sejarah Mesir. Direkam di Alexandria, Mesir.',
    body: [
      'Menjelajahi Alexandria! Perpustakaan Megah & Benteng Qaitbay, Jejak Sejarah Mesir. Direkam di Alexandria, Mesir.',
    ],
  },
  {
    id: 'K8pbBjcVgfg', slug: 'perjalanan-menuju-alexandria-melihat-mesir-dari-dekat',
    title: 'Perjalanan Menuju Alexandria! Melihat Mesir dari Dekat',
    date: '2026-10-20', duration: 683, country: 'mesir', city: 'Alexandria', category: 'jalan',
    excerpt: 'Perjalanan Menuju Alexandria! Melihat Mesir dari Dekat. Direkam di Alexandria, Mesir.',
    body: [
      'Perjalanan Menuju Alexandria! Melihat Mesir dari Dekat. Direkam di Alexandria, Mesir.',
    ],
  },
  {
    id: 'ypF3Mpd7PkE', slug: 'keliling-kota-kairo-di-malam-hari-melihat-suasana-malam-ibu',
    title: 'Keliling Kota Kairo di Malam Hari | Melihat Suasana Malam Ibu Kota Mesir',
    date: '2026-10-19', duration: 373, country: 'mesir', city: 'Kairo', category: 'jalan',
    excerpt: 'Keliling Kota Kairo di Malam Hari | Melihat Suasana Malam Ibu Kota Mesir. Direkam di Kairo, Mesir.',
    body: [
      'Keliling Kota Kairo di Malam Hari | Melihat Suasana Malam Ibu Kota Mesir. Direkam di Kairo, Mesir.',
    ],
  },
  {
    id: 'uS6HMVnEcfo', slug: 'dinner-cruise-di-sungai-nil-mesir-makan-malam-dan-tari-perut',
    title: 'Dinner Cruise di Sungai Nil Mesir | Makan Malam & Tari Perut',
    date: '2026-10-19', duration: 300, country: 'mesir', city: 'Kairo', category: 'kuliner',
    excerpt: 'Dinner Cruise di Sungai Nil Mesir | Makan Malam & Tari Perut. Direkam di Kairo, Mesir.',
    body: [
      'Dinner Cruise di Sungai Nil Mesir | Makan Malam & Tari Perut. Direkam di Kairo, Mesir.',
    ],
  },
  {
    id: 'cGojtbthtSk', slug: 'keliling-khan-el-khalili-pasar-legendaris-kairo-melihat-aneka',
    title: 'Keliling Khan El-Khalili! Pasar Legendaris Kairo, Melihat Aneka Oleh-oleh Khas Mesir',
    date: '2026-10-18', duration: 330, country: 'mesir', city: 'Kairo', category: 'jalan',
    excerpt: 'Perjalanan kami di Kairo, Mesir, berlanjut! Kali ini, kami menyusuri Khan El-Khalili Bazaar, pasar legendaris yang menjadi salah satu destinasi menarik di kawasan bersejarah Kairo.',
    body: [
      'Perjalanan kami di Kairo, Mesir, berlanjut! Kali ini, kami menyusuri Khan El-Khalili Bazaar, pasar legendaris yang menjadi salah satu destinasi menarik di kawasan bersejarah Kairo. Bersama rombongan dan ditemani guide lokal, kami berjalan menyusuri gang-gang pasar yang ramai, melihat berbagai macam barang yang dijual, serta menikmati suasana khas pasar tradisional Mesir. Mulai dari lampu hias khas Timur Tengah, kerajinan tangan, miniatur, suvenir, hingga aneka oleh-oleh khas Mesir. Banyak hal menarik yang bisa dilihat di pasar bersejarah ini! Seperti apa suasana Khan El-Khalili? Apa saja yang dijual di sana? Yuk, ikuti perjalanan kami dan rasakan pengalaman menjelajahi pasar legendaris di jantung Kota Kairo. Lokasi: Khan El-Khalili Bazaar, Kairo, Mesir Jangan lupa LIKE, KOMENTAR, dan SUBSCRIBE untuk mengikuti perjalanan kami menjelajahi berbagai tempat menarik di Mesir dan negara lainnya! Hashtag',
    ],
  },
  {
    id: '7xx_u_jbgZ0', slug: 'perjalanan-menuju-masjid-al-azhar',
    title: 'Perjalanan menuju Masjid Al - Azhar',
    date: '2026-10-18', duration: 276, country: 'mesir', city: 'Kairo', category: 'budaya',
    excerpt: 'Perjalanan menuju Masjid Al - Azhar. Direkam di Kairo, Mesir.',
    body: [
      'Perjalanan menuju Masjid Al - Azhar. Direkam di Kairo, Mesir.',
    ],
  },
  {
    id: '3TenJiWmMUg', slug: 'dari-indonesia-ke-amerika-transit-miami-mampir-ke-hollywood',
    title: 'Dari Indonesia ke Amerika Transit Miami, mampir ke Hollywood Walk of Fame!',
    date: '2026-04-14', duration: 313, country: 'amerika', city: 'Miami', category: 'jalan',
    excerpt: 'Dari Indonesia ke Amerika Transit Miami, mampir ke Hollywood Walk of Fame! Direkam di Miami, Amerika Serikat.',
    body: [
      'Dari Indonesia ke Amerika Transit Miami, mampir ke Hollywood Walk of Fame! Direkam di Miami, Amerika Serikat.',
    ],
  },
  {
    id: 'mf4OD7hQAzg', slug: 'akhirnya-tiba-di-miami-nginep-di-hotel-guitar-dan-makan-di',
    title: 'Akhirnya Tiba di Miami! Nginep di Hotel Guitar & Makan di Hard Rock',
    date: '2026-04-13', duration: 364, country: 'amerika', city: 'Miami', category: 'jalan',
    excerpt: 'Akhirnya Tiba di Miami! Nginep di Hotel Guitar & Makan di Hard Rock. Direkam di Miami, Amerika Serikat.',
    body: [
      'Akhirnya Tiba di Miami! Nginep di Hotel Guitar & Makan di Hard Rock. Direkam di Miami, Amerika Serikat.',
    ],
  },
  {
    id: 'WFD9MbJ8f0E', slug: 'gila-hotel-bentuk-gitar-ini-mewah-banget-ada-pantai-pool-dan',
    title: 'GILA! Hotel Bentuk Gitar Ini Mewah Banget Ada Pantai, Pool & Casino!',
    date: '2026-04-13', duration: 335, country: 'amerika', city: 'Hollywood, Florida', category: 'jalan',
    excerpt: 'GILA! Hotel Bentuk Gitar Ini Mewah Banget Ada Pantai, Pool & Casino! Direkam di Hollywood, Florida, Amerika Serikat.',
    body: [
      'GILA! Hotel Bentuk Gitar Ini Mewah Banget Ada Pantai, Pool & Casino! Direkam di Hollywood, Florida, Amerika Serikat.',
    ],
  },
  {
    id: 'Vv5xE8_VEKw', slug: 'gak-nyangka-delay-di-jepang-malah-dikasih-ana-lounge',
    title: 'Gak Nyangka! Delay di Jepang Malah Dikasih ANA Lounge. Bandaranya kok sepi',
    date: '2026-04-13', duration: 268, country: null, city: 'Bandara di Jepang', category: 'jalan',
    excerpt: 'Gak Nyangka! Delay di Jepang Malah Dikasih ANA Lounge. Bandaranya kok sepi. Direkam di Bandara di Jepang.',
    body: [
      'Gak Nyangka! Delay di Jepang Malah Dikasih ANA Lounge. Bandaranya kok sepi. Direkam di Bandara di Jepang.',
    ],
  },
  {
    id: '3SdqdKR3W3E', slug: 'bertemu-pemeran-di-film-quadrophenia-di-booth-brighton-mod',
    title: 'Bertemu pemeran di film Quadrophenia di booth Brighton Mod Weekender 2025',
    date: '2025-10-22', duration: 188, country: 'inggris', city: 'Brighton', category: 'otomotif',
    excerpt: 'Bertemu pemeran di film Quadrophenia di booth Brighton Mod Weekender 2025. Direkam di Brighton, Inggris.',
    body: [
      'Bertemu pemeran di film Quadrophenia di booth Brighton Mod Weekender 2025. Direkam di Brighton, Inggris.',
    ],
  },
  {
    id: '6gBTNwLnCIw', slug: 'kita-kejar-untuk-difoto-dua-kakek-stylish-london-dalam',
    title: 'Kita kejar untuk Difoto! Dua Kakek Stylish London dalam Project”nya Heret',
    date: '2025-10-20', duration: 353, country: 'inggris', city: 'London', category: 'jalan',
    excerpt: 'Kita kejar untuk Difoto! Dua Kakek Stylish London dalam Project”nya Heret. Direkam di London, Inggris.',
    body: [
      'Kita kejar untuk Difoto! Dua Kakek Stylish London dalam Project”nya Heret. Direkam di London, Inggris.',
    ],
  },
  {
    id: 'zSDcLRZRWmk', slug: 'jalan-jalan-ke-brighton-kota-kelahiran-para-mods',
    title: 'Jalan-Jalan ke Brighton, Kota Kelahiran Para Mods!',
    date: '2025-10-18', duration: 366, country: 'inggris', city: 'Brighton', category: 'otomotif',
    excerpt: 'Jalan-Jalan ke Brighton, Kota Kelahiran Para Mods! Direkam di Brighton, Inggris.',
    body: [
      'Jalan-Jalan ke Brighton, Kota Kelahiran Para Mods! Direkam di Brighton, Inggris.',
    ],
  },
  {
    id: 'JCc_wFvzNVo', slug: 'menghadiri-upacara-bendera-di-hut-ri-ke-80-di-istana-merdeka',
    title: 'Menghadiri Upacara Bendera di HUT RI ke 80 di Istana Merdeka',
    date: '2025-08-18', duration: 504, country: 'indonesia', city: 'Jakarta', category: 'budaya',
    excerpt: 'Memenuhi Undangan Upacara Bendera di Istana Merdeka dalam Hari Ulang Tahun Republik Indonesia ke 80. Merdeka!!!',
    body: [
      'Memenuhi Undangan Upacara Bendera di Istana Merdeka dalam Hari Ulang Tahun Republik Indonesia ke 80. Merdeka!!!',
    ],
  },
  {
    id: 'FV6mVihKol8', slug: 'memastikan-persiapan-distribusi-produk-pada-upacara-hut-ri-80',
    title: 'Memastikan Persiapan Distribusi Produk Pada Upacara HUT RI 80 Di Istana Kepresidenan Berjalan Lancar',
    date: '2025-08-18', duration: 193, country: 'indonesia', city: 'Jakarta', category: 'budaya',
    excerpt: 'Memastikan Persiapan Distribusi Produk Pada Upacara HUT RI 80 Di Istana Kepresidenan Berjalan Lancar. Direkam di Jakarta, Indonesia.',
    body: [
      'Memastikan Persiapan Distribusi Produk Pada Upacara HUT RI 80 Di Istana Kepresidenan Berjalan Lancar. Direkam di Jakarta, Indonesia.',
    ],
  },
  {
    id: 'FB_L_STz-S4', slug: 'last-night-ride-in-milwaukee-chicago',
    title: 'Last Night Ride in Milwaukee, Chicago',
    date: '2025-08-08', duration: 149, country: 'amerika', city: 'Milwaukee', category: 'otomotif',
    excerpt: 'Last Night Ride in Milwaukee, Chicago. Direkam di Milwaukee, Amerika Serikat.',
    body: [
      'Last Night Ride in Milwaukee, Chicago. Direkam di Milwaukee, Amerika Serikat.',
    ],
  },
  {
    id: '72jEwkTyGUw', slug: '120th-anniversary-harley-davidson-homecoming-festival-di',
    title: '120th Anniversary Harley Davidson - Homecoming Festival di Milwaukee, Chicago.',
    date: '2025-08-06', duration: 300, country: 'amerika', city: 'Milwaukee', category: 'otomotif',
    excerpt: 'Lokasi utama: Milwaukee, Wisconsin – kota asal Harley-Davidson.',
    body: [
      'Lokasi utama: Milwaukee, Wisconsin – kota asal Harley-Davidson.',
      'Tanggal: 13–16 Juli 2023.',
      'Acara ini dikenal sebagai "Harley-Davidson Homecoming Festival", dan merupakan perayaan besar dengan konser, pameran motor, tur museum Harley-Davidson, serta acara komunitas.',
      'Dokumentasi tahun 2023.',
    ],
  },
  {
    id: '1KN6bjPXsN4', slug: 'keseruan-well-fest-1-3-agst-2025-di-bintaro-exchange-mall',
    title: 'Keseruan Well Fest, 1 - 3 Agst 2025, di Bintaro Exchange Mall',
    date: '2025-08-05', duration: 154, country: 'indonesia', city: 'Bintaro', category: 'jalan',
    excerpt: 'Keseruan Well Fest, 1 - 3 Agst 2025, di Bintaro Exchange Mall. Direkam di Bintaro, Indonesia.',
    body: [
      'Keseruan Well Fest, 1 - 3 Agst 2025, di Bintaro Exchange Mall. Direkam di Bintaro, Indonesia.',
    ],
  },
  {
    id: 'hO_1rqUB5kM', slug: 'menyeberangi-waktu-di-tower-bridge-ikon-megah-london-yang-tak',
    title: 'Menyeberangi waktu di Tower Bridge, ikon megah London yang tak lekang oleh zaman',
    date: '2025-07-23', duration: 221, country: 'inggris', city: 'London', category: 'jalan',
    excerpt: 'Tower Bridge London adalah salah satu landmark paling terkenal di dunia yang terletak di atas Sungai Thames.',
    body: [
      'Tower Bridge London adalah salah satu landmark paling terkenal di dunia yang terletak di atas Sungai Thames. Dibuka pada tahun 1894, jembatan ini memadukan arsitektur neo-Gotik dengan teknologi jembatan gantung dan angkat yang canggih pada masanya. Dengan dua menara kokoh dan jalan setapak kaca di atasnya, Tower Bridge menawarkan pemandangan kota London yang spektakuler.',
      'Tak hanya berfungsi sebagai penghubung antara sisi utara dan selatan kota, Tower Bridge juga menjadi simbol sejarah, inovasi, dan kebanggaan Inggris. Baik dikunjungi siang hari maupun saat malam tiba, keindahannya tetap memukau.',
    ],
  },
  {
    id: 'LE7trOGZvkM', slug: 'menuju-kelimutu-flores-part-2',
    title: 'Menuju Kelimutu Flores - Part 2',
    date: '2025-07-21', duration: 258, country: 'indonesia', city: 'Flores', category: 'jalan',
    excerpt: 'Menuju Kelimutu Flores - Part 2. Direkam di Flores, Indonesia.',
    body: [
      'Menuju Kelimutu Flores - Part 2. Direkam di Flores, Indonesia.',
    ],
  },
  {
    id: 'my6A4-ElXD4', slug: 'frj-jeep-at-pasir-hayam',
    title: 'FRJ Jeep at Pasir Hayam',
    date: '2025-07-20', duration: 387, country: 'indonesia', city: 'Pasir Hayam', category: 'otomotif',
    excerpt: 'FRJ Jeep at Pasir Hayam. Video ini dokumentasi 2021.',
    body: [
      'Video ini dokumentasi 2021',
    ],
  },
  {
    id: 'XlvjBtDfDGQ', slug: 'ngira-museum-louvre-itu-kecil-ternyata-dua-hari-gak-cukup',
    title: 'Ngira Museum Louvre itu Kecil, Ternyata Dua Hari Gak Cukup!',
    date: '2025-07-19', duration: 325, country: 'prancis', city: 'Paris', category: 'budaya',
    excerpt: 'Awalnya saya pikir bagian bawah atap kaca Museum Louvre di Paris hanyalah ruangan biasa seperti museum pada umumnya… ternyata luasnya luar biasa!',
    body: [
      'Awalnya saya pikir bagian bawah atap kaca Museum Louvre di Paris hanyalah ruangan biasa seperti museum pada umumnya… ternyata luasnya luar biasa!',
      'Bangunan megah ini menyimpan ribuan karya seni dari berbagai zaman dan belahan dunia — dari patung, lukisan, artefak sejarah, hingga karya legendaris seperti Mona Lisa dan Venus de Milo.',
      'Bahkan setelah dua hari eksplorasi, rasanya belum cukup untuk melihat semuanya.',
      'Di video ini, saya membagikan pengalaman pribadi menjelajahi salah satu museum paling ikonik di dunia, yang ternyata jauh lebih besar dan kompleks dari yang saya bayangkan.',
      'Tips: Pakai sepatu nyaman, siapkan waktu ekstra, dan jangan lupa istirahat!',
      'Museum Louvre bukan sekadar destinasi turis… ini perjalanan waktu dan budaya.',
    ],
  },
  {
    id: 'wPiiYoQZrCs', slug: 'malam-magis-di-stonehenge-inggris-menyambut-sunrise-bersama',
    title: 'Malam Magis di Stonehenge, Inggris: Menyambut Sunrise Bersama Sejarah',
    date: '2025-07-17', duration: 267, country: 'inggris', city: 'Stonehenge', category: 'budaya',
    excerpt: 'Pada malam yang sunyi di tengah ladang Wiltshire, Inggris, kami berkumpul di situs purbakala Stonehenge—salah satu keajaiban dunia yang penuh misteri.',
    body: [
      'Pada malam yang sunyi di tengah ladang Wiltshire, Inggris, kami berkumpul di situs purbakala Stonehenge—salah satu keajaiban dunia yang penuh misteri. Dimulai sejak pukul 11 malam hingga fajar menyingsing, kami menjadi saksi momen langka: matahari terbit perlahan di balik susunan batu raksasa yang telah berdiri selama ribuan tahun.',
      'Acara ini merupakan bagian dari perayaan Solstice, saat ribuan orang dari berbagai belahan dunia datang untuk merayakan titik balik matahari, menyatu dalam suasana spiritual, tenang, dan penuh kekaguman.',
      'Berada di sana saat malam berubah menjadi pagi, terasa seperti menembus lorong waktu—antara langit, bumi, dan sejarah yang hidup kembali sejenak.',
    ],
  },
  {
    id: '7agZ9-YSBiI', slug: 'mengunjungi-ace-cafe-london-tempat-favorit-meeting-point-saat',
    title: 'Mengunjungi Ace Cafe London, Tempat favorit meeting point saat touring di Inggris',
    date: '2025-07-17', duration: 261, country: 'inggris', city: 'London', category: 'otomotif',
    excerpt: 'Mengunjungi Ace Cafe London, Tempat favorit meeting point saat touring di Inggris. Ace Cafe London, Dokumentasi 2018.',
    body: [
      'Ace Cafe London, Dokumentasi 2018',
    ],
  },
  {
    id: '0hRJpgFEyTk', slug: 'city-ride-di-milwaukee-usa',
    title: 'City Ride di Milwaukee USA.',
    date: '2025-07-17', duration: 197, country: 'amerika', city: 'Milwaukee', category: 'otomotif',
    excerpt: 'Dalam kesempatan kunjungan ke Milwaukee kali ini untuk menghadiri 120th Anniversary Harley Davidson..',
    body: [
      'Dalam kesempatan kunjungan ke Milwaukee kali ini untuk menghadiri 120th Anniversary Harley Davidson.. Gw bersama Dokter Imam diajak City Ride Oleh Pak Hadi dan kawan2 dari Komunitas Indonesia Harley Davidson Chicago... Gazzz !!',
    ],
  },
  {
    id: 'YnGdtwCEs4g', slug: 'suasana-idul-fitri-di-belfast-irlandia-utara-yang-bertepatan',
    title: 'Suasana Idul Fitri di Belfast, Irlandia Utara yang bertepatan dengan tanggal Vespa World Days 2018',
    date: '2025-07-16', duration: 207, country: 'irlandia', city: 'Belfast', category: 'otomotif',
    excerpt: 'Video ini adalah Dokumentasi saat Hari Raya Idul Fitri 2018, yang tanggalnya bertepatan dengan acara Vespa World Days 2018, Belfast di Irlandia Utara.',
    body: [
      'Video ini adalah Dokumentasi saat Hari Raya Idul Fitri 2018, yang tanggalnya bertepatan dengan acara Vespa World Days 2018, Belfast di Irlandia Utara.',
    ],
  },
  {
    id: 'UXlxqzP9Dzo', slug: 'ini-adalah-museum-piaggio-pusat-di-italy-dari-prototipe-model',
    title: 'Ini adalah Museum Piaggio Pusat di Italy, dari Prototipe, Model dan Seri pertama Vespa ada disini',
    date: '2025-07-15', duration: 881, country: 'italia', city: 'Pontedera', category: 'otomotif',
    excerpt: 'Museum Vespa di Italia, saat kunjungan bersama The Clan Indonesia pada tahun 2022 lalu',
    body: [
      'Museum Vespa di Italia, saat kunjungan bersama The Clan Indonesia pada tahun 2022 lalu',
    ],
  },
  {
    id: 't5k63NI0iCI', slug: 'goes-to-sumba-2025-the-clan-indonesia',
    title: 'Goes To Sumba 2025 - The Clan Indonesia',
    date: '2025-07-14', duration: 150, country: 'indonesia', city: 'Sumba', category: 'otomotif',
    excerpt: 'Setelah Vacum 2 Tahun nggak ikutan Touring Bareng The Clan... Terakhir Touring Bareng The Clan pada tahun 2023 ke Larantuka. Kali ini Bareng The Clan Touring Ke Sumba 21 - 26 May 2025...',
    body: [
      'Setelah Vacum 2 Tahun nggak ikutan Touring Bareng The Clan... Terakhir Touring Bareng The Clan pada tahun 2023 ke Larantuka. Kali ini Bareng The Clan Touring Ke Sumba 21 - 26 May 2025... The Clan !! Sumba.. Sumba.. Sumba... !!! Song : Anthem Overdrive - Solis',
    ],
  },
  {
    id: '_gRlUBgRllY', slug: 'city-tour-paris-dari-atas-bus-eiffel-louvre-dan-arc-de',
    title: 'City Tour Paris dari Atas Bus – Eiffel, Louvre & Arc de Triomphe!',
    date: '2025-07-14', duration: 247, country: 'prancis', city: 'Paris', category: 'jalan',
    excerpt: 'Menjelajahi Paris dalam sehari? Bisa banget! Kali ini kami naik Tootbus Paris, bus wisata hop-on hop-off yang membawa kami keliling kota cinta.',
    body: [
      'Menjelajahi Paris dalam sehari? Bisa banget! Kali ini kami naik Tootbus Paris, bus wisata hop-on hop-off yang membawa kami keliling kota cinta.',
      'Dari atas bus terbuka dua tingkat ini, kami melewati spot-spot ikonik Paris: Menara Eiffel, Museum Louvre, Arc de Triomphe, dan masih banyak lagi!',
      'Sambil menikmati pemandangan kota Paris dari atas, kami juga bisa mendengarkan audio guide — jadi makin seru dan informatif!',
      'Cocok banget buat yang pertama kali ke Paris, atau mau menikmati kota ini dengan cara yang santai dan nyaman.',
      'Jangan lupa like, share, dan subscribe untuk vlog seru lainnya dari perjalanan kami di Eropa!',
    ],
  },
  {
    id: 'HHSDZqpArns', slug: 'suasana-gala-dinner-di-vespa-vespa-world-days-2018-belfast',
    title: 'Suasana Gala Dinner di Vespa Vespa World Days 2018, Belfast - Irlandia Utara',
    date: '2025-07-14', duration: 235, country: 'irlandia', city: 'Belfast', category: 'otomotif',
    excerpt: 'Vespa Vespa World Days 2018, Belfast - Irlandia Utara di Titanic Quarter Belfast',
    body: [
      'Vespa Vespa World Days 2018, Belfast - Irlandia Utara di Titanic Quarter Belfast',
      'Dokumentasi tahun 2018.',
    ],
  },
  {
    id: 'q_XPAWioiB0', slug: 'parade-vespa-vespa-world-days-2018-belfast-irlandia-utara',
    title: 'Parade Vespa Vespa World Days 2018, Belfast - Irlandia Utara',
    date: '2025-07-13', duration: 366, country: 'irlandia', city: 'Belfast', category: 'otomotif',
    excerpt: 'Parade Vespa Vespa World Days 2018, Belfast - Irlandia Utara di Titanic Quarter Belfast',
    body: [
      'Parade Vespa Vespa World Days 2018, Belfast - Irlandia Utara di Titanic Quarter Belfast',
      'Dokumentasi tahun 2018.',
    ],
  },
  {
    id: 'ebfGKr83EtU', slug: 'press-conference-dan-keberangkatan-tim-vespa-indonesia-ke-roma',
    title: 'Press Conference dan keberangkatan Tim Vespa Indonesia ke Roma',
    date: '2025-07-13', duration: 375, country: 'indonesia', city: null, category: 'otomotif',
    excerpt: 'Press Conference dan keberangkatan Tim Vespa Indonesia ke Roma. Untuk mengikuti acara Rally Vespa di Roma.',
    body: [
      'Untuk mengikuti acara Rally Vespa di Roma',
      'Dokumentasi tahun 2023.',
    ],
  },
  {
    id: 'HS2n7ul1U2I', slug: 'main-ke-museum-harley-davidson-di-amerika-keren-banget',
    title: 'Main ke Museum Harley-Davidson di Amerika! Keren Banget Koleksinya',
    date: '2025-07-13', duration: 267, country: 'amerika', city: 'Milwaukee', category: 'otomotif',
    excerpt: '(Dokumentasi Tahun 2022) Kali ini kami mampir ke Harley-Davidson Museum di Milwaukee, Wisconsin – tempat yang wajib dikunjungi buat pecinta motor Harley!',
    body: [
      '(Dokumentasi Tahun 2022) Kali ini kami mampir ke Harley-Davidson Museum di Milwaukee, Wisconsin – tempat yang wajib dikunjungi buat pecinta motor Harley! Di dalamnya ada koleksi motor klasik dari tahun 1903, memorabilia langka, hingga sejarah lengkap perjalanan Harley dari masa ke masa.',
      'Dokumentasi tahun 2022.',
    ],
  },
  {
    id: 'hM9daaVyD2Y', slug: 'penasaran-melihat-langsung-lukisan-monalisa',
    title: 'Penasaran melihat langsung Lukisan Monalisa',
    date: '2025-07-12', duration: 367, country: 'prancis', city: 'Paris', category: 'budaya',
    excerpt: 'Penasaran melihat langsung Lukisan Monalisa. Direkam di Paris, Prancis.',
    body: [
      'Penasaran melihat langsung Lukisan Monalisa. Direkam di Paris, Prancis.',
    ],
  },
  {
    id: 'SQHPUlQy0BM', slug: 'hari-pertama-vespa-world-days-2018-belfast-irlandia-utara',
    title: 'Hari Pertama Vespa World Days 2018, Belfast - Irlandia Utara',
    date: '2025-07-12', duration: 510, country: 'irlandia', city: 'Belfast', category: 'otomotif',
    excerpt: 'Vespa World Days 2018 di Titanic Quarter Belfast – Scooteran di Tempat Bersejarah!',
    body: [
      'Vespa World Days 2018 di Titanic Quarter Belfast – Scooteran di Tempat Bersejarah!',
      'Dokumentasi tahun 2018.',
    ],
  },
  {
    id: 'GoNtyc09Cas', slug: 'pertama-naik-cruise-di-paris',
    title: 'Pertama naik Cruise di Paris',
    date: '2025-07-12', duration: 238, country: 'prancis', city: 'Paris', category: 'jalan',
    excerpt: 'Pertama naik Cruise di Paris. Direkam di Paris, Prancis.',
    body: [
      'Pertama naik Cruise di Paris. Direkam di Paris, Prancis.',
    ],
  },
  {
    id: 'kcO6wXA2TP0', slug: 'kota-tanpa-mobil-venice-kota-di-atas-air',
    title: 'Kota tanpa mobil, Venice - Kota di atas Air',
    date: '2025-07-10', duration: 306, country: 'italia', city: 'Venice', category: 'jalan',
    excerpt: 'Kota tanpa mobil, Venice - Kota di atas Air. Direkam di Venice, Italia.',
    body: [
      'Kota tanpa mobil, Venice - Kota di atas Air. Direkam di Venice, Italia.',
    ],
  },
  {
    id: 's1cAhYXJFd4', slug: 'dari-harley-napoli-ke-milan-waktu-mepet-pompeii-terpaksa-batal',
    title: 'Dari Harley Napoli ke Milan! Waktu Mepet, Pompeii Terpaksa Batal',
    date: '2025-07-09', duration: 473, country: 'italia', city: 'Napoli', category: 'otomotif',
    excerpt: 'Dari Napoli ke Milan dimulai dengan mampir ke Harley-Davidson Napoli, beli t-shirt sebagai oleh-oleh khas bikers.',
    body: [
      'Dari Napoli ke Milan dimulai dengan mampir ke Harley-Davidson Napoli, beli t-shirt sebagai oleh-oleh khas bikers.',
      'Setelah itu, rencana awalnya kami ingin mampir ke situs bersejarah Pompeii. Tapi ternyata untuk benar-benar mengeksplorasi area di dalamnya, dibutuhkan waktu sekitar 2–3 jam dan tidak diperbolehkan membawa tas besar masuk.',
      'Karena jadwal peswat ke Milan sudah mepet, akhirnya kami harus merelakan Pompeii batal dikunjungi kali ini.',
      'Kadang, perjalanan yang nggak sempurna justru meninggalkan kenangan yang paling berkesan.',
    ],
  },
  {
    id: 'qGYNFaPCZu0', slug: 'dari-jakarta-ke-belfast-menuju-vespa-world-days-2018',
    title: 'Dari Jakarta ke Belfast menuju Vespa World Days 2018 "',
    date: '2025-07-09', duration: 379, country: 'irlandia', city: 'Belfast', category: 'otomotif',
    excerpt: '30 Jam Perjalanan Demi Vespa World Days 2018 di Belfast Irlandia Utara Berangkat dari Jakarta, Indonesia — perjalanan ini bukan main.',
    body: [
      '30 Jam Perjalanan Demi Vespa World Days 2018 di Belfast Irlandia Utara Berangkat dari Jakarta, Indonesia — perjalanan ini bukan main. Dua kali naik pesawat dengan transit panjang, lanjut naik kereta, hingga akhirnya tiba di ajang Vespa paling bergengsi di dunia!',
      'Total waktu tempuh: 30 jam non-stop.',
      'Kalau kamu pecinta Vespa, dunia motor klasik, atau suka eksplorasi budaya otomotif internasional — video ini buat kamu.',
      'Jangan lupa like, komen, dan subscribe buat kelanjutan petualangan Vespa lainnya!',
      'Dokumentasi tahun 2018.',
    ],
  },
  {
    id: 'nlDyujI0iRg', slug: 'dari-indonesia-ke-volendam-menuju-surganya-keju',
    title: 'Dari indonesia ke Volendam, menuju Surganya keju',
    date: '2025-07-09', duration: 480, country: 'belanda', city: 'Volendam', category: 'jalan',
    excerpt: 'Perjalanan Seru: Dari Jakarta ke Volendam, Demi Keju Terlezat di Belanda!',
    body: [
      'Perjalanan Seru: Dari Jakarta ke Volendam, Demi Keju Terlezat di Belanda!',
    ],
  },
  {
    id: 'WD2y5DZKIg4', slug: 'menjelajah-roma-kota-abadi-yang-penuh-keajaiban',
    title: 'Menjelajah Roma: Kota Abadi yang Penuh Keajaiban!',
    date: '2025-07-09', duration: 471, country: 'italia', city: 'Roma', category: 'jalan',
    excerpt: 'Menjelajah Roma: Kota Abadi yang Penuh Keajaiban! Direkam di Roma, Italia.',
    body: [
      'Menjelajah Roma: Kota Abadi yang Penuh Keajaiban! Direkam di Roma, Italia.',
    ],
  },
  {
    id: 'Jk6ZPhX3RW8', slug: 'indahnya-positano-italia',
    title: 'Indahnya Positano - Italia',
    date: '2025-07-09', duration: 397, country: 'italia', city: 'Positano', category: 'jalan',
    excerpt: 'Satu hari di Positano bersama teman-teman, dimulai dengan langkah kaki kecil… menuruni puluhan (bahkan ratusan!) tangga curam yang jadi ciri khas kota ini.',
    body: [
      'Satu hari di Positano bersama teman-teman, dimulai dengan langkah kaki kecil… menuruni puluhan (bahkan ratusan!) tangga curam yang jadi ciri khas kota ini.',
      'Jalan sempit, bangunan warna pastel, dan pemandangan laut biru di kejauhan membuat setiap langkah terasa seperti mimpi.',
      'Dari jalan kaki menyusuri gang-gang kecil, mampir ke kafe lokal, hingga akhirnya naik yacht menyusuri Laut Amalfi — hari ini benar-benar terasa seperti potongan film.',
      'Capek? Pasti. Tapi tertutup oleh tawa, cerita, dan keindahan Positano yang luar biasa.',
      'Satu hari yang tak akan kami lupa.',
    ],
  },
  {
    id: 'h-djkB0quSQ', slug: 'meninggalkan-malpensa-menuju-schiphol-next-stop-amsterdam',
    title: 'Meninggalkan Malpensa, Menuju Schiphol: Next Stop, Amsterdam! Italia ke Amsterdam.',
    date: '2025-07-08', duration: 304, country: 'italia', city: 'Milan', category: 'jalan',
    excerpt: 'Setelah 3 hari penuh keseruan bersama The Clan Indonesia menjelajahi Milan, Pontedera, dan Mandello—saya melanjutkan petualangan sendiri ke kota yang terkenal dengan sepeda, kanal, dan…',
    body: [
      'Setelah 3 hari penuh keseruan bersama The Clan Indonesia menjelajahi Milan, Pontedera, dan Mandello—saya melanjutkan petualangan sendiri ke kota yang terkenal dengan sepeda, kanal, dan suasana artistiknya: Amsterdam!',
      'Perjalanan dimulai dari Bandara Malpensa, Milan. Dengan penerbangan yang lancar dan nyaman, saya mendarat di Schiphol Airport, Amsterdam, dalam waktu sekitar 1 jam 45 menit.',
      'Rasanya seperti pindah dunia—dari nuansa klasik Italia ke suasana santai dan penuh energi Belanda. Amsterdam langsung memberikan kesan yang unik: modern, bebas, dan ramah pesepeda. Siap-siap untuk 4 hari menjelajahi kota ini dengan gaya yang berbeda!',
    ],
  },
  {
    id: 'Z-xgn-QarCo', slug: 'museum-vespa-pribadi-terlengkap-dan-terbanyak-yang-baru-kami',
    title: 'Museum Vespa Pribadi terlengkap dan terbanyak yang baru kami lihat selama seumur hidup.',
    date: '2025-07-08', duration: 407, country: 'italia', city: 'Milan', category: 'otomotif',
    excerpt: 'Video ini dokumentasi 2016, Mohon maaf jika hp saat itu belum ada stabilizernya Marco adalah kolekter Vespa di Milan yang memiliki Museum Vespa di dalam rumahnya.',
    body: [
      'Video ini dokumentasi 2016, Mohon maaf jika hp saat itu belum ada stabilizernya Marco adalah kolekter Vespa di Milan yang memiliki Museum Vespa di dalam rumahnya. Vespa-vespa dari berbagai negara ada. Takjub sekali melihatnya',
    ],
  },
  {
    id: 'FQEEVzBWbtI', slug: '100-anniversary-moto-guzzi-mandello-italia-day-2',
    title: '100 Anniversary Moto Guzzi, Mandello, Italia - Day 2',
    date: '2025-07-08', duration: 760, country: 'italia', city: 'Mandello del Lario', category: 'otomotif',
    excerpt: '100 Anniversary Moto Guzzi, Mandello, Italia - Day 2. The Clan Indonesia goes to Europe 2022.',
    body: [
      'The Clan Indonesia goes to Europe 2022',
    ],
  },
  {
    id: 'ryooZ3y6Bvs', slug: 'melihat-vespa-px-langka-hanya-ada-400-unit-di-dunia-saat',
    title: 'Melihat Vespa PX Langka hanya ada 400 Unit di Dunia saat diajak Main ke Tempat Om Daniel di Jerman.',
    date: '2025-07-07', duration: 269, country: 'jerman', city: 'Celle', category: 'otomotif',
    excerpt: 'Bertemu dengan Om Daniel saat di Vespa World Day 2017 di Jerman',
    body: [
      'Bertemu dengan Om Daniel saat di Vespa World Day 2017 di Jerman',
    ],
  },
  {
    id: 'j4JG9Hugp6g', slug: 'ziarah-ke-museum-piaggio-italia-day-the-clan-indonesia',
    title: 'Ziarah ke Museum Piaggio, Italia! Day, The Clan Indonesia',
    date: '2025-07-07', duration: 845, country: 'italia', city: 'Pontedera', category: 'otomotif',
    excerpt: 'Ziarah ke Museum Piaggio, Italia! Day, The Clan Indonesia. The Clan Indonesia Goes To Europe 2022.',
    body: [
      'The Clan Indonesia Goes To Europe 2022',
    ],
  },
  {
    id: 'Xr3GPKEnQZw', slug: 'hari-ke-3-di-vespa-world-days-2017-museum-vespa-freestyle',
    title: 'Hari ke-3 di Vespa World Days 2017 – Museum Vespa, Freestyle Show & Gala Dinner!',
    date: '2025-07-07', duration: 260, country: 'jerman', city: 'Celle', category: 'otomotif',
    excerpt: 'Hari ketiga di Vespa World Days 2017 makin terasa magis — kali ini bukan sekadar riding, tapi benar-benar menyelami sejarah dan budaya Vespa.',
    body: [
      'Hari ketiga di Vespa World Days 2017 makin terasa magis — kali ini bukan sekadar riding, tapi benar-benar menyelami sejarah dan budaya Vespa.',
      'Lokasi: Celle, Jerman – tempat sejarah dan komunitas Vespa bertemu dalam satu harmoni!',
      'Museum Vespa: tempat Vespa klasik dan langka dipajang dengan penuh cerita Freestyle Vespa Show: aksi-aksi luar biasa dari rider profesional yang bikin decak kagum Gala Dinner: malam penuh kehangatan, makan malam bersama Vespisti seluruh dunia dengan atmosfer penuh persaudaraan',
      'Dari sejarah hingga hiburan, dari kekaguman hingga tawa, hari ketiga ini menegaskan satu hal: Vespa bukan sekadar motor, tapi budaya hidup yang menyatukan jiwa-jiwa bebas di seluruh dunia.',
      'Dokumentasi tahun 2017.',
    ],
  },
  {
    id: 'LNervda2jaQ', slug: 'the-clan-id-berkunjung-ke-showroom-vespa-dekat-dengan-duomo',
    title: 'The Clan ID berkunjung ke Showroom Vespa dekat dengan Duomo Milan. Day 2',
    date: '2025-07-07', duration: 539, country: 'italia', city: 'Milan', category: 'otomotif',
    excerpt: 'The Clan ID berkunjung ke Showroom Vespa dekat dengan Duomo Milan. Day 2. The Clan Indonesi Goes To Eropa 2022.',
    body: [
      'The Clan Indonesi Goes To Eropa 2022',
    ],
  },
  {
    id: '92JeMGxZGyE', slug: 'misi-vespa-world-days-2017-di-celle-jerman-berangkat-dari',
    title: 'Misi : Vespa World Days 2017 di Celle, Jerman – Berangkat dari Indonesia',
    date: '2025-07-07', duration: 239, country: 'jerman', city: 'Celle', category: 'otomotif',
    excerpt: 'Vespa World Days 2017 kali ini berlangsung di sebuah kota cantik penuh sejarah: Celle, yang terletak di negara bagian Lower Saxony, Jerman Utara.',
    body: [
      'Vespa World Days 2017 kali ini berlangsung di sebuah kota cantik penuh sejarah: Celle, yang terletak di negara bagian Lower Saxony, Jerman Utara. Kota ini dikenal dengan bangunan-bangunan kayu khas Jerman (fachwerkhaus), kastil tua, dan suasana klasik Eropa yang menawan.',
      'Dalam video ini, kami berlima memulai perjalanan dari Indonesia menuju Jerman untuk ikut serta dalam event Vespa terbesar dunia ini. Setibanya di sana, tantangan berikutnya menanti: kami harus menyewa 4 unit Vespa agar bisa ikut parade dan acara utama. Tonton Video lanjutan di VWD German di Youtube channel ini',
      'Dokumentasi tahun 2017.',
    ],
  },
  {
    id: '6MgeG-ecuL0', slug: 'day-1-dan-2-di-vespa-world-days-2017-german-registrasi-vespa',
    title: 'Day 1 & 2 di Vespa World Days 2017, German– Registrasi, Vespa Village & Parade!',
    date: '2025-07-07', duration: 356, country: 'jerman', city: 'Celle', category: 'otomotif',
    excerpt: 'Inilah dua hari penuh warna di Vespa World Days 2017 yang tak terlupakan!',
    body: [
      'Inilah dua hari penuh warna di Vespa World Days 2017 yang tak terlupakan! Berlokasi di kota Celle, Jerman — event ini mempertemukan ribuan Vespisti dari seluruh dunia, termasuk kami yang datang jauh-jauh dari Indonesia.',
      'Dari suasana yang akrab di Vespa Village hingga merinding saat ikut parade besar, dua hari ini benar-benar jadi pengalaman yang tak bisa diganti.',
      'Vespa bukan sekadar kendaraan — tapi pemersatu lintas negara, bahasa, dan budaya.',
      'Dokumentasi tahun 2017.',
    ],
  },
  {
    id: 'skChhF2_7nI', slug: 'gasssss-to-kelimutu-flores',
    title: 'Gasssss to Kelimutu Flores',
    date: '2025-07-06', duration: 261, country: 'indonesia', city: 'Flores', category: 'jalan',
    excerpt: 'Gasssss to Kelimutu Flores. Direkam di Flores, Indonesia.',
    body: [
      'Gasssss to Kelimutu Flores. Direkam di Flores, Indonesia.',
    ],
  },
  {
    id: 'Yu2RTl8-Gfg', slug: 'day-3-vespa-world-days-2016-prancis-momen-yang-ditunggu-tunggu',
    title: 'Day 3 - Vespa World Days 2016, Prancis– momen yang ditunggu-tunggu!',
    date: '2025-07-06', duration: 335, country: 'prancis', city: 'Saint-Tropez', category: 'otomotif',
    excerpt: 'Sorotan utama hari ini: Concours d’Élégance, parade Vespa, dan malam keakraban Gala Dinner antar scooterist dari seluruh dunia.',
    body: [
      'Sorotan utama hari ini: Concours d’Élégance, parade Vespa, dan malam keakraban Gala Dinner antar scooterist dari seluruh dunia.',
      'Warna-warni kostum dan Vespa klasik berbaris rapi, semua tampil total. Bendera Indonesia ikut berkibar — kami bangga hadir dan mewakili',
      'Suasana hangat di bawah langit Saint-Tropez…',
    ],
  },
  {
    id: 'UAMqrMs_Sy0', slug: 'vespa-parade-momen-paling-meriah-di-vespa-world-days-2016',
    title: 'Vespa Parade — momen paling meriah di Vespa World Days 2016! Prancis',
    date: '2025-07-06', duration: 219, country: 'prancis', city: 'Saint-Tropez', category: 'otomotif',
    excerpt: 'Ribuan Vespa dari seluruh penjuru dunia beriringan menyusuri jalan-jalan cantik Saint-Tropez.',
    body: [
      'Ribuan Vespa dari seluruh penjuru dunia beriringan menyusuri jalan-jalan cantik Saint-Tropez.',
      'Bendera dari berbagai negara berkibar di setiap motor, termasuk Indonesia! Suara knalpot, kostum unik, hingga Vespa klasik yang langka jadi tontonan yang tak terlupakan.',
      'Satu visi, satu jalan: Vespa menyatukan kita semua.',
      'Dokumentasi tahun 2016.',
    ],
  },
  {
    id: 'MqEHJIA8tpg', slug: 'day-2-vespa-world-days-2016-saint-tropez-prancis',
    title: 'Day-2 Vespa World Days 2016, Saint-Tropez! Prancis',
    date: '2025-07-06', duration: 361, country: 'prancis', city: 'Saint-Tropez', category: 'otomotif',
    excerpt: 'Suasana makin meriah! Hari ini penuh aktivitas: kumpul bareng komunitas dunia di Vespa Village',
    body: [
      'Suasana makin meriah! Hari ini penuh aktivitas: kumpul bareng komunitas dunia di Vespa Village',
      'Vespa klasik, modern, langka, semuanya tampil. Bangga bisa jadi bagian dari sejarah ini.',
      'Vespa Club Indonesia hadir!',
      'Dokumentasi tahun 2016.',
    ],
  },
  {
    id: 'wV2qiegNTzw', slug: 'after-movie-vespa-world-days-2022-bali-indonesia1080p',
    title: 'After Movie Vespa World Days 2022 Bali Indonesia1080p',
    date: '2025-07-05', duration: 241, country: 'indonesia', city: 'Bali', category: 'otomotif',
    excerpt: 'After Movie Vespa World Days 2022 Bali Indonesia1080p. Direkam di Bali, Indonesia.',
    body: [
      'After Movie Vespa World Days 2022 Bali Indonesia1080p. Direkam di Bali, Indonesia.',
    ],
  },
  {
    id: 'r8S6fFMgk2Q', slug: 'danny-ketemu-danny-di-puncak-acara-vwd-bali',
    title: 'Danny Ketemu Danny di Puncak Acara VWD Bali',
    date: '2025-07-05', duration: 152, country: 'indonesia', city: 'Bali', category: 'otomotif',
    excerpt: 'Danny Ketemu Danny di Puncak Acara VWD Bali. Direkam di Bali, Indonesia.',
    body: [
      'Danny Ketemu Danny di Puncak Acara VWD Bali. Direkam di Bali, Indonesia.',
      'Dokumentasi tahun 2022.',
    ],
  },
  {
    id: 'qTtg-jtP4Q8', slug: 'hari-pertama-di-vespa-world-days-2016-port-grimaud-saint',
    title: 'Hari pertama di Vespa World Days 2016, Port-Grimaud – Saint-Tropez!',
    date: '2025-07-05', duration: 269, country: 'prancis', city: 'Saint-Tropez', category: 'otomotif',
    excerpt: 'Hari pertama di Vespa World Days 2016, Port-Grimaud – Saint-Tropez! Cuaca cerah, Vespa berdatangan dari berbagai negara, dan suasana penuh semangat persaudaraan scooterist dunia.',
    body: [
      'Hari pertama di Vespa World Days 2016, Port-Grimaud – Saint-Tropez! Cuaca cerah, Vespa berdatangan dari berbagai negara, dan suasana penuh semangat persaudaraan scooterist dunia. Registrasi, kumpul di Vespa Village, dan mulai eksplorasi pantai selatan Prancis bareng ribuan Vespa dari segala generasi.',
      'Dari Indonesia, kami hadir!',
      'Dokumentasi tahun 2016.',
    ],
  },
  {
    id: 'khPzBpdjmOY', slug: 'puncak-kelimutu-flores',
    title: 'Puncak Kelimutu, Flores',
    date: '2025-07-05', duration: 182, country: 'indonesia', city: 'Flores', category: 'jalan',
    excerpt: 'Danau Kelimutu adalah tiga danau kawah yang terletak di puncak Gunung Kelimutu, tepatnya di Desa Pemo, Kecamatan Kelimutu, Kabupaten Ende, Flores, Nusa Tenggara Timur.',
    body: [
      'Danau Kelimutu adalah tiga danau kawah yang terletak di puncak Gunung Kelimutu, tepatnya di Desa Pemo, Kecamatan Kelimutu, Kabupaten Ende, Flores, Nusa Tenggara Timur. Yang membuatnya unik adalah warna airnya yang sering berubah-ubah, sehingga dikenal juga sebagai Danau Tiga Warna. Fakta Menarik tentang Danau Kelimutu: Tiga Danau dengan Warna Berbeda: Danau Kelimutu terdiri dari tiga danau yang masing-masing memiliki warna yang berbeda. Perubahan Warna: Warna danau dapat berubah-ubah tergantung pada aktivitas vulkanik dan kondisi oksidasi air. Legenda: Masyarakat setempat memiliki legenda terkait danau ini, di mana setiap danau dipercaya sebagai tempat berkumpulnya jiwa-jiwa orang yang telah meninggal. Taman Nasional Kelimutu: Danau ini merupakan bagian dari Taman Nasional Kelimutu yang memiliki luas sekitar 5.356,5 hektar. Destinasi Wisata: Danau Kelimutu adalah salah satu daya tarik wisata utama di Pulau Flores, menarik banyak wisatawan baik lokal maupun mancanegara.',
    ],
  },
  {
    id: 'foELPRKqN0M', slug: 'museum-vespa-di-bali-cuma-ada-saat-vespa-world-days',
    title: 'Museum Vespa di Bali?! Cuma Ada Saat Vespa World Days!',
    date: '2025-07-05', duration: 220, country: 'indonesia', city: 'Bali', category: 'otomotif',
    excerpt: 'Museum Vespa di Bali?! Cuma Ada Saat Vespa World Days! Direkam di Bali, Indonesia.',
    body: [
      'Museum Vespa di Bali?! Cuma Ada Saat Vespa World Days! Direkam di Bali, Indonesia.',
      'Dokumentasi tahun 2022.',
    ],
  },
  {
    id: 'sHAxcvETqKI', slug: 'apel-gelaran-pasukan-keamanan-acara-vespa-world-days-2022-bali',
    title: 'Apel Gelaran Pasukan Keamanan acara Vespa World Days 2022, Bali',
    date: '2025-07-04', duration: 324, country: 'indonesia', city: 'Bali', category: 'otomotif',
    excerpt: 'Apel Gelaran Pasukan Keamanan acara Vespa World Days 2022, Bali. Direkam di Bali, Indonesia.',
    body: [
      'Apel Gelaran Pasukan Keamanan acara Vespa World Days 2022, Bali. Direkam di Bali, Indonesia.',
    ],
  },
  {
    id: 'pYUzdn0KwYU', slug: 'designer-vespa-px-mr-cau-dan-legenda-balap-vespa',
    title: 'Designer Vespa PX. Mr. Cau dan Legenda balap Vespa, “International Six Days of Varese” tahun 1951',
    date: '2025-07-04', duration: 356, country: null, city: null, category: 'otomotif',
    excerpt: 'Mr. Cau adalah legenda balap Vespa, juara medali emas di “International Six Days of Varese” tahun 1951 .',
    body: [
      'Mr. Cau adalah legenda balap Vespa, juara medali emas di “International Six Days of Varese” tahun 1951 .',
      'Namanya juga digunakan pada edisi spesial Vespa PX (), sebagai penghormatan pada karier balapnya .',
      'Giuseppe Cau diliput dalam foto-foto dan artikel di museum Piaggio sebagai salah satu ikon utama sejarah Vespa .',
    ],
  },
  {
    id: 'i5auCZCALX4', slug: 'behind-the-scene-di-balik-layar-vespa-world-days-2022-bali',
    title: 'Behind the scene - Di Balik Layar Vespa World Days 2022 Bali',
    date: '2025-07-04', duration: 519, country: 'indonesia', city: 'Bali', category: 'otomotif',
    excerpt: 'Video ini merekam momen-momen di balik layar Vespa World Days 2022, mulai dari survei lokasi, persiapan area acara, hingga koordinasi antar panitia menjelang hari H.',
    body: [
      'Video ini merekam momen-momen di balik layar Vespa World Days 2022, mulai dari survei lokasi, persiapan area acara, hingga koordinasi antar panitia menjelang hari H.',
      'Semua dilakukan dengan penuh semangat dan kerja sama demi menyambut ribuan scooterist dari berbagai negara.',
      'Tidak hanya Vespa-nya yang istimewa, tapi juga semangat komunitas dan tim penyelenggara yang luar biasa.',
      "Terima kasih untuk semua panitia dan relawan yang telah bekerja keras mewujudkan Vespa World Days 2022 menjadi salah satu event Vespa terbesar dan tak terlupakan! Behind every great event, there's a great team working in silence.",
    ],
  },
  {
    id: 'L5YJaSrbdhw', slug: 'test-drive-chicago',
    title: 'Test Drive - Chicago',
    date: '2025-07-04', duration: 222, country: 'amerika', city: 'Chicago', category: 'otomotif',
    excerpt: 'Test Drive - Chicago. song in (InShot App) : Musik: Booster Pemusik: AlexGuz URL:.',
    body: [
      'song in (InShot App) : Musik: Booster Pemusik: AlexGuz URL:',
      'Musik: Gangsters Pemusik: AlexGuz URL:',
      'Musik: Darkness Pemusik: AlexGuz URL:',
    ],
  },
  {
    id: 'zgDU5bsclaI', slug: 'dokumentasi-persiapan-vespa-world-days-2022-bali',
    title: 'Dokumentasi Persiapan Vespa World Days 2022 Bali',
    date: '2025-07-03', duration: 412, country: 'indonesia', city: 'Bali', category: 'otomotif',
    excerpt: 'Kumpulan Video Dokumentasi Pre Event Vespa World Days Bali 2022',
    body: [
      'Kumpulan Video Dokumentasi Pre Event Vespa World Days Bali 2022',
    ],
  },
  {
    id: 'lOBn6KtlC60', slug: 'unboxing-vespa-sei-giorni-edition-vespa-racing-legendaris',
    title: 'Unboxing Vespa Sei Giorni Edition – Vespa Racing Legendaris',
    date: '2025-07-03', duration: 231, country: null, city: null, category: 'otomotif',
    excerpt: 'Vespa Sei Giorni II Edition, skuter edisi spesial yang terinspirasi dari kejayaan Vespa di ajang balap "Sei Giorni Internazionale" tahun 1951.',
    body: [
      'Vespa Sei Giorni II Edition, skuter edisi spesial yang terinspirasi dari kejayaan Vespa di ajang balap "Sei Giorni Internazionale" tahun 1951.',
      'Basis model: Vespa GTS 300 HPE (High Performance Engine).',
      'Video arsip (late post) dari tahun 2019.',
    ],
  },
  {
    id: 'SLaIs781T4Q', slug: 'dokumenasi-peresmian-vespa-club-malaysia-dan-gathering',
    title: 'Dokumenasi Peresmian Vespa Club Malaysia & Gathering',
    date: '2025-07-03', duration: 483, country: 'malaysia', city: null, category: 'otomotif',
    excerpt: 'Dokumenasi Peresmian Vespa Club Malaysia & Gathering. Acara Gathering Vespa Club Malaysia 2019 -.',
    body: [
      'Acara Gathering Vespa Club Malaysia 2019 -',
      'Video arsip (late post) dari tahun 2019.',
    ],
  },
  {
    id: 'Jk6lISJAoSk', slug: 'menikmati-gerimisnya-langit-chicago',
    title: 'Menikmati Gerimisnya langit Chicago!',
    date: '2025-07-03', duration: 189, country: 'amerika', city: 'Chicago', category: 'otomotif',
    excerpt: 'Start dari Chicago Harley-Davidson, petualangan dimulai!, menuju jalanan highway Amerika.',
    body: [
      'Start dari Chicago Harley-Davidson, petualangan dimulai!, menuju jalanan highway Amerika. Suasana makin seru ketika hujan gerimis mulai turun—nambahin vibe dramatis dan romantis yang nggak bisa dilupakan.',
    ],
  },
  {
    id: 'JAlTXtC7V2I', slug: 'road-to-paradise-day-2-dan-3-jakarta-bandar-lampung-krui-24',
    title: 'Road To Paradise. Day 2 & 3, Jakarta - Bandar Lampung - Krui 24 sd 27 Agustus 2020',
    date: '2025-07-03', duration: 385, country: 'indonesia', city: 'Krui', category: 'jalan',
    excerpt: 'Road To Paradise. Jakarta - Bandar Lampung - Krui 24 sd 27 Agustus 2020',
    body: [
      'Road To Paradise. Jakarta - Bandar Lampung - Krui 24 sd 27 Agustus 2020',
    ],
  },
  {
    id: 'XI3Z8ahThm4', slug: 'harga-3-vespa-antik-ini-bisa-beli-rumah-mewah',
    title: 'Harga 3 Vespa Antik ini bisa beli rumah Mewah',
    date: '2025-07-02', duration: 384, country: null, city: null, category: 'otomotif',
    excerpt: 'Video dokumentasi ini, saat di Eropa bersama Vespa Club Indonesia & Vespa TV, dipublikasikan pertama kali oleh pihak sponsor di Channel Youtube Kopiko 78 Official pada tahun 2019 lalu.',
    body: [
      'Video dokumentasi ini, saat di Eropa bersama Vespa Club Indonesia & Vespa TV, dipublikasikan pertama kali oleh pihak sponsor di Channel Youtube Kopiko 78 Official pada tahun 2019 lalu.',
      'Kini kami repost sebagai bagian dari arsip pribadi & portofolio perjalanan, khususnya untuk Vespa',
      'Dari desain unik, sejarah luar biasa, hingga model yang hanya diproduksi terbatas — setiap Vespa di video ini adalah bagian penting dari warisan dunia otomotif.',
      'Selamat menonton, dan semoga bisa menjadi inspirasi bagi pecinta Vespa di mana pun berada.',
    ],
  },
  {
    id: 'Ukdzy96riMY', slug: 'pulang-amsterdam-ke-indonesia-selesai-sudah-eurovespatrip-di',
    title: 'Pulang! Amsterdam ke Indonesia. Selesai sudah Eurovespatrip di hari ke 20',
    date: '2025-07-02', duration: 144, country: 'belanda', city: 'Amsterdam', category: 'jalan',
    excerpt: 'Setelah 20 Hari EuroVespaTrip, Saatnya Pulang ke Indonesia VIDEO DARI HARI PERTAMA HINGGA HARI KE 20 LIHAT DI PLAYLIST',
    body: [
      'Setelah 20 Hari EuroVespaTrip, Saatnya Pulang ke Indonesia VIDEO DARI HARI PERTAMA HINGGA HARI KE 20 LIHAT DI PLAYLIST',
      'Perjalanan luar biasa keliling Eropa akhirnya sampai di penghujung cerita. Setelah petualangan seru bersama Vespa — dari riding, eksplorasi kota-kota indah, hingga ikut event Vespa World Days 2019 — kini saatnya kembali ke tanah air tercinta.',
      'Kali ini kami berangkat dari Amsterdam menuju Indonesia. Banyak momen tak terlupakan, tawa, lelah, dan rasa syukur yang kami bawa pulang. Saksikan momen-momen terakhir kami sebelum boarding dan refleksi singkat dari perjalanan luar biasa ini.',
      'Terima kasih sudah ikut menemani perjalanan ini! Sampai jumpa di trip selanjutnya',
    ],
  },
  {
    id: 'TtRKtqPYjQ4', slug: 'road-to-paradise-jakarta-bandar-lampung-krui',
    title: 'Road To Paradise. Jakarta - Bandar Lampung - Krui',
    date: '2025-07-02', duration: 754, country: 'indonesia', city: 'Krui', category: 'jalan',
    excerpt: 'Road To Paradise. Jakarta - Bandar Lampung - Krui 24 sd 27 Agustus 2020',
    body: [
      'Road To Paradise. Jakarta - Bandar Lampung - Krui 24 sd 27 Agustus 2020',
    ],
  },
  {
    id: 'PZ6dSlCxQZA', slug: 'bendera-indonesia-berkibar-di-parade-vespa-world-days-hungaria',
    title: 'Bendera Indonesia berkibar di Parade Vespa World Days Hungaria',
    date: '2025-07-02', duration: 402, country: 'hongaria', city: 'Zánka', category: 'otomotif',
    excerpt: 'Dalam video ini, saya dibonceng oleh Fabio saat parade besar Vespa World Days 2019 di Zánka, Hungaria.',
    body: [
      'Dalam video ini, saya dibonceng oleh Fabio saat parade besar Vespa World Days 2019 di Zánka, Hungaria.',
      'Fokus saya? Mengabadikan momen spesial ketika setiap negara peserta menampilkan Vespa mereka dengan bendera negara masing-masing, termasuk Vespa Indonesia yang membawa Merah Putih dengan bangga!',
      'Momen ini bukan hanya parade, tapi juga simbol persatuan antar negara melalui hobby pada Vespa.',
      'Saksikan bagaimana bendera-bendera negara berkibar di atas Vespa, dari berbagai penjuru dunia, di tengah suasana meriah Vespa World Days 2019!',
      'Dan saat terakhir, sayapun di bonceng Kalle menuju Vespa Village di lokasi acara VWDnya. Terima kasih untuk Fabio & Kalle. God Bless You',
    ],
  },
  {
    id: '9E2trsD4nHg', slug: 'eurotrip-penuh-kejutan-alam-kota-dan-sejarah-dalam-satu',
    title: 'Eurotrip Penuh Kejutan - Alam, Kota & Sejarah dalam satu perjalanan | Episode 2',
    date: '2025-07-02', duration: 437, country: null, city: null, category: 'jalan',
    excerpt: 'Late Post. Video ini dibuat tahun 2019 yang belum sempat di posting dulu. Di upload untuk kenangan pribadi',
    body: [
      'Late Post. Video ini dibuat tahun 2019 yang belum sempat di posting dulu. Di upload untuk kenangan pribadi',
    ],
  },
  {
    id: '4KWBuKyR79A', slug: 'perbedaan-naik-kereta-indonesia-dan-eropa',
    title: 'Perbedaan naik kereta Indonesia dan Eropa',
    date: '2025-07-02', duration: 357, country: null, city: null, category: 'jalan',
    excerpt: 'Video ini dibuat tahun 2019, sebelum whoosh belum launching. Video ini belum sempat di posting. untuk kenangan pribadi. Host : Bella ( Radio Ardan)',
    body: [
      'Video ini dibuat tahun 2019, sebelum whoosh belum launching. Video ini belum sempat di posting. untuk kenangan pribadi. Host : Bella ( Radio Ardan)',
      'Dokumentasi tahun 2019.',
    ],
  },
  {
    id: 'yS50lXH3GfQ', slug: 'gala-dinner-terbaik-di-acara-hari-vespa-world-days',
    title: 'Gala Dinner Terbaik di acara Hari Vespa World Days',
    date: '2025-07-01', duration: 399, country: 'hongaria', city: 'Zánka', category: 'otomotif',
    excerpt: 'Gala Dinner Terbaik di acara Hari Vespa World Days. Vespa World Days 2019, Zanka - Hungaria.',
    body: [
      'Vespa World Days 2019, Zanka - Hungaria',
    ],
  },
  {
    id: 'hjIjS8gJ0cs', slug: 'review-vespa-termahal-harga-3-vespa-antik-ini-bisa-beli-rumah',
    title: 'Review vespa Termahal. Harga 3 Vespa Antik ini bisa beli rumah Mewah',
    date: '2025-07-01', duration: 384, country: null, city: null, category: 'otomotif',
    excerpt: 'Video dokumentasi ini, saat di Eropa bersama Vespa Club Indonesia & Vespa TV, dipublikasikan pertama kali oleh pihak sponsor di Channel Youtube Kopiko 78 Official pada tahun 2019 lalu.',
    body: [
      'Video dokumentasi ini, saat di Eropa bersama Vespa Club Indonesia & Vespa TV, dipublikasikan pertama kali oleh pihak sponsor di Channel Youtube Kopiko 78 Official pada tahun 2019 lalu.',
      'Kini kami repost sebagai bagian dari arsip pribadi & portofolio perjalanan, khususnya untuk Vespa',
      'Dari desain unik, sejarah luar biasa, hingga model yang hanya diproduksi terbatas — setiap Vespa di video ini adalah bagian penting dari warisan dunia otomotif.',
      'Selamat menonton, dan semoga bisa menjadi inspirasi bagi pecinta Vespa di mana pun berada.',
    ],
  },
  {
    id: '4X6YwmR1Nro', slug: 'paris-ke-amsterdam-trasit-stasiun-disneyland-paris',
    title: 'Paris ke Amsterdam trasit Stasiun Disneyland Paris',
    date: '2025-07-01', duration: 288, country: 'prancis', city: 'Paris', category: 'jalan',
    excerpt: 'Kami berlima transit di Marne-la-Vallée – Chessy, stasiun yang langsung terhubung ke Disneyland Paris.',
    body: [
      'Kami berlima transit di Marne-la-Vallée – Chessy, stasiun yang langsung terhubung ke Disneyland Paris. Walau nggak masuk ke taman hiburannya, kami tetap sempat turun, jalan sebentar, dan pastinya... **foto-foto dulu dong di depan gerbang ikoniknya!',
    ],
  },
  {
    id: 'TAy7Z1GSpQ8', slug: 'naik-vespa-di-paris-a-dreamy-day-in-the-city-of-love',
    title: 'Naik Vespa di Paris - A Dreamy Day in the City of Love',
    date: '2025-06-30', duration: 493, country: 'prancis', city: 'Paris', category: 'otomotif',
    excerpt: 'Gak Nyangka Keliling Paris Naik Vespa Bisa Seasyik Ini! Lebih seru dari Film! Vespa-an di Paris Bareng-bareng temen',
    body: [
      'Gak Nyangka Keliling Paris Naik Vespa Bisa Seasyik Ini! Lebih seru dari Film! Vespa-an di Paris Bareng-bareng temen',
    ],
  },
  {
    id: 'H9mgEOlKfP8', slug: 'begini-suasana-tempat-main-ski-kalau-lagi-musim-panas-lihat',
    title: 'Begini suasana tempat main ski kalau lagi musim panas. Lihat ini!',
    date: '2025-06-30', duration: 647, country: 'austria', city: 'Kaprun', category: 'jalan',
    excerpt: 'Saat hari riding menuju Grossglockner, Vespa hanya tersedia dua. Saya berangkat riding, sementara dua teman kami, Sigit dan Frans, memilih untuk tidak ikut.',
    body: [
      'Saat hari riding menuju Grossglockner, Vespa hanya tersedia dua. Saya berangkat riding, sementara dua teman kami, Sigit dan Frans, memilih untuk tidak ikut.',
      'Tapi ternyata, mereka nggak cuma diam di villa! Mereka memutuskan untuk jalan kaki sekitar 2 km ke sebuah tempat yang menarik perhatian sejak hari pertama: Breiteckalm, sebuah area ski yang tetap bisa dikunjungi saat musim panas.',
      'Meski tak bersalju, suasananya tetap luar biasa — pemandangan Alpen, udara sejuk, dan suasana tenang khas Austria.',
      'Ini kisah sisi lain dari perjalanan kami di Zell am See, Austria. Kadang, pengalaman paling seru justru datang dari hal yang tidak direncanakan!',
      'Berikut adalah dokumentasi mereka saat ke tempat main ski ini.',
    ],
  },
  {
    id: 'G2IQbpisrd4', slug: '3-negara-1-hari-austria-ke-paris-lewat-munich-dan-singgah-ke',
    title: '3 Negara, 1 Hari! Austria ke Paris Lewat Munich & Singgah ke Gereja Frauenkirche',
    date: '2025-06-30', duration: 482, country: 'jerman', city: 'Munich', category: 'jalan',
    excerpt: 'Setelah riding seru di The Alp Days, kami berlima melanjutkan perjalanan dari Zell am See (Austria) menuju Paris (Prancis) — tapi sebelum itu, kami transit 3 jam di Munich, Jerman.',
    body: [
      'Setelah riding seru di The Alp Days, kami berlima melanjutkan perjalanan dari Zell am See (Austria) menuju Paris (Prancis) — tapi sebelum itu, kami transit 3 jam di Munich, Jerman. Waktu yang singkat ini kami manfaatkan untuk jalan kaki ke pusat kota dan melihat salah satu ikon utamanya: gereja besar yang megah, Frauenkirche!',
    ],
  },
  {
    id: 'sllPeEgYLYU', slug: 'sensasi-riding-vespa-di-pegunungan-alpen-bersama-kopiko-78',
    title: 'Sensasi riding Vespa di Pegunungan Alpen bersama Kopiko 78',
    date: '2025-06-29', duration: 311, country: 'austria', city: 'Zell am See', category: 'otomotif',
    excerpt: 'Video dokumentasi ini, saat di Eropa bersama Vespa Club Indonesia & Vespa TV, dipublikasikan pertama kali oleh pihak sponsor di Channel Youtube Kopiko 78 Official pada tahun 2019 lalu.',
    body: [
      'Video dokumentasi ini, saat di Eropa bersama Vespa Club Indonesia & Vespa TV, dipublikasikan pertama kali oleh pihak sponsor di Channel Youtube Kopiko 78 Official pada tahun 2019 lalu.',
      'Kini kami repost sebagai bagian dari arsip pribadi & portofolio. Selamat menonton, dan semoga bisa menjadi inspirasi bagi pecinta Vespa di mana pun berada.',
    ],
  },
  {
    id: '8veyo3tKVYY', slug: 'unboxing-goodie-bag-acara-vespa-di-eropa-the-alp-days',
    title: 'Unboxing Goodie Bag Acara Vespa di Eropa - the Alp Days',
    date: '2025-06-29', duration: 646, country: 'austria', city: 'Zell am See', category: 'otomotif',
    excerpt: 'Unboxing Goodie Bag Acara Vespa di Eropa - the Alp Days. The Alp Days 2019, Zell Am Sea - Austria.',
    body: [
      'The Alp Days 2019, Zell Am Sea - Austria',
    ],
  },
  {
    id: '2WtIWpe6egk', slug: 'freestyle-vespa-ekstrem-aksi-nicola-l-impernatore-bikin',
    title: 'Freestyle Vespa Ekstrem! Aksi Nicola L’Impernatore Bikin Geleng-gelang',
    date: '2025-06-29', duration: 58, country: 'austria', city: 'Zell am See', category: 'otomotif',
    excerpt: 'Disaksikan langsung di acara The Alp Days 2019 di Zell am See, Austria, ini adalah salah satu momen paling epik: Nicola L’Impernatore, master freestyle Vespa dari Italia, menunjukkan…',
    body: [
      'Disaksikan langsung di acara The Alp Days 2019 di Zell am See, Austria, ini adalah salah satu momen paling epik: Nicola L’Impernatore, master freestyle Vespa dari Italia, menunjukkan berbagai atraksi ekstrem menggunakan Vespa klasik',
      'Aksi-aksinya bikin semua penonton terpukau — berdiri di atas Vespa sambil melaju, wheelie, salto kecil, dan trik-trik gila lainnya yang biasanya cuma bisa kita bayangkan!',
    ],
  },
  {
    id: 'xgElAVIYVas', slug: 'bendera-indonesia-berkibar-di-acara-the-alp-days-austria-eropa',
    title: 'Bendera Indonesia Berkibar di Acara The Alp Days Austria, Eropa',
    date: '2025-06-28', duration: 333, country: 'austria', city: 'Zell am See', category: 'otomotif',
    excerpt: 'Hari pertama di The Alp Days 2019, Zell Am Sea, Austria...Acara penyambutan Tim-tim scooterist dari berbagai negara, dan kami adalah satu-satunya Tim dari Asia yang mengkitu acara ini',
    body: [
      'Hari pertama di The Alp Days 2019, Zell Am Sea, Austria...Acara penyambutan Tim-tim scooterist dari berbagai negara, dan kami adalah satu-satunya Tim dari Asia yang mengkitu acara ini',
    ],
  },
  {
    id: 'wwmHdZ1xxgk', slug: 'naik-vespa-menuju-pegunungan-bersalju-yang-mulai-mencair-di',
    title: 'Naik Vespa Menuju Pegunungan bersalju yang mulai Mencair di Kaprun Dam. The Alp Days',
    date: '2025-06-28', duration: 555, country: 'austria', city: 'Kaprun', category: 'otomotif',
    excerpt: 'The Alp Days adalah perayaan tahunan Vespa terbesar di Eropa yang diadakan di Zell am See, Austria, sejak tahun 2010.',
    body: [
      'The Alp Days adalah perayaan tahunan Vespa terbesar di Eropa yang diadakan di Zell am See, Austria, sejak tahun 2010. Acara ini menarik lebih dari 5.000 penggemar Vespa dari berbagai negara untuk berkumpul dan menikmati keindahan pegunungan Alpen sambil berkendara dengan skuter klasik mereka.',
    ],
  },
  {
    id: 'pdiCJXdCv-o', slug: 'suasana-meriah-di-pusat-vespa-alp-days',
    title: 'Suasana Meriah di Pusat Vespa Alp Days',
    date: '2025-06-28', duration: 196, country: 'austria', city: 'Zell am See', category: 'otomotif',
    excerpt: 'Stadtplatz, Zell am See — titik paling hidup selama Vespa Alp Days!',
    body: [
      'Stadtplatz, Zell am See — titik paling hidup selama Vespa Alp Days!',
      'Ribuan scooterist dari berbagai negara berkumpul di alun-alun kota ini, membawa Vespa unik, kostum kreatif, dan semangat persaudaraan yang luar biasa.',
      'Di sini semua kegiatan utama berlangsung: dari registrasi peserta, kumpul komunitas, panggung musik, hingga deretan booth makanan dan merchandise Vespa.',
      'Kami menikmati suasana khas Eropa yang hangat di tengah udara pegunungan, dikelilingi deru knalpot dan senyum sesama pecinta Vespa.',
      'Sebuah pengalaman yang tak terlupakan, apalagi bisa hadir bersama teman-teman dari Indonesia!',
    ],
  },
  {
    id: 'knHG8xXaFP0', slug: 'menyaksikan-4-vespa-langka-yang-tidak-ada-di-indonesia',
    title: 'Menyaksikan 4 Vespa langka yang tidak ada di Indonesia',
    date: '2025-06-28', duration: 342, country: 'austria', city: 'Zell am See', category: 'otomotif',
    excerpt: 'Video dokumentasi ini, saat di Eropa bersama Vespa Club Indonesia & Vespa TV, dipublikasikan pertama kali oleh pihak sponsor di Channel Youtube Kopiko 78 Official pada tahun 2019 lalu.',
    body: [
      'Video dokumentasi ini, saat di Eropa bersama Vespa Club Indonesia & Vespa TV, dipublikasikan pertama kali oleh pihak sponsor di Channel Youtube Kopiko 78 Official pada tahun 2019 lalu.',
      'Kini kami repost sebagai bagian dari arsip pribadi & portofolio perjalanan, khususnya untuk menyoroti 4 unit Vespa langka yang tidak ada di Indonesia dan hanya bisa ditemukan langsung di Eropa.',
      'Dari desain unik, sejarah luar biasa, hingga model yang hanya diproduksi terbatas — setiap Vespa di video ini adalah bagian penting dari warisan dunia otomotif.',
      'Selamat menonton, dan semoga bisa menjadi inspirasi bagi pecinta Vespa di mana pun berada.',
    ],
  },
  {
    id: 'WECdzoUVyJg', slug: 'malam-penuh-magis-di-the-alp-days-vespa-musik-dan',
    title: 'Malam Penuh Magis di The Alp Days! Vespa, Musik & Persahabatan Lintas Negara!',
    date: '2025-06-27', duration: 153, country: 'austria', city: 'Zell am See', category: 'otomotif',
    excerpt: 'Malam sebelum The Alp Days dimulai, suasana Zell am See sudah terasa hidup!',
    body: [
      'Malam sebelum The Alp Days dimulai, suasana Zell am See sudah terasa hidup! Di acara seperti Zeller Seezauber dan berbagai pre-event gathering, ribuan scooterist dari berbagai negara mulai berdatangan — membawa semangat persaudaraan, cerita perjalanan, dan tentu saja Vespa kesayangan mereka.',
      'Ada acara pembukaan yang dikenal sebagai "Zeller Seezauber". Acara ini merupakan pertunjukan spektakuler yang menggabungkan laser, cahaya, air, dan musik, diselenggarakan di Elisabethpark. Pertunjukan ini biasanya dimulai sekitar pukul 21:30 waktu setempat dan menjadi momen spesial untuk menyambut para peserta dari berbagai negara.',
      'Setelah pertunjukan "Zeller Seezauber", sekitar pukul 22:00, dilanjutkan dengan penghargaan untuk kostum piyama terbaik dalam acara "Pyjama Ride Out". Acara ini berlangsung di panggung utama di alun-alun kota dan menjadi bagian dari tradisi unik The Alp Days yang penuh dengan semangat kebersamaan dan kreativitas.',
    ],
  },
  {
    id: 'l0gfq8U_z6g', slug: 'dari-praha-ke-menuju-zell-am-see-austria',
    title: 'Dari Praha ke Menuju Zell am See! Austria',
    date: '2025-06-26', duration: 532, country: 'austria', city: 'Zell am See', category: 'jalan',
    excerpt: 'Kami berlima, tim Vespa Club Indonesia, melakukan perjalanan panjang dari Praha menuju Zell am See, Austria, untuk mengikuti salah satu event Vespa paling seru di dunia: The Alp Days saat…',
    body: [
      'Kami berlima, tim Vespa Club Indonesia, melakukan perjalanan panjang dari Praha menuju Zell am See, Austria, untuk mengikuti salah satu event Vespa paling seru di dunia: The Alp Days saat itu tahun 2019!',
      'Di vlog ini, kamu bisa lihat bagaimana serunya perjalanan kami menuju kota kecil nan indah di kaki Pegunungan Alpen, tempat diadakannya ajang riding Vespa bersama ratusan scooterist dari seluruh dunia. Zell am See menyambut kami dengan pemandangan yang luar biasa — danau biru jernih, udara segar, dan gunung-gunung yang bikin merinding saking cantiknya!',
      'Tentang The Alp Days: Acara tahunan khusus para pecinta Vespa, di mana para rider riding bareng melewati rute pegunungan Alpen Austria. Di sinilah gaya hidup Vespa bertemu petualangan sejati!. untuk melihat susunan ceritanya kamu bisa lihar di playlist youtub channel ini.',
    ],
  },
  {
    id: 'TyNC3mUwLE0', slug: 'st-vitus-cathedral-gereja-tertinggi-di-tengah-kastil-praha',
    title: 'St. Vitus Cathedral – Gereja Tertinggi di Tengah Kastil Praha!',
    date: '2025-06-26', duration: 319, country: 'ceko', city: 'Praha', category: 'budaya',
    excerpt: 'Begitu masuk kompleks Prague Castle, kami langsung dibuat terpukau oleh St. Vitus Cathedral — gereja bergaya gotik yang menjulang tinggi dan megah banget!',
    body: [
      'Begitu masuk kompleks Prague Castle, kami langsung dibuat terpukau oleh St. Vitus Cathedral — gereja bergaya gotik yang menjulang tinggi dan megah banget! Saking tingginya, leher pegal sendiri liatin ke atas! Arsitekturnya detail, megah, dan terasa mistis. Rasanya kayak masuk dunia dongeng atau film sejarah kelas dunia.',
      'Setiap sudutnya bikin takjub. Pintu, jendela kaca patri, menara — semua bikin kita berhenti dan diam sebentar, cuma buat menikmati keindahannya.',
      'Pernah ke tempat yang bikin kamu speechless juga? Share di komentar!',
    ],
  },
  {
    id: '8eTCamUKm1Q', slug: 'the-charles-bridge-jembatan-legendaris-di-praha',
    title: 'The Charles Bridge, Jembatan Legendaris di Praha',
    date: '2025-06-26', duration: 248, country: 'ceko', city: 'Praha', category: 'budaya',
    excerpt: 'Jembatan Ini Sudah Berdiri 600 Tahun, Masih Ramai Banget! Menyeberang Charles Bridge, Jembatan Legendaris di Praha!',
    body: [
      'Jembatan Ini Sudah Berdiri 600 Tahun, Masih Ramai Banget! Menyeberang Charles Bridge, Jembatan Legendaris di Praha!',
    ],
  },
  {
    id: 'bYx2j7oCXyo', slug: 'selamat-tinggal-vienna-otw-ke-praha',
    title: 'Selamat tinggal Vienna, otw ke Praha',
    date: '2025-06-25', duration: 327, country: 'ceko', city: 'Praha', category: 'jalan',
    excerpt: 'Setelah dua hari seru menjelajah Vienna, kali ini kami berlima melanjutkan perjalanan ke kota cantik berikutnya: Praha, Republik Ceko!',
    body: [
      'Setelah dua hari seru menjelajah Vienna, kali ini kami berlima melanjutkan perjalanan ke kota cantik berikutnya: Praha, Republik Ceko! Dan yang bikin makin berkesan, kami naik kereta antarnegara — pengalaman seru yang nggak akan kami lupakan!',
    ],
  },
  {
    id: '7pB1TajHmFI', slug: 'astronomical-clock-di-pusat-kota-praha-menjelajahi-old-town',
    title: 'Astronomical Clock di Pusat Kota Praha - Menjelajahi Old Town Praha',
    date: '2025-06-25', duration: 399, country: 'ceko', city: 'Praha', category: 'budaya',
    excerpt: 'Astronomical Clock (Orloj) di Old Town Square, Praha. Waktu Seakan Berhenti di Old Town Praha',
    body: [
      'Astronomical Clock (Orloj) di Old Town Square, Praha. Waktu Seakan Berhenti di Old Town Praha',
    ],
  },
  {
    id: 'Y6LBgkgyFdo', slug: 'hari-ke-2-di-vienna-kota-tua-paling-mewah-di-eropa',
    title: 'Hari ke 2 di Vienna, Kota Tua Paling Mewah di Eropa',
    date: '2025-06-24', duration: 364, country: 'austria', city: 'Vienna', category: 'jalan',
    excerpt: 'Vienna, Kota Sultan Eropa Tengah! Eksplorasi Vienna, mengunjungi beberapa landmark paling terkenal di kota ini.',
    body: [
      'Vienna, Kota Sultan Eropa Tengah! Eksplorasi Vienna, mengunjungi beberapa landmark paling terkenal di kota ini. Arsitektur megah, taman yang indah, dan sejarah yang terasa di setiap sudut bikin hari kedua ini super spesial!',
    ],
  },
  {
    id: 'Pjx914wkuIs', slug: 'tinggalkan-vespa-world-days-lanjut-eksplor-vienna',
    title: 'Tinggalkan Vespa World Days, Lanjut Eksplor Vienna!',
    date: '2025-06-24', duration: 462, country: 'austria', city: 'Vienna', category: 'jalan',
    excerpt: 'Setelah hari-hari penuh keseruan di Vespa World Days Zánka 2019, kami lanjutkan perjalanan menuju Vienna, Austria — masih dengan formasi lengkap berlima dan tentunya, masih setia naik…',
    body: [
      'Setelah hari-hari penuh keseruan di Vespa World Days Zánka 2019, kami lanjutkan perjalanan menuju Vienna, Austria — masih dengan formasi lengkap berlima dan tentunya, masih setia naik kereta sambil bawa koper berat',
      'Dari stasiun kecil di Zánka, sambung-sambung kereta, pindah jalur, dan nikmatin pemandangan Eropa Tengah lewat jendela — rasanya seperti babak baru dalam petualangan ini.',
      'Meski lelah, kami tetap kompak, saling dorong koper (dan semangat!), dan akhirnya tiba di Vienna dengan rasa lega dan penuh antusias untuk eksplor kota selanjutnya.',
      'Ini bukan sekadar perjalanan, tapi pengalaman bareng sahabat yang gak akan terlupakan.',
    ],
  },
  {
    id: 'Bk3wJVAKypY', slug: 'freestyle-vespa-di-acara-vespa-world-days-zanka-hungaria',
    title: 'Freestyle Vespa di Acara Vespa World Days, Zanka - Hungaria',
    date: '2025-06-24', duration: 261, country: 'hongaria', city: 'Zánka', category: 'otomotif',
    excerpt: 'Acara Freestyle Vespa di acara Vespa World Days 2019 di Zanka, Hungaria ini digelar di Check Point saat Parade Vespa',
    body: [
      'Acara Freestyle Vespa di acara Vespa World Days 2019 di Zanka, Hungaria ini digelar di Check Point saat Parade Vespa',
    ],
  },
  {
    id: '-0eX1-4C9lU', slug: 'day-1-jalan-jalan-di-stephansplatz-pusat-sejarah-austria',
    title: 'Day 1 : Jalan-Jalan di Stephansplatz, Pusat Sejarah Austria - Vienna',
    date: '2025-06-24', duration: 316, country: 'austria', city: 'Vienna', category: 'jalan',
    excerpt: 'Di vlog kali ini, saya bersama teman-teman mengunjungi pusat kota Vienna, tepatnya di Stephansplatz, di mana berdiri megah Stephansdom – gereja gotik bersejarah dengan menara tinggi dan…',
    body: [
      'Di vlog kali ini, saya bersama teman-teman mengunjungi pusat kota Vienna, tepatnya di Stephansplatz, di mana berdiri megah Stephansdom – gereja gotik bersejarah dengan menara tinggi dan lonceng ikonik bernama Pummerin. Suasana kota tua, bangunan klasik, jalanan batu, dan musik jalanan bikin suasana benar-benar magis!',
      'Ada momen ketika lonceng gereja berdentang – merinding banget!',
    ],
  },
  {
    id: 'mJZkAkA9024', slug: 'vespa-world-days-zanka-hungaria-hari-ke-2-road-to-vwd-bali',
    title: 'Vespa World Days, Zanka - Hungaria - Hari ke-2 - Road To VWD Bali',
    date: '2025-06-22', duration: 382, country: 'hongaria', city: 'Zánka', category: 'otomotif',
    excerpt: 'Di hari kedua di acara Vespa World Days 2019, Zanka kami membawa misi untuk mempromosikan VWD bali yang akan datang. Tim Indonesia yang hadir di acara ini ada 5 Orang.',
    body: [
      'Di hari kedua di acara Vespa World Days 2019, Zanka kami membawa misi untuk mempromosikan VWD bali yang akan datang. Tim Indonesia yang hadir di acara ini ada 5 Orang.',
    ],
  },
  {
    id: 'eClx69SxK8c', slug: 'parade-vespa-world-days-zanka-hungaria-diikuti-oleh-peserta',
    title: 'Parade Vespa World Days, Zanka-Hungaria. Diikuti oleh Peserta Vespiti seluruh dunia',
    date: '2025-06-22', duration: 520, country: 'hongaria', city: 'Zánka', category: 'otomotif',
    excerpt: 'Parade Vespa World Days, Zanka-Hungaria. Diikuti oleh Peserta Vespiti seluruh dunia. Vespa World Days 2019 - Zanka, Hungaria.',
    body: [
      'Vespa World Days 2019 - Zanka, Hungaria',
    ],
  },
  {
    id: 'yZYkQ1QpC2M', slug: 'vespa-world-days-hungria-hari-1',
    title: 'Vespa World Days Hungria - Hari 1',
    date: '2025-06-21', duration: 390, country: 'hongaria', city: 'Zánka', category: 'otomotif',
    excerpt: 'Akhirnya kami tiba di Zanka, Hungaria setelah sebelumnya Explore di Budapest selama 2 hari.',
    body: [
      'Akhirnya kami tiba di Zanka, Hungaria setelah sebelumnya Explore di Budapest selama 2 hari. Di hari pertama di Vespa World Days 2019 ini, kami saat itu membawa misi untuk mempromosika Vespa World Days berikutnya yaitu di Bali. Kamipun membuka booth di acara tersebut',
    ],
  },
  {
    id: 'f8j8i5vEi0g', slug: 'dari-budapest-ke-zanka-misi-menuju-vespa-world-days-2019',
    title: 'Dari Budapest ke Zánka: Misi Menuju Vespa World Days 2019 Penuh Drama dan Tawa!',
    date: '2025-06-21', duration: 534, country: 'hongaria', city: 'Zánka', category: 'otomotif',
    excerpt: 'Lima orang, koper besar-besar, satu misi: sampai di Vespa World Days 2019, Zánka, Hungaria!',
    body: [
      'Lima orang, koper besar-besar, satu misi: sampai di Vespa World Days 2019, Zánka, Hungaria!',
      'Setelah mendarat di Budapest, petualangan kami berlanjut — bukan cuma sekadar pindah kota, tapi kisah seru yang penuh kejutan.',
      'Naik-turun tangga stasiun bawah tanah sambil dorong dua koper, pindah-pindah kereta dengan muka penuh harap, sampai… salah turun stasiun! Tapi bukannya panik, kami malah ngakak dan naik lagi ke arah yang benar.',
      'Perjalanan ini bukan sekadar menuju tempat — tapi menuju pengalaman yang akan kami kenang seumur hidup. Di antara kelelahan, semangat untuk hadir di tengah ribuan pecinta Vespa dari seluruh dunia terus menyala.',
      'Zánka jadi tujuan, tapi semangat dan tawa sepanjang jalan itu yang paling berharga. Inilah cerita tentang persahabatan, perjuangan, dan cinta kami pada Vespa!',
    ],
  },
  {
    id: 'URrl_HiwpHQ', slug: 'menikmati-budapest-dari-atas-kapal-pemandangan-sungai-danube',
    title: 'Menikmati Budapest dari Atas Kapal – Pemandangan Sungai Danube yang Memukau!',
    date: '2025-06-21', duration: 316, country: 'hongaria', city: 'Budapest', category: 'jalan',
    excerpt: 'Siapa sangka, menyusuri Sungai Danube di Budapest bisa jadi pengalaman yang luar biasa indah?',
    body: [
      'Siapa sangka, menyusuri Sungai Danube di Budapest bisa jadi pengalaman yang luar biasa indah? Dengan harga terjangkau, kita bisa menikmati pemandangan ikonik kota dari sisi terbaiknya — termasuk gedung parlemen yang megah, jembatan-jembatan bersejarah, dan cahaya senja yang bikin suasana terasa magis.',
      'Kami memilih naik kapal malam hari, dan ternyata... vibes-nya kayak di film-film romantis Eropa!',
      'Dokumentasi tahun 2019.',
    ],
  },
  {
    id: 'nmrimB4uDZo', slug: 'menjelajah-budapest-hongaria-dari-atas-bus-wisata',
    title: 'Menjelajah Budapest - Hongaria dari Atas Bus Wisata!',
    date: '2025-06-20', duration: 402, country: 'hongaria', city: 'Budapest', category: 'jalan',
    excerpt: 'Kota Cantik di Tengah Eropa! - Keliling Budapest Naik Bus Hop On Hop Off',
    body: [
      'Kota Cantik di Tengah Eropa! - Keliling Budapest Naik Bus Hop On Hop Off',
      'Dokumentasi tahun 2019.',
    ],
  },
  {
    id: 'uFOhZLxHPl8', slug: 'euro-vespa-trip-perjalanan-dari-indonesia-ke-hungaria-day-1',
    title: 'Euro Vespa Trip - Perjalanan dari Indonesia ke Hungaria Day 1 | Vespa World Days & Alp Days',
    date: '2025-06-19', duration: 296, country: 'hongaria', city: 'Budapest', category: 'otomotif',
    excerpt: 'Selamat datang di seri dokumentasi perjalanan saya keliling Eropa bersama Vespa!',
    body: [
      'Selamat datang di seri dokumentasi perjalanan saya keliling Eropa bersama Vespa!',
      'Di video pertama ini, saya mengajak kamu melihat perjalanan awal kami dari Indonesia menuju Zánka, Hungaria — tempat diselenggarakannya Vespa World Days 2019. Perjalanan dimulai dari bandara Indonesia, transit di Qatar, lalu mendarat di Budapest, Hungaria.',
      'Video ini belum menampilkan seluruh kota yang kami kunjungi, tapi menjadi pembuka seru dari rangkaian perjalanan luar biasa: menghadiri Vespa World Days, The Alp Days, dan juga menjelajahi Eropa dengan Vespa, termasuk city tour Vespa di Paris!',
      'Rute video ini: Indonesia → Qatar → Budapest (Hungaria)',
      'Nantikan episode berikutnya, di mana kami mulai eksplorasi kota Budapest sebelum menuju ke event utama!',
      'Jangan lupa like, comment, dan subscribe agar tidak ketinggalan seri lengkap Vespa Tour Eropa 2019 kami!',
      'Dokumentasi tahun 2019.',
    ],
  },
];

window.SHORTS = [
  { id: 'Baf9E1ri1wQ', title: 'Times Square di Waktu Malam', date: '2026-09-05', duration: 145, country: 'amerika', city: 'New York', category: 'jalan', still: 'oar1' },
  { id: 'GA-YCa4840U', title: 'Ferrari World Abu Dhabi, Yas Island', date: '2026-09-03', duration: 102, country: 'uea', city: 'Abu Dhabi', category: 'otomotif', still: 'oar1' },
  { id: 'C58A2YXhzPk', title: 'Makan Arab Otentik di Najd Palace', date: '2026-09-03', duration: 90, country: 'uea', city: 'Dubai', category: 'kuliner' },
  { id: 'GkWPGpawZso', title: 'Padel House di Dubai', date: '2026-09-03', duration: 113, country: 'uea', city: 'Dubai', category: 'olahraga' },
  { id: 'XxKHfLL-g4w', title: 'Keliling Kota Dubai', date: '2026-09-03', duration: 150, country: 'uea', city: 'Dubai', category: 'jalan' },
  { id: 'sTYaPMghf6I', title: 'Akhirnya Nyoba Daging Onta di Zam Zam Restaurant', date: '2026-09-03', duration: 111, country: 'uea', city: 'Dubai', category: 'kuliner', still: 'oar2' },
  { id: '8VyDcSPdm6o', title: 'Masuk Qasr Al Watan, Istana Kepresidenan Abu Dhabi', date: '2026-09-03', duration: 163, country: 'uea', city: 'Abu Dhabi', category: 'budaya' },
  { id: 'EVjD-fNsenA', title: 'Daging Onta di Al Asalah, Buffet Favorit Warga Abu Dhabi', date: '2026-09-03', duration: 146, country: 'uea', city: 'Abu Dhabi', category: 'kuliner' },
  { id: 'iIHHy2HZvl4', title: 'Masuk Trinity College, Universitas Tertua di Irlandia', date: '2026-09-02', duration: 103, country: 'irlandia', city: 'Dublin', category: 'budaya' },
  { id: 'GHA5TOFMaj8', title: 'Di Antara Queen Victoria Memorial dan Buckingham Palace', date: '2026-09-02', duration: 134, country: 'inggris', city: 'London', category: 'budaya' },
  { id: 'dUOcIUfEYnw', title: 'Hard Rock Cafe Piccadilly Circus', date: '2026-09-02', duration: 61, country: 'inggris', city: 'London', category: 'kuliner' },
  { id: 'MkbXXEZ5aDk', title: 'Kembali Lagi ke Big Ben', date: '2026-09-02', duration: 140, country: 'inggris', city: 'London', category: 'jalan' },
  { id: 'y6chn-Io0jo', title: 'Whisky di The Temple Bar', date: '2026-08-31', duration: 139, country: 'irlandia', city: 'Dublin', category: 'kuliner' },
  { id: 'rWg4186j2TY', title: 'The Temple Bar, Dublin', date: '2026-08-30', duration: 119, country: 'irlandia', city: 'Dublin', category: 'kuliner' },
  { id: '8BjE427UrbA', title: '9/11 Memorial & World Trade Center', date: '2026-08-27', duration: 118, country: 'amerika', city: 'New York', category: 'budaya' },
  { id: 'KwF7X0uuEZ4', title: 'Times Square, New York', date: '2026-08-27', duration: 143, country: 'amerika', city: 'New York', category: 'jalan' },
  { id: '3fP31WkPVqo', title: "Philly Cheesesteak di Geno's Steaks", date: '2026-08-27', duration: 129, country: 'amerika', city: 'Philadelphia', category: 'kuliner' },
  { id: 'prNpMcCLFYw', title: 'Harvard Business School', date: '2026-04-21', duration: 137, country: 'amerika', city: 'Boston', category: 'budaya' },
  { id: 'Zuw_kMHmZSk', title: 'The Guitar Hotel', date: '2026-04-16', duration: 168, country: 'amerika', city: 'Hollywood, Florida', category: 'jalan' },
  { id: '6n0LkdiYFGI', title: 'Hard Rock Cafe Hollywood', date: '2026-04-16', duration: 125, country: 'amerika', city: 'Hollywood, Florida', category: 'kuliner' },
  { id: 'rpvW8yQ55Mc', title: 'Nonton Miami Open di Hard Rock Stadium', date: '2026-04-14', duration: 154, country: 'amerika', city: 'Miami', category: 'olahraga' },
  { id: 'RfpcGmamlE0', title: 'Brighton Mod Weekender', date: '2025-10-24', duration: 172, country: 'inggris', city: 'Brighton', category: 'otomotif' },
  { id: 'gnnPwWnoddQ', title: 'Di Balik Layar Project #24timeframe', date: '2025-10-24', duration: 118, country: 'inggris', city: 'Brighton', category: 'otomotif' },
  { id: 'ibKY8FgubJk', title: 'Menjelajahi Pasar Camden', date: '2025-10-23', duration: 156, country: 'inggris', city: 'London', category: 'jalan' },
  { id: 'IJjygDXQLb8', title: 'Pure Mod Spirit: Rider dan Skuter Union Jack', date: '2025-10-22', duration: 145, country: 'inggris', city: 'Brighton', category: 'otomotif' },
  { id: 'vXC33uLYHac', title: 'Bertemu Kalle di Brighton Beach', date: '2025-10-21', duration: 75, country: 'inggris', city: 'Brighton', category: 'otomotif' },
  { id: 'IYix2su7vWU', title: 'Big Ben, Menara Jam Paling Ikonik di Inggris', date: '2025-10-19', duration: 66, country: 'inggris', city: 'London', category: 'jalan' },
  { id: 'EMDVzKJJTAA', title: 'Dr. Martens Store di Camden', date: '2025-10-19', duration: 106, country: 'inggris', city: 'London', category: 'jalan' },
  { id: '6JIIYgwyR_8', title: 'Le Chiffre Organization & The Baron Four di Studio Bar', date: '2025-10-19', duration: 82, country: 'inggris', city: 'Brighton', category: 'otomotif' },
  { id: 'Y40olAEOhno', title: 'Jas yang Jadi Buku Tamu di Brighton Mod Weekender', date: '2025-10-18', duration: 152, country: 'inggris', city: 'Brighton', category: 'otomotif' },
  { id: 'NCvAPSI5Lu8', title: 'City Ride di Amerika', date: '2025-07-17', duration: 61, country: 'amerika', city: null, category: 'otomotif' },
  { id: 'DAsu0ZiJhPw', title: 'Paris!', date: '2025-07-15', duration: 60, country: 'prancis', city: 'Paris', category: 'jalan' },
  { id: '3evj-xGA4uY', title: 'Museum Vespa Pribadi di Bawah Tanah Kota Milan', date: '2025-07-14', duration: 59, country: 'italia', city: 'Milan', category: 'otomotif' },
  { id: 'TX6bpxDOpZU', title: 'Bukan Pelarian, Ini Adalah Perjalanan', date: '2025-07-05', duration: 59, country: null, city: null, category: 'otomotif' },
  { id: 'fgSj4RwsrPY', title: 'Danau Kelimutu, Flores', date: '2025-07-04', duration: 59, country: 'indonesia', city: 'Flores', category: 'jalan' },
  { id: 'uS0r1cwjSBs', title: 'Test Drive Corvette di Chicago', date: '2025-07-03', duration: 60, country: 'amerika', city: 'Chicago', category: 'otomotif' },
  { id: 'v_zrEDaY0ZU', title: 'First Ride Harley di Bawah Langit Chicago', date: '2025-07-02', duration: 60, country: 'amerika', city: 'Chicago', category: 'otomotif' },
  { id: 'P_gzUuxaWzc', title: 'Tes Perdana Kamera Insta360 di Chicago', date: '2025-07-02', duration: 44, country: 'amerika', city: 'Chicago', category: 'jalan' },
  { id: 'vxx4hfpTwws', title: 'Menelusuri Sejarah Bendera Amerika di Betsy Ross House', date: '2025-06-30', duration: 130, country: 'amerika', city: 'Philadelphia', category: 'budaya', still: 'oar2' },
  { id: 'q3ld9VEIVsM', title: 'Jalan-jalan ke Abbey Road Studios, Menyeberang di Zebra Cross The Beatles', date: '2026-12-16', duration: 92, country: 'inggris', city: 'London', category: 'jalan', still: 'oar1' },
  { id: 'LMAfskf__-8', title: 'Pulang dari Dubai! Bandara DXB sampai Kabin Emirates', date: '2026-12-16', duration: 167, country: 'uea', city: 'Dubai', category: 'jalan', still: 'oar1' },
  { id: 'VYSjVvT4lNU', title: 'Makan daging Banteng & Nonton langsung Matador di Madrid', date: '2026-11-24', duration: 176, country: 'spanyol', city: 'Madrid', category: 'kuliner' },
  { id: 'chL2trCJ1kE', title: 'Kopi Saudi / Kopi Arabian', date: '2026-11-14', duration: 96, country: 'arabsaudi', city: null, category: 'kuliner' },
  { id: 'rHkjslC5boc', title: 'Dealer Harley Davidson di Jeddah', date: '2026-11-13', duration: 87, country: 'arabsaudi', city: 'Jeddah', category: 'otomotif', still: 'oar1' },
  { id: 'li22eMVj0oA', title: 'Expo 2020 Dubai', date: '2026-11-08', duration: 166, country: 'uea', city: 'Dubai', category: 'jalan' },
  { id: 'r5IivQSptPU', title: 'Golf bersama Lawri', date: '2026-11-07', duration: 162, country: null, city: null, category: 'olahraga' },
  { id: 'UNluHu9s3Pw', title: 'Kuliner di Beijing', date: '2026-10-29', duration: 71, country: 'tiongkok', city: 'Beijing', category: 'kuliner' },
  { id: 'lGiaG5XJMoU', title: 'Kopi Kiffa', date: '2026-10-25', duration: 80, country: 'arabsaudi', city: 'Madinah', category: 'kuliner' },
  { id: 'sncyuKiuhps', title: 'Lunch di CC Restaurant Cairo', date: '2026-10-18', duration: 100, country: 'mesir', city: 'Kairo', category: 'kuliner' },
  { id: 'lJYuSNyRAjw', title: 'Golden Eagle Papyrus Store Cairo', date: '2026-10-18', duration: 98, country: 'mesir', city: 'Kairo', category: 'jalan' },
];
