<template>
  <GuestLayout>
    <KepalaHalaman eyebrow="Aplikasi Android" judul="Unduh LABKONIS Mobile">
      <p>Aplikasi untuk menyetujui tagihan, menandatangani dokumen, dan memantau pengajuan langsung dari HP.</p>
      <template #bawah>
        <div v-if="terbaru" class="mt-8 flex flex-col gap-4 rounded-[24px] border-2 border-emas-500 bg-white p-5 shadow-lembut sm:flex-row sm:items-center sm:p-6">
          <span class="grid size-14 shrink-0 place-items-center rounded-2xl bg-hijau-900 text-emas-400"><Smartphone :size="28" /></span>
          <div class="min-w-0 grow">
            <p class="font-extrabold text-hijau-950">Versi {{ terbaru.versi }}</p>
            <p class="text-sm text-tinta-soft">{{ terbaru.ukuran_teks }} · {{ tanggal(terbaru.waktu) }}</p>
          </div>
          <a :href="`${tautanTetap || '/unduhan/silabakon.apk'}?unduh=1`" class="btn btn-hijau shrink-0"><Download :size="18" /> Unduh Versi Terbaru</a>
        </div>
        <p v-else class="mt-8 rounded-[24px] border border-dashed border-garis bg-white p-6 text-tinta-soft">Belum ada berkas APK yang diunggah.</p>
      </template>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 class="judul-2 text-hijau-950">Cara Memasang</h2>
          <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true"></div>
          <ol class="mt-6 space-y-4">
            <li v-for="(l, i) in langkah" :key="l.judul" class="flex gap-4 rounded-[24px] border border-garis bg-white p-5">
              <span class="grid size-10 shrink-0 place-items-center rounded-full bg-emas-500 font-extrabold text-hijau-950">{{ i + 1 }}</span>
              <div class="min-w-0">
                <h3 class="font-extrabold text-hijau-950">{{ l.judul }}</h3>
                <p class="mt-1 text-[0.95rem] text-tinta-soft">{{ l.teks }}</p>
              </div>
            </li>
          </ol>

          <div class="anyaman relative mt-6 overflow-hidden rounded-[24px] bg-hijau-900 p-6 text-white">
            <h3 class="flex items-center gap-2 font-melayu text-xl"><Link2 :size="20" class="text-emas-400" /> Tautan tetap untuk dibagikan</h3>
            <p class="mt-3 break-all rounded-xl bg-white/10 px-4 py-3 font-mono text-sm text-emas-100">{{ tautanTetap }}</p>
            <p class="mt-3 text-[0.95rem] text-hijau-100/85">
              Tautan ini selalu mengarah ke versi terbaru, jadi aman dibagikan ke petugas tanpa perlu diperbarui setiap ada rilis baru.
            </p>
          </div>
        </div>

        <div>
          <h2 class="judul-2 text-hijau-950">Riwayat Versi</h2>
          <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true"></div>
          <ul v-if="daftar.length" class="mt-6 divide-y divide-garis overflow-hidden rounded-[24px] border border-garis bg-white">
            <li v-for="(d, i) in daftar" :key="d.nama" class="flex flex-wrap items-center gap-3 p-5">
              <div class="min-w-0 grow">
                <p class="flex flex-wrap items-center gap-2 font-extrabold text-hijau-950">
                  Versi {{ d.versi }}
                  <span v-if="i === 0" class="rounded-full bg-emas-500 px-2.5 py-0.5 text-xs font-extrabold text-hijau-950">terbaru</span>
                </p>
                <p class="truncate font-mono text-xs text-tinta-muted" :title="d.nama">{{ d.nama }}</p>
                <p class="text-sm text-tinta-soft">{{ d.ukuran_teks }} · {{ tanggal(d.waktu) }}</p>
              </div>
              <a :href="`/unduhan/versi/${encodeURIComponent(d.nama)}?unduh=1`" class="btn btn-garis shrink-0"><Download :size="18" /> Unduh</a>
            </li>
          </ul>
          <p v-else class="mt-6 rounded-[24px] border border-dashed border-garis bg-white p-6 text-tinta-soft">Belum ada berkas.</p>
        </div>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { Download, Link2, Smartphone } from '@lucide/vue';

defineProps({
  terbaru: { type: Object, default: null },
  daftar: { type: Array, default: () => [] },
  tautanTetap: { type: String, default: '' },
});

const formatTanggal = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' });
const tanggal = (detik) => (detik ? formatTanggal.format(new Date(detik * 1000)) : '-');

const langkah = [
  { judul: 'Unduh berkas APK', teks: 'Buka halaman ini dari browser HP, lalu ketuk tombol unduh.' },
  { judul: 'Izinkan pemasangan', teks: 'Kalau muncul "File berbahaya diblokir", pilih Tetap unduh. Saat diminta, aktifkan izin "Instal aplikasi tidak dikenal" untuk browser tersebut.' },
  { judul: 'Pasang aplikasi', teks: 'Buka berkas yang sudah terunduh, lalu ketuk Instal.' },
  { judul: 'Masuk dan atur alamat server', teks: 'Di halaman login, ketuk "Alamat server" bila perlu, lalu masuk memakai akun yang diberikan administrator.' },
];
</script>
