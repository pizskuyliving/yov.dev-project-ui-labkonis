// Teks laman Profil mengikuti situs LABKONIS asli.

export const tautanProfil = [
  { id: 'sambutan', label: 'Sambutan Kepala Dinas' },
  { id: 'sekilas', label: 'Sekilas Laboratorium' },
  { id: 'tugas', label: 'Tugas dan Fungsi' },
  { id: 'motto', label: 'Motto dan Nilai Kerja' },
  { id: 'struktur', label: 'Struktur Organisasi Struktural' },
  { id: 'operasional', label: 'Susunan Operasional Layanan' },
  { id: 'sejarah', label: 'Sejarah Singkat' },
  { id: 'akreditasi', label: 'Akreditasi dan Registrasi' },
]

export const tautanLayananLain = [
  { label: 'Tarif Layanan', to: '/#tarif' },
  { label: 'Alur Layanan', to: '/panduan/alur' },
  { label: 'Peraturan & Regulasi', to: '/peraturan' },
  { label: 'Periksa Keaslian Dokumen', to: '/verifikasi' },
  { label: 'Aplikasi Android', to: '/unduhan' },
]

export const sambutan = {
  nama: 'ZULFAHMI, ST., MT',
  jabatan: 'Plt. Kepala Dinas Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan (PUPRPKPP) Provinsi Riau',
  paragraf: [
    'Selamat datang di website UPT Laboratorium Bahan Konstruksi Dinas PUPRPKPP Provinsi Riau yang bernama LABKONIS (Laboratorium Bahan Konstruksi Information System).',
    'Kehadiran LABKONIS merupakan langkah nyata dalam modernisasi pelayanan publik melalui pemanfaatan teknologi digital. Melalui sistem ini, para pemangku kepentingan mulai dari instansi pemerintah, rumah sakit, perusahaan, akademisi, hingga masyarakat umum dapat mengakses informasi layanan dan mengajukan permohonan pengujian sampel dengan lebih mudah, cepat, dan transparan, kapan saja dan dari mana saja.',
    'Mulai dari pengajuan permohonan, informasi estimasi biaya, pemantauan proses pengujian, hingga penerbitan Laporan Hasil Uji (LHU), seluruh tahapan pelayanan kini terintegrasi dalam satu sistem untuk mendukung hasil pengujian yang tertib dan dapat dipertanggungjawabkan.',
    'Selamat memanfaatkan layanan LABKONIS. Terima kasih atas kepercayaan dan kerja sama yang telah terjalin.',
  ],
}

// Angka ringkas (dari API di situs asli; nilai contoh)
export const ringkasan = [
  { angka: 11, label: 'Jenis Pengujian', ket: 'Pengujian berbeda yang dapat dikerjakan' },
  { angka: 25, label: 'Parameter Terdaftar', ket: 'Sesuai master data laboratorium' },
  { angka: 2, label: 'Produk Layanan', ket: 'Jenis layanan beserta tarifnya' },
  { angka: 0, label: 'Dokumentasi', ket: 'Kegiatan pengujian dan pengambilan sampel' },
]
export const sekilasAngka = [
  { angka: 379, label: 'Jenis Pengujian' },
  { angka: 905, label: 'Parameter Terdaftar' },
  { angka: 55, label: 'Produk Layanan' },
]

export const tugas = 'UPT Laboratorium Bahan Konstruksi mempunyai tugas melaksanakan sebagian kegiatan teknis operasional dan/atau kegiatan teknis penunjang Dinas Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan di bidang Laboratorium Bahan Konstruksi.'

export const fungsi = [
  'penyelenggaraan perencanaan dan pelaksanaan tugas pada Subbagian Tata Usaha, Seksi Perencanaan dan Pengendalian Mutu, dan Seksi Laboratorium;',
  'penyelenggaraan koordinasi dan fasilitasi dalam rangka penyelenggaraan tugas dan fungsi pada Subbagian Tata Usaha, Seksi Perencanaan dan Pengendalian Mutu, dan Seksi Laboratorium;',
  'penyelenggaraan pengelolaan dan pemeliharaan Laboratorium Bahan Konstruksi;',
  'penyelenggaraan pengadaan dan pengembangan Laboratorium Bahan Konstruksi;',
  'penyelenggaraan pelayanan penggunaan Laboratorium Bahan Konstruksi;',
  'penyelenggaraan pemantauan, evaluasi dan membuat laporan pelaksanaan tugas dan kegiatan pada Subbagian Tata Usaha dan Seksi Perencanaan dan Pengendalian Mutu dan Seksi Laboratorium; dan',
  'pelaksanaan fungsi lain yang diberikan Kepala Dinas terkait tugas dan fungsinya.',
]

