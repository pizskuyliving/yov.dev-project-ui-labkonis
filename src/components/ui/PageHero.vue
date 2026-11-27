<script setup>
import { ChevronRight } from 'lucide-vue-next'
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lead: { type: String, default: '' },
  crumbs: { type: Array, default: () => [] }, // [{ label, to? }]
  dark: { type: Boolean, default: false },
})
</script>

<template>
  <section class="relative overflow-hidden" :class="dark ? 'anyaman bg-hijau-900 text-white' : 'bg-gading'">
    <img src="/img/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -right-10 -top-8 hidden w-56 md:block" :class="dark ? 'opacity-30' : 'opacity-70'" />
    <div class="wrap relative pb-12 pt-10 lg:pb-16 lg:pt-12">
      <nav aria-label="Breadcrumb">
        <ol class="flex flex-wrap items-center gap-1.5 text-sm" :class="dark ? 'text-hijau-100/75' : 'text-tinta-muted'">
          <li class="flex items-center gap-1.5"><RouterLink to="/" class="hover:underline">Beranda</RouterLink></li>
          <li v-for="(c, i) in crumbs" :key="c.label" class="flex items-center gap-1.5">
            <ChevronRight :size="14" aria-hidden="true" />
            <RouterLink v-if="c.to && i < crumbs.length - 1" :to="c.to" class="hover:underline">{{ c.label }}</RouterLink>
            <span v-else :aria-current="i === crumbs.length - 1 ? 'page' : undefined" class="font-semibold" :class="dark ? 'text-white' : 'text-hijau-900'">{{ c.label }}</span>
          </li>
        </ol>
      </nav>
      <div class="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div class="max-w-2xl">
          <p v-if="eyebrow" class="eyebrow mb-3" :class="dark ? '!text-emas-400' : ''">{{ eyebrow }}</p>
          <h1 class="judul-1" :class="dark ? 'text-white' : 'text-hijau-950'">{{ title }}</h1>
          <p v-if="lead" class="mt-5 text-[1.05rem] leading-relaxed" :class="dark ? 'text-hijau-100/85' : 'text-tinta-soft'">{{ lead }}</p>
        </div>
        <div v-if="$slots.actions" class="flex shrink-0 flex-wrap gap-3"><slot name="actions" /></div>
      </div>
      <slot />
    </div>
    <div class="pita-songket-tipis absolute inset-x-0 bottom-0" :class="dark ? 'bg-hijau-950' : 'bg-hijau-900'" aria-hidden="true" />
  </section>
</template>
