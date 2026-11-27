// Konten bersama semua laman. Angka dummy dibuat konsisten satu sama lain;
// ganti dari API ketika UI ini disambungkan ke backend.

export const kontak = {
  alamat: 'Jl. Jend. Sudirman No. 197, Tangkerang Selatan, Pekanbaru',
  telepon: '0811-7672-244',
  teleponHref: 'tel:+628117672244',
  email: 'lab_pu_riau@yahoo.com',
  jam: 'Senin – Jumat, 08.00 – 16.00 WIB',
}

export const menu = [
  { label: 'Beranda', to: '/' },
  {
    label: 'Profil',
    to: '/profil',
    children: [
      { label: 'Profil Lengkap', desc: 'Tugas, motto, struktur, dan sejarah', to: '/profil' },
      { label: 'Tentang Laboratorium', desc: 'Ringkasan unit kerja', to: '/profil#sekilas' },
      { label: 'Akreditasi & Registrasi', desc: 'Pengakuan resmi KAN dan KLHK', to: '/profil#akreditasi' },
    ],
  },
  {
    label: 'Layanan',
    to: '/layanan/alur',
    children: [
      { label: 'Tarif Layanan', desc: 'Tarif per jenis pengujian', to: '/layanan/tarif' },
      { label: 'Alur Layanan', desc: 'Tahapan hingga LHU terbit', to: '/layanan/alur' },
    ],
  },
  {
    label: 'Informasi',
    to: '/informasi',
    children: [
      { label: 'Dokumentasi', desc: 'Kegiatan pengujian dan lapangan', to: '/informasi/dokumentasi' },
      { label: 'Peraturan & Regulasi', desc: 'Dasar hukum dan tarif', to: '/informasi/regulasi' },
      { label: 'Aplikasi Android', desc: 'Pantau permohonan dari ponsel', to: '/informasi/android' },
    ],
  },
  { label: 'Kontak', to: '/kontak' },
  { label: 'Pengaduan', to: '/pengaduan' },
]

export const layanan = [
  {
    kode: 'air',
    nama: 'Air dan Lingkungan',
    ringkas: 'Udara ambien, kebisingan, emisi, air, limbah cair dan padat, limbah B3, serta kimia tanah dan sedimen.',
    jenis: 295,
    contoh: ['Air limbah', 'Udara ambien', 'Kebisingan'],
  },
  {
    kode: 'tanah',
    nama: 'Tanah, Agregat dan Aspal',
    ringkas: 'Tanah, agregat, aspal, campuran beraspal, dan perancangan Design Mix Formula.',
    jenis: 35,
    contoh: ['Penetrasi aspal', 'CBR tanah', 'Marshall'],
  },
  {
    kode: 'bangunan',
    nama: 'Bahan Bangunan',
    ringkas: 'Agregat campuran beton, beton, baja, bata merah, paving block, semen, dan Design Mix Formula.',
    jenis: 32,
    contoh: ['Kuat tekan beton', 'Tarik baja', 'Paving block'],
  },
  {
    kode: 'sampel',
    nama: 'Pengambilan Sampel Uji',
    ringkas: 'Petugas mengambil sampel tanah, agregat, aspal, beton, air, limbah, udara, dan emisi langsung di lokasi.',
    jenis: 19,
    contoh: ['Sampel air sungai', 'Core beton', 'Emisi cerobong'],
  },
]

export const statistik = {
  jenisPengujian: 381, // 295 + 35 + 32 + 19
  parameter: 905,
  produkLayanan: 55,
  dokumentasi: 48,
}

export const akreditasi = [
  {
    kode: 'kan',
    lembaga: 'Komite Akreditasi Nasional',
    judul: 'Sertifikat Akreditasi KAN',
    nomor: 'LP-750-IDN',
    logo: '/img/logo-kan.webp',
    ket: 'Laboratorium penguji sesuai SNI ISO/IEC 17025.',
  },
  {
    kode: 'klhk',
    lembaga: 'Kementerian Lingkungan Hidup dan Kehutanan RI',
    judul: 'Registrasi Laboratorium Lingkungan',
    nomor: '00131/LPJ/LABLING-1/LRK/KLHK',
    logo: '/img/logo-klhk.webp',
    ket: 'Teregistrasi untuk pengujian parameter lingkungan.',
  },
]

/* ---------- Alur layanan: 9 tahap, 4 babak ---------- */
export const babak = [
  { no: 1, nama: 'Pengajuan', tahap: [1, 2, 3, 4], teks: 'Pemohon mengisi formulir, petugas mengkaji permintaan, pemohon menyetujui penawaran, lalu membayar.' },
  { no: 2, nama: 'Sampel', tahap: ['A', 'B'], teks: 'Sampel diambil petugas di lokasi (Jalur A) atau diantar sendiri oleh pemohon ke laboratorium (Jalur B).' },
  { no: 3, nama: 'Pengujian', tahap: [5, 6], teks: 'Sampel diperiksa, diberi kode, lalu diuji sesuai metode SNI untuk tiap parameter.' },
  { no: 4, nama: 'Hasil uji', tahap: [7, 8, 9], teks: 'Laporan Hasil Uji disahkan Kepala UPT, diserahkan ke pemohon, dan pemohon mengisi survei kepuasan.' },
]

