<script setup>
import { MessageCircle } from 'lucide-vue-next'
</script>

<template>
  <a
    href="https://wa.me/628117672244"
    target="_blank"
    rel="noopener"
    class="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-hijau-900 p-3.5 text-sm font-bold text-white shadow-angkat ring-2 ring-emas-500 hover:bg-hijau-800 sm:bottom-5 sm:right-5 sm:py-3 sm:pl-4 sm:pr-5"
    aria-label="Konsultasi lewat WhatsApp"
  >
    <MessageCircle :size="22" /> <span class="hidden sm:inline">Konsultasi</span>
  </a>
</template>
