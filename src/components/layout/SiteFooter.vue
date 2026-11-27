<script setup>
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-vue-next'
import { kontak, layanan, layananFooter, akreditasi } from '@/data/site'

const daftarLayanan = layananFooter.map((k) => layanan.find((l) => l.kode === k))
</script>

<template>
  <footer class="anyaman relative bg-hijau-950 text-hijau-100">
    <div class="pita-songket rotate-180" aria-hidden="true" />
    <div class="wrap grid gap-10 py-12 md:grid-cols-2 md:py-16 lg:grid-cols-[1.3fr_1fr_1fr]">
      <div>
        <RouterLink to="/" class="inline-flex items-center gap-3">
          <img src="/img/logo-ikon.webp" alt="" width="52" height="52" class="size-13 rounded-xl bg-white p-0.5" />
          <span>
            <span class="block font-display text-2xl text-white">LABKONIS</span>
            <span class="block text-sm font-semibold text-emas-400">Sistem Informasi Laboratorium Bahan Konstruksi</span>
          </span>
        </RouterLink>
        <p class="mt-5 max-w-sm text-[0.95rem] text-hijau-100/85">
          UPT Laboratorium Bahan Konstruksi, Badan Layanan Umum Daerah (BLUD) Dinas PUPRPKPP Provinsi Riau.
        </p>
        <ul class="mt-6 flex flex-wrap gap-3">
          <li v-for="a in akreditasi" :key="a.kode" class="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[0.8rem] font-bold text-tinta">
            <img :src="a.logo" alt="" class="h-6 w-auto" />
            {{ a.kode === 'kan' ? `Terakreditasi KAN ${a.nomor}` : 'Laboratorium Lingkungan KLHK' }}
          </li>
        </ul>
      </div>

      <div>
        <h2 class="eyebrow !text-emas-400">Hubungi Kami</h2>
        <ul class="mt-5 space-y-3.5 text-[0.95rem]">
          <li class="flex gap-3"><MapPin :size="18" class="mt-0.5 shrink-0 text-emas-400" /><a :href="kontak.maps" target="_blank" rel="noopener" class="hover:text-white">{{ kontak.alamat }}</a></li>
          <li class="flex gap-3"><Phone :size="18" class="mt-0.5 shrink-0 text-emas-400" /><a :href="kontak.teleponHref" class="hover:text-white">{{ kontak.teleponPanjang }}</a></li>
          <li class="flex gap-3"><Mail :size="18" class="mt-0.5 shrink-0 text-emas-400" /><a :href="`mailto:${kontak.email}`" class="hover:text-white">{{ kontak.email }}</a></li>
          <li class="flex gap-3"><Clock :size="18" class="mt-0.5 shrink-0 text-emas-400" />{{ kontak.jam }}</li>
        </ul>
      </div>

      <div>
        <h2 class="eyebrow !text-emas-400">Layanan</h2>
        <ul class="mt-5 space-y-3 text-[0.95rem]">
          <li v-for="l in daftarLayanan" :key="l.kode"><a href="/#layanan" class="hover:text-white">{{ l.nama }}</a></li>
        </ul>
        <a href="/ajukan" class="btn btn-emas mt-7">Ajukan Pengujian <ArrowRight :size="18" /></a>
      </div>
    </div>
    <div class="border-t border-white/10">
      <p class="wrap pb-24 pt-5 text-[0.8rem] text-hijau-100/65 sm:pb-5 md:pr-44">
        © 2026 UPT Laboratorium Bahan Konstruksi (LABKONIS) Dinas PUPRPKPP Provinsi Riau · {{ kontak.alamat }} ·
        <a href="/privasi" class="underline-offset-2 hover:text-white hover:underline">Kebijakan Privasi</a>
      </p>
    </div>
  </footer>
</template>
