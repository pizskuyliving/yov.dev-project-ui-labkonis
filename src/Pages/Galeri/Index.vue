<template>
  <GuestLayout>
    <KepalaHalaman :remah="[{ label: 'Galeri' }]" eyebrow="Galeri" judul="Dokumentasi Kegiatan">
      <p>
        Seluruh dokumentasi pengujian di laboratorium dan pengambilan sampel di lapangan.
        Total {{ daftar.total }} dokumen.
      </p>
      <template #bawah>
        <form class="mt-8 flex flex-col gap-3 rounded-[24px] border border-garis bg-white p-4 shadow-lembut sm:p-5 lg:flex-row lg:items-center" role="search" @submit.prevent="muat()">
          <label class="relative block min-w-0 flex-1">
            <span class="sr-only">Cari dokumentasi</span>
            <Search :size="18" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-tinta-muted" aria-hidden="true" />
            <input
              v-model="cari"
              type="search"
              placeholder="Cari judul atau keterangan dokumentasi"
              class="min-h-12 w-full rounded-xl border-2 border-garis bg-white py-3 pl-11 pr-4 focus:border-hijau-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emas-500"
            />
          </label>
          <div class="flex flex-wrap gap-2" role="group" aria-label="Jenis dokumentasi">
            <button
              v-for="j in jenisPilihan"
              :key="j.nilai"
              type="button"
              class="min-h-11 rounded-full border-2 px-4 text-sm font-bold transition-colors"
              :class="jenis === j.nilai ? 'border-hijau-800 bg-hijau-800 text-white' : 'border-garis bg-white text-tinta-soft hover:border-hijau-700'"
              :aria-pressed="jenis === j.nilai ? 'true' : 'false'"
              @click="pilihJenis(j.nilai)"
            >
              {{ j.label }}
            </button>
          </div>
          <button type="submit" class="btn btn-hijau shrink-0">Cari</button>
        </form>
      </template>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap">
        <ul v-if="daftar.data.length" class="grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="(item, i) in daftar.data"
            :key="item.id"
            :class="i === 0 ? 'sm:col-span-2 lg:row-span-2' : ''"
          >
            <figure class="group relative h-full overflow-hidden rounded-[24px] border border-garis bg-hijau-900">
              <div v-if="item.jenis === 'PDF'" class="anyaman grid h-full place-items-center text-white">
                <div class="flex flex-col items-center gap-3">
                  <span class="grid size-16 place-items-center rounded-2xl bg-emas-500 text-hijau-950"><FileText :size="30" /></span>
                  <span class="text-xs font-extrabold tracking-[0.2em]">DOKUMEN PDF</span>
                </div>
              </div>
              <img
                v-else-if="!gagal[item.id]"
                :src="item.url"
                :alt="item.judul"
                loading="lazy"
                class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                @error="gagal[item.id] = true"
              />
              <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hijau-950/95 via-hijau-950/70 to-transparent p-4 pt-12 text-white">
                <p class="line-clamp-2 font-bold">{{ item.judul }}</p>
                <p class="mt-0.5 line-clamp-2 text-sm text-hijau-100/85">{{ item.keterangan || 'Tanpa keterangan' }}</p>
                <button
                  v-if="item.jenis !== 'PDF'"
                  type="button"
                  class="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/15 px-3.5 text-sm font-bold backdrop-blur hover:bg-white/25"
                  @click="buka(item)"
                >
                  <Expand :size="16" /> Perbesar
                </button>
                <a
                  v-else
                  :href="item.unduh_url"
                  class="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-emas-500 px-3.5 text-sm font-bold text-hijau-950 hover:bg-emas-400"
                >
                  <Download :size="16" /> Unduh PDF
                </a>
              </figcaption>
            </figure>
          </li>
        </ul>

        <div v-else class="rounded-[24px] border border-dashed border-garis bg-white p-10 text-center">
          <p class="font-bold text-hijau-950">Tidak ada dokumentasi yang cocok.</p>
          <p class="mt-1 text-tinta-soft">Coba ubah kata kunci atau filter jenisnya.</p>
        </div>

        <nav v-if="daftar.last_page > 1" class="mt-10 flex flex-wrap justify-center gap-2" aria-label="Halaman galeri">
          <template v-for="(l, i) in daftar.links" :key="i">
            <button
              v-if="l.url"
              type="button"
              class="min-h-11 min-w-11 rounded-full border-2 px-4 text-sm font-bold transition-colors"
              :class="l.active ? 'border-hijau-800 bg-hijau-800 text-white' : 'border-garis bg-white text-tinta-soft hover:border-hijau-700'"
              :aria-current="l.active ? 'page' : undefined"
              @click="muat({ page: halamanDari(l.url) })"
            >
              {{ labelHalaman(l.label) }}
            </button>
            <span v-else class="grid min-h-11 min-w-11 place-items-center rounded-full border-2 border-garis px-4 text-sm font-bold text-tinta-muted opacity-50">
              {{ labelHalaman(l.label) }}
            </span>
          </template>
        </nav>
      </div>
    </section>

    <!-- Lightbox -->
    <div
      v-if="aktif"
      class="fixed inset-0 z-[90] flex items-center justify-center bg-hijau-950/95 p-4"
      role="dialog"
      aria-modal="true"
      :aria-label="aktif.judul"
      @click.self="tutup"
    >
      <button ref="tombolTutup" type="button" class="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Tutup" @click="tutup">
        <X :size="22" />
      </button>
      <button v-if="foto.length > 1" type="button" class="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:left-4" aria-label="Foto sebelumnya" @click="geser(-1)">
        <ChevronLeft :size="24" />
      </button>
      <button v-if="foto.length > 1" type="button" class="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-4" aria-label="Foto berikutnya" @click="geser(1)">
        <ChevronRight :size="24" />
      </button>
      <figure class="flex max-h-full w-full max-w-5xl flex-col items-center">
        <img :src="aktif.url" :alt="aktif.judul" class="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain" />
        <figcaption class="mt-4 max-w-2xl px-12 text-center text-white">
          <p class="font-bold">{{ aktif.judul }}</p>
          <p v-if="aktif.keterangan" class="mt-1 text-sm text-hijau-100/80">{{ aktif.keterangan }}</p>
        </figcaption>
      </figure>
    </div>
  </GuestLayout>
