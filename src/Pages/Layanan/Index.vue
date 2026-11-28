<template>
  <GuestLayout>
    <KepalaHalaman :remah="[{ label: 'Layanan' }]" judul="Layanan & Tarif">
      <p>
        Tarif berdasarkan Peraturan Gubernur Riau Nomor 28 Tahun 2024 tentang Tarif Layanan pada Unit Pelaksana
        Teknis Laboratorium Bahan Konstruksi Dinas Pekerjaan Umum, Penataan Ruang, Perumahan, Kawasan Permukiman
        dan Pertanahan.
      </p>
    </KepalaHalaman>

    <section id="tarif" class="seksi scroll-mt-28">
      <div class="wrap">
        <div class="flex flex-col gap-3 rounded-[24px] border border-garis bg-white p-4 shadow-lembut sm:p-5 md:flex-row md:items-center md:justify-between">
          <label class="relative block w-full md:max-w-md">
            <span class="sr-only">Cari produk atau jenis pengujian</span>
            <Search :size="18" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-tinta-muted" aria-hidden="true" />
            <input
              v-model="cari"
              type="search"
              placeholder="Cari produk atau jenis pengujian..."
              class="min-h-12 w-full rounded-xl border-2 border-garis bg-white py-3 pl-11 pr-4 focus:border-hijau-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emas-500"
            />
          </label>
          <p class="text-sm text-tinta-muted">{{ totalTarif }} baris tarif · sesuai Pergub, harga per jenis pengujian</p>
        </div>

        <div v-if="kelompok.length" class="mt-8 space-y-8">
          <article v-for="k in kelompok" :key="k.layanan" class="overflow-hidden rounded-[24px] border border-garis bg-white">
            <header class="anyaman relative flex flex-wrap items-center justify-between gap-2 bg-hijau-900 px-5 py-4 text-white sm:px-6">
              <h2 class="min-w-0 font-melayu text-xl leading-snug">{{ k.layanan }}</h2>
              <span class="rounded-full bg-emas-500 px-3 py-1 text-xs font-extrabold text-hijau-950">{{ k.baris.length }} jenis pengujian</span>
            </header>

            <!-- Tabel desktop -->
            <div class="hidden md:block">
              <table class="w-full table-fixed text-left text-[0.92rem]">
                <thead class="bg-gading text-xs font-bold uppercase tracking-wide text-tinta-soft">
                  <tr>
                    <th scope="col" class="w-14 px-4 py-3">No</th>
                    <th scope="col" class="px-4 py-3">Jenis Layanan</th>
                    <th scope="col" class="px-4 py-3">Produk/Bahan yang Diuji</th>
                    <th scope="col" class="px-4 py-3">Jenis Pengujian</th>
                    <th scope="col" class="px-4 py-3">Satuan Tarif</th>
                    <th scope="col" class="w-36 px-4 py-3 text-right">Harga</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-garis">
                  <tr v-for="(b, i) in tampil(k)" :key="i" class="align-top hover:bg-hijau-50/60">
                    <td class="px-4 py-3 text-tinta-muted">{{ i + 1 }}</td>
                    <td class="break-words px-4 py-3 text-tinta-soft">{{ b.layanan }}</td>
                    <td class="break-words px-4 py-3 text-tinta-soft">{{ b.produk }}</td>
                    <td class="break-words px-4 py-3 font-semibold text-hijau-950">{{ b.jenis_pengujian }}</td>
                    <td class="break-words px-4 py-3 text-tinta-soft">{{ b.satuan }}</td>
                    <td class="whitespace-nowrap px-4 py-3 text-right font-bold text-hijau-800">{{ rupiah(b.tarif) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Kartu ponsel -->
            <ul class="divide-y divide-garis md:hidden">
              <li v-for="(b, i) in tampil(k)" :key="i" class="p-4">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <p class="text-xs text-tinta-muted">{{ b.layanan }}</p>
                    <p class="text-xs font-bold uppercase tracking-wide text-tinta-soft">{{ b.produk }}</p>
                  </div>
                  <p class="shrink-0 font-bold text-hijau-800">{{ rupiah(b.tarif) }}</p>
                </div>
                <p class="mt-1.5 break-words font-semibold text-hijau-950">{{ b.jenis_pengujian }}</p>
                <p class="mt-0.5 text-sm text-tinta-soft">{{ b.satuan }}</p>
              </li>
            </ul>

            <div v-if="!kataKunci && k.baris.length > BATAS" class="border-t border-garis p-4 text-center">
              <button type="button" class="btn btn-garis max-w-full !whitespace-normal text-center" :aria-expanded="terbuka[k.layanan] ? 'true' : 'false'" @click="terbuka[k.layanan] = !terbuka[k.layanan]">
                {{ terbuka[k.layanan] ? 'Ringkas' : `Tampilkan semua ${k.baris.length} jenis pengujian` }}
                <ChevronDown :size="18" :class="terbuka[k.layanan] ? 'rotate-180' : ''" class="transition-transform" />
              </button>
            </div>
          </article>
        </div>

        <p v-else class="mt-8 rounded-[24px] border border-dashed border-garis bg-white p-8 text-center text-tinta-soft">
          Tidak ada layanan yang cocok dengan pencarian Anda.
        </p>
      </div>
    </section>

    <section class="anyaman relative overflow-hidden bg-hijau-900 text-white">
      <div class="motif-melayu pointer-events-none absolute right-0 top-0 hidden h-[260px] w-[360px] opacity-70 md:block" aria-hidden="true"></div>
      <div class="wrap relative flex flex-col items-start justify-between gap-6 py-12 lg:flex-row lg:items-center">
        <div class="max-w-xl">
          <h2 class="judul-2 text-white">Sudah menemukan layanan yang dibutuhkan?</h2>
          <p class="mt-3 text-hijau-100/85">Ajukan permohonan, lalu pantau tahapannya secara daring.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <Link href="/ajukan" class="btn btn-emas">Ajukan Pengujian <ArrowRight :size="18" /></Link>
          <Link href="/panduan/alur" class="btn btn-garis-terang">Lihat Alur</Link>
        </div>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { Link } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { ArrowRight, ChevronDown, Search } from '@lucide/vue';

const props = defineProps({
  tarif: { type: Array, default: () => [] },
  totalTarif: { type: Number, default: 0 },
});

const BATAS = 12;
const cari = ref('');
const terbuka = reactive({});
const kataKunci = computed(() => cari.value.trim().toLowerCase());

const formatRupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const rupiah = (n) => formatRupiah.format(Number(n) || 0);

// Kelompokkan per layanan (urutan kemunculan pertama, walau data tidak urut), lalu saring teks pada produk, jenis pengujian, dan satuan.
const kelompok = computed(() => {
  const hasil = new Map();
  for (const b of props.tarif) {
    if (kataKunci.value && !`${b.produk} ${b.jenis_pengujian} ${b.satuan}`.toLowerCase().includes(kataKunci.value)) continue;
    if (!hasil.has(b.layanan)) hasil.set(b.layanan, { layanan: b.layanan, baris: [] });
    hasil.get(b.layanan).baris.push(b);
  }
  return [...hasil.values()];
});

const tampil = (k) => (kataKunci.value || terbuka[k.layanan] ? k.baris : k.baris.slice(0, BATAS));
</script>
