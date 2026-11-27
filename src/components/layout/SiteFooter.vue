<script setup>
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-vue-next'
import { kontak, layanan, akreditasi } from '@/data/site'
</script>

<template>
  <footer class="anyaman relative bg-hijau-950 text-hijau-100">
    <div class="pita-songket rotate-180" aria-hidden="true" />
    <div class="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
      <div>
        <RouterLink to="/" class="inline-flex items-center gap-3">
          <img src="/img/logo-ikon.webp" alt="" width="52" height="52" class="size-13 rounded-xl bg-white p-0.5" />
          <span>
            <span class="block font-display text-2xl text-white">LABKONIS</span>
            <span class="block text-sm font-semibold text-emas-400">Sistem Informasi Laboratorium Bahan Konstruksi</span>
          </span>
        </RouterLink>
        <p class="mt-5 max-w-sm text-[0.95rem] text-hijau-100/80">
          UPT Laboratorium Bahan Konstruksi, Badan Layanan Umum Daerah Dinas PUPRPKPP Provinsi Riau.
        </p>
        <ul class="mt-6 flex flex-wrap gap-3">
          <li v-for="a in akreditasi" :key="a.kode" class="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[0.8rem] font-bold text-tinta">
            <img :src="a.logo" alt="" class="h-6 w-auto" />
            {{ a.kode === 'kan' ? `KAN ${a.nomor}` : 'Lab Lingkungan KLHK' }}
          </li>
        </ul>
      </div>

      <div>
        <h2 class="font-display text-lg text-emas-400">Hubungi kami</h2>
        <ul class="mt-5 space-y-3.5 text-[0.95rem]">
          <li class="flex gap-3"><MapPin :size="18" class="mt-0.5 shrink-0 text-emas-400" />{{ kontak.alamat }}</li>
          <li class="flex gap-3"><Phone :size="18" class="mt-0.5 shrink-0 text-emas-400" /><a :href="kontak.teleponHref" class="hover:text-white">{{ kontak.telepon }}</a></li>
          <li class="flex gap-3"><Mail :size="18" class="mt-0.5 shrink-0 text-emas-400" /><a :href="`mailto:${kontak.email}`" class="hover:text-white">{{ kontak.email }}</a></li>
          <li class="flex gap-3"><Clock :size="18" class="mt-0.5 shrink-0 text-emas-400" />{{ kontak.jam }}</li>
        </ul>
      </div>

      <div>
        <h2 class="font-display text-lg text-emas-400">Layanan</h2>
        <ul class="mt-5 space-y-3 text-[0.95rem]">
          <li v-for="l in layanan" :key="l.kode"><a href="#" class="hover:text-white">Laboratorium {{ l.nama }}</a></li>
        </ul>
        <a href="#" class="btn btn-emas mt-7">Ajukan pengujian <ArrowRight :size="18" /></a>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="wrap flex flex-col gap-2 py-5 text-[0.8rem] text-hijau-100/60 md:flex-row md:justify-between">
        <p>© 2026 UPT Laboratorium Bahan Konstruksi (LABKONIS) Dinas PUPRPKPP Provinsi Riau</p>
        <a href="#" class="hover:text-white">Kebijakan privasi</a>
      </div>
    </div>
  </footer>
</template>
