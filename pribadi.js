/* =====================================================================
   ISI TAMBAHAN: Tentang aku, Pengalaman, Skill, Pendidikan, Playlist, Kantor. Ubah teksnya di sini.
   ===================================================================== */
window.PRIBADI = {
  diri: [
    ['Nama', 'Nasrah Dira Aulika'],
    ['Panggilan', 'Nanas'],
    ['Lahir', '21 Desember 2003'],
    ['Usia', '23 tahun'],
    ['Domisili', 'Balaraja, Kab. Tangerang']
  ],
  hobi: ['Lari', 'Bulu tangkis', 'Dengerin musik', 'Nulis jurnal', 'Traveling', 'Ke danau', 'Ngobrol sama orang baru'],
  tentang: [
    'Hai, aku Nanas. Pengalamanku ada di operasional, administrasi, pelayanan pelanggan, dan pemasaran. Sekarang aku di marketing PT Teknologi Asianta Group, ngenalin layanan pembuatan website dan aplikasi.',
    'Di luar kerjaan: lari, bulu tangkis, dan musik. Musik itu obatku, apa pun mood-nya.',
    'Aku juga suka berkelana ke danau, karena di sana aku bisa dapat ketenangan.'
  ],
  catatan: 'Selain musik, hal yang bisa kuluapkan untuk menggambarkan situasi perasaanku adalah menulis, entah itu menulis jurnal ataupun menulis di sebuah notebook.',

  kerja: [
    { tempat: 'PT Teknologi Asianta Group (TAG)', peran: 'Marketing', masa: '2026 – sekarang', kini: true, warna: '#FFC21A',
      tugas: ['Mencari dan mengidentifikasi calon klien potensial', 'Menawarkan layanan digital ke perusahaan dan perorangan', 'Memetakan kebutuhan bisnis calon klien', 'Memperkenalkan solusi website dan aplikasi', 'Menyiapkan materi penawaran dan presentasi', 'Follow-up komunikasi dengan calon klien'] },
    { tempat: 'PT Sumber Alfaria Trijaya (Alfamart)', peran: 'Crew Store', masa: '3 tahun 8 bulan', warna: '#F2A7A3',
      tugas: ['Melayani dan membantu kebutuhan pelanggan', 'Mengelola stok dan menata barang', 'Stock opname dan pengecekan produk', 'Mengelola transaksi penjualan', 'Membantu administrasi dan laporan operasional', 'Kerja sama tim untuk target operasional'] }
  ],
  tujuan: 'Terus mengembangkan kemampuan profesional, memperluas pengalaman di bidang bisnis dan teknologi digital, serta berkontribusi lewat komunikasi, kreativitas, dan kerja sama.',
  teknis: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', 'Google Workspace', 'Canva'],
  sekolah: { nama: 'MAN 2 Tangerang', jurusan: 'Ilmu Pengetahuan Sosial (IPS)', masa: '2019 – 2022' },
  pelatihan: [['Microsoft Word', 'BLK Salesian Don Bosco'], ['English Language Training', 'Englishlab.id'], ['Beauty Class', 'OMG']],

  playlist: [
    ['Rumahsakit', '#FFC21A'], ['Perunggu', '#F2A7A3'], ['Efek Rumah Kaca', '#FBF8F2'], ['Pamungkas', '#6CC4AE'],
    ['Sore', '#B9A7E6'], ['Raissa Anggiani', '#EF8E92'], ['Tulus', '#FFC21A'], ['Olivia Rodrigo', '#B9A7E6']
  ],
  andalan: { judul: 'Kabar Bahagia', artis: 'Rumahsakit' },

  kantor: {
    nama: 'PT Teknologi Asianta Group',
    situs: 'https://teknologiasiantagroup.com',
    lead: 'Di sini aku pegang marketing. Kantorku merancang dan membangun website serta aplikasi khusus untuk bisnis.',
    isi: 'Dari website company profile, sistem internal, sampai aplikasi mobile. Tujuannya satu: bantu bisnis pindah dari spreadsheet yang berserakan dan halaman yang jarang di-update, ke alat digital yang pas sama cara kerja mereka.',
    angka: [['50+', 'proyek digital'], ['10+', 'tahun pengalaman tim gabungan']],
    kolom: [
      ['Yang kami bikin', [['Website company profile & landing page', 'Cepat, rapi, enak dibuka di layar apa pun'], ['Sistem web internal', 'Dashboard, keuangan, HR, portal pelanggan'], ['Aplikasi Android & iOS', 'Pembayaran dan notifikasi, siap masuk app store']]],
      ['Produk sendiri', [['myAspri', 'Marketplace jasa'], ['AspriPay', 'Dompet digital'], ['ChanelMerahPutih.com', 'Portal berita'], ['Sistem Keuangan ILG', 'Sistem manajemen keuangan']]],
      ['Kenapa jalan', [['Teknologi modern', 'Dibangun dengan alat yang terkini dan gampang dirawat'], ['Aman dari awal', 'Keamanan dipikirkan sejak baris kode pertama'], ['Didampingi terus', 'Tim tetap standby setelah rilis']]]
    ]
  }
};

