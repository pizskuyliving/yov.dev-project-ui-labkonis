<script setup>
import { ArrowRight, Info, CircleCheck, CalendarClock, Download, FileText, FileCheck, CreditCard, Play } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import AlurScene from '@/components/alur/AlurScene.vue'
import { keteranganJalur, ketentuanTunda } from '@/data/site'

const langkahPemohon = [
  { no: 1, ikon: FileText, judul: 'Ajukan', teks: 'Isi formulir permohonan dan unggah dokumen pendukung.' },
  { no: 2, ikon: FileCheck, judul: 'Setujui', teks: 'Tinjau layanan, parameter, biaya, dan jadwal yang diajukan.' },
  { no: 3, ikon: CreditCard, judul: 'Bayar', teks: 'Lakukan pembayaran sesuai ketentuan yang berlaku.' },
]
</script>

<template>
  <PageHero
    eyebrow="Alur Layanan"
    title="Sembilan tahap, satu perjalanan."
    lead="Pemohon hanya perlu bertindak di tiga tahap: ajukan, setujui, dan bayar. Sisanya dikerjakan petugas laboratorium."
    :crumbs="[{ label: 'Panduan', to: '/panduan/alur' }, { label: 'Alur Layanan' }]"
  >
    <template #actions>
      <a href="/panduan" class="btn btn-hijau">Cara pakai per halaman</a>
      <a href="/#layanan" class="btn btn-garis">Lihat layanan</a>
    </template>
    <ul class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-tinta-soft">
      <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-emas-500 ring-2 ring-emas-600/40" /> Giliran pemohon</li>
      <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-hijau-800" /> Dikerjakan petugas</li>
      <li class="text-tinta-muted">Total 9 tahap.</li>
    </ul>
  </PageHero>

  <!-- Panduan pemohon -->
  <section class="seksi">
    <div class="wrap">
      <SectionHead center eyebrow="Panduan Pemohon" title="Ajukan, setujui, bayar." lead="Tiga langkah utama yang perlu Anda lakukan. Selebihnya dikerjakan petugas laboratorium." />
      <ol class="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        <li v-for="l in langkahPemohon" :key="l.no" class="rounded-[24px] border border-garis bg-white p-6">
          <div class="flex items-center gap-3">
            <span class="grid size-9 place-items-center rounded-full bg-emas-500 font-extrabold text-hijau-950">{{ l.no }}</span>
            <span class="grid size-9 place-items-center rounded-xl border border-garis text-hijau-700"><component :is="l.ikon" :size="18" /></span>
          </div>
          <h3 class="mt-4 text-lg font-extrabold text-hijau-950">{{ l.judul }}</h3>
          <p class="mt-1.5 text-[0.95rem] text-tinta-soft">{{ l.teks }}</p>
        </li>
      </ol>
      <div class="mt-8 flex justify-center">
        <a href="/ajukan" class="btn btn-hijau">Mulai Pengajuan <ArrowRight :size="18" /></a>
      </div>
    </div>
  </section>

  <!-- Video alur -->
  <section class="seksi bg-gading">
    <div class="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p class="eyebrow">Video Alur Pengujian</p>
        <h2 class="judul-2 mt-2 text-hijau-950">Lihat alurnya bergerak.</h2>
        <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true" />
        <p class="lead mt-4">Lihat ringkasan alur pengujian dari pengajuan sampai penyerahan LHU dalam video singkat yang dibuat khusus untuk LABKONIS.</p>
        <div class="mt-6 flex flex-wrap items-center gap-3">
          <a href="#" class="btn btn-hijau"><Download :size="18" /> Unduh video</a>
          <span class="rounded-full border border-emas-500 bg-white px-3.5 py-2 text-sm font-bold text-hijau-900">9 tahap · ±48 detik</span>
        </div>
      </div>
      <!-- Pemutar video: sumber video dipasang dari backend -->
      <div class="rounded-[24px] border-[3px] border-emas-500 bg-white p-2 shadow-angkat md:p-3">
        <div class="relative grid aspect-video place-items-center overflow-hidden rounded-[16px] bg-hijau-900">
          <img src="/img/infografis-alur.webp" alt="" aria-hidden="true" class="absolute inset-0 size-full object-cover opacity-30" />
          <button type="button" class="relative grid size-16 place-items-center rounded-full bg-emas-500 text-hijau-950 shadow-angkat ring-8 ring-emas-500/30" aria-label="Putar video alur pengujian">
            <Play :size="28" class="ml-1" />
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- Alur lengkap (animasi) -->
  <section class="seksi">
    <div class="wrap">
      <ul class="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-tinta-soft">
        <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-hijau-800" /> Tahap pelayanan</li>
        <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-emas-500 ring-2 ring-emas-600/40" /> Percabangan jalur sampel</li>
        <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-merah-600" /> Kondisi khusus</li>
      </ul>
      <AlurScene />

      <!-- Keterangan -->
      <div class="mt-6 grid gap-4 lg:grid-cols-2">
        <div class="rounded-[24px] border border-garis bg-white p-6">
          <h3 class="flex items-center gap-2 font-extrabold text-hijau-950"><Info :size="20" class="text-hijau-700" /> Keterangan</h3>
          <dl class="mt-4 space-y-2 text-[0.95rem]">
            <div v-for="k in keteranganJalur" :key="k.kode"><dt class="inline font-bold text-merah-600">Jalur {{ k.kode }}: </dt><dd class="inline text-tinta-soft">{{ k.teks }}</dd></div>
          </dl>
        </div>
        <div class="rounded-[24px] border border-merah-600/30 bg-merah-100/50 p-6">
          <h3 class="flex items-center gap-2 font-extrabold text-merah-700"><CalendarClock :size="20" /> Ketentuan Penundaan Pembayaran</h3>
          <ul class="mt-4 space-y-2 text-[0.95rem]">
            <li v-for="k in ketentuanTunda" :key="k" class="flex gap-2.5"><CircleCheck :size="18" class="mt-0.5 shrink-0 text-merah-600" />{{ k }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