</template>

<script setup>
import { computed, nextTick, onUnmounted, reactive, ref, watch } from 'vue';
import { router } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { ChevronLeft, ChevronRight, Download, Expand, FileText, Search, X } from '@lucide/vue';

const props = defineProps({
  daftar: { type: Object, required: true },
  filters: { type: Object, default: () => ({ cari: '', jenis: '' }) },
});

const jenisPilihan = [
  { nilai: '', label: 'Semua' },
  { nilai: 'FOTO', label: 'Foto' },
  { nilai: 'PDF', label: 'Dokumen PDF' },
];

const cari = ref(props.filters?.cari ?? '');
const jenis = ref(props.filters?.jenis ?? '');
const gagal = reactive({});

const muat = (extra = { page: 1 }) => {
  router.get('/galeri', { cari: cari.value, jenis: jenis.value, ...extra }, { preserveState: true, preserveScroll: true });
};

// Nomor halaman diambil dari url tautan: tidak semua versi Laravel mengirim kolom `page`.
const halamanDari = (url) => new URL(url, window.location.origin).searchParams.get('page');

const pilihJenis = (nilai) => {
  jenis.value = nilai;
  muat({ page: 1 });
};

const labelHalaman = (label) =>
  ({ 'pagination.previous': 'Sebelumnya', 'pagination.next': 'Berikutnya' })[label] ?? String(label).replace(/&laquo;|&raquo;/g, '').trim();

/* ---------- Lightbox ---------- */
const foto = computed(() => props.daftar.data.filter((d) => d.jenis !== 'PDF' && !gagal[d.id]));
const aktif = ref(null);
const tombolTutup = ref(null);
let fokusSebelum = null;

const buka = (item) => {
  fokusSebelum = document.activeElement;
  aktif.value = item;
  nextTick(() => tombolTutup.value?.focus());
};
const tutup = () => {
  aktif.value = null;
  fokusSebelum?.focus?.();
};
const geser = (arah) => {
  const i = foto.value.findIndex((f) => f.id === aktif.value?.id);
  aktif.value = foto.value[(i + arah + foto.value.length) % foto.value.length];
};
const tombol = (e) => {
  if (!aktif.value) return;
  if (e.key === 'Escape') tutup();
  else if (e.key === 'ArrowLeft') geser(-1);
  else if (e.key === 'ArrowRight') geser(1);
};

watch(aktif, (v) => {
  if (v) window.addEventListener('keydown', tombol);
  else window.removeEventListener('keydown', tombol);
});
onUnmounted(() => window.removeEventListener('keydown', tombol));
</script>
