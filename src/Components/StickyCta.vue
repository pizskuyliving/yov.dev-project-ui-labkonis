<template>
  <!-- Bar aksi di ponsel. Tombol menu tetap di header; bar ini untuk dua aksi utama. -->
  <div class="fixed inset-x-0 bottom-0 z-40 border-t border-garis bg-white/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_rgb(6_61_26/0.12)] backdrop-blur-md lg:hidden print:hidden">
    <div class="mx-auto flex max-w-lg items-center gap-2">
      <Link
        href="/ajukan"
        data-cta="sticky_ajukan"
        class="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-emas-500 px-3 py-2.5 text-[0.9rem] font-bold text-hijau-950 active:scale-[0.98]"
      >
        <LockKeyhole :size="17" />
        Ajukan Pengujian
      </Link>
      <a
        href="https://wa.me/628117672244?text=Selamat%20pagi%2C%20saya%20ingin%20bertanya%20tentang%20layanan%20LABKONIS."
        target="_blank"
        rel="noopener noreferrer"
        data-cta="sticky_whatsapp"
        class="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border-2 border-hijau-900/15 bg-white px-4 py-2.5 text-[0.9rem] font-bold text-hijau-900 active:scale-[0.98]"
      >
        <MessageCircle :size="17" />
        WhatsApp
      </a>
    </div>
  </div>
</template>

<script setup>
import { Link } from '@inertiajs/vue3';
import { LockKeyhole, MessageCircle } from '@lucide/vue';
</script>
