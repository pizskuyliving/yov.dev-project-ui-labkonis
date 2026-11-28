/*
 * Dokumentasi contoh: 14 foto dari Galeri Kegiatan situs LABKONIS
 * (public/images/galeri-kegiatan). Di aplikasi utama data ini dikirim controller.
 */
const gallery = Array.from({length: 14}, (_, i) => {
    const no = String(i + 1).padStart(2, '0');

    return {
        id: `g${i + 1}`,
        judul: `Dokumentasi Laboratorium ${i + 1}`,
        keterangan: 'Dokumentasi kegiatan pengujian dan pelayanan laboratorium.',
        jenis: 'FOTO',
        url: `/images/galeri-kegiatan/galeri-${no}.webp`,
    };
});

const laboratorium = [
    {
        kode: 'AIR',
        nama: 'Layanan Laboratorium Air dan Lingkungan',
        deskripsi: 'Pengujian kualitas air, air limbah, udara, emisi, dan parameter lingkungan lainnya.',
        jumlah_produk: 25,
        jumlah_parameter: 295,
        jumlah_tampil: 295,
        satuan_tampil: 'Jenis Pengujian',
    },
    {
        kode: 'TANAH',
        nama: 'Layanan Laboratorium Tanah, Agregat dan Aspal',
        deskripsi: 'Pengujian tanah, agregat, aspal, campuran beraspal, dan Design Mix Formula.',
        jumlah_produk: 12,
        jumlah_parameter: 35,
        jumlah_tampil: 35,
        satuan_tampil: 'Jenis Pengujian',
    },
    {
        kode: 'BANGUNAN',
        nama: 'Layanan Laboratorium Bahan Bangunan',
        deskripsi: 'Pengujian beton, baja, bata, paving block, semen, dan material bangunan lainnya.',
        jumlah_produk: 9,
        jumlah_parameter: 32,
        jumlah_tampil: 32,
        satuan_tampil: 'Jenis Pengujian',
    },
    {
        kode: 'SAMPLING',
        nama: 'Layanan Pengambilan Sampel Uji',
        deskripsi: 'Pengambilan sampel air, tanah, agregat, beton, dan bahan konstruksi di lokasi.',
        jumlah_produk: 19,
        jumlah_parameter: 19,
        jumlah_tampil: 19,
        satuan_tampil: 'Pengambilan Sampel',
    },
];

const sertifikat = [
    {
        id: 'kan',
        jenis: 'KAN',
        jenis_label: 'Akreditasi KAN',
        nama: 'Akreditasi Laboratorium Pengujian',
        nomor: 'LP-750-IDN',
        penerbit: 'Komite Akreditasi Nasional',
        url: null,
        ada_berkas: false,
        pendukung: [],
    },
    {
        id: 'klhk',
        jenis: 'KLHK',
        jenis_label: 'Registrasi Laboratorium Lingkungan',
        nama: 'Registrasi Laboratorium Lingkungan Hidup',
        nomor: '00131/LPJ/LABLING-1/LRK/KLHK',
        penerbit: 'Kementerian Lingkungan Hidup dan Kehutanan',
        url: null,
        ada_berkas: false,
        pendukung: [],
    },
];

const tugas = {
    dasar_hukum: 'Peraturan Gubernur Riau Nomor 46 Tahun 2020 tentang Pembentukan Unit Pelaksana Teknis pada Dinas PUPRPKPP Provinsi Riau, Pasal 7 ayat (1) dan ayat (2).',
    tugas: 'UPT Laboratorium Bahan Konstruksi mempunyai tugas melaksanakan sebagian kegiatan teknis operasional dan/atau kegiatan teknis penunjang Dinas Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan di bidang Laboratorium Bahan Konstruksi.',
    fungsi: [
        {huruf: 'a', isi: 'penyelenggaraan perencanaan dan pelaksanaan tugas pada Subbagian Tata Usaha, Seksi Perencanaan dan Pengendalian Mutu, dan Seksi Laboratorium;'},
        {huruf: 'b', isi: 'penyelenggaraan koordinasi dan fasilitasi dalam rangka penyelenggaraan tugas dan fungsi;'},
        {huruf: 'c', isi: 'penyelenggaraan pengelolaan dan pemeliharaan Laboratorium Bahan Konstruksi;'},
        {huruf: 'd', isi: 'penyelenggaraan pengadaan dan pengembangan Laboratorium Bahan Konstruksi;'},
        {huruf: 'e', isi: 'penyelenggaraan pelayanan penggunaan Laboratorium Bahan Konstruksi;'},
        {huruf: 'f', isi: 'penyelenggaraan pemantauan, evaluasi dan pembuatan laporan pelaksanaan tugas;'},
        {huruf: 'g', isi: 'pelaksanaan fungsi lain yang diberikan Kepala Dinas terkait tugas dan fungsinya.'},
    ],
};

