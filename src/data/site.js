// Konten mengikuti situs LABKONIS asli (teks & tautan). Hanya tampilan yang di-redesign.

export const kontak = {
  alamat: 'Jl. Jend. Sudirman No. 197, Tangkerang Selatan, Pekanbaru',
  telepon: '0811-7672-244',
  teleponPanjang: '+62 811-7672-244',
  teleponHref: 'tel:+628117672244',
  email: 'lab_pu_riau@yahoo.com',
  jam: 'Senin - Jumat, 08.00 - 16.00 WIB',
  maps: 'https://www.google.com/maps/search/?api=1&query=Jl.+Jend.+Sudirman+No.+197,+Pekanbaru',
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
    to: '/panduan/alur',
    children: [
      { label: 'Tarif Layanan', desc: 'Tarif per jenis pengujian', to: '/#tarif' },
      { label: 'Alur Layanan', desc: 'Tahapan hingga LHP terbit', to: '/panduan/alur' },
    ],
  },
  {
    label: 'Informasi',
    to: '/informasi',
    children: [
      { label: 'Pantau Progres', desc: 'Cek progres dengan nomor persetujuan layanan', to: '/pantau' },
      { label: 'Lacak dengan Kode Akses', desc: 'Buka rincian lengkap permohonan', to: '/akses' },
      { label: 'Peraturan & Regulasi', desc: 'Pergub dan dasar hukum layanan', to: '/peraturan' },
      { label: 'Periksa Keaslian Dokumen', desc: 'LHP, tagihan, surat kerja, dan tanda tangan', to: '/verifikasi' },
      { label: 'Galeri Kegiatan', desc: 'Dokumentasi pengujian dan sampling', to: '/galeri' },
    ],
  },
  { label: 'Kontak', to: '/kontak' },
  { label: 'Pengaduan', to: '/pengaduan' },
]

export const layanan = [
  {
    kode: 'air',
    nama: 'Layanan Laboratorium Air dan Lingkungan',
    ringkas: 'Pengujian untuk Produk/Bahan Uji yaitu udara ambient, kebisingan, emisi sumber tidak bergerak, emisi sumber bergerak, Air, Limbah Cair, Air Laut, Limbah Padat, Limbah B3 dan Kimia Tanah (Tanah dan Sedimen).',
    jumlah: '295 Jenis Pengujian',
    profil: '25 produk · 310 jenis pengujian',
  },
  {
    kode: 'tanah',
    nama: 'Layanan Laboratorium Tanah, Aggregat dan Aspal',
    ringkas: 'Pengujian untuk produk/bahan uji yaitu tanah, aggregat, aspal, campuran beraspal dan pembuatan Design Mix Formula (DMF).',
    jumlah: '35 Jenis Pengujian',
    profil: '4 produk · 42 jenis pengujian',
  },
  {
    kode: 'bangunan',
    nama: 'Layanan Laboratorium Bahan Bangunan',
    ringkas: 'Pengujian untuk Produk/Bahan uji yaitu aggregat campuran beton, Beton, Baja, Bata Merah, Paving Block, Semen dan pembuatan Design Mix Formula (DMF).',
    jumlah: '32 Jenis Pengujian',
    profil: '7 produk · 31 jenis pengujian',
  },
  {
    kode: 'sampel',
    nama: 'Layanan Pengambilan Sampel Uji',
    ringkas: 'Pengambilan sampel uji untuk Produk/Bahan Uji yaitu Tanah, Aggregat, Campuran Beraspal, Beton, Air, Limbah Cair, Udara Ambient, Emisi Sumber Bergerak dan Emisi Tidak Bergerak.',
    jumlah: '19 Pengambilan Sampel',
    profil: '19 produk · 0 jenis pengujian',
  },
]

// Urutan di footer & laman profil mengikuti situs asli
export const layananFooter = ['air', 'bangunan', 'sampel', 'tanah']

export const akreditasi = [
  {
    kode: 'kan',
    label: 'Akreditasi KAN',
    lembaga: 'Komite Akreditasi Nasional',
    judul: 'Sertifikat Akreditasi KAN',
    nomor: 'LP-750-IDN',
    logo: '/img/logo-kan.webp',
  },
  {
    kode: 'klhk',
    label: 'Registrasi KLHK',
    lembaga: 'Kementerian Lingkungan Hidup dan Kehutanan RI',
    judul: 'Registrasi Laboratorium Lingkungan',
    nomor: '00131/LPJ/LABLING-1/LRK/KLHK',
    logo: '/img/logo-klhk.webp',
  },
]

