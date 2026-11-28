<template>
  <GuestLayout>
    <KepalaHalaman :remah="[{ label: 'Pantau Progres' }]" judul="Pantau Progres Layanan Anda">
      <p>Masukkan nomor persetujuan layanan (NPL) yang tercantum pada dokumen Persetujuan Layanan Anda.</p>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap max-w-3xl">
        <form class="rounded-[24px] border border-garis bg-white p-5 shadow-lembut sm:p-8" @submit.prevent="cari">
          <label for="npl" class="label-form">Nomor Persetujuan Layanan (NPL)</label>
          <div class="flex flex-col gap-3 sm:flex-row">
            <input
              id="npl"
              v-model="form.npl"
              type="text"
              placeholder="Contoh: 0001/LBK-PL/2026"
              autocomplete="off"
              class="input-form font-mono"
              aria-describedby="npl-hint"
              :aria-invalid="form.errors.npl ? 'true' : 'false'"
            />
            <button type="submit" class="btn btn-hijau shrink-0" :disabled="form.processing">
              <Search :size="18" /> {{ form.processing ? 'Mencari...' : 'Cari' }}
            </button>
          </div>
          <p id="npl-hint" class="petunjuk-form">NPL tercantum pada dokumen Persetujuan Layanan, bukan nomor permohonan.</p>
          <p v-if="form.errors.npl" class="galat-form">{{ form.errors.npl }}</p>
        </form>

        <div v-if="dibatasi" class="mt-6 flex gap-3 rounded-2xl border-2 border-emas-500 bg-emas-100/50 p-4 text-tinta-soft" role="alert">
          <ShieldAlert :size="20" class="mt-0.5 shrink-0 text-emas-700" />
          <p>Pencarian terlalu sering. Silakan tunggu sekitar satu menit, lalu coba lagi.</p>
        </div>
        <div v-else-if="tidakDitemukan" class="mt-6 flex gap-3 rounded-2xl border-2 border-merah-600/40 bg-merah-100/60 p-4 text-tinta-soft" role="alert">
          <CircleAlert :size="20" class="mt-0.5 shrink-0 text-merah-700" />
          <p class="min-w-0 break-words">
            NPL <strong class="font-mono text-merah-800">{{ npl }}</strong> tidak ditemukan. Periksa kembali nomor pada dokumen Persetujuan Layanan Anda.
          </p>
        </div>

        <article v-if="hasil" class="mt-6 overflow-hidden rounded-[24px] border border-garis bg-white" aria-live="polite">
          <header class="anyaman flex flex-wrap items-center justify-between gap-3 bg-hijau-900 p-5 text-white sm:p-6">
            <div class="min-w-0">
              <p class="text-xs font-bold uppercase tracking-wider text-hijau-100/75">Nomor Persetujuan Layanan</p>
              <p class="mt-1 break-all font-mono text-xl font-bold">{{ hasil.npl }}</p>
            </div>
            <span class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-extrabold" :class="lencana.kelas">
              <component :is="lencana.ikon" v-if="lencana.ikon" :size="16" /> {{ hasil.progres }}
            </span>
          </header>
          <dl class="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <dt class="text-sm text-tinta-muted">Tanggal Permohonan</dt>
              <dd class="mt-0.5 font-bold text-hijau-950">{{ hasil.tanggal_permohonan || '-' }}</dd>
            </div>
            <div>
              <dt class="text-sm text-tinta-muted">Layanan</dt>
              <dd class="mt-0.5 font-bold text-hijau-950">{{ hasil.layanan?.length ? hasil.layanan.join(', ') : '-' }}</dd>
            </div>
          </dl>
          <p class="border-t border-garis bg-gading px-5 py-4 text-tinta-soft sm:px-6">
            Progres layanan: <strong class="text-hijau-900">{{ hasil.progres }}</strong>
          </p>
        </article>

        <div class="mt-10 rounded-[24px] border border-garis bg-gading p-6 sm:p-8">
          <p class="text-tinta-soft">
            Ingin melihat rincian lengkap, dokumen, dan tagihan? Buka permohonan dengan nomor permohonan dan kode akses.
          </p>
          <div class="mt-5 flex flex-wrap gap-3">
            <Link href="/akses" class="btn btn-hijau"><KeyRound :size="18" /> Buka dengan Kode Akses</Link>
            <Link href="/" class="btn btn-garis">Kembali ke beranda</Link>
          </div>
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
import { CircleAlert, CircleCheck, CircleX, Clock, KeyRound, Search, ShieldAlert } from '@lucide/vue';

const props = defineProps({
  npl: { type: String, default: '' },
  hasil: { type: Object, default: null },
  dibatasi: { type: Boolean, default: false },
  tidakDitemukan: { type: Boolean, default: false },
});

const form = useForm({ npl: props.npl });

const cari = () => form.transform((d) => ({ npl: d.npl.trim() })).get('/pantau', { preserveState: true, preserveScroll: true });

const lencana = computed(() => {
  const p = props.hasil?.progres;
  if (p === 'Selesai') return { kelas: 'bg-hijau-100 text-hijau-900', ikon: CircleCheck };
  if (p === 'Ditolak') return { kelas: 'bg-merah-100 text-merah-800', ikon: CircleX };
  return { kelas: 'bg-emas-500 text-hijau-950', ikon: Clock };
});
</script>
