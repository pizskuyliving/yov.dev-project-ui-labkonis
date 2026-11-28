<template>
  <!-- Ringkasan alur pelayanan untuk Beranda (rincian tiap tahap ada di /panduan/alur).
       Panel atas = tahap pemohon, panel bawah = tahap petugas, rel berpanah di tengah.
       Dibaca kiri ke kanan, atas lalu bawah: 1–4, Jalur A atau B (satu kolom), 5–9. Di bawah xl: daftar tegak. -->
  <div>
    <h2 class="text-center font-melayu text-2xl text-hijau-950 md:text-3xl">Alur Pelayanan Laboratorium</h2>

    <!-- ============ Layar lebar ============ -->
    <div class="alur-papan mt-8 hidden xl:grid" :style="{ '--kolom': KOLOM }">
      <div class="col-span-full row-start-1 rounded-t-2xl bg-[#f1f3ef]" aria-hidden="true"></div>
      <div class="col-span-full row-start-3 rounded-b-2xl bg-[#f1f3ef]" aria-hidden="true"></div>

      <div class="col-span-full row-start-2 flex items-center justify-between bg-[#e6e9e4] px-3" aria-hidden="true">
        <ChevronRight v-for="n in 36" :key="n" :size="11" :stroke-width="3" :class="n % 2 ? 'text-hijau-800' : 'text-emas-500'" />
      </div>

      <span
        v-for="k in KOLOM"
        :key="`s${k}`"
        class="alur-cincin relative z-10 row-start-2 grid size-7 place-items-center self-center justify-self-center rounded-full border-4 bg-white"
        :class="cincin(k)"
        :style="{ gridColumn: k }"
        aria-hidden="true"
      ></span>

      <article
        v-for="(t, i) in tahap"
        :key="t.kode"
        class="alur-item relative z-10 flex flex-col items-center px-2 text-center"
        :class="t.oleh === 'pemohon' ? 'row-start-1 justify-end pb-6 pt-5' : 'row-start-3 pb-5 pt-6'"
        :style="{ gridColumn: t.kolom, '--i': i }"
      >
        <span
          class="absolute left-1/2 h-4 w-px -translate-x-1/2 bg-[#c9cfc6]"
          :class="t.oleh === 'pemohon' ? 'bottom-0' : 'top-0'"
          aria-hidden="true"
        ></span>
        <span
          class="grid size-9 place-items-center rounded-full text-white"
          :class="t.oleh === 'pemohon' ? 'order-1 bg-emas-500' : 'bg-hijau-800'"
        >
          <component :is="t.ikon" :size="17" />
        </span>
        <p class="text-[0.8rem] font-bold leading-snug text-hijau-950" :class="t.oleh === 'pemohon' ? 'mb-2' : 'mt-2'">
          <span v-if="t.jalur" class="block text-[0.65rem] font-extrabold uppercase tracking-wider text-merah-700">Jalur {{ t.kode }}</span>
          <span v-else class="text-tinta-muted">{{ t.kode }}. </span>{{ t.judul }}
        </p>
      </article>

      <!-- "atau" pada kolom percabangan -->
      <span
        class="relative z-20 row-start-2 self-center justify-self-center rounded-full bg-merah-700 px-1.5 text-[0.6rem] font-extrabold leading-4 text-white"
        :style="{ gridColumn: KOLOM_JALUR }"
      >atau</span>
    </div>

    <ul class="mt-3 hidden w-fit gap-4 text-[0.72rem] font-bold text-tinta-soft xl:ml-auto xl:flex">
      <li class="flex items-center gap-1.5"><span class="size-2 rounded-full bg-emas-500"></span> Pemohon</li>
      <li class="flex items-center gap-1.5"><span class="size-2 rounded-full bg-hijau-800"></span> Petugas Layanan</li>
    </ul>

    <!-- ============ Ponsel & tablet ============ -->
    <ol class="relative mx-auto mt-6 max-w-md space-y-3 xl:hidden">
      <li class="absolute bottom-3 left-[15px] top-3 w-0.5 bg-[#e3e7e1]" aria-hidden="true"></li>
      <li v-for="(t, i) in tahap" :key="t.kode" class="alur-item relative flex items-center gap-3" :style="{ '--i': i }">
        <span
          class="relative z-10 grid size-8 shrink-0 place-items-center rounded-full text-white ring-4 ring-gading"
          :class="t.oleh === 'pemohon' ? 'bg-emas-500' : 'bg-hijau-800'"
        >
          <component :is="t.ikon" :size="15" />
        </span>
        <p class="min-w-0 text-[0.92rem] font-bold leading-snug text-hijau-950">
          <span v-if="t.kode === 'B'" class="mr-1.5 font-melayu font-normal text-merah-700">atau</span>
          <span v-if="t.jalur" class="mr-1 text-merah-700">Jalur {{ t.kode }}:</span>
          <span v-else class="text-tinta-muted">{{ t.kode }}. </span>{{ t.judul }}
        </p>
      </li>
      <li class="flex flex-wrap gap-4 pl-11 pt-1 text-xs font-bold text-tinta-soft">
        <span class="flex items-center gap-1.5"><span class="size-2 rounded-full bg-emas-500"></span> Pemohon</span>
        <span class="flex items-center gap-1.5"><span class="size-2 rounded-full bg-hijau-800"></span> Petugas Layanan</span>
      </li>
    </ol>
  </div>
