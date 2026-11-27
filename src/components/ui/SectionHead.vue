<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lead: { type: String, default: '' },
  center: { type: Boolean, default: false },
  dark: { type: Boolean, default: false },
  as: { type: String, default: 'h2' },
})
</script>

<template>
  <div :class="center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
    <p v-if="eyebrow" class="eyebrow mb-3" :class="dark ? '!text-emas-400' : ''">{{ eyebrow }}</p>
    <component :is="as" class="judul-2" :class="dark ? 'text-white' : 'text-hijau-950'">{{ title }}</component>
    <div class="pita-songket-tipis mt-4 w-24" :class="center ? 'mx-auto' : ''" aria-hidden="true" />
    <p v-if="lead" class="lead mt-4" :class="dark ? '!text-hijau-100/85' : ''">{{ lead }}</p>
    <slot />
  </div>
</template>
