<template>
  <span ref="root" class="tabular-nums">{{ display }}</span>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';

const props = defineProps({
  value: { type: Number, required: true },
  duration: { type: Number, default: 1500 },
  prefix: { type: String, default: '' },
  suffix: { type: String, default: '' },
  separator: { type: Boolean, default: true },
});

const root = ref(null);
const current = ref(0);

let observer = null;
let frame = null;

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const format = (number) =>
  props.separator ? new Intl.NumberFormat('id-ID').format(number) : String(number);

const display = computed(() => `${props.prefix}${format(current.value)}${props.suffix}`);

const run = () => {
  if (reducedMotion() || props.duration <= 0) {
    current.value = props.value;
    return;
  }

  const startedAt = performance.now();
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const tick = (now) => {
    const progress = Math.min(1, (now - startedAt) / props.duration);
    current.value = Math.round(props.value * easeOutCubic(progress));

    if (progress < 1) frame = requestAnimationFrame(tick);
    else current.value = props.value;
  };

  frame = requestAnimationFrame(tick);
};

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') {
    current.value = props.value;
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0]?.isIntersecting) return;
      observer.disconnect();
      observer = null;
      run();
    },
    { threshold: 0.35 }
  );

  observer.observe(root.value);
});

onUnmounted(() => {
  observer?.disconnect();
  if (frame) cancelAnimationFrame(frame);
});
</script>
