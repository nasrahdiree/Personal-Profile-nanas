/* =====================================================================
   ISI WEB NANAS: ubah tulisan dan kontak di sini saja, simpan, refresh.
   ===================================================================== */
window.ISI = {

  // Kontak. Yang masih kosong ('') otomatis tidak ditampilkan.
  // Tanpa nomor WA, tombol kirim tetap membuka WhatsApp dan orangnya memilih kontak sendiri.
  kontak: {
    wa: '6285608211234',          // contoh: '6281234567890' (pakai 62, tanpa + dan spasi)
    email: 'nasrahdiree@gmail.com',
    instagram: 'nsrh.diraa', // username saja, tanpa @
    tiktok: 'floriecatleen', // username saja, tanpa @
    linkedin: ''     // link lengkap
  },

  // Alat musik di hero. track = lapisan musik yang menyala, pose = gerakan Nanas.
  alat: {
    piringan: { nama: 'Marketing',        track: 'bass',  pose: 'rekaman', kata: 'Ini bass-nya: komunikasi. Jarang disorot, tapi kalau hilang langsung kerasa.' },
    drum:     { nama: 'Customer service', track: 'drum',  pose: 'joget',   kata: 'Hampir empat tahun melayani pelanggan. Ritmenya udah hafal.' },
    synth:    { nama: 'Client relationship', track: 'keys', pose: 'dj',    kata: 'Hubungan sama klien itu kayak melodi. Dijaga terus, jangan putus di tengah.' },
    mik:      { nama: 'Presentasi',       track: 'vokal', pose: 'nyanyi',  kata: 'Materi penawaran dan presentasi, aku yang bawain.' },
    laptop:   { nama: 'Data & administrasi', track: 'arp', pose: 'laptop', kata: 'Excel, laporan, data entry. Rapi dulu, baru jalan.' },
    gitar:    { nama: 'Teamwork',         track: 'gitar', pose: 'gitar',   kata: 'Lagu bagus jarang dimainin sendirian.' },
    nanas:    { nama: 'Mainin semua!',    aksi: 'semua',  pose: 'kaget',   kata: 'Eh, itu kembaranku. Dia langsung nyalain semuanya!' },
    rak:      { nama: 'Pengalaman',       aksi: '#pengalaman', pose: 'mikir', kata: 'Di situ perjalanan kerjaku.' },
    kaset:    { nama: 'Hubungi aku',      aksi: '#kontak', pose: 'toa',    kata: 'Mau ngobrol atau kerja sama? Lewat sini.' },
    lampu1:   { nama: 'Matiin lampu',     aksi: 'malam',  pose: 'dadah',   kata: 'Mode malam. Biasanya ide bagus datengnya jam segini.' },
    lampu2:   { nama: 'Matiin lampu',     aksi: 'malam',  pose: 'dadah',   kata: 'Mode malam. Biasanya ide bagus datengnya jam segini.' }
  },

  sapaan: ['Halo, aku Nanas!', 'Klik alat musiknya, satu-satu.', 'Coba yang di depanku ini.', 'Gerakin kursornya, aku ikut.'],
  penuh: 'Nah, ini dia semua skill-ku, main bareng!',

  // Cerita waktu Nanas jalan di atas piringan
  cerita: [
    { judul: 'Halo, aku Nanas.',          isi: 'Nasrah Dira Aulika. Marketing, administrasi, dan bisnis digital. Senang belajar hal baru dan nggak takut tantangan.', pose: 'dadah',  benda: 'nanas' },
    { judul: 'Mulai dari toko.',          isi: '3 tahun 8 bulan di Alfamart ngajarin aku melayani pelanggan, ngatur stok, sampai bikin laporan operasional.',          pose: 'dj',     benda: 'mik' },
    { judul: 'Sekarang di bisnis digital.', isi: 'Di PT Teknologi Asianta Group aku ngenalin solusi website dan aplikasi ke perusahaan maupun perorangan.',             pose: 'nyanyi', benda: 'drum' },
    { judul: 'Dan terus belajar.',        isi: 'Tujuanku: makin jago di bisnis dan teknologi digital, dan berkontribusi lewat komunikasi, kreativitas, dan kerja sama.', pose: 'laptop', benda: 'laptop' }
  ],

  // Mixer
  mixer: [
    { track: 'bass',  nama: 'Marketing', isi: 'Cari calon klien, tawarkan layanan, dan follow-up sampai jelas.' },
    { track: 'drum',  nama: 'Customer service',       isi: 'Hampir 4 tahun melayani pelanggan di ritel.' },
    { track: 'keys',  nama: 'Client relationship',    isi: 'Pahami kebutuhan bisnis klien, jaga komunikasinya.' },
    { track: 'gitar', nama: 'Teamwork',               isi: 'Kerja bareng tim buat kejar target.' },
    { track: 'vokal', nama: 'Presentasi',             isi: 'Siapkan materi penawaran dan presentasi layanan.' },
    { track: 'arp',   nama: 'Data & administrasi',    isi: 'Data entry, olah data, laporan operasional.' }
  ],

  // Demo tape = ide campaign, bukan pekerjaan yang sudah tayang. Ganti dengan karya asli kapan saja.
  demo: [
    { judul: 'Senin Jangan Galak',    untuk: 'kedai kopi',          warna: '#FFC21A', pose: 'mikir',
      a: 'Hari Senin kedai sepi sampai jam sepuluh. Diskon udah dicoba, yang datang cuma pemburu diskon.',
      b: 'Tiap Senin barista nulis satu kalimat penyemangat yang agak nyebelin di gelas. Orang datang buat lihat dapat kalimat apa, terus diposting sendiri.' },
    { judul: 'Dengerin Dulu, Baru Beli', untuk: 'toko thrift',      warna: '#6CC4AE', pose: 'dj',
      a: 'Bajunya bagus-bagus, tapi di foto semua kelihatan sama.',
      b: 'Setiap baju dikasih lagu. Scan label, keluar satu lagu yang cocok sama bajunya. Kontennya jadi tebak-tebakan: ini baju lagu apa?' },
    { judul: 'Nebeng, Yuk',           untuk: 'aplikasi transport kampus', warna: '#EF8E92', pose: 'toa',
      a: 'Mahasiswa tahu aplikasinya, tapi malu semobil sama orang asing.',
      b: 'Sebelum berangkat, dua penumpang pilih satu topik obrolan atau pilih "diem-dieman aja". Canggungnya jadi bahan bercandaan, bukan alasan batal.' },
    { judul: 'Kondangan Tanpa Panik', untuk: 'brand modest fashion', warna: '#B9A7E6', pose: 'kaget',
      a: 'Orang nyari baju kondangan H-1, terus nyesel sama pilihannya.',
      b: 'Seri video 15 detik: "undangan masuk jam 9 malam". Satu isi lemari, tiga tampilan, selesai sebelum lagunya habis.' },
    { judul: 'Es Nanas Keliling',     untuk: 'minuman segar',       warna: '#F4F0E8', pose: 'joget',
      a: 'Minumannya enak, namanya susah diingat.',
      b: 'Gerobaknya punya jingle dua nada. Tiap lewat, orang nyahut nada ketiganya. Yang nyahut paling kenceng dapat es gratis.' }
  ],

  // Photobox
  ekspresi: [
    ['diam', 'Santai'], ['dadah', 'Dadah'], ['joget', 'Joget'], ['kaget', 'Kaget'], ['mikir', 'Mikir'], ['gitar', 'Rockstar'],
    ['nyanyi', 'Nyanyi'], ['dj', 'Nge-DJ'], ['toa', 'Heboh'], ['laptop', 'Kerja'], ['jalan1', 'Jalan'], ['makasih', 'Makasih']
  ],

  butuh: ['Website company profile', 'Sistem web internal', 'Aplikasi mobile', 'Kerja sama', 'Ngobrol dulu aja']
};
