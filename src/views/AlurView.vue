<script setup>
import { ArrowRight, ArrowDown, Info, CircleCheck, CalendarClock, Download, UserRound, FlaskConical } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import AlurScene from '@/components/alur/AlurScene.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { tahap, jalur, ketentuanTunda } from '@/data/site'

const sebelum = tahap.filter((t) => t.no <= 4)
const sesudah = tahap.filter((t) => t.no >= 5)

const langkahPemohon = [
  { no: 1, judul: 'Ajukan', teks: 'Isi formulir permohonan dan unggah dokumen pendukung.' },
  { no: 2, judul: 'Setujui', teks: 'Tinjau layanan, parameter, biaya, dan jadwal yang diajukan petugas.' },
  { no: 3, judul: 'Bayar', teks: 'Lunasi sesuai ketentuan. Selebihnya dikerjakan petugas laboratorium.' },
]
</script>

<template>
  <PageHero
    title="Sembilan tahap, satu perjalanan."
    lead="Anda hanya perlu bertindak di tiga tahap: ajukan, setujui, dan bayar. Sisanya dikerjakan petugas laboratorium, dan setiap tahap bisa dipantau."
    :crumbs="[{ label: 'Layanan', to: '/layanan/alur' }, { label: 'Alur layanan' }]"
  >
    <template #actions>
      <a href="#" class="btn btn-hijau">Mulai pengajuan <ArrowRight :size="18" /></a>
      <a href="#" class="btn btn-garis">Tarif layanan</a>
    </template>
  </PageHero>

  <!-- Adegan animasi -->
  <section class="pt-14 lg:pt-16">
    <div class="wrap">
      <AlurScene />
      <p class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-tinta-muted">
        Lebih suka video?
        <a href="#" class="inline-flex items-center gap-1.5 font-bold text-hijau-800 underline decoration-emas-500 underline-offset-4"><Download :size="16" /> Unduh video alur (±48 detik)</a>
      </p>
    </div>
  </section>

  <!-- Tiga langkah pemohon -->
  <section class="py-20 lg:py-24">
    <div class="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
      <SectionHead title="Ajukan, setujui, bayar." lead="Tiga langkah yang Anda lakukan sendiri. Petugas akan memberi kabar lewat email setiap kali giliran Anda tiba." />
      <ol class="grid gap-4 sm:grid-cols-3">
        <li v-for="l in langkahPemohon" :key="l.no" class="relative rounded-[24px] border border-garis bg-white p-6">
          <span class="font-display text-5xl leading-none text-emas-500">{{ l.no }}</span>
          <h3 class="mt-4 text-lg font-extrabold text-hijau-950">{{ l.judul }}</h3>
          <p class="mt-1.5 text-[0.95rem] text-tinta-soft">{{ l.teks }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- Bagan 9 tahap -->
  <section class="bg-gading py-20 lg:py-24">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHead title="Rincian tiap tahap" lead="Urutan lengkap dari formulir sampai survei kepuasan, termasuk dua jalur penyerahan sampel." />
        <ul class="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-tinta-soft">
          <li class="flex items-center gap-2"><span class="grid size-6 place-items-center rounded-full bg-emas-500 text-hijau-950"><UserRound :size="13" :stroke-width="2.6" /></span> Giliran pemohon</li>
          <li class="flex items-center gap-2"><span class="grid size-6 place-items-center rounded-full bg-hijau-900 text-white"><FlaskConical :size="13" :stroke-width="2.6" /></span> Dikerjakan petugas</li>
        </ul>
      </div>

      <!-- Tahap 1–4 -->
      <ol class="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <li v-for="t in sebelum" :key="t.no" class="tahap" :class="t.oleh === 'pemohon' ? 'is-pemohon' : ''">
          <div class="flex items-center justify-between">
            <span class="nomor">{{ t.no }}</span>
            <AppIcon :name="t.ikon" :size="22" class="text-hijau-700" />
          </div>
          <h3 class="mt-4 font-extrabold leading-snug text-hijau-950">{{ t.judul }}</h3>
          <ul class="mt-2 space-y-1.5 text-[0.92rem] text-tinta-soft">
            <li v-for="p in t.poin" :key="p" class="flex gap-2"><span class="mt-2 size-1.5 shrink-0 rotate-45 bg-emas-500" />{{ p }}</li>
          </ul>
        </li>
      </ol>

      <!-- Percabangan jalur -->
      <div class="my-6 flex justify-center text-emas-600" aria-hidden="true"><ArrowDown :size="26" /></div>
      <div class="grid gap-4 md:grid-cols-2">
        <div v-for="j in jalur" :key="j.kode" class="rounded-[24px] border-2 border-dashed p-6" :class="j.kode === 'A' ? 'border-hijau-700/40 bg-hijau-50' : 'border-emas-500/60 bg-emas-100/50'">
          <p class="font-display text-2xl" :class="j.kode === 'A' ? 'text-hijau-800' : 'text-emas-700'">Jalur {{ j.kode }}</p>
          <h3 class="mt-1 font-extrabold text-hijau-950">Sampel {{ j.judul.toLowerCase() }}</h3>
          <ul class="mt-2 space-y-1.5 text-[0.92rem] text-tinta-soft">
            <li v-for="p in j.poin" :key="p" class="flex gap-2"><span class="mt-2 size-1.5 shrink-0 rotate-45 bg-emas-500" />{{ p }}</li>
          </ul>
        </div>
      </div>
      <div class="my-6 flex justify-center text-emas-600" aria-hidden="true"><ArrowDown :size="26" /></div>

      <!-- Tahap 5–9 -->
      <ol class="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <li v-for="t in sesudah" :key="t.no" class="tahap" :class="t.oleh === 'pemohon' ? 'is-pemohon' : ''">
          <div class="flex items-center justify-between">
            <span class="nomor">{{ t.no }}</span>
            <AppIcon :name="t.ikon" :size="22" class="text-hijau-700" />
          </div>
          <h3 class="mt-4 font-extrabold leading-snug text-hijau-950">{{ t.judul }}</h3>
          <ul class="mt-2 space-y-1.5 text-[0.92rem] text-tinta-soft">
            <li v-for="p in t.poin" :key="p" class="flex gap-2"><span class="mt-2 size-1.5 shrink-0 rotate-45 bg-emas-500" />{{ p }}</li>
          </ul>
        </li>
      </ol>

      <!-- Keterangan -->
      <div class="mt-12 grid gap-4 lg:grid-cols-2">
        <div class="rounded-[24px] border border-garis bg-white p-6">
          <h3 class="flex items-center gap-2 font-extrabold text-hijau-950"><Info :size="20" class="text-hijau-700" /> Keterangan</h3>
          <dl class="mt-4 space-y-3 text-[0.95rem]">
            <div><dt class="inline font-bold text-hijau-800">Jalur A: </dt><dd class="inline text-tinta-soft">sampel diambil petugas laboratorium, jika dipilih pemohon.</dd></div>
            <div><dt class="inline font-bold text-emas-700">Jalur B: </dt><dd class="inline text-tinta-soft">sampel diserahkan langsung oleh pemohon, tanpa pengambilan.</dd></div>
          </dl>
        </div>
        <div class="rounded-[24px] border border-merah-600/25 bg-merah-100/40 p-6">
          <h3 class="flex items-center gap-2 font-extrabold text-merah-700"><CalendarClock :size="20" /> Ketentuan penundaan pembayaran</h3>
          <p class="mt-2 text-sm text-tinta-soft">Khusus instansi pemerintah yang menunggu penyelesaian SPJ, atau mitra kerja sama ber-MoU/PKS.</p>
          <ul class="mt-4 space-y-2 text-[0.95rem]">
            <li v-for="k in ketentuanTunda" :key="k" class="flex gap-2.5"><CircleCheck :size="18" class="mt-0.5 shrink-0 text-merah-600" />{{ k }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap py-20">
    <div class="flex flex-col items-start justify-between gap-6 rounded-[32px] border-2 border-emas-500 bg-white p-8 md:flex-row md:items-center md:p-12">
      <div>
        <h2 class="judul-2 text-hijau-950">Sudah paham alurnya?</h2>
        <p class="lead mt-2">Mulai dari tahap pertama. Butuh waktu sekitar lima menit.</p>
      </div>
      <a href="#" class="btn btn-hijau shrink-0">Mulai pengajuan <ArrowRight :size="18" /></a>
    </div>
  </section>
</template>

<style scoped>
@reference "../style.css";

.tahap {
  @apply rounded-[24px] border border-garis bg-white p-6;
}
.tahap .nomor {
  @apply grid size-10 place-items-center rounded-full bg-hijau-900 font-display text-lg text-white;
}
.tahap.is-pemohon {
  @apply border-emas-500/60;
}
.tahap.is-pemohon .nomor {
  @apply bg-emas-500 text-hijau-950;
}
</style>
