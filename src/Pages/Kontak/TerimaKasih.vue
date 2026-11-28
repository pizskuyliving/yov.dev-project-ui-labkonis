<template>
  <GuestLayout>
    <section class="relative overflow-hidden bg-gading">
      <div class="motif-anyaman pointer-events-none absolute inset-0 opacity-60" aria-hidden="true"></div>
      <div class="wrap relative py-16 lg:py-24">
        <div class="relative mx-auto max-w-2xl overflow-hidden rounded-[24px] border border-garis bg-white p-6 text-center shadow-angkat sm:p-10">
          <span class="motif-pucuk pointer-events-none absolute -bottom-10 -right-10 size-36 opacity-50" aria-hidden="true"></span>
          <span class="relative mx-auto grid size-16 place-items-center rounded-full bg-hijau-800 text-white ring-4 ring-emas-500/60">
            <CircleCheck :size="32" />
          </span>
          <p class="eyebrow relative mt-6">Pesan diterima</p>
          <h1 class="judul-2 relative mt-2 text-hijau-950">Terima kasih sudah menghubungi kami.</h1>
          <div class="pita-songket-tipis relative mx-auto mt-4 w-24" aria-hidden="true"></div>
          <p class="lead relative mt-4">
            Pesan Anda sudah masuk ke antrean layanan. Petugas akan menindaklanjuti pada hari kerja
            melalui email atau nomor yang Anda berikan.
          </p>

          <div v-if="reference" class="relative mx-auto mt-6 inline-block rounded-2xl border-2 border-dashed border-emas-500 bg-emas-100/50 px-6 py-3">
            <p class="text-xs font-bold uppercase tracking-wider text-tinta-muted">Nomor referensi</p>
            <p class="mt-1 break-all font-mono text-lg font-bold text-hijau-950">{{ reference }}</p>
          </div>

          <div class="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" class="btn btn-hijau"><House :size="18" /> Kembali ke beranda</Link>
            <a
              href="https://wa.me/628117672244?text=Halo%2C%20saya%20sudah%20mengirim%20pesan%20melalui%20formulir%20kontak%20LABKONIS."
              target="_blank"
              rel="noopener"
              class="btn btn-garis"
            >
              <MessageCircle :size="18" /> Tanya lewat WhatsApp
            </a>
          </div>

          <p class="relative mt-8 text-sm text-tinta-soft">
            Butuh melihat status permohonan? Gunakan
            <Link href="/akses" class="font-bold text-hijau-800 underline underline-offset-2">nomor + kode akses</Link>.
          </p>
        </div>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import { Link } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import { CircleCheck, House, MessageCircle } from '@lucide/vue';

defineProps({
  reference: { type: String, default: '' },
});
</script>
