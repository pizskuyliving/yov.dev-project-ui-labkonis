<template>
  <!-- Kepala halaman publik: remah roti, eyebrow, judul, isi (slot), aksi (slot). -->
  <section class="relative overflow-hidden bg-gading">
    <img src="/images/portal/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -right-10 -top-8 hidden w-56 opacity-70 md:block" />
    <div class="wrap relative pb-12 pt-10 lg:pb-16 lg:pt-12">
      <nav v-if="remah.length" aria-label="Remah halaman">
        <ol class="flex flex-wrap items-center gap-1.5 text-sm text-tinta-muted">
          <li><Link href="/" class="hover:underline">Beranda</Link></li>
          <li v-for="(r, i) in remah" :key="r.label" class="flex items-center gap-1.5">
            <ChevronRight :size="14" aria-hidden="true" />
            <span v-if="i === remah.length - 1" aria-current="page" class="font-semibold text-hijau-900">{{ r.label }}</span>
            <Link v-else-if="r.href" :href="r.href" class="hover:underline">{{ r.label }}</Link>
            <span v-else>{{ r.label }}</span>
          </li>
        </ol>
      </nav>

      <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end" :class="remah.length ? 'mt-6' : ''">
        <div class="min-w-0 max-w-2xl">
          <p v-if="eyebrow" class="eyebrow mb-3">{{ eyebrow }}</p>
          <h1 class="judul-1 break-words text-hijau-950">{{ judul }}</h1>
          <div class="mt-5 space-y-3 text-[1.05rem] leading-relaxed text-tinta-soft">
            <slot />
          </div>
        </div>
        <div v-if="$slots.aksi" class="flex shrink-0 flex-wrap gap-3">
          <slot name="aksi" />
        </div>
      </div>
      <slot name="bawah" />
    </div>
    <div class="pita-songket-tipis absolute inset-x-0 bottom-0 bg-hijau-900" aria-hidden="true"></div>
  </section>
</template>

<script setup>
import { Link } from '@inertiajs/vue3';
import { ChevronRight } from '@lucide/vue';

defineProps({
  remah: { type: Array, default: () => [] },
  eyebrow: { type: String, default: '' },
  judul: { type: String, required: true },
});
</script>