const motto = [
    {huruf: 'A', judul: 'Akurat', keterangan: 'Hasil uji tepat, memakai metode baku dan alat yang terkalibrasi.'},
    {huruf: 'M', judul: 'Mutu', keterangan: 'Mutu layanan dijaga mengikuti standar SNI dan ketentuan akreditasi.'},
    {huruf: 'A', judul: 'Akuntabel', keterangan: 'Setiap tahapan tercatat dan dapat ditelusuri kembali.'},
    {huruf: 'N', judul: 'Nyaman', keterangan: 'Pelayanan ramah dan prosesnya mudah diikuti pemohon.'},
    {huruf: 'T', judul: 'Tanggap', keterangan: 'Permohonan dijawab cepat dan perkembangannya dapat dipantau.'},
    {huruf: 'U', judul: 'Unggul', keterangan: 'Kompetensi personel dan peralatan terus ditingkatkan.'},
];

const struktur = [
    {nama: 'Kepala UPT', tugas: 'Memimpin unit, menetapkan disposisi, dan menandatangani kebijakan layanan.'},
    {nama: 'Kepala Subbagian Tata Usaha', tugas: 'Memverifikasi kelengkapan administrasi dan menyetujui surat kerja.'},
    {nama: 'Kepala Seksi Laboratorium', tugas: 'Mengkaji ulang kesiapan personel, peralatan, dan bahan tiap parameter.'},
    {nama: 'Koordinator Teknis (Penyelia Laboratorium)', tugas: 'Mengoordinasikan pengambilan sampel, mengendalikan mutu pengujian, dan memverifikasi laporan hasil.'},
    {nama: 'Petugas Layanan', tugas: 'Menerima permohonan dan memilih jenis pengujian bersama pemohon.'},
    {nama: 'Analis Laboratorium', tugas: 'Melaksanakan pengujian dan mencatat hasil sesuai metode standar.'},
    {nama: 'Petugas Pengambil Sampel', tugas: 'Mengambil sampel di lokasi, mengisi BAPS, dan menyerahkan sampel ke laboratorium.'},
    {nama: 'Bendahara Penerimaan BLUD', tugas: 'Menerbitkan tagihan, memverifikasi bukti pembayaran, dan menyiapkan kwitansi.'},
];

const sejarah = [
    {tahun: '2001', judul: 'Balai Laboratorium Pengujian', isi: 'Dibentuk melalui Peraturan Daerah Provinsi Riau Nomor 5 Tahun 2001.'},
    {tahun: '2008', judul: 'UPT Pengujian Dinas Pekerjaan Umum', isi: 'Diatur melalui Peraturan Gubernur Riau Nomor 45 Tahun 2008 dan perubahannya.'},
    {tahun: '2013', judul: 'Akreditasi dan Registrasi Pertama', isi: 'Memperoleh akreditasi KAN dan teregistrasi sebagai Laboratorium Lingkungan Hidup.'},
    {tahun: '2014', judul: 'UPT Pengujian Material Dinas Bina Marga', isi: 'Diatur melalui Peraturan Gubernur Riau Nomor 10 Tahun 2014.'},
    {tahun: '2017', judul: 'UPT Laboratorium Bahan Konstruksi', isi: 'Nomenklatur berubah melalui Peraturan Gubernur Riau Nomor 65 Tahun 2017.'},
    {tahun: '2020', judul: 'Pembentukan UPT yang Berlaku Sekarang', isi: 'Dibentuk melalui Peraturan Gubernur Riau Nomor 46 Tahun 2020.'},
    {tahun: '2022', judul: 'Reakreditasi dan Registrasi Ulang', isi: 'Kembali memperoleh reakreditasi KAN dan registrasi laboratorium lingkungan.'},
    {tahun: '2024', judul: 'Badan Layanan Umum Daerah', isi: 'Ditetapkan sebagai BLUD melalui Keputusan Gubernur Riau Nomor Kpts.330/V/2024.'},
];

const statistik = [
    {label: 'Jenis Pengujian', nilai: 295, keterangan: 'Pengujian berbeda yang dapat dikerjakan'},
    {label: 'Parameter Terdaftar', nilai: 527, keterangan: 'Sesuai master data laboratorium'},
    {label: 'Produk Layanan', nilai: 65, keterangan: 'Jenis layanan beserta tarifnya'},
    {label: 'Dokumentasi', nilai: 8, keterangan: 'Kegiatan pengujian dan pengambilan sampel'},
];

export const landingProps = {
    laboratorium,
    sertifikat,
    galeri: gallery,
};

