# LABKONIS — Public UI Handoff

Paket ini berisi halaman publik LABKONIS untuk diperbaiki oleh desainer/frontend lain tanpa memberikan seluruh proyek Laravel.

## Isi paket

- **Beranda** — `src/Pages/Landing/Index.vue`
- **Profil** — `src/Pages/Profil/Index.vue`
- **Alur** — `src/Pages/Panduan/Alur.vue`
- Layout publik — `src/Layouts/GuestLayout.vue`
- Komponen pendukung — `src/Components/`
- Tailwind + token desain + motif Melayu — `src/styles.css`
- Data contoh — `src/data/mock.js`
- Aset publik — `public/images/`, `public/demo/`

## Menjalankan

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite.

Build statis:

```bash
npm run build
npm run preview
```

## Navigasi di paket ini

Halaman yang disertakan: `/`, `/profil`, `/panduan/alur`, `/panduan/cara-pakai`, `/layanan`, `/galeri`,
`/kontak`, `/kontak/terima-kasih`, `/pengaduan`, `/pantau`, `/akses`, `/verifikasi`, `/peraturan`,
`/kebijakan-privasi`, `/unduhan`.

Tautan ke halaman yang butuh login akan menampilkan halaman placeholder.

## Yang perlu diketahui saat mengubah

- Gunakan **Vue 3 + Tailwind CSS v4**. Class Tailwind bisa langsung dipakai di template.
- `@inertiajs/vue3` diganti dengan shim lokal di `src/shims/inertia.js`; jangan menganggap ada backend Laravel di paket ini.
- Data halaman berasal dari `src/data/mock.js`; ganti dengan data nyata saat integrasi.
- Animasi memakai GSAP, ScrollTrigger, dan Lenis. Directive `v-reveal` sudah didaftarkan di `src/main.js`.
- Motif dan class khusus ada di `src/styles.css`, misalnya:
  - `motif-anyaman`
  - `motif-pucuk-cover`
  - `motif-melayu-edge`
  - `hero-melayu`
  - `landing-melayu`
- Jangan menyalin `.env`, kredensial database, dokumen privat, atau data pengguna ke paket ini.

## Cara mengembalikan hasil

Kirimkan kembali:

- file Vue yang diubah;
- perubahan `src/styles.css` bila ada;
- aset baru bila ada;
- catatan perilaku/responsif yang berubah.

Hasil akan diintegrasikan kembali ke aplikasi utama (Laravel + Inertia) oleh pengelola proyek.

## Catatan integrasi

Di aplikasi utama, halaman menggunakan:

- Inertia `Link`
- props dari controller Laravel
- layout `GuestLayout`
- aset dari `public/`

Perubahan visual sebaiknya tetap mempertahankan nama komponen, struktur props, dan class motif agar proses integrasi tidak memutus data dari backend.

---

## Hasil redesign (tampilan Riau Melayu)

Struktur paket, nama komponen, props, rute, dan tautan tidak berubah. Yang berubah hanya tampilan.
Palet memakai nuansa hijau daun, kuning Melayu, merah tenun, dan gading; judul memakai Young Serif,
teks memakai Plus Jakarta Sans.

### File yang ditempel ke aplikasi utama

Salin ke lokasi yang sama di proyek Laravel (biasanya `resources/js/...`):

| File | Keterangan |
| --- | --- |
| `src/styles.css` | Isi lama tetap utuh. Tambahan ada di bagian paling atas (impor huruf) dan bagian **PORTAL PUBLIK** di paling bawah. |
| `src/Layouts/GuestLayout.vue` | Header berlencana logo, bar instansi, menu ponsel, footer. Logika lama (flash, `usePage`, menu aktif, progres gulir) dipertahankan. |
| `src/Pages/Landing/Index.vue` | Props sama: `laboratorium`, `sertifikat`, `galeri`. |
| `src/Pages/Profil/Index.vue` | Props sama: `akreditasi`, `registrasi`, `alamat`, `motto`, `tugas`, `struktur`, `sejarah`, `statistik`, `laboratorium`, `sertifikat`, `galeri`. |
| `src/Pages/Panduan/Alur.vue` | Tanpa props. |
| `src/Components/AlurLengkap.vue` | Alur 9 tahap sebagai adegan animasi (GSAP + MotionPathPlugin, sudah termasuk di paket `gsap`). Saat dicetak berganti menjadi kartu `AlurStep`. |
| `src/Components/AlurStep.vue` | Props sama: `number`, `title`, `icon`, `last`. |
| `src/Components/StrukturOrganisasi.vue` | Isi sama, tampilan baru. |
| `src/Components/StickyCta.vue`, `KonsultasiButton.vue`, `AppAlert.vue` | Isi dan perilaku sama, warna baru. |

