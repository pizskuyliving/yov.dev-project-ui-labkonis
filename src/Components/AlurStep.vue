<template>
  <article class="flex flex-col rounded-[20px] border border-garis bg-white p-4 break-inside-avoid sm:p-5">
    <div class="flex items-start justify-between gap-2">
      <span class="grid size-8 shrink-0 place-items-center rounded-full bg-emas-500 text-[0.8rem] font-extrabold text-hijau-950">
        {{ number }}
      </span>
      <span class="grid size-9 shrink-0 place-items-center rounded-xl bg-hijau-50 text-hijau-700">
        <component :is="icon" :size="19" />
      </span>
    </div>

    <h3 class="mt-3 text-[0.95rem] font-extrabold leading-snug text-hijau-950">
      {{ title }}
    </h3>
    <div class="mt-2 text-[0.85rem] leading-relaxed text-tinta-soft">
      <slot />
    </div>
  </article>
</template>

<script setup>
defineProps({
  number: { type: Number, required: true },
  title: { type: String, required: true },
  icon: { type: [Object, Function], required: true },
  last: { type: Boolean, default: false },
});
</script>
