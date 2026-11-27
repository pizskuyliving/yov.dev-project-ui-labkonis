<script setup>
import { kontak } from '@/data/site'
</script>

<template>
  <div class="bg-hijau-950 text-[0.8rem] text-hijau-100">
    <div class="wrap flex h-10 items-center justify-between gap-4">
      <p class="truncate">
        <span class="font-bold text-white">Dinas PUPRPKPP Provinsi Riau</span>
        <span class="hidden sm:inline"> &nbsp;/&nbsp; UPT Laboratorium Bahan Konstruksi</span>
      </p>
      <nav aria-label="Tautan cepat" class="hidden items-center gap-5 font-semibold md:flex">
        <a href="#" class="hover:text-emas-400">Pantau progres</a>
        <a href="#" class="hover:text-emas-400">Periksa dokumen</a>
        <a :href="kontak.teleponHref" class="text-emas-400 hover:text-emas-200">{{ kontak.telepon }}</a>
      </nav>
    </div>
  </div>
</template>