Tidak berubah: `CountUp.vue`, `SeoHead.vue`, `WelcomeIntro.vue`, `main.js`, `reveal.js`,
`gsap-setup.js`, `smooth-scroll.js`, `package.json`, `vite.config.js`.
Tidak ada dependensi baru.

### Halaman publik lain (tambahan)

Klien meminta semua halaman publik yang bisa diakses tanpa login memakai UI baru. Teks, tautan, props,
field formulir, dan endpoint mengikuti situs klien; hanya tampilannya yang baru. Semua memakai `GuestLayout`
dan komponen kepala halaman bersama `src/Components/KepalaHalaman.vue` (remah roti, eyebrow, judul, slot isi/aksi).

| File | Rute | Props |
| --- | --- | --- |
| `src/Pages/Layanan/Index.vue` | `/layanan` (bagian `#tarif`) | `tarif`, `totalTarif` |
| `src/Pages/Galeri/Index.vue` | `/galeri` | `daftar` (paginator Laravel), `filters {cari, jenis}` |
| `src/Pages/Kontak/Index.vue` | `/kontak` (POST `/kontak`) | `submissionToken` |
| `src/Pages/Kontak/TerimaKasih.vue` | setelah kirim kontak | `reference` |
| `src/Pages/Pengaduan/Index.vue` | `/pengaduan` | — |
| `src/Pages/Pantau/Index.vue` | `/pantau` (GET `?npl=`) | `npl`, `hasil`, `dibatasi`, `tidakDitemukan` |
| `src/Pages/Akses/Index.vue` | `/akses` (POST `/akses`, `/akses/kirim-kode`) | `nomor`, `diblokirSampai` |
| `src/Pages/Verifikasi/Index.vue` | `/verifikasi` (POST `/verifikasi`) | `kode`, `galat` |
| `src/Pages/Peraturan/Index.vue` | `/peraturan` | `daftar` |
| `src/Pages/Legal/Privacy.vue` | `/kebijakan-privasi` | — |
| `src/Pages/Panduan/CaraPakai.vue` | `/panduan/cara-pakai` | — |
| `src/Pages/Unduhan/Index.vue` | `/unduhan` | `terbaru`, `daftar`, `tautanTetap` |

Bagian alur di Beranda kini memakai `src/Components/AlurGarisWaktu.vue` (ringkasan garis waktu berkode: ikon + judul tahap, urutan 1–4 → Jalur A atau B → 5–9; rincian tetap di /panduan/alur) menggantikan gambar `alur-pelayanan-isometrik.png`.

Juga ikut ditempel: `src/data/kontak.js` (email dan jam layanan halaman Kontak, serta nomor KAN untuk footer; footer/Konsultasi tetap memakai email dan jam seperti situs klien),
`src/kredensial.js` (aturan pilih kredensial KAN + KLHK untuk Beranda dan Profil),
`src/Components/AlurGarisWaktu.vue`, `src/Components/KepalaHalaman.vue` dan kelas formulir baru di `src/styles.css`
(`label-form`, `input-form`, `petunjuk-form`, `galat-form`, bagian PORTAL PUBLIK).
Tautan "Tarif Layanan" di Profil kini menuju `/layanan#tarif` karena Beranda tidak punya bagian `#tarif`.

Khusus paket pratinjau (tidak perlu ditempel):

- `src/shims/inertia.js` kini punya `useForm`. POST/PUT hanya memunculkan pemberitahuan "Mode pratinjau";
  GET (`router.get`, `form.get`) berpindah rute dengan query sehingga filter Galeri, paginasi, dan Pantau bisa dicoba.
- `src/App.vue` mendaftarkan rute di atas dengan data dari `src/data/mock.js`. Rute `/kontak/terima-kasih`
  hanya untuk melihat halaman Terima Kasih. Coba NPL `0001/LBK-PL/2026` di `/pantau` untuk melihat kartu hasil.
- Aset Cara Pakai (`public/demo/cara-pakai/*`, `panduan-pemohon.pdf`, `tutorial-pemohon.mp4`) diambil dari situs demo klien.
- Halaman yang butuh login (`/masuk`, `/login`, `/ajukan`, `/akses/permohonan`, `/akses/rincian`, dasbor)
  tetap menampilkan placeholder.

