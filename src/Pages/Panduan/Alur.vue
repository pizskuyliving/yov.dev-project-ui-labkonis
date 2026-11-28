<template>
  <GuestLayout>
    <!-- ================= REMAH =================
         Atas instruksi klien, kepala halaman "Sembilan tahap" dihapus dan animasi alur dinaikkan paling atas. -->
    <section class="relative overflow-hidden bg-gading">
      <!-- Latar bekas kepala halaman (gading + ornamen + pita) kini di belakang animasi -->
      <img src="/images/portal/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -right-10 -top-8 hidden w-56 opacity-70 md:block" />
      <img src="/images/portal/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -bottom-8 -left-10 hidden w-56 rotate-180 opacity-70 md:block" />
    <div class="wrap relative pt-6 lg:pt-8">
      <nav aria-label="Remah halaman">
        <ol class="flex flex-wrap items-center gap-1.5 text-sm text-tinta-muted">
          <li><Link href="/" class="hover:underline">Beranda</Link></li>
          <li class="flex items-center gap-1.5"><ChevronRight :size="14" aria-hidden="true" /> <span>Panduan</span></li>
          <li class="flex items-center gap-1.5">
            <ChevronRight :size="14" aria-hidden="true" />
            <span aria-current="page" class="font-semibold text-hijau-900">Alur Layanan</span>
          </li>
        </ol>
      </nav>
      <h1 class="sr-only">Alur Layanan</h1>
    </div>

    <AlurLengkap class="relative !pb-10 !pt-4 lg:!pb-12 lg:!pt-5" />
      <div class="pita-songket-tipis absolute inset-x-0 bottom-0 bg-hijau-900" aria-hidden="true"></div>
    </section>

    <!-- ================= PANDUAN PEMOHON =================
         Tiga langkah yang dikerjakan pemohon, sebelum rincian alur lengkap. -->
    <section class="seksi">
      <div class="wrap">
        <div class="mx-auto max-w-2xl text-center">
          <p class="eyebrow mb-3">Panduan Pemohon</p>
          <h2 class="judul-2 text-hijau-950">Ajukan, setujui, bayar.</h2>
          <div class="pita-songket-tipis mx-auto mt-4 w-24" aria-hidden="true"></div>
          <p class="lead mt-4">Tiga langkah utama yang perlu Anda lakukan. Selebihnya dikerjakan petugas laboratorium.</p>
        </div>
        <ol class="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
          <li v-for="langkah in langkahPemohon" :key="langkah.no" class="relative overflow-hidden rounded-[24px] border border-garis bg-white p-6">
            <span class="motif-pucuk pointer-events-none absolute -bottom-8 -right-8 size-28 opacity-60" aria-hidden="true"></span>
            <div class="relative flex items-center gap-3">
              <span class="grid size-9 place-items-center rounded-full bg-emas-500 font-extrabold text-hijau-950">{{ langkah.no }}</span>
              <span class="grid size-9 place-items-center rounded-xl border border-garis text-hijau-700"><component :is="langkah.ikon" :size="18" /></span>
            </div>
            <h3 class="relative mt-4 text-lg font-extrabold text-hijau-950">{{ langkah.judul }}</h3>
            <p class="relative mt-1.5 text-[0.95rem] text-tinta-soft">{{ langkah.teks }}</p>
          </li>
        </ol>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/ajukan" class="btn btn-hijau">Mulai Pengajuan <ArrowRight :size="18" /></Link>
          <Link href="/panduan/cara-pakai" class="btn btn-garis">Cara pakai per halaman</Link>
        </div>
      </div>
    </section>

  </GuestLayout>
</template>

<script setup>
import { Link } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import AlurLengkap from '@/Components/AlurLengkap.vue';
import { ArrowRight, ChevronRight, CreditCard, FileCheck, FileText } from '@lucide/vue';

const langkahPemohon = [
  { no: 1, ikon: FileText, judul: 'Ajukan', teks: 'Isi formulir permohonan dan unggah dokumen pendukung.' },
  { no: 2, ikon: FileCheck, judul: 'Setujui', teks: 'Tinjau layanan, parameter, biaya, dan jadwal yang diajukan.' },
  { no: 3, ikon: CreditCard, judul: 'Bayar', teks: 'Lakukan pembayaran sesuai ketentuan yang berlaku.' },
];
</script>
