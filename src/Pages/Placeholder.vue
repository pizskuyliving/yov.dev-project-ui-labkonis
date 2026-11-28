<template>
  <div class="portal-labkonis min-h-screen bg-gading px-6 py-24">
    <div class="mx-auto max-w-2xl rounded-[24px] border border-garis bg-white p-8 shadow-lembut">
      <p class="eyebrow">Handoff Preview</p>
      <h1 class="judul-2 mt-2 text-hijau-950">Halaman ini tidak termasuk paket</h1>
      <p class="lead mt-3">
        Halaman
        <code class="rounded bg-gading px-1.5 py-0.5 font-mono text-[0.95em] text-hijau-900">{{ target }}</code>
        membutuhkan login atau sistem permohonan, jadi tidak disertakan di paket tampilan publik ini.
      </p>
      <a href="/" class="btn btn-hijau mt-6">Kembali ke Beranda</a>
    </div>
  </div>
</template>

<script setup>
defineProps({
  target: {type: String, default: '/'},
});
</script>
