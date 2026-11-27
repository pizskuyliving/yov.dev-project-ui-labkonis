<script setup>
import { ArrowRight, Search, ShieldCheck, Leaf, MapPin, Quote, ImageIcon, ChevronRight, ArrowUpRight, UserRound } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { akreditasi, layanan, layananFooter, galeri, kontak } from '@/data/site'
import {
  tautanProfil, tautanLayananLain, sambutan, ringkasan, sekilasAngka,
  tugas, fungsi, amantu, seksi, operasional, sejarah,
} from '@/data/profil'

const daftarLayanan = layananFooter.map((k) => layanan.find((l) => l.kode === k))
const dua = (n) => String(n).padStart(2, '0')
</script>

<template>
  <PageHero
    dark
    eyebrow="Profil Laboratorium"
    title="UPT Laboratorium Bahan Konstruksi"
    lead="Badan Layanan Umum Daerah pada Dinas Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan Provinsi Riau."
    :crumbs="[{ label: 'Profil' }]"
  >
    <ul class="mt-7 flex flex-wrap gap-2.5 text-[0.8rem] font-bold">
      <li class="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2"><ShieldCheck :size="16" class="text-emas-400" /> Terakreditasi KAN LP-750-IDN</li>
      <li class="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2"><Leaf :size="16" class="text-emas-400" /> Laboratorium Lingkungan KLHK</li>
      <li><a :href="kontak.maps" target="_blank" rel="noopener" class="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 hover:bg-white/20"><MapPin :size="16" class="text-emas-400" /> {{ kontak.alamat }}</a></li>
    </ul>
  </PageHero>

  <!-- Navigasi profil & layanan -->
  <section class="bg-gading py-10 md:py-14">
    <div class="wrap grid gap-8 lg:grid-cols-[1fr_1fr_1fr] lg:gap-10">
      <div class="anyaman relative flex flex-col overflow-hidden rounded-[24px] bg-hijau-900 p-6 text-white md:p-7">
        <img src="/img/logo-ikon.webp" alt="" class="size-12 rounded-xl bg-white p-0.5" />
        <h2 class="mt-5 font-display text-2xl">Lebih dekat dengan LaBaKon</h2>
        <p class="mt-2 grow text-[0.95rem] text-hijau-100/85">Kenali unit layanan, nilai kerja, struktur organisasi dan susunan operasional, serta perjalanan laboratorium bahan konstruksi Provinsi Riau.</p>
        <div class="mt-8 grid gap-2.5">
          <a href="/ajukan" class="btn btn-emas">Ajukan Pengujian <ArrowRight :size="18" /></a>
          <a href="/galeri" class="btn btn-garis-terang"><ImageIcon :size="18" /> Lihat dokumentasi</a>
        </div>
      </div>

      <nav aria-labelledby="nav-profil">
        <h2 id="nav-profil" class="eyebrow">Profil</h2>
        <ul class="mt-3 divide-y divide-garis border-y border-garis">
          <li v-for="t in tautanProfil" :key="t.id">
            <a :href="`#${t.id}`" class="flex items-center justify-between gap-4 py-3 font-semibold text-hijau-950 hover:text-hijau-700">{{ t.label }} <ChevronRight :size="18" class="shrink-0 text-tinta-muted" /></a>
          </li>
        </ul>
      </nav>

      <nav aria-labelledby="nav-layanan">
        <h2 id="nav-layanan" class="eyebrow">Layanan</h2>
        <ul class="mt-3 divide-y divide-garis border-y border-garis">
          <li v-for="l in daftarLayanan" :key="l.kode">
            <a href="/#layanan" class="flex items-center justify-between gap-4 py-3 hover:text-hijau-700">
              <span><span class="block font-semibold text-hijau-950">{{ l.nama }}</span><span class="block text-sm text-tinta-muted">{{ l.profil }}</span></span>
              <ChevronRight :size="18" class="shrink-0 text-tinta-muted" />
            </a>
          </li>
          <li v-for="t in tautanLayananLain" :key="t.label">
            <RouterLink :to="t.to" class="flex items-center justify-between gap-4 py-3 font-semibold text-hijau-950 hover:text-hijau-700">{{ t.label }} <ArrowUpRight :size="18" class="shrink-0 text-tinta-muted" /></RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </section>

  <!-- Sambutan -->
  <section id="sambutan" class="seksi scroll-mt-28">
    <div class="wrap grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-14">
      <aside class="mx-auto w-full max-w-[300px]">
        <div class="relative rounded-t-[150px] border-[3px] border-emas-500 bg-gading p-3">
          <div class="grid aspect-[4/5] place-items-center rounded-t-[138px] bg-hijau-50">
            <span class="grid size-24 place-items-center rounded-full border-2 border-hijau-200 bg-white text-hijau-700"><UserRound :size="44" :stroke-width="1.5" /></span>
            <span class="sr-only">Foto belum tersedia</span>
          </div>
        </div>
        <p class="eyebrow mt-5">Penanggung Jawab</p>
        <p class="mt-1 text-sm text-tinta-soft">{{ sambutan.jabatan }}</p>
        <p class="mt-2 font-extrabold text-hijau-950">{{ sambutan.nama }}</p>
      </aside>
      <div class="max-w-[68ch]">
        <Quote :size="36" class="text-emas-500" aria-hidden="true" />
        <p class="eyebrow mt-4">Sambutan</p>
        <h2 class="judul-2 mt-2 text-hijau-950">Sambutan Kepala Dinas</h2>
        <p class="mt-6 font-bold text-hijau-900">Assalamu’alaikum Warahmatullahi Wabarakatuh,</p>
        <div class="mt-4 space-y-4 text-[1.02rem] leading-[1.75] text-tinta-soft">
          <p v-for="(p, i) in sambutan.paragraf" :key="i">{{ p }}</p>
        </div>
        <p class="mt-6 font-bold text-hijau-900">Wassalamu’alaikum Warahmatullahi Wabarakatuh.</p>
        <div class="mt-6 border-t border-garis pt-5">
          <p class="text-sm text-tinta-muted">{{ sambutan.jabatan }}</p>
          <p class="mt-1 font-extrabold text-hijau-950">{{ sambutan.nama }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Angka ringkas -->
  <section class="border-y border-garis bg-white">
    <dl class="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
      <div v-for="r in ringkasan" :key="r.label" class="border-t-2 border-emas-500 pt-4">
        <dd class="font-display text-4xl text-hijau-800">{{ r.angka }}</dd>
        <dt class="mt-1 font-extrabold text-hijau-950">{{ r.label }}</dt>
        <p class="text-sm text-tinta-muted">{{ r.ket }}</p>
      </div>
    </dl>
  </section>

  <!-- 01 Sekilas -->
  <section id="sekilas" class="seksi scroll-mt-28">
    <div class="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
      <figure class="relative overflow-hidden rounded-[24px] bg-hijau-950 shadow-angkat">
        <img src="/img/galeri/galeri-02.webp" alt="Petugas mengoperasikan autoklaf di laboratorium" width="1280" height="720" class="aspect-[5/4] w-full object-cover object-[45%_50%]" />
        <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hijau-950/90 to-transparent p-5 pt-16">
          <span class="eyebrow block !text-emas-400">Labakon</span>
          <span class="font-bold text-white">Pengujian dan pengambilan sampel</span>
        </figcaption>
      </figure>
      <div>
        <p class="eyebrow">01 · Sekilas</p>
        <h2 class="judul-2 mt-2 text-hijau-950">Laboratorium milik Pemerintah Provinsi Riau</h2>
        <div class="mt-5 space-y-4 text-[1.02rem] leading-[1.75] text-tinta-soft">
          <p>UPT Laboratorium Bahan Konstruksi dibentuk melalui Peraturan Gubernur Riau Nomor 46 Tahun 2020 dan ditetapkan sebagai <strong class="text-hijau-900">Badan Layanan Umum Daerah</strong> melalui Keputusan Gubernur Riau Nomor Kpts.330/V/2024. Tarif layanannya mengikuti Peraturan Gubernur Nomor 28 Tahun 2024.</p>
          <p>Kompetensinya diakui Komite Akreditasi Nasional dengan kode <strong class="text-hijau-900">LP-750-IDN</strong>, dan teregistrasi sebagai Laboratorium Lingkungan dengan nomor <strong class="break-all text-hijau-900">00131/LPJ/LABLING-1/LRK/KLHK</strong>.</p>
        </div>
        <dl class="mt-7 grid gap-3 min-[380px]:grid-cols-3">
          <div v-for="s in sekilasAngka" :key="s.label" class="flex items-baseline gap-3 rounded-2xl border border-garis bg-gading px-4 py-3 min-[380px]:block min-[380px]:p-4">
            <dd class="font-display text-2xl text-hijau-800 sm:text-3xl">{{ s.angka }}</dd>
            <dt class="text-xs font-semibold text-tinta-soft min-[380px]:mt-0.5 sm:text-sm">{{ s.label }}</dt>
          </div>
        </dl>
      </div>
    </div>
  </section>

  <!-- 02 Tugas dan fungsi -->
  <section id="tugas" class="seksi scroll-mt-28 bg-gading">
    <div class="wrap">
      <p class="eyebrow">02 · Tugas dan Fungsi</p>
      <h2 class="judul-2 mt-2 text-hijau-950">Tugas dan fungsi</h2>
      <p class="lead mt-4 max-w-3xl">Peraturan Gubernur Riau Nomor 46 Tahun 2020 tentang Pembentukan Unit Pelaksana Teknis Pada Dinas Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan Provinsi Riau, Pasal 7 ayat (1) dan ayat (2).</p>
      <div class="mt-10 grid gap-5 lg:grid-cols-[1fr_1.5fr]">
        <div class="self-start rounded-[24px] border border-garis bg-white p-6 md:p-7">
          <h3 class="eyebrow !text-hijau-700">Tugas</h3>
          <p class="mt-3 leading-[1.75] text-tinta-soft">{{ tugas }}</p>
        </div>
        <div class="rounded-[24px] border border-garis bg-white p-6 md:p-7">
          <h3 class="eyebrow">Fungsi</h3>
          <ol class="mt-3 space-y-3">
            <li v-for="(f, i) in fungsi" :key="i" class="flex gap-4">
              <span class="w-5 shrink-0 font-bold text-merah-600">{{ String.fromCharCode(97 + i) }}.</span>
              <p class="text-tinta-soft">{{ f }}</p>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>

  <!-- 03 Motto -->
  <section id="motto" class="anyaman seksi scroll-mt-28 relative overflow-hidden bg-hijau-900 text-white">
    <div class="pita-songket-tipis absolute inset-x-0 top-0" aria-hidden="true" />
    <div class="wrap">
      <p class="eyebrow !text-emas-400">03 · Motto</p>
      <h2 class="judul-2 mt-2">AMANTU, enam nilai kerja</h2>
      <p class="mt-4 max-w-2xl text-hijau-100/85">Akurat, Mutu, Akuntabel, Nyaman, Tanggap, dan Unggul menjadi pegangan personel laboratorium dalam melayani setiap permohonan.</p>
      <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(n, i) in amantu" :key="i" class="rounded-[20px] border border-white/15 bg-white/5 p-5 md:p-6">
          <span class="font-display text-4xl leading-none text-emas-400">{{ n.huruf }}</span>
          <span class="mt-3 block text-lg font-extrabold">{{ n.nama }}</span>
          <span class="mt-1 block text-[0.95rem] text-hijau-100/80">{{ n.teks }}</span>
        </li>
      </ul>
    </div>
  </section>

  <!-- 04 Struktur -->
  <section id="struktur" class="seksi scroll-mt-28">
    <div class="wrap">
      <p class="eyebrow">04 · Struktur</p>
      <h2 class="judul-2 mt-2 text-hijau-950">Struktur Organisasi Struktural</h2>
      <p class="lead mt-4 max-w-3xl">Struktur kelembagaan UPT Laboratorium Bahan Konstruksi pada Dinas Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan Provinsi Riau.</p>

      <div class="mx-auto mt-10 max-w-4xl">
        <div class="flex flex-col gap-3 rounded-2xl border border-hijau-200 bg-hijau-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex items-center gap-3">
            <span class="grid size-14 shrink-0 place-items-center rounded-xl border border-hijau-200 bg-white p-1.5"><img src="/img/logo-riau.png" alt="Lambang Provinsi Riau" width="243" height="320" class="size-full object-contain" /></span>
            <span>
              <span class="block text-xs font-extrabold uppercase tracking-[0.1em] text-hijau-800">Dinas PUPRPKPP Provinsi Riau</span>
              <span class="block text-sm text-tinta-soft">Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan</span>
            </span>
          </div>
          <span class="sm:text-right">
            <span class="block text-xs font-extrabold uppercase tracking-[0.1em] text-hijau-800">UPT Laboratorium Bahan Konstruksi</span>
            <span class="block text-sm text-tinta-soft">Struktur Organisasi</span>
          </span>
        </div>

        <div class="mt-8 flex flex-col items-center">
          <div class="w-full max-w-xs rounded-2xl bg-hijau-950 px-6 py-5 text-center text-white">
            <p class="text-xs font-extrabold uppercase tracking-[0.1em] text-emas-400">Pimpinan Dinas</p>
            <p class="mt-1 font-extrabold">Kepala Dinas PUPRPKPP<br />Provinsi Riau</p>
          </div>
          <span class="h-7 w-0.5 bg-emas-500" aria-hidden="true" />
          <div class="w-full max-w-xs rounded-2xl border-2 border-emas-500 bg-emas-100 px-6 py-5 text-center">
            <p class="text-xs font-extrabold uppercase tracking-[0.1em] text-emas-700">Kepala Unit Pelaksana Teknis</p>
            <p class="mt-1 font-extrabold text-hijau-950">Kepala UPT<br />Laboratorium Bahan Konstruksi</p>
          </div>
          <span class="h-7 w-0.5 bg-emas-500" aria-hidden="true" />
          <div class="relative grid w-full gap-4 md:grid-cols-3 md:pt-7">
            <span class="absolute left-[16.66%] right-[16.66%] top-0 hidden h-0.5 bg-emas-500 md:block" aria-hidden="true" />
            <div v-for="s in seksi" :key="s.nama" class="relative rounded-2xl border border-garis bg-white p-5 text-center">
              <span class="absolute -top-7 left-1/2 hidden h-7 w-0.5 -translate-x-1/2 bg-emas-500 md:block" aria-hidden="true" />
              <span class="mx-auto grid size-10 place-items-center rounded-xl bg-hijau-50 text-hijau-700"><AppIcon :name="s.ikon" :size="20" /></span>
              <p class="mt-3 font-extrabold text-hijau-950">{{ s.nama }}</p>
              <p class="mt-1.5 text-sm text-tinta-soft">{{ s.teks }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 05 Operasional -->
  <section id="operasional" class="seksi scroll-mt-28 bg-gading">
    <div class="wrap">
      <p class="eyebrow">05 · Operasional</p>
      <h2 class="judul-2 mt-2 text-hijau-950">Susunan Operasional Layanan</h2>
      <p class="lead mt-4 max-w-3xl">Peran yang menjalankan layanan laboratorium, dari penerimaan permohonan sampai penerbitan laporan hasil pengujian, serta pembagian tugas operasional sehari-hari.</p>
      <ol class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(o, i) in operasional" :key="o.peran" class="rounded-[20px] border border-garis bg-white p-5">
          <span class="grid size-9 place-items-center rounded-full bg-hijau-800 text-sm font-extrabold text-emas-400">{{ dua(i + 1) }}</span>
          <p class="mt-4 font-extrabold leading-snug text-hijau-950">{{ o.peran }}</p>
          <p class="mt-1.5 text-sm text-tinta-soft">{{ o.teks }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- 06 Sejarah -->
  <section id="sejarah" class="seksi scroll-mt-28">
    <div class="wrap">
      <p class="eyebrow">06 · Sejarah</p>
      <h2 class="judul-2 mt-2 text-hijau-950">Perjalanan laboratorium</h2>
      <p class="lead mt-4 max-w-3xl">Nomenklatur dan kewenangannya berubah mengikuti perkembangan organisasi Pemerintah Provinsi Riau, sejak tahun 2001 hingga kini.</p>
      <ol class="relative mt-10 border-l-2 border-emas-500 pl-7 md:pl-10">
        <li v-for="s in sejarah" :key="s.tahun" class="relative pb-8 last:pb-0">
          <span class="absolute -left-[35px] top-6 size-3 rotate-45 bg-emas-500 ring-4 ring-white md:-left-[47px]" aria-hidden="true" />
          <div class="rounded-2xl border border-garis bg-white p-5">
            <p class="font-display text-xl text-merah-600">{{ s.tahun }}</p>
            <h3 class="mt-1 font-extrabold text-hijau-950">{{ s.judul }}</h3>
            <p class="mt-1 text-[0.95rem] text-tinta-soft">{{ s.teks }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <!-- 07 Kredensial -->
  <section id="akreditasi" class="seksi scroll-mt-28 bg-gading">
    <div class="wrap">
      <p class="eyebrow">07 · Kredensial</p>
      <h2 class="judul-2 mt-2 text-hijau-950">Akreditasi dan registrasi</h2>
      <p class="lead mt-4 max-w-3xl">Dua kredensial utama: akreditasi KAN dan registrasi laboratorium lingkungan. Lampiran serta suplemen akreditasi tergabung pada kartu KAN.</p>
      <ul class="mt-10 grid gap-4 md:grid-cols-2">
        <li v-for="a in akreditasi" :key="a.kode" class="flex items-center gap-4 rounded-[24px] border border-garis bg-white p-5 sm:gap-5 sm:p-6">
          <span class="grid h-16 w-24 shrink-0 place-items-center rounded-xl bg-gading p-2"><img :src="a.logo" :alt="a.lembaga" class="max-h-full w-auto" /></span>
          <span class="min-w-0">
            <span class="eyebrow block !text-[0.65rem]">{{ a.label }}</span>
            <span class="mt-1 block font-extrabold text-hijau-950">{{ a.judul }}</span>
            <span class="block break-all text-sm font-semibold text-hijau-700">{{ a.nomor }}</span>
            <span class="block text-sm text-tinta-muted">{{ a.lembaga }}</span>
          </span>
        </li>
      </ul>
    </div>
  </section>

  <!-- 08 Dokumentasi -->
  <section class="anyaman seksi bg-hijau-950 text-white">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="eyebrow !text-emas-400">08 · Dokumentasi</p>
          <h2 class="judul-2 mt-2">Kegiatan laboratorium</h2>
          <p class="mt-3 text-hijau-100/85">Pengujian di laboratorium dan pengambilan sampel di lapangan.</p>
        </div>
        <a href="/galeri" class="btn btn-garis-terang shrink-0"><ImageIcon :size="18" /> Lihat semua dokumentasi <ArrowRight :size="18" /></a>
      </div>
      <ul class="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        <li v-for="g in galeri.slice(0, 4)" :key="g.judul" class="group relative overflow-hidden rounded-[20px] bg-hijau-900">
          <img :src="g.kecil" :alt="g.judul" width="560" height="315" loading="lazy" class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-hijau-950/90 to-transparent" />
          <p class="absolute inset-x-0 bottom-0 p-3 text-sm font-bold md:p-4">{{ g.judul }}</p>
        </li>
      </ul>
    </div>
  </section>

  <!-- CTA -->
  <section class="bg-hijau-900 text-white">
    <div class="wrap flex flex-col justify-between gap-8 py-12 md:py-14 lg:flex-row lg:items-center">
      <div class="max-w-xl">
        <h2 class="judul-2">Ingin menguji bahan atau mengambil sampel?</h2>
        <p class="mt-3 text-hijau-100/85">Ajukan permohonan secara online tanpa membuat akun, lalu pantau prosesnya hingga Laporan Hasil Pengujian terbit.</p>
      </div>
      <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href="/ajukan" class="btn btn-emas">Ajukan Pengujian <ArrowRight :size="18" /></a>
        <a href="/akses" class="btn btn-garis-terang"><Search :size="18" /> Lacak Permohonan</a>
      </div>
    </div>
  </section>
</template>