/* ---------- Alur layanan: 9 tahap + 2 jalur sampel ---------- */
export const tahap = [
  { no: 1, oleh: 'pemohon', ikon: 'FileText', judul: 'Pengajuan Permohonan',
    poin: ['Pemohon mengisi data permohonan layanan.', 'Mengunggah surat permohonan dan dokumen pendukung (jika diperlukan).'] },
  { no: 2, oleh: 'petugas', ikon: 'ClipboardCheck', judul: 'Kaji Ulang Permintaan',
    poin: ['Pemeriksaan ketersediaan dan kemampuan layanan, meliputi: Personel, Peralatan, Bahan/Reagen.', 'Penetapan parameter pengujian dan estimasi biaya.'] },
  { no: 3, oleh: 'pemohon', ikon: 'FileCheck', judul: 'Persetujuan Layanan',
    poin: ['Penyampaian hasil kaji ulang kepada pemohon.', 'Persetujuan layanan oleh pemohon: jenis layanan, parameter, biaya, dan jadwal.'] },
  { no: 4, oleh: 'pemohon', ikon: 'CreditCard', judul: 'Pembayaran',
    poin: ['Pemohon melakukan pembayaran sesuai ketentuan.'],
    opsi: [
      { judul: 'Pembayaran Lunas (Standar)', teks: 'Dilakukan sebelum penerimaan sampel.' },
      { judul: 'Penundaan Pembayaran (Kondisi Khusus)', teks: 'Instansi pemerintah dengan kebutuhan penyelesaian administrasi (SPJ), atau mitra kerja sama dengan MoU/PKS.', khusus: true },
    ] },
  { no: 5, oleh: 'petugas', ikon: 'PackageCheck', judul: 'Penerimaan Sampel',
    poin: ['Pemeriksaan kondisi sampel: jumlah, kemasan, label, dan kelengkapan informasi.', 'Pencatatan dan pemberian kode sampel.', 'Penerbitan bukti penerimaan sampel.'] },
  { no: 6, oleh: 'petugas', ikon: 'FlaskConical', judul: 'Pengujian Laboratorium',
    poin: ['Pelaksanaan pengujian sesuai metode/SNI yang disepakati.', 'Pencatatan dan pengendalian mutu pengujian.'] },
  { no: 7, oleh: 'petugas', ikon: 'FileSignature', judul: 'Pembuatan dan Pengesahan LHU',
    poin: ['Penyusunan laporan hasil uji (LHU).', 'Pemeriksaan dan pengesahan laporan oleh Kepala UPT.'] },
  { no: 8, oleh: 'petugas', ikon: 'Download', judul: 'Penyerahan Laporan Hasil Uji',
    poin: ['Penyerahan LHU kepada pemohon.', 'Melalui sistem (tautan unduh) atau sesuai kesepakatan (cetak).'],
    catatan: 'Untuk layanan dengan penundaan pembayaran, LHU diserahkan setelah pelunasan piutang.' },
  { no: 9, oleh: 'pemohon', ikon: 'Star', judul: 'Survei Kepuasan Pelanggan',
    poin: ['Pemohon memberikan penilaian terhadap kualitas pelayanan laboratorium.'] },
]

export const jalur = [
  { kode: 'A', judul: 'Pengambilan Sampel oleh Laboratorium', poin: ['Sampel diambil petugas laboratorium sesuai permintaan.', 'Dibuat Berita Acara Pengambilan Sampel.'] },
  { kode: 'B', judul: 'Penyerahan Sampel oleh Pemohon', poin: ['Sampel diserahkan langsung oleh pemohon ke laboratorium.', 'Disertai informasi sampel: nama, titik/lokasi, tanggal pengambilan, dan lainnya.'] },
]

export const keteranganJalur = [
  { kode: 'A', teks: 'layanan dengan pengambilan sampel oleh laboratorium (jika dipilih pemohon).' },
  { kode: 'B', teks: 'layanan tanpa pengambilan sampel (sampel diserahkan langsung oleh pemohon).' },
]

export const ketentuanTunda = [
  'Diajukan dengan alasan yang jelas.',
  'Memperoleh persetujuan pejabat berwenang (mis. Kasubbag TU).',
  'Dicatat sebagai piutang.',
  'Wajib dilunasi sesuai batas waktu berdasarkan ketentuan BLUD/SOP.',
]

export const faq = [
  { q: 'Apakah harus punya akun untuk mengajukan?', a: 'Ya. Pengajuan baru memerlukan akun Google. Akun dipakai untuk mengirim kode akses dan menghubungkan riwayat permohonan.' },
  { q: 'Bagaimana cara memantau permohonan?', a: 'Gunakan nomor persetujuan layanan (NPL) pada halaman Pantau Progres. Untuk rincian lengkap, buka permohonan dengan nomor permohonan dan kode akses dari email Anda.' },
  { q: 'Berapa lama pengujian?', a: 'Durasi bergantung pada jenis parameter dan antrean laboratorium. Perkiraan waktu tampil pada detail layanan.' },
  { q: 'Bagaimana pembayaran?', a: 'Tagihan terbit setelah Persetujuan Layanan. Pembayaran dilakukan melalui transfer dan bukti diunggah ke sistem.' },
  { q: 'Apakah sampel bisa diambil petugas?', a: 'Bisa, untuk layanan yang memerlukan pengambilan di lokasi. Jadwal dan petugas akan diatur oleh Koordinator Teknis.' },
]

// Galeri: 14 foto dari Galeri Kegiatan situs asli (public/img/galeri, 1280px + versi kecil 560px)
export const galeri = Array.from({ length: 14 }, (_, i) => {
  const no = String(i + 1).padStart(2, '0')
  return {
    src: `/img/galeri/galeri-${no}.webp`,
    kecil: `/img/galeri/galeri-${no}-kecil.webp`,
    judul: `Dokumentasi Laboratorium ${i + 1}`,
    ket: 'Dokumentasi kegiatan pengujian dan pelayanan laboratorium.',
  }
})

// Beranda menampilkan 8 foto pertama (penghitung "01 — 08" di situs asli)
export const galeriBeranda = galeri.slice(0, 8)