export const amantu = [
  { huruf: 'A', nama: 'Akurat', teks: 'Hasil uji tepat, memakai metode baku dan alat yang terkalibrasi.' },
  { huruf: 'M', nama: 'Mutu', teks: 'Mutu layanan dijaga mengikuti standar SNI dan ketentuan akreditasi.' },
  { huruf: 'A', nama: 'Akuntabel', teks: 'Setiap tahapan tercatat dan dapat ditelusuri kembali.' },
  { huruf: 'N', nama: 'Nyaman', teks: 'Pelayanan ramah dan prosesnya mudah diikuti pemohon.' },
  { huruf: 'T', nama: 'Tanggap', teks: 'Permohonan dijawab cepat dan perkembangannya dapat dipantau.' },
  { huruf: 'U', nama: 'Unggul', teks: 'Kompetensi personel dan peralatan terus ditingkatkan.' },
]

export const seksi = [
  { nama: 'Kepala Subbagian Tata Usaha', teks: 'Administrasi umum, kepegawaian, keuangan, dan pelayanan kesekretariatan unit.', ikon: 'FileText' },
  { nama: 'Kepala Seksi Laboratorium', teks: 'Pengelolaan teknis pengujian, personel laboratorium, peralatan, dan mutu hasil uji.', ikon: 'FlaskConical' },
  { nama: 'Kepala Perencanaan dan Pengendalian Mutu', teks: 'Perencanaan program, pengendalian mutu, evaluasi kinerja, dan pengembangan layanan.', ikon: 'ClipboardCheck' },
]

export const operasional = [
  { peran: 'Kepala UPT', teks: 'Memimpin unit, menetapkan disposisi, dan menandatangani kebijakan layanan.' },
  { peran: 'Kepala Subbagian Tata Usaha', teks: 'Memverifikasi kelengkapan administrasi dan menyetujui surat kerja.' },
  { peran: 'Kepala Seksi Laboratorium', teks: 'Mengkaji ulang kesiapan personel, peralatan, dan bahan tiap parameter.' },
  { peran: 'Koordinator Teknis (Penyelia Laboratorium)', teks: 'Mengoordinasikan pengambilan sampel, mengendalikan mutu pengujian, dan memverifikasi laporan hasil.' },
  { peran: 'Petugas Layanan', teks: 'Menerima permohonan dan memilih jenis pengujian bersama pemohon.' },
  { peran: 'Analis Laboratorium', teks: 'Melaksanakan pengujian dan mencatat hasil sesuai metode standar.' },
  { peran: 'Petugas Pengambil Sampel', teks: 'Mengambil sampel di lokasi, mengisi BAPS, dan menyerahkan sampel ke laboratorium.' },
  { peran: 'Bendahara Penerimaan BLUD', teks: 'Menerbitkan tagihan, memverifikasi bukti pembayaran, dan menyiapkan kuintansi.' },
]

export const sejarah = [
  { tahun: 2001, judul: 'Balai Laboratorium Pengujian', teks: 'Dibentuk melalui Peraturan Daerah Provinsi Riau Nomor 5 Tahun 2001 tentang Susunan Organisasi dan Tata Kerja Dinas Pemukiman dan Prasarana Wilayah.' },
  { tahun: 2008, judul: 'UPT Pengujian Dinas Pekerjaan Umum', teks: 'Diatur melalui Peraturan Gubernur Riau Nomor 45 Tahun 2008, lalu diubah melalui Nomor 85 Tahun 2009 dan Nomor 25 Tahun 2012.' },
  { tahun: 2013, judul: 'Akreditasi dan Registrasi Pertama', teks: 'Memperoleh akreditasi Komite Akreditasi Nasional (KAN) dan teregistrasi sebagai Laboratorium Lingkungan Hidup.' },
  { tahun: 2014, judul: 'UPT Pengujian Material Dinas Bina Marga', teks: 'Diatur melalui Peraturan Gubernur Riau Nomor 10 Tahun 2014 tentang Organisasi Unit Pelaksana Teknis pada Dinas dan Lembaga Teknis Daerah.' },
  { tahun: 2017, judul: 'UPT Laboratorium Bahan Konstruksi', teks: 'Nomenklatur berubah melalui Peraturan Gubernur Riau Nomor 65 Tahun 2017, diikuti reakreditasi KAN dan registrasi laboratorium lingkungan.' },
  { tahun: 2020, judul: 'Pembentukan UPT yang Berlaku Sekarang', teks: 'Dibentuk melalui Peraturan Gubernur Riau Nomor 46 Tahun 2020 tentang Pembentukan Unit Pelaksana Teknis Dinas PUPRPKPP Provinsi Riau.' },
  { tahun: 2022, judul: 'Reakreditasi dan Registrasi Ulang', teks: 'Kembali memperoleh reakreditasi KAN dan registrasi sebagai Laboratorium Lingkungan Hidup.' },
  { tahun: 2024, judul: 'Badan Layanan Umum Daerah', teks: 'Ditetapkan sebagai BLUD melalui Keputusan Gubernur Riau Nomor Kpts.330/V/2024, dengan tarif layanan sesuai Peraturan Gubernur Nomor 28 Tahun 2024.' },
]