(() => {
  const P = window.PRIBADI, $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  $('#diri').innerHTML = P.diri.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  $('#hobi').innerHTML = P.hobi.map(h => `<li>${esc(h)}</li>`).join('');
  $('#tentang-isi').innerHTML = P.tentang.map((t, i) => `<p${i ? '' : ' class="lead"'}>${esc(t)}</p>`).join('');
  $('#catatan').textContent = P.catatan;
  $('#piringan').innerHTML = P.playlist.map(([a, w], i) => `<li style="--w:${w};--r:${(i % 2 ? 1 : -1) * (2 + i % 3)}deg"><button type="button" class="plat" aria-pressed="false"><span class="vinil" aria-hidden="true"><i></i></span><span class="artis">${esc(a)}</span></button></li>`).join('');
  $('#andalan').innerHTML = `<span class="kecil">Lagu andalan</span><b>${esc(P.andalan.judul)}</b><span>${esc(P.andalan.artis)}</span>`;
  $('#lagu-req').innerHTML = `Lagu request: <b>${esc(P.andalan.judul)}</b> · ${esc(P.andalan.artis)}`;
  document.querySelectorAll('.plat').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
  $('#kerja').innerHTML = P.kerja.map(k => `<article class="kerja-k" style="--w:${k.warna}"><div class="kerja-label"><span>${esc(k.masa)}</span>${k.kini ? '<b>Sekarang</b>' : ''}</div><h3>${esc(k.tempat)}</h3><p class="peran">${esc(k.peran)}</p><ul>${k.tugas.map(t => `<li>${esc(t)}</li>`).join('')}</ul></article>`).join('');
  $('#tujuan').textContent = P.tujuan;
  $('#teknis').innerHTML = P.teknis.map(t => `<li>${esc(t)}</li>`).join('');
  $('#sekolah').innerHTML = `<h3>Pendidikan</h3><p class="besar">${esc(P.sekolah.nama)}</p><p>${esc(P.sekolah.jurusan)}</p><p class="masa">${esc(P.sekolah.masa)}</p>`;
  $('#latih').innerHTML = P.pelatihan.map(([a, b]) => `<li>${esc(a)}<small>${esc(b)}</small></li>`).join('');
  const K = P.kantor;
  $('#kantor-lead').textContent = K.lead; $('#kantor-isi').textContent = K.isi;
  $('#kantor-angka').innerHTML = K.angka.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
  $('#kantor-kolom').innerHTML = K.kolom.map(([h, l]) => `<div class="kol"><h3>${esc(h)}</h3><ul>${l.map(([a, b]) => `<li>${esc(a)}<small>${esc(b)}</small></li>`).join('')}</ul></div>`).join('');
  const a = $('#kantor-link'); a.href = K.situs; a.textContent = K.situs.replace(/^https?:\/\//, '') + ' ↗';
})();
