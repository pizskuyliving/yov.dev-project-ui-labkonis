<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ArrowRight, Search, ShieldCheck, Award, MapPin, Quote, Image as ImageIcon } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { statistik, akreditasi, layanan, galeri, kontak } from '@/data/site'
import { subnav, sambutan, tugas, fungsi, amantu, seksi, operasional, sejarah } from '@/data/profil'

/* Subnav yang menandai bagian yang sedang dibaca */
const aktif = ref(subnav[0].id)
const navEl = ref(null)
let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          aktif.value = e.target.id
          navEl.value?.querySelector(`[data-id="${e.target.id}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
        }
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  subnav.forEach((s) => { const el = document.getElementById(s.id); if (el) observer.observe(el) })
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <PageHero
    title="UPT Laboratorium Bahan Konstruksi"
    lead="Badan Layanan Umum Daerah pada Dinas Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan Provinsi Riau."
    :crumbs="[{ label: 'Profil' }]"
  >
    <template #actions>
      <a href="#" class="btn btn-hijau">Ajukan pengujian <ArrowRight :size="18" /></a>
    </template>
    <ul class="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-tinta-soft">
      <li class="flex items-center gap-2"><ShieldCheck :size="18" class="text-hijau-700" /> Terakreditasi KAN LP-750-IDN</li>
      <li class="flex items-center gap-2"><Award :size="18" class="text-hijau-700" /> Laboratorium Lingkungan KLHK</li>
      <li class="flex items-center gap-2"><MapPin :size="18" class="text-hijau-700" /> {{ kontak.alamat }}</li>
    </ul>
  </PageHero>

  <!-- Subnav lengket -->
  <nav ref="navEl" aria-label="Bagian laman profil" class="sticky top-[90px] z-30 lg:top-[98px] border-b border-garis bg-white/95 backdrop-blur">
    <ul class="wrap flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
      <li v-for="s in subnav" :key="s.id" :data-id="s.id">
        <a
          :href="`#${s.id}`"
          class="block whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-colors"
          :class="aktif === s.id ? 'bg-hijau-900 text-white' : 'text-tinta-soft hover:bg-hijau-50 hover:text-hijau-900'"
          :aria-current="aktif === s.id ? 'location' : undefined"
        >{{ s.label }}</a>
      </li>
    </ul>
  </nav>

  <!-- Sambutan -->
  <section id="sambutan" class="scroll-mt-40 py-20 lg:py-24">
    <div class="wrap grid gap-12 lg:grid-cols-[320px_1fr]">
      <aside>
        <div class="relative rounded-t-[160px] border-[3px] border-emas-500 bg-gading p-3">
          <div class="grid aspect-[4/5] place-items-center rounded-t-[148px] bg-hijau-900">
            <span class="font-display text-7xl text-emas-400" aria-hidden="true">Z</span>
            <span class="sr-only">Foto Kepala Dinas belum tersedia</span>
          </div>
        </div>
        <p class="mt-5 font-display text-xl text-hijau-950">{{ sambutan.nama }}</p>
        <p class="mt-1 text-sm text-tinta-muted">{{ sambutan.jabatan }}</p>
      </aside>
      <div class="max-w-[68ch]">
        <Quote :size="40" class="text-emas-500" aria-hidden="true" />
        <h2 class="judul-2 mt-4 text-hijau-950">Sambutan Kepala Dinas</h2>
        <p class="mt-6 font-bold text-hijau-900">Assalamu'alaikum warahmatullahi wabarakatuh,</p>
        <div class="mt-4 space-y-4 text-[1.02rem] leading-[1.75] text-tinta-soft">
          <p v-for="(p, i) in sambutan.paragraf" :key="i">{{ p }}</p>
        </div>
        <p class="mt-6 font-bold text-hijau-900">Wassalamu'alaikum warahmatullahi wabarakatuh.</p>
      </div>
    </div>
  </section>

  <!-- Sekilas -->
  <section id="sekilas" class="scroll-mt-40 bg-gading py-20 lg:py-24">
    <div class="wrap grid items-center gap-12 lg:grid-cols-2">
      <figure class="relative">
        <img src="/img/foto-autoklaf.webp" alt="Petugas mengoperasikan autoklaf di laboratorium" class="aspect-[5/4] w-full rounded-[28px] object-cover shadow-angkat" />
        <img src="/img/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -bottom-10 -left-10 w-40 -scale-x-100 opacity-90" />
      </figure>
      <div>
        <SectionHead title="Laboratorium milik Pemerintah Provinsi Riau" />
        <div class="mt-6 space-y-4 text-[1.02rem] leading-[1.75] text-tinta-soft">
          <p>UPT Laboratorium Bahan Konstruksi dibentuk melalui Peraturan Gubernur Riau Nomor 46 Tahun 2020, dan ditetapkan sebagai <strong class="text-hijau-900">Badan Layanan Umum Daerah</strong> melalui Keputusan Gubernur Riau Nomor Kpts.330/V/2024. Tarif layanannya mengikuti Peraturan Gubernur Nomor 28 Tahun 2024.</p>
          <p>Kompetensinya diakui Komite Akreditasi Nasional dengan kode <strong class="text-hijau-900">LP-750-IDN</strong>, dan teregistrasi sebagai Laboratorium Lingkungan dengan nomor <strong class="text-hijau-900">00131/LPJ/LABLING-1/LRK/KLHK</strong>.</p>
        </div>
        <dl class="mt-8 grid grid-cols-3 divide-x divide-gading-300 rounded-[24px] border border-gading-300 bg-white">
          <div class="p-5"><dt class="text-sm text-tinta-muted">Jenis pengujian</dt><dd class="font-display text-3xl text-hijau-800">{{ statistik.jenisPengujian }}</dd></div>
          <div class="p-5"><dt class="text-sm text-tinta-muted">Parameter</dt><dd class="font-display text-3xl text-hijau-800">{{ statistik.parameter }}</dd></div>
          <div class="p-5"><dt class="text-sm text-tinta-muted">Produk layanan</dt><dd class="font-display text-3xl text-hijau-800">{{ statistik.produkLayanan }}</dd></div>
        </dl>
        <ul class="mt-6 space-y-2">
          <li v-for="l in layanan" :key="l.kode" class="flex items-center justify-between gap-4 border-b border-gading-300 py-2 text-[0.95rem]">
            <span class="font-semibold text-hijau-950">Laboratorium {{ l.nama }}</span>
            <span class="shrink-0 text-tinta-muted">{{ l.jenis }} jenis</span>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- Tugas & fungsi -->
  <section id="tugas" class="scroll-mt-40 py-20 lg:py-24">
    <div class="wrap">
      <SectionHead title="Tugas dan fungsi" lead="Peraturan Gubernur Riau Nomor 46 Tahun 2020 tentang Pembentukan Unit Pelaksana Teknis pada Dinas PUPRPKPP Provinsi Riau, Pasal 7 ayat (1) dan (2)." />
      <div class="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div class="self-start rounded-[28px] bg-hijau-900 p-8 text-white">
          <h3 class="font-display text-2xl text-emas-400">Tugas</h3>
          <p class="mt-4 leading-[1.75] text-hijau-50">{{ tugas }}</p>
        </div>
        <div>
          <h3 class="font-display text-2xl text-hijau-950">Fungsi</h3>
          <ol class="mt-4 divide-y divide-garis">
            <li v-for="(f, i) in fungsi" :key="i" class="flex gap-5 py-4">
              <span class="w-6 shrink-0 font-display text-lg text-emas-600">{{ String.fromCharCode(97 + i) }}.</span>
              <p class="text-tinta-soft">{{ f }}</p>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>

  <!-- AMANTU -->
  <section id="motto" class="anyaman scroll-mt-40 relative overflow-hidden bg-hijau-900 py-20 text-white lg:py-24">
    <div class="wrap">
      <SectionHead dark title="AMANTU, enam nilai kerja" lead="Akurat, Mutu, Akuntabel, Nyaman, Tanggap, dan Unggul menjadi pegangan personel laboratorium dalam melayani setiap permohonan." />
      <p class="mt-12 font-display text-[clamp(3.5rem,12vw,9rem)] leading-none tracking-[0.12em] text-emas-500" aria-hidden="true">AMANTU</p>
      <ul class="mt-8 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(n, i) in amantu" :key="i" class="flex gap-5 bg-hijau-900 p-6">
          <span class="font-display text-4xl leading-none text-emas-400">{{ n.huruf }}</span>
          <span>
            <span class="block text-lg font-extrabold">{{ n.nama }}</span>
            <span class="mt-1 block text-[0.95rem] text-hijau-100/80">{{ n.teks }}</span>
          </span>
        </li>
      </ul>
    </div>
  </section>

  <!-- Struktur -->
  <section id="struktur" class="scroll-mt-40 py-20 lg:py-24">
    <div class="wrap">
      <SectionHead center title="Struktur organisasi" lead="Kelembagaan UPT Laboratorium Bahan Konstruksi pada Dinas PUPRPKPP Provinsi Riau." />
      <div class="mt-12 flex flex-col items-center">
        <div class="w-full max-w-sm rounded-2xl bg-hijau-950 px-6 py-5 text-center text-white">
          <p class="text-sm text-emas-400">Pimpinan dinas</p>
          <p class="mt-1 font-extrabold">Kepala Dinas PUPRPKPP Provinsi Riau</p>
        </div>
        <span class="h-8 w-0.5 bg-emas-500" aria-hidden="true" />
        <div class="w-full max-w-sm rounded-2xl border-2 border-emas-500 bg-emas-100 px-6 py-5 text-center">
          <p class="text-sm text-emas-700">Kepala unit pelaksana teknis</p>
          <p class="mt-1 font-extrabold text-hijau-950">Kepala UPT Laboratorium Bahan Konstruksi</p>
        </div>
        <span class="h-8 w-0.5 bg-emas-500" aria-hidden="true" />
        <div class="relative grid w-full gap-4 pt-8 md:grid-cols-3">
          <span class="absolute left-[16.66%] right-[16.66%] top-0 hidden h-0.5 bg-emas-500 md:block" aria-hidden="true" />
          <div v-for="s in seksi" :key="s.nama" class="relative rounded-2xl border border-garis bg-white p-6 text-center">
            <span class="absolute -top-8 left-1/2 hidden h-8 w-0.5 -translate-x-1/2 bg-emas-500 md:block" aria-hidden="true" />
            <p class="font-extrabold text-hijau-950">{{ s.nama }}</p>
            <p class="mt-2 text-sm text-tinta-soft">{{ s.teks }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Operasional -->
  <section id="operasional" class="scroll-mt-40 bg-gading py-20 lg:py-24">
    <div class="wrap">
      <SectionHead title="Susunan operasional layanan" lead="Peran yang menjalankan layanan sehari-hari, dari penerimaan permohonan sampai penerbitan laporan hasil uji." />
      <ul class="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2">
        <li v-for="o in operasional" :key="o.peran" class="flex gap-4 border-b border-gading-300 py-5">
          <span class="mt-1.5 size-2.5 shrink-0 rotate-45 bg-emas-500" aria-hidden="true" />
          <span>
            <span class="block font-extrabold text-hijau-950">{{ o.peran }}</span>
            <span class="mt-1 block text-[0.95rem] text-tinta-soft">{{ o.teks }}</span>
          </span>
        </li>
      </ul>
    </div>
  </section>

  <!-- Sejarah -->
  <section id="sejarah" class="scroll-mt-40 py-20 lg:py-24">
    <div class="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
      <div class="lg:sticky lg:top-44 lg:self-start">
        <SectionHead title="Perjalanan laboratorium" lead="Nomenklatur dan kewenangannya berubah mengikuti perkembangan organisasi Pemerintah Provinsi Riau, sejak 2001 hingga kini." />
      </div>
      <ol class="relative border-l-2 border-emas-500/50 pl-8">
        <li v-for="s in sejarah" :key="s.tahun" class="relative pb-10 last:pb-0">
          <span class="absolute -left-[41px] top-1 size-4 rotate-45 border-2 border-emas-500 bg-white" aria-hidden="true" />
          <p class="font-display text-3xl text-emas-600">{{ s.tahun }}</p>
          <h3 class="mt-1 text-lg font-extrabold text-hijau-950">{{ s.judul }}</h3>
          <p class="mt-1 max-w-[62ch] text-tinta-soft">{{ s.teks }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- Akreditasi -->
  <section id="akreditasi" class="scroll-mt-40 bg-gading py-20 lg:py-24">
    <div class="wrap">
      <SectionHead title="Akreditasi dan registrasi" lead="Dua kredensial utama. Lampiran dan suplemen akreditasi tergabung pada sertifikat KAN." />
      <ul class="mt-10 grid gap-5 md:grid-cols-2">
        <li v-for="a in akreditasi" :key="a.kode" class="flex flex-col gap-6 rounded-[28px] border border-gading-300 bg-white p-7 sm:flex-row sm:items-center">
          <span class="grid h-24 w-36 shrink-0 place-items-center rounded-2xl bg-gading p-3"><img :src="a.logo" :alt="a.lembaga" class="max-h-full w-auto" /></span>
          <span>
            <span class="block font-display text-xl text-hijau-950">{{ a.judul }}</span>
            <span class="mt-1 block break-all font-bold text-hijau-700">{{ a.nomor }}</span>
            <span class="mt-1 block text-sm text-tinta-muted">{{ a.lembaga }}</span>
            <a href="#" class="mt-3 inline-flex items-center gap-1 text-sm font-bold text-hijau-800 underline decoration-emas-500 underline-offset-4"><Search :size="14" /> Lihat sertifikat</a>
          </span>
        </li>
      </ul>
    </div>
  </section>

  <!-- Dokumentasi -->
  <section id="dokumentasi" class="scroll-mt-40 py-20 lg:py-24">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHead title="Kegiatan laboratorium" lead="Pengujian di laboratorium dan pengambilan sampel di lapangan." />
        <a href="#" class="btn btn-garis shrink-0"><ImageIcon :size="18" /> Semua dokumentasi</a>
      </div>
      <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="g in galeri.slice(0, 4)" :key="g.src" class="group relative overflow-hidden rounded-[24px] bg-hijau-950">
          <img :src="g.src" :alt="g.judul" class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-hijau-950/90 to-transparent" />
          <p class="absolute inset-x-0 bottom-0 p-4 font-bold text-white">{{ g.judul }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section class="wrap pb-20">
    <div class="anyaman flex flex-col items-start justify-between gap-6 rounded-[32px] bg-hijau-900 p-8 text-white md:flex-row md:items-center md:p-12">
      <div class="max-w-xl">
        <h2 class="judul-2">Ingin menguji bahan atau mengambil sampel?</h2>
        <p class="mt-2 text-hijau-100/85">Ajukan permohonan secara online, lalu pantau prosesnya hingga Laporan Hasil Uji terbit.</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <a href="#" class="btn btn-emas">Ajukan pengujian <ArrowRight :size="18" /></a>
        <a href="#" class="btn btn-garis-terang"><Search :size="18" /> Lacak permohonan</a>
      </div>
    </div>
  </section>
</template>
