<template>
  <GuestLayout>
    <KepalaHalaman :remah="[{ label: 'Informasi' }, { label: 'Peraturan' }]" judul="Peraturan & Regulasi">
      <p>
        Dasar hukum tarif dan penyelenggaraan layanan UPT Laboratorium Bahan Konstruksi. Dokumen peraturan dipisahkan
        dari sertifikat akreditasi dan registrasi.
      </p>
      <template #bawah>
        <nav class="mt-8 inline-flex flex-wrap gap-1 rounded-full border border-garis bg-white p-1" aria-label="Jenis dokumen">
          <span aria-current="page" class="rounded-full bg-hijau-900 px-4 py-2 text-sm font-bold text-white">Peraturan</span>
          <Link href="/profil#akreditasi" class="rounded-full px-4 py-2 text-sm font-bold text-tinta-soft hover:bg-gading hover:text-hijau-900">Sertifikat &amp; Registrasi</Link>
        </nav>
      </template>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap">
        <ul v-if="daftar.length" class="grid gap-5 lg:grid-cols-2">
          <li v-for="d in daftar" :key="d.id" class="relative flex flex-col overflow-hidden rounded-[24px] border border-garis bg-white p-6 sm:p-7">
            <span class="motif-pucuk pointer-events-none absolute -bottom-10 -right-10 size-32 opacity-50" aria-hidden="true"></span>
            <div class="relative flex items-start gap-4">
              <span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-hijau-900 text-emas-400"><Scale :size="22" /></span>
              <div class="min-w-0">
                <p class="text-xs font-bold uppercase tracking-wider text-emas-700">{{ label(d) }}</p>
                <h2 class="mt-1 break-words text-lg font-extrabold leading-snug text-hijau-950">{{ d.judul }}</h2>
                <p v-if="d.tentang" class="mt-2 text-[0.95rem] text-tinta-soft">{{ d.tentang }}</p>
              </div>
            </div>
            <div class="relative mt-6 flex flex-wrap gap-3 border-t border-garis pt-5">
              <template v-if="d.ada_berkas">
                <a :href="d.url" target="_blank" rel="noopener" class="btn btn-hijau"><Eye :size="18" /> Lihat PDF</a>
                <a :href="d.unduh_url" class="btn btn-garis"><Download :size="18" /> Unduh</a>
              </template>
              <p v-else class="text-sm text-tinta-muted">Berkas belum tersedia.</p>
            </div>
          </li>
        </ul>
        <p v-else class="rounded-[24px] border border-dashed border-garis bg-white p-10 text-center text-tinta-soft">
          Belum ada peraturan yang dipublikasikan.
        </p>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import { Link } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { Download, Eye, Scale } from '@lucide/vue';

defineProps({
  daftar: { type: Array, default: () => [] },
});

const label = (d) => [d.nomor, d.tahun].filter(Boolean).join(' · ') || 'Dokumen Peraturan';
</script>
