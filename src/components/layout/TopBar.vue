<script setup>
import { kontak } from '@/data/site'
</script>

<template>
  <div class="bg-hijau-950 text-[0.8rem] text-hijau-100">
    <!-- pl-* memberi ruang untuk lencana logo yang menggantung di kiri -->
    <div class="wrap-lebar flex h-10 items-center justify-between gap-4">
      <p class="min-w-0 truncate pl-[92px] lg:pl-[112px]">
        <span class="font-bold text-white">Dinas PUPRPKPP Riau</span>
        <span class="hidden lg:inline"> &nbsp;•&nbsp; UPT Laboratorium Bahan Konstruksi</span>
      </p>
      <nav aria-label="Tautan cepat" class="hidden shrink-0 items-center gap-5 whitespace-nowrap font-semibold md:flex">
        <a href="/pantau" class="hover:text-emas-400">Pantau Progres</a>
        <a href="/verifikasi" class="hover:text-emas-400">Periksa Dokumen</a>
        <a :href="kontak.teleponHref" class="font-bold text-emas-400 hover:text-emas-300">{{ kontak.telepon }}</a>
      </nav>
    </div>
  </div>
</template>
