# LABKONIS — UI Redesign

Redesign UI portal **LABKONIS** (UPT Laboratorium Bahan Konstruksi, Dinas PUPRPKPP Provinsi Riau).
Lingkup: UI saja (tanpa backend) untuk laman **Beranda**, **Profil**, dan **Alur Layanan**.

## Stack

- Vue 3 + Vite 6 + Vue Router
- Tailwind CSS v4 (`@tailwindcss/vite`)
- GSAP 3 (ScrollTrigger + MotionPathPlugin) untuk adegan Alur Layanan
- Ikon: `lucide-vue-next`
- Huruf: Young Serif (judul) + Plus Jakarta Sans (teks), dari Google Fonts

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
```

## Struktur

```
src/
  style.css                 token warna & huruf (@theme), tombol, pita songket, anyaman
  data/site.js              konten bersama: menu, layanan, statistik, alur 9 tahap, FAQ, galeri
  data/profil.js            konten laman Profil
  components/layout/        TopBar, SiteHeader (navbar lencana + dropdown), SiteFooter, ConsultButton
  components/ui/            SectionHead, PageHero, AppIcon
  components/home/          GaleriSorot
  components/alur/          AlurScene — alur 9 tahap beranimasi: jalan emas, gedung lab bergaya rumah Melayu (SVG + GSAP)
  views/                    HomeView, ProfilView, AlurView
public/img/                 logo, ornamen emas, foto (WebP)
```

## Palet

| Token | Hex | Peran |
|---|---|---|
| `hijau-700` | `#12913E` | hijau utama (dari referensi tone) |
| `hijau-900` / `950` | `#0A5A26` / `#063D1A` | latar gelap, topbar, footer |
| `emas-500` | `#F6DC01` | kuning Melayu: aksen, tombol utama |
| `merah-600` | `#E60016` | aksen merah, kondisi khusus |
| `gading` | `#FEFCE8` | latar krem terang |
| `tinta` | `#0F2418` | teks |

Palet diambil dari `elemen/tone warna dan nuansa.png`.

## Catatan

- Foto di `public/img/foto-*.webp` dan `dok-*.webp` dipotong dari tangkapan layar situs lama, jadi resolusinya rendah. Ganti dengan foto asli resolusi penuh dari klien.
- Foto Kepala Dinas di laman Profil masih placeholder.
- Teks, urutan section, dan tautan mengikuti situs LABKONIS asli; yang diubah hanya tampilan.
- Rute: `/`, `/profil`, `/panduan/alur`.
- Tautan ke laman di luar lingkup (Tarif, Kontak, Pengaduan, login) masih `#` atau diarahkan ke beranda.
- Adegan Alur Layanan menghormati `prefers-reduced-motion`, berhenti saat di luar layar, dan di ponsel kamera bergeser per babak (bisa digeser dengan jari).
