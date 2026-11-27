<script setup>
import { ChevronRight } from 'lucide-vue-next'
defineProps({
  title: { type: String, required: true },
  lead: { type: String, default: '' },
  crumbs: { type: Array, default: () => [] }, // [{ label, to? }]
})
</script>

<template>
  <section class="relative overflow-hidden bg-gading">
    <img src="/img/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -right-10 -top-8 hidden w-60 opacity-70 md:block" />
    <div class="wrap relative pb-14 pt-12 lg:pb-16 lg:pt-14">
      <nav aria-label="Breadcrumb">
        <ol class="flex flex-wrap items-center gap-1.5 text-sm text-tinta-muted">
          <li class="flex items-center gap-1.5"><RouterLink to="/" class="hover:text-hijau-800">Beranda</RouterLink></li>
          <li v-for="(c, i) in crumbs" :key="c.label" class="flex items-center gap-1.5">
            <ChevronRight :size="14" aria-hidden="true" />
            <RouterLink v-if="c.to && i < crumbs.length - 1" :to="c.to" class="hover:text-hijau-800">{{ c.label }}</RouterLink>
            <span v-else :aria-current="i === crumbs.length - 1 ? 'page' : undefined" class="font-semibold text-hijau-900">{{ c.label }}</span>
          </li>
        </ol>
      </nav>
      <div class="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div class="max-w-2xl">
          <h1 class="judul-1 text-hijau-950">{{ title }}</h1>
          <p v-if="lead" class="lead mt-5">{{ lead }}</p>
        </div>
        <div class="flex shrink-0 flex-wrap gap-3"><slot name="actions" /></div>
      </div>
      <slot />
    </div>
    <div class="pita-songket-tipis absolute inset-x-0 bottom-0 bg-hijau-900" aria-hidden="true" />
  </section>
</template>