export const profilProps = {
    akreditasi: 'LP-750-IDN',
    registrasi: '00131/LPJ/LABLING-1/LRK/KLHK',
    alamat: 'Jl. Jend. Sudirman No. 197, Tangkerang Selatan, Pekanbaru',
    motto,
    tugas,
    struktur,
    sejarah,
    statistik,
    laboratorium,
    sertifikat,
    galeri: gallery,
};

/* ================= Halaman publik lain (contoh data dari situs klien) ================= */

const kelompokTarif = (layanan, produk, baris) =>
    baris.map(([jenis_pengujian, tarif, satuan = 'Per sampel']) => ({layanan, produk, jenis_pengujian, satuan, tarif}));

const LAB_TANAH = 'Laboratorium Tanah, Agregat, dan Aspal';
const LAB_BANGUNAN = 'Laboratorium Bahan Bangunan';
const LAB_AIR = 'Laboratorium Air dan Lingkungan';
const LAB_LAPANGAN = 'Layanan Pengambilan/Pengujian Sampel di Lapangan';

const tarif = [
    ...kelompokTarif(LAB_TANAH, 'TANAH DAN AGGREGAT', [
        ['Kuat Tekan Bebas', 126000], ['Kuat Geser Langsung', 126000], ['Sand Equivalent', 350000],
        ['Pengujian Pipih Lonjong', 125000], ['Pengujian Bidang Pecah', 125000], ['Hidrometer', 100000],
        ['Konsolidasi', 250000], ['Permeability', 100000], ['Triaxial ( U.U )', 100000], ['Triaxial ( C.U )', 150000],
        ['Kandungan Lumpur', 100000], ['Kandungan Lempung', 100000], ['Soundness ( Natrium Sulfat )', 400000],
        ['Berat Jenis dan Penyerapan Air', 100000], ['Analisa Saringan / Gradasi', 75000, 'Per sampel/ Per Fraksi'],
    ]),
    ...kelompokTarif(LAB_BANGUNAN, 'Aggregat Campuran Beton', [
        ['Abrasi dengan Mesin Los Angeles', 200000, 'per sampel'], ['Analisa Saringan/Gradasi', 75000, 'Per sampel/ per Fraksi'],
        ['Kadar Air', 75000], ['Berat Jenis dan Penyerapan Air', 100000], ['Berat Isi', 50000], ['Kadar Lumpur', 100000],
        ['Kandungan Organik', 100000], ['Lolos Saringan No 200', 100000],
    ]),
    ...kelompokTarif(LAB_BANGUNAN, 'Beton', [
        ['Slump Test', 40000], ['Kuat Tekan Beton Silinder', 100000], ['Kuat Tekan Beton Kubus', 90000],
        ['Kuat Tekan Beton Hasil Core', 140000], ['Kuat Lentur Beton', 150000],
    ]),
    ...kelompokTarif(LAB_BANGUNAN, 'Baja', [['Kuat Tarik Baja', 120000], ['Kuat Tekuk Baja', 100000]]),
    ...kelompokTarif(LAB_AIR, 'Udara Ambient', [
        ['Partikulat Debu <100 µm (TSP) 24 jam', 300000], ['Partikel Debu <10 µm (PM10) 24 jam', 300000],
        ['Partikulat Debu <2.5 µm (PM10) 24 jam', 300000], ['Gas Carbon Monoksida (CO) 24 Jam', 165000],
        ['Gas Sulfur Dioksida (SO2) 24 Jam', 165000], ['Gas Nitrogen Dioksida (NO2) 24 Jam', 165000],
        ['Oksigen Fotokimia (Ox) sebagai Ozon (O3) 24 Jam', 165000], ['Hidrokarbon Non Metana (NMHC) 3 jam', 155000],
        ['Timbal (Pb) 24 jam', 240000], ['Silikat Dalam debu', 250000], ['Gas ammonia (NH3)', 300000],
        ['Gas nitrogen sulfide (H2S)', 300000], ['Methyl Mercaptan', 500000], ['Methyl Sulphit', 500000], ['Sthirena', 500000],
    ].map(([j, t]) => [j, t, 'per sampel'])),
    ...kelompokTarif(LAB_LAPANGAN, 'Tanah dan Agregat', [
        ['Bor Tangan', 150000, 'Per titik (Minimal 3 titik)'], ['Bor Mesin', 500000, 'Per meter'],
        ['CBR Lapangan', 500000, 'Per titik'], ['Sondir Ringan 150 Kg/cm2', 1250000, 'Per titik'],
        ['Sondir Ringan Tekanan 225 Kg/cm2', 1500000, 'Per titik'], ['Dinamix Cone Penetrometer (DCP)', 100000, 'Per titik'],
        ['Sand Cone', 100000, 'Per titik'], ['Pengambilan Sampel Tanah Tabung', 100000, 'Per titik (Minimal 3 titik)'],
        ['Tes Pit Tanah', 150000, 'Per titik'],
    ]),
    ...kelompokTarif(LAB_LAPANGAN, 'Campuran Aspal', [
        ['Tes Pit Aspal', 375000, 'Per titik'], ['Pengambilan Contoh Uji Lapis Beraspal (Core Drill)', 250000, 'Per titik'],
    ]),
    ...kelompokTarif(LAB_LAPANGAN, 'Beton', [
        ['Hammer Test', 50000, 'Per titik (maks 10 titik per hari)'],
        ['Pekerjaan Core Drill Beton', 500000, 'Per titik (maks 4 titik per hari)'], ['Karbonasi Beton', 300000, 'Per titik'],
    ]),
    ...kelompokTarif(LAB_LAPANGAN, 'Air dan Air Limbah', [['Sampling Air/Air Limbah', 220000, 'per 4 (empat) titik per hari']]),
];

