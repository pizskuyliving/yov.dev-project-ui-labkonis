<template>
  <transition
    enter-active-class="transition ease-out duration-200"
    enter-from-class="translate-y-2 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition ease-in duration-150"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-2 opacity-0"
  >
    <div
      v-if="pesan"
      class="fixed right-4 top-4 z-[100] w-[min(26rem,calc(100vw-2rem))] rounded-2xl border-2 bg-white p-4 shadow-angkat"
      :class="warna.bingkai"
      role="alert"
      aria-live="assertive"
    >
      <div class="flex items-start gap-3">
        <span class="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full" :class="warna.ikon">
          <component :is="warna.gambar" :size="17" />
        </span>

        <div class="min-w-0 flex-1">
          <p class="text-[0.9375rem] font-bold" :class="warna.judul">{{ pesan.judul }}</p>
          <p class="mt-0.5 text-[0.9rem] leading-relaxed text-tinta-soft">{{ pesan.pesan }}</p>

          <a
            v-if="pesan.aksi"
            :href="pesan.aksi.href"
            class="mt-2 inline-flex items-center gap-1 text-[0.9rem] font-bold text-hijau-800 hover:underline"
          >
            {{ pesan.aksi.label }}
          </a>
        </div>

        <button
          type="button"
          class="shrink-0 rounded-md p-1 text-tinta-muted transition-colors hover:bg-gading hover:text-tinta"
          aria-label="Tutup pemberitahuan"
          @click="tutup"
        >
          <X :size="15" />
        </button>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { CircleAlert, Info, ShieldAlert, WifiOff, X } from '@lucide/vue';

const pesan = ref(null);
let timer = null;

const WARNA = {
  error: {
    bingkai: 'border-merah-600/40',
    ikon: 'bg-merah-100 text-merah-700',
    judul: 'text-merah-800',
    gambar: CircleAlert,
  },
  warning: {
    bingkai: 'border-emas-500',
    ikon: 'bg-emas-100 text-emas-700',
    judul: 'text-hijau-950',
    gambar: ShieldAlert,
  },
  info: {
    bingkai: 'border-hijau-200',
    ikon: 'bg-hijau-50 text-hijau-700',
    judul: 'text-hijau-950',
    gambar: Info,
  },
  offline: {
    bingkai: 'border-garis',
    ikon: 'bg-gading text-tinta-soft',
    judul: 'text-tinta',
    gambar: WifiOff,
  },
};

const warna = computed(() => WARNA[pesan.value?.jenis] ?? WARNA.warning);

const tampil = (event) => {
  const detail = event.detail ?? {};

  pesan.value = {
    jenis: detail.jenis ?? 'warning',
    judul: detail.judul ?? 'Perlu perhatian',
    pesan: detail.pesan ?? 'Ada kendala yang perlu diperiksa.',
    aksi: detail.aksi ?? null,
  };

  if (timer) {
    window.clearTimeout(timer);
  }

  // Cukup lama untuk dibaca, tetapi tidak menutupi layar terus-menerus.
  timer = window.setTimeout(tutup, detail.tetap ? 15000 : 9000);
};

const tutup = () => {
  pesan.value = null;

  if (timer) {
    window.clearTimeout(timer);
    timer = null;
  }
};

onMounted(() => window.addEventListener('labkonis:alert', tampil));
onUnmounted(() => {
  window.removeEventListener('labkonis:alert', tampil);
  if (timer) window.clearTimeout(timer);
});
</script>