### Aset baru

- `public/images/portal/orn-flourish.webp`, `public/images/portal/orn-acanthus.webp` — ornamen emas.
- `public/images/portal/labkonis-lambang.png` — lambang LABKONIS tanpa bingkai kotak (latar transparan, garis tepi putih),
  dipakai di lencana header, hero, footer, dan Profil. Pengganti `brand/labkonis-icon.png` yang berlatar hitam.
- `public/images/portal/logo-riau-rapat.png` — lambang Riau yang tepi kirinya dipangkas (file asli bergeser ke kanan) agar tepat di tengah kotak.
- `public/images/portal/logo-klhk-lambang.png` — lambang KLHK saja (tanpa teks), agar terbaca di ukuran kecil.
- `public/images/galeri-kegiatan/galeri-01.webp` … `galeri-14.webp` — hanya dipakai `mock.js` di paket pratinjau.
  Di aplikasi utama galeri tetap dari database.

Aset lama yang dipakai: `images/brand/*`, `images/landing/*`. Bagian video alur di halaman Alur dihapus
(digantikan animasi `AlurLengkap`), jadi `demo/alur-pengujian-remotion.mp4` dan `demo/alur-pengujian-poster.jpg` tidak dipakai lagi.

### Motif Melayu yang dipakai

Ketujuh motif di `public/images/motif/` dipakai lewat kelas motif yang sudah ada di `styles.css`:

| Motif | Kelas | Tempat |
| --- | --- | --- |
| `emblem-melayu.svg` | — (salinan berpalet portal: `images/portal/emblem-melayu-riau.svg`) | Tidak dipakai lagi: medali di puncak bingkai hero Beranda dan foto Sambutan Profil kini memakai logo LABKONIS (`images/portal/labkonis-lambang.png`) atas permintaan |
| `tenun-riau.svg` | `motif-tenun` | Pita tipis di tepi kanan bagian Sejarah (Profil) |
| `motif-melayu.svg` | `motif-melayu` | Sudut kanan atas hero Profil dan bagian ajakan (CTA); hanya di latar hijau gelap, disembunyikan di ponsel |
| `pucuk-rebung.svg` | `motif-pucuk` | Sudut kartu Layanan, Panduan Pemohon, dan Susunan Operasional |
| `ombak-bono.svg` | `motif-ombak` | Tepi bawah FAQ, Kredensial Profil, dan Video Alur |
| `anyaman-siak.svg` | `motif-anyaman` | Latar Akreditasi Beranda dan pusat tautan Profil |
| `motif-melayu-border.svg` | `motif-melayu-edge` | Pembatas di bawah bingkai hero Beranda |

Pita berulang dibuat presisi sampai ujung bingkai: ubin baru di `images/portal/`
(`pucuk-rebung-pita.svg`, `pucuk-rebung-tipis.svg`, `orn-acanthus-ulang.webp`, `ombak-bono-ulang.svg`,
`motif-melayu-border-ulang.svg`) lebarnya tepat satu periode pola dan dipasang dengan
`background-repeat: round`, sehingga jumlah ubin selalu bulat dan tidak ada motif yang terpotong di tepi layar.
Pita di bawah header dan di atas footer kini bermotif pucuk rebung (tumpal) dengan belah ketupat.

### Catatan perilaku

- Semua kelas portal (`wrap`, `seksi`, `btn`, `btn-emas`, `judul-1`, `pita-songket`, dst.) hanya aktif di dalam
  `.portal-labkonis`, yaitu elemen akar `GuestLayout`. Dashboard dan halaman admin tidak terpengaruh.
- Selama `GuestLayout` tampil, skala huruf kembali 100% (aturan `html { font-size: 80% }` tetap berlaku untuk dashboard).
- Header menempel saat digulir dan tombol menu (garis tiga) tetap bisa diklik di posisi gulir mana pun.
  Kunci gulir saat menu ponsel terbuka dipasang di `<html>` dan menghentikan Lenis sementara.
- Menu desktop tampil mulai 1280 px; di bawahnya memakai menu ponsel.
- Profil: tombol "Akreditasi dan Registrasi" di pusat tautan sekarang menuju `#akreditasi`
  (sebelumnya `#kredensial`, yang tidak ada di halaman).
- Footer: bila controller belum mengirim `layananRingkas`, empat nama layanan bawaan ditampilkan.
- Diuji responsif dari 320 px sampai layar lebar; tidak ada teks yang keluar dari wadahnya.