export const layananProps = {tarif, totalTarif: 438};

// Paginator ala Laravel (per_page 10) untuk halaman Galeri; query dari URL pratinjau.
export const galeriProps = (query) => {
    const cari = query.get('cari') ?? '';
    const jenis = query.get('jenis') ?? '';
    const kunci = cari.toLowerCase();
    const semua = gallery
        .map((g, i) => ({...g, unduh_url: g.url, created_at: new Date(Date.UTC(2026, 10, 14 - i)).toISOString()}))
        .filter((g) => (!jenis || g.jenis === jenis) && (!kunci || `${g.judul} ${g.keterangan}`.toLowerCase().includes(kunci)));
    const per_page = 10;
    const last_page = Math.max(1, Math.ceil(semua.length / per_page));
    const current_page = Math.min(last_page, Math.max(1, Number(query.get('page')) || 1));
    const url = (page) => `/galeri?${new URLSearchParams({...(cari && {cari}), ...(jenis && {jenis}), page})}`;
    const data = semua.slice((current_page - 1) * per_page, current_page * per_page);
    const from = data.length ? (current_page - 1) * per_page + 1 : null;
    const prev = current_page > 1 ? current_page - 1 : null;
    const next = current_page < last_page ? current_page + 1 : null;

    return {
        daftar: {
            current_page,
            data,
            first_page_url: url(1),
            from,
            last_page,
            last_page_url: url(last_page),
            links: [
                {url: prev && url(prev), label: 'pagination.previous', page: prev, active: false},
                ...Array.from({length: last_page}, (_, i) => ({url: url(i + 1), label: String(i + 1), page: i + 1, active: i + 1 === current_page})),
                {url: next && url(next), label: 'pagination.next', page: next, active: false},
            ],
            next_page_url: next && url(next),
            path: '/galeri',
            per_page,
            prev_page_url: prev && url(prev),
            to: from ? from + data.length - 1 : null,
            total: semua.length,
        },
        filters: {cari, jenis},
    };
};

export const kontakProps = {submissionToken: 'pratinjau-token'};

export const terimaKasihProps = {reference: 'KTK-2026-00001'};

// Coba NPL "0001/LBK-PL/2026" untuk melihat kartu hasil; NPL lain = tidak ditemukan.
export const pantauProps = (query) => {
    const npl = (query.get('npl') ?? '').trim();
    const cocok = npl.toUpperCase() === '0001/LBK-PL/2026';

    return {
        npl,
        hasil: cocok
            ? {npl: '0001/LBK-PL/2026', progres: 'Pengujian', tanggal_permohonan: '12 November 2026', layanan: ['Kuat Tekan Beton Silinder', 'Slump Test']}
            : null,
        dibatasi: false,
        tidakDitemukan: Boolean(npl) && !cocok,
    };
};

export const aksesProps = {nomor: '', diblokirSampai: null};

export const verifikasiProps = {kode: '', galat: null};

export const peraturanProps = {
    daftar: [
        {
            id: 1,
            judul: 'Peraturan Gubernur Riau Nomor 28 Tahun 2024 tentang Tarif Layanan pada UPT Laboratorium Bahan Konstruksi',
            nomor: '28',
            tahun: 2024,
            tentang: 'Dasar hukum tarif layanan laboratorium bahan konstruksi Provinsi Riau.',
            ada_berkas: true,
            jenis_berkas: 'PDF',
            url: '#',
            unduh_url: '#',
        },
    ],
};

const apkArm64 = {nama: 'silabakon-2.2.1-arm64.apk', versi: '2.2.1', ukuran: 27221275, waktu: 1794924023, ukuran_teks: '26 MB'};

export const unduhanProps = {
    terbaru: apkArm64,
    daftar: [apkArm64, {nama: 'silabakon-2.2.1-arm32.apk', versi: '2.2.1', ukuran: 23074697, waktu: 1794924023, ukuran_teks: '22 MB'}],
    tautanTetap: '/unduhan/silabakon.apk',
};
