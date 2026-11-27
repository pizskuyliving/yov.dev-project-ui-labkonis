<script setup>
import { ref, computed, watch } from 'vue'
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-vue-next'
import { galeriBeranda as galeri } from '@/data/site'

const aktif = ref(0)
const item = computed(() => galeri[aktif.value])
// tiga kartu yang tampil di samping foto utama, dimulai dari foto aktif
const kartu = computed(() => [0, 1, 2].map((d) => (aktif.value + d) % galeri.length))
const geser = (d) => (aktif.value = (aktif.value + d + galeri.length) % galeri.length)
const dua = (n) => String(n).padStart(2, '0')

// kartu berputar mengikuti foto aktif; di ponsel geser kembali ke awal daftar
const daftar = ref(null)
watch(aktif, () => daftar.value?.scrollTo({ left: 0, behavior: 'smooth' }))
</script>

<template>
  <div class="grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_1fr]">
    <figure class="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[24px] bg-hijau-950 lg:aspect-auto lg:min-h-[400px]">
      <Transition name="fade" mode="out-in">
        <img :key="aktif" :src="item.src" :alt="item.judul" width="1280" height="720" class="absolute inset-0 size-full object-cover" />
      </Transition>
      <div class="absolute inset-0 bg-gradient-to-t from-hijau-950/90 via-hijau-950/10 to-transparent" />
      <figcaption class="absolute inset-x-0 bottom-0 p-5 md:p-7">
        <p class="eyebrow !text-emas-400">Dokumentasi Laboratorium</p>
        <p class="mt-1 font-display text-2xl text-white md:text-3xl">{{ item.judul }}</p>
        <p class="mt-1 text-sm text-hijau-100/85">{{ item.ket }}</p>
      </figcaption>
    </figure>

    <div class="flex min-w-0 flex-col">
      <ul ref="daftar" class="-mx-1 flex grow snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0" aria-label="Pilih foto">
        <li v-for="(idx, n) in kartu" :key="idx" class="w-[168px] shrink-0 snap-start sm:w-[190px] lg:w-auto">
          <button
            type="button"
            class="flex h-full w-full flex-col rounded-[20px] border p-3 text-left transition-colors sm:p-4"
            :class="n === 0 ? 'border-hijau-800 bg-hijau-800 text-white' : 'border-garis bg-white hover:border-hijau-700'"
            :aria-current="n === 0"
            @click="aktif = idx"
          >
            <span class="eyebrow !text-[0.62rem] !tracking-[0.1em]" :class="n === 0 ? '!text-emas-400' : ''">{{ n === 0 ? 'Sedang ditampilkan' : 'Dokumentasi' }}</span>
            <span class="mt-2 text-[0.95rem] font-extrabold leading-snug" :class="n === 0 ? 'text-white' : 'text-hijau-950'">{{ galeri[idx].judul }}</span>
            <span class="mt-2 hidden grow text-sm sm:block" :class="n === 0 ? 'text-hijau-100/85' : 'text-tinta-muted'">{{ galeri[idx].ket }}</span>
            <span class="mt-4 flex items-center justify-between text-[0.65rem] font-bold uppercase tracking-[0.1em]" :class="n === 0 ? 'text-hijau-100' : 'text-tinta-muted'">
              <span class="hidden sm:inline">{{ n === 0 ? 'Foto utama' : 'Tampilkan' }}</span>
              <span class="grid size-7 place-items-center rounded-full border" :class="n === 0 ? 'border-white/40' : 'border-garis'"><ArrowUpRight :size="14" /></span>
            </span>
          </button>
        </li>
      </ul>
      <div class="mt-4 flex items-center justify-between">
        <p class="flex items-center gap-3 text-sm text-tinta-muted">
          <span class="font-bold text-hijau-900">{{ dua(aktif + 1) }}</span>
          <span class="h-px w-8 bg-garis" aria-hidden="true" />
          <span>{{ dua(galeri.length) }}</span>
          <span class="hidden sm:inline">· Geser foto untuk melihat lainnya</span>
        </p>
        <div class="flex gap-2">
          <button type="button" class="grid size-11 place-items-center rounded-full border-2 border-hijau-900/15 hover:border-hijau-900/40" aria-label="Foto sebelumnya" @click="geser(-1)"><ChevronLeft :size="20" /></button>
          <button type="button" class="grid size-11 place-items-center rounded-full border-2 border-hijau-900/15 hover:border-hijau-900/40" aria-label="Foto berikutnya" @click="geser(1)"><ChevronRight :size="20" /></button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