export const tahap = [
  {
    no: 1, babak: 1, oleh: 'pemohon', ikon: 'FileText',
    judul: 'Pengajuan permohonan',
    poin: ['Pemohon mengisi data permohonan layanan.', 'Mengunggah surat permohonan dan dokumen pendukung (jika diperlukan).'],
  },
  {
    no: 2, babak: 1, oleh: 'petugas', ikon: 'ClipboardCheck',
    judul: 'Kaji ulang permintaan',
    poin: ['Memeriksa kesiapan personel, peralatan, dan bahan/reagen.', 'Menetapkan parameter pengujian dan estimasi biaya.'],
  },
  {
    no: 3, babak: 1, oleh: 'pemohon', ikon: 'FileCheck',
    judul: 'Persetujuan layanan',
    poin: ['Petugas menyampaikan hasil kaji ulang.', 'Pemohon menyetujui jenis layanan, parameter, biaya, dan jadwal.'],
  },
  {
    no: 4, babak: 1, oleh: 'pemohon', ikon: 'CreditCard',
    judul: 'Pembayaran',
    poin: ['Lunas sebelum sampel diterima (standar).', 'Penundaan pembayaran hanya untuk kondisi khusus — lihat ketentuan di bawah.'],
  },
  {
    no: 5, babak: 3, oleh: 'petugas', ikon: 'PackageCheck',
    judul: 'Penerimaan sampel',
    poin: ['Memeriksa jumlah, kemasan, label, dan kelengkapan sampel.', 'Memberi kode sampel dan bukti penerimaan.'],
  },
  {
    no: 6, babak: 3, oleh: 'petugas', ikon: 'FlaskConical',
    judul: 'Pengujian laboratorium',
    poin: ['Pengujian sesuai metode/SNI yang disepakati.', 'Pencatatan dan pengendalian mutu pengujian.'],
  },
  {
    no: 7, babak: 4, oleh: 'petugas', ikon: 'FileSignature',
    judul: 'Pembuatan dan pengesahan LHU',
    poin: ['Menyusun Laporan Hasil Uji.', 'Pemeriksaan dan pengesahan oleh Kepala UPT.'],
  },
  {
    no: 8, babak: 4, oleh: 'petugas', ikon: 'Download',
    judul: 'Penyerahan LHU',
    poin: ['LHU diserahkan lewat tautan unduh atau dicetak.', 'Untuk penundaan pembayaran, LHU diserahkan setelah piutang lunas.'],
  },
  {
    no: 9, babak: 4, oleh: 'pemohon', ikon: 'Star',
    judul: 'Survei kepuasan',
    poin: ['Pemohon menilai kualitas pelayanan laboratorium.'],
  },
]

export const jalur = [
  { kode: 'A', judul: 'Diambil petugas', poin: ['Petugas laboratorium mengambil sampel di lokasi sesuai permintaan.', 'Dibuat Berita Acara Pengambilan Sampel.'] },
  { kode: 'B', judul: 'Diantar pemohon', poin: ['Pemohon membawa sampel langsung ke laboratorium.', 'Disertai informasi sampel: nama, titik lokasi, dan tanggal pengambilan.'] },
]

export const ketentuanTunda = [
  'Diajukan dengan alasan yang jelas.',
  'Disetujui pejabat berwenang (misalnya Kasubbag TU).',
  'Dicatat sebagai piutang.',
  'Dilunasi sesuai batas waktu ketentuan BLUD/SOP.',
]

export const faq = [
  { q: 'Apakah harus punya akun untuk mengajukan?', a: 'Ya. Masuk dengan akun Google, lalu isi formulir. Kode akses dan riwayat permohonan tersimpan di akun Anda dan dikirim ke email.' },
  { q: 'Bagaimana cara memantau permohonan?', a: 'Buka menu Pantau Progres dan masukkan kode permohonan. Status setiap tahap tampil di sana, dari kaji ulang sampai LHU terbit.' },
  { q: 'Berapa lama pengujian?', a: 'Tergantung jenis dan jumlah parameter. Estimasi waktu dicantumkan pada hasil kaji ulang sebelum Anda menyetujui layanan.' },
  { q: 'Bagaimana pembayaran dilakukan?', a: 'Pembayaran dilunasi sebelum sampel diterima. Instansi pemerintah atau mitra ber-MoU dapat mengajukan penundaan pembayaran.' },
  { q: 'Apakah sampel bisa diambil petugas?', a: 'Bisa. Pilih Jalur A saat mengajukan, dan petugas pengambil sampel akan datang ke lokasi dengan Berita Acara Pengambilan Sampel.' },
]

export const galeri = [
  { src: '/img/foto-spektro.webp', judul: 'Analisis spektrofotometri', ket: 'Pengujian parameter kimia air di laboratorium lingkungan.' },
  { src: '/img/foto-aspal.webp', judul: 'Uji penetrasi aspal', ket: 'Laboratorium tanah, agregat, dan aspal.' },
  { src: '/img/foto-autoklaf.webp', judul: 'Sterilisasi peralatan', ket: 'Persiapan alat sebelum pengujian mikrobiologi.' },
  { src: '/img/dok-3.webp', judul: 'Pengamatan mikroskop', ket: 'Analisis sampel oleh analis laboratorium.' },
  { src: '/img/dok-4.webp', judul: 'Pengolahan data uji', ket: 'Pencatatan hasil sebelum penyusunan LHU.' },
]