</template>

<script setup>
import {
  ChevronRight, ClipboardCheck, CreditCard, FileCheck, FilePen, FileText, FlaskConical,
  PackageCheck, Send, Star, TestTubeDiagonal, Truck,
} from '@lucide/vue';

// Judul tahap sama dengan infografis klien. kolom = posisi di rel; Jalur A dan B berbagi satu kolom.
const tahap = [
  { kode: '1', kolom: 1, oleh: 'pemohon', ikon: FileText, judul: 'Pengajuan Permohonan' },
  { kode: '2', kolom: 1, oleh: 'petugas', ikon: ClipboardCheck, judul: 'Kaji Ulang Permintaan' },
  { kode: '3', kolom: 2, oleh: 'pemohon', ikon: FileCheck, judul: 'Persetujuan Layanan' },
  { kode: '4', kolom: 3, oleh: 'pemohon', ikon: CreditCard, judul: 'Pembayaran' },
  { kode: 'A', kolom: 4, jalur: true, oleh: 'petugas', ikon: Truck, judul: 'Pengambilan Sampel oleh Laboratorium' },
  { kode: 'B', kolom: 4, jalur: true, oleh: 'pemohon', ikon: TestTubeDiagonal, judul: 'Penyerahan Sampel oleh Pemohon' },
  { kode: '5', kolom: 5, oleh: 'petugas', ikon: PackageCheck, judul: 'Penerimaan Sampel' },
  { kode: '6', kolom: 6, oleh: 'petugas', ikon: FlaskConical, judul: 'Pengujian Laboratorium' },
  { kode: '7', kolom: 7, oleh: 'petugas', ikon: FilePen, judul: 'Pembuatan dan Pengesahan LHU' },
  { kode: '8', kolom: 8, oleh: 'petugas', ikon: Send, judul: 'Penyerahan Laporan Hasil Uji' },
  { kode: '9', kolom: 9, oleh: 'pemohon', ikon: Star, judul: 'Survei Kepuasan Pelanggan' },
];

const KOLOM = 9;
const KOLOM_JALUR = 4;

// Cincin: kuning bila kolom punya tahap pemohon, hijau bila tahap petugas, belah dua bila keduanya.
const cincin = (k) => {
  const di = tahap.filter((t) => t.kolom === k).map((t) => t.oleh);
  if (di.includes('pemohon') && di.includes('petugas')) return 'alur-cincin--dua';
  return di.includes('pemohon') ? 'border-emas-500' : 'border-hijau-800';
};
</script>

<style>
.alur-papan {
  grid-template-columns: repeat(var(--kolom), minmax(0, 1fr));
  grid-template-rows: auto 2.5rem auto;
}

/* Cincin belah dua: atas kuning (pemohon), bawah hijau (petugas) */
.alur-cincin--dua {
  border-color: var(--color-emas-500) var(--color-emas-500) var(--color-hijau-800) var(--color-hijau-800);
  transform: rotate(-45deg);
}

/* Tanpa cahaya buram di belakang bagian alur */
.alur-polos::before {
  display: none;
}

/* Muncul berurutan saat bagian alur masuk layar (kelas is-visible dipasang Landing) */
.alur-item {
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s ease, transform 0.4s ease;
  transition-delay: calc(var(--i) * 50ms);
}

.is-visible .alur-item {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .alur-item {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
