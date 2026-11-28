<template>
  <div class="mx-auto mt-10 max-w-4xl">
    <div class="flex flex-col gap-3 rounded-2xl border border-hijau-200 bg-hijau-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex min-w-0 items-center gap-3.5">
        <!-- Lambang Riau berbentuk tegak, jadi bingkainya juga tegak. File dipangkas agar tepat di tengah. -->
        <span class="flex h-16 w-14 shrink-0 items-center justify-center rounded-xl border border-hijau-200 bg-white">
          <img src="/images/portal/logo-riau-rapat.png" alt="Lambang Provinsi Riau" width="213" height="320" class="h-12 w-auto" />
        </span>
        <div class="min-w-0">
          <p class="text-xs font-extrabold uppercase tracking-[0.1em] text-hijau-800">Dinas PUPRPKPP Provinsi Riau</p>
          <p class="text-sm text-tinta-soft">
            Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan
          </p>
        </div>
      </div>
      <div class="shrink-0 sm:text-right">
        <p class="text-xs font-extrabold uppercase tracking-[0.1em] text-hijau-800">UPT Laboratorium Bahan Konstruksi</p>
        <p class="text-sm text-tinta-soft">Struktur Organisasi</p>
      </div>
    </div>

    <div class="mt-8 flex flex-col items-center">
      <article class="w-full max-w-xs rounded-2xl bg-hijau-950 px-6 py-5 text-center text-white">
        <p class="text-xs font-extrabold uppercase tracking-[0.1em] text-emas-400">Pimpinan Dinas</p>
        <h3 class="mt-1 font-extrabold">Kepala Dinas PUPRPKPP<br />Provinsi Riau</h3>
      </article>

      <span class="h-7 w-0.5 bg-emas-500" aria-hidden="true"></span>

      <article class="w-full max-w-xs rounded-2xl border-2 border-emas-500 bg-emas-100 px-6 py-5 text-center">
        <p class="text-xs font-extrabold uppercase tracking-[0.1em] text-emas-700">Kepala Unit Pelaksana Teknis</p>
        <h3 class="mt-1 font-extrabold text-hijau-950">Kepala UPT<br />Laboratorium Bahan Konstruksi</h3>
      </article>

      <span class="h-7 w-0.5 bg-emas-500" aria-hidden="true"></span>

      <div class="relative grid w-full gap-4 md:grid-cols-3 md:pt-7">
        <span class="absolute left-[16.66%] right-[16.66%] top-0 hidden h-0.5 bg-emas-500 md:block" aria-hidden="true"></span>
        <article v-for="item in unit" :key="item.nama" class="relative rounded-2xl border border-garis bg-white p-5 text-center">
          <span class="absolute -top-7 left-1/2 hidden h-7 w-0.5 -translate-x-1/2 bg-emas-500 md:block" aria-hidden="true"></span>
          <span class="mx-auto grid size-10 place-items-center rounded-xl bg-hijau-50 text-hijau-700">
            <component :is="item.icon" :size="20" />
          </span>
          <h3 class="mt-3 font-extrabold text-hijau-950">{{ item.nama }}</h3>
          <p class="mt-1.5 text-sm text-tinta-soft">{{ item.tugas }}</p>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ClipboardCheck, FileText, Microscope } from '@lucide/vue';

const unit = [
  {
    nama: 'Kepala Subbagian Tata Usaha',
    tugas: 'Administrasi umum, kepegawaian, keuangan, dan pelayanan kesekretariatan unit.',
    icon: FileText,
  },
  {
    nama: 'Kepala Seksi Laboratorium',
    tugas: 'Pengelolaan teknis pengujian, personel laboratorium, peralatan, dan mutu hasil uji.',
    icon: Microscope,
  },
  {
    nama: 'Kepala Perencanaan dan Pengendalian Mutu',
    tugas: 'Perencanaan program, pengendalian mutu, evaluasi kinerja, dan pengembangan layanan.',
    icon: ClipboardCheck,
  },
];
</script>
