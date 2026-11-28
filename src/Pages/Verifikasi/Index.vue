<template>
  <GuestLayout>
    <KepalaHalaman judul="Periksa Keaslian Dokumen">
      <p>
        Setiap dokumen yang kami terbitkan memiliki kode pengaman. Tempelkan kode tersebut di bawah untuk memastikan
        dokumen itu benar dari kami.
      </p>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap max-w-4xl">
        <form class="rounded-[24px] border border-garis bg-white p-5 shadow-lembut sm:p-8" @submit.prevent="periksa">
          <label for="kode" class="label-form">Kode Dokumen</label>
          <div class="flex flex-col gap-3 sm:flex-row">
            <input
              id="kode"
              v-model="form.kode"
              type="text"
              placeholder="Tempelkan kode dari dokumen"
              autocomplete="off"
              spellcheck="false"
              required
              class="input-form font-mono"
              :aria-invalid="galatTampil ? 'true' : 'false'"
              :aria-describedby="galatTampil ? 'kode-error' : undefined"
            />
            <button type="submit" class="btn btn-hijau shrink-0" :disabled="form.processing">
              <ShieldCheck :size="18" /> {{ form.processing ? 'Memeriksa...' : 'Periksa Dokumen' }}
            </button>
          </div>
          <p v-if="galatTampil" id="kode-error" class="galat-form" role="alert">{{ galatTampil }}</p>
        </form>

        <div class="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 class="judul-2 text-hijau-950">Dokumen yang Dapat Diperiksa</h2>
            <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true"></div>
            <ul class="mt-6 grid gap-4 sm:grid-cols-2">
              <li v-for="d in dokumen" :key="d.judul" class="relative overflow-hidden rounded-[24px] border border-garis bg-white p-5">
                <span class="motif-pucuk pointer-events-none absolute -bottom-8 -right-8 size-24 opacity-50" aria-hidden="true"></span>
                <span class="relative grid size-10 place-items-center rounded-xl bg-hijau-900 text-emas-400"><component :is="d.ikon" :size="20" /></span>
                <h3 class="relative mt-3 font-extrabold text-hijau-950">{{ d.judul }}</h3>
                <p class="relative mt-1 text-[0.92rem] text-tinta-soft">{{ d.teks }}</p>
              </li>
            </ul>
          </div>
          <aside class="anyaman relative h-fit overflow-hidden rounded-[24px] bg-hijau-900 p-6 text-white sm:p-7">
            <h2 class="flex items-center gap-2 font-melayu text-xl"><MapPinned :size="20" class="text-emas-400" /> Di mana kode itu berada?</h2>
            <ul class="mt-4 space-y-3 text-[0.95rem] text-hijau-100/90">
              <li v-for="t in lokasi" :key="t" class="flex gap-2.5"><CircleCheck :size="18" class="mt-0.5 shrink-0 text-emas-400" /> {{ t }}</li>
            </ul>
            <Link href="/" class="mt-6 inline-flex items-center gap-1.5 font-bold text-emas-400 hover:underline">← Kembali ke portal publik</Link>
          </aside>
        </div>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import { computed } from 'vue';
import { Link, useForm } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { CircleCheck, FileBadge, FilePen, FileSignature, MapPinned, ReceiptText, ShieldCheck } from '@lucide/vue';

const props = defineProps({
  kode: { type: String, default: '' },
  galat: { type: String, default: null },
});

const form = useForm({ kode: props.kode });
const periksa = () => form.post('/verifikasi');
const galatTampil = computed(() => form.errors.kode || props.galat);

const dokumen = [
  { judul: 'Laporan Hasil Uji (LHP)', teks: 'Hasil pengujian yang diterbitkan laboratorium', ikon: FileBadge },
  { judul: 'Tagihan Retribusi', teks: 'Tagihan biaya pengujian yang kami kirimkan', ikon: ReceiptText },
  { judul: 'Surat Kerja', teks: 'Surat yang menandai pekerjaan pengujian dimulai', ikon: FilePen },
  { judul: 'Dokumen Tanda Tangan', teks: 'Dokumen resmi yang ditandatangani secara elektronik', ikon: FileSignature },
];

const lokasi = [
  'Pada dokumen cetak, tertera di bagian tanda tangan.',
  'Pada email dari kami, tercantum pada tautan pemeriksaannya.',
  'Bila memakai aplikasi, kode terlihat pada rincian dokumen.',
];
</script>
