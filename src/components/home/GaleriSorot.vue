<script setup>
import { ref, computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { galeri } from '@/data/site'

const aktif = ref(0)
const item = computed(() => galeri[aktif.value])
const geser = (d) => (aktif.value = (aktif.value + d + galeri.length) % galeri.length)
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
    <figure class="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-hijau-950">
      <Transition name="fade" mode="out-in">
        <img :key="item.src" :src="item.src" :alt="item.judul" class="size-full object-cover" />
      </Transition>
      <div class="absolute inset-0 bg-gradient-to-t from-hijau-950/90 via-hijau-950/10 to-transparent" />
      <figcaption class="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <p class="font-display text-2xl text-white md:text-3xl">{{ item.judul }}</p>
        <p class="mt-1 text-hijau-100/85">{{ item.ket }}</p>
      </figcaption>
    </figure>

    <div class="flex flex-col">
      <ol class="grid grow gap-2" aria-label="Pilih foto">
        <li v-for="(g, i) in galeri" :key="g.src">
          <button
            type="button"
            class="flex w-full items-center gap-4 rounded-2xl border p-2 pr-4 text-left transition-colors"
            :class="i === aktif ? 'border-emas-500 bg-emas-100/60' : 'border-garis bg-white hover:border-emas-500/60'"
            :aria-current="i === aktif"
            @click="aktif = i"
          >
            <img :src="g.src" alt="" class="h-14 w-20 shrink-0 rounded-xl object-cover" />
            <span class="font-bold leading-snug" :class="i === aktif ? 'text-hijau-900' : 'text-tinta'">{{ g.judul }}</span>
          </button>
        </li>
      </ol>
      <div class="mt-4 flex items-center justify-between">
        <p class="text-sm text-tinta-muted">Foto {{ aktif + 1 }} dari {{ galeri.length }}</p>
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
