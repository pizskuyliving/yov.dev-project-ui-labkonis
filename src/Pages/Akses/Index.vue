<template>
  <GuestLayout>
    <KepalaHalaman judul="Buka Permohonan Anda">
      <p>Masukkan nomor permohonan dan kode akses yang kami kirim ke email Anda. Tidak perlu membuat akun.</p>
      <p class="text-[0.95rem]">
        Hanya ingin melihat progres?
        <Link href="/pantau" class="font-bold text-hijau-800 underline underline-offset-2">Pantau dengan NPL</Link>
      </p>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <form class="rounded-[24px] border border-garis bg-white p-5 shadow-lembut sm:p-8" @submit.prevent="buka">
            <div class="grid gap-5">
              <div>
                <label for="nomor_permohonan" class="label-form">Nomor Permohonan</label>
                <input
                  id="nomor_permohonan"
                  v-model="form.nomor_permohonan"
                  type="text"
                  placeholder="PM-2026-00012"
                  autocomplete="off"
                  required
                  class="input-form font-mono"
                  :aria-invalid="form.errors.nomor_permohonan ? 'true' : 'false'"
                  :aria-describedby="form.errors.nomor_permohonan ? 'nomor-error' : undefined"
                />
                <p v-if="form.errors.nomor_permohonan" id="nomor-error" class="galat-form">{{ form.errors.nomor_permohonan }}</p>
              </div>
              <div>
                <label for="kode_akses" class="label-form">Kode Akses</label>
                <input
                  id="kode_akses"
                  v-model="form.kode_akses"
                  type="text"
                  placeholder="Contoh: AB3D7K9MNPQR"
                  autocomplete="off"
                  autocapitalize="characters"
                  spellcheck="false"
                  required
                  class="input-form font-mono uppercase tracking-[0.2em]"
                  aria-describedby="kode-hint"
                  :aria-invalid="form.errors.kode_akses ? 'true' : 'false'"
                />
                <p id="kode-hint" class="petunjuk-form">Kode terdiri dari 12 huruf dan angka. Huruf besar/kecil tidak berpengaruh.</p>
                <p v-if="form.errors.kode_akses" id="kode-error" class="galat-form">{{ form.errors.kode_akses }}</p>
              </div>
            </div>
            <div class="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" class="btn btn-hijau" :disabled="form.processing">
                <KeyRound :size="18" /> {{ form.processing ? 'Memeriksa...' : 'Buka Permohonan' }}
              </button>
              <button type="button" class="text-left font-bold text-hijau-800 underline underline-offset-2 hover:text-hijau-950" @click="bukaModal">
                Tidak menemukan kode akses?
              </button>
            </div>
          </form>
        </div>

        <aside class="anyaman relative h-fit overflow-hidden rounded-[24px] bg-hijau-900 p-6 text-white sm:p-7">
          <span class="motif-pucuk pointer-events-none absolute -bottom-10 -right-10 size-32 opacity-40" aria-hidden="true"></span>
          <h2 class="relative flex items-center gap-2 font-melayu text-xl"><LifeBuoy :size="20" class="text-emas-400" /> Butuh bantuan?</h2>
          <ul class="relative mt-4 space-y-3 text-[0.95rem] text-hijau-100/90">
            <li class="flex gap-2.5"><Mail :size="18" class="mt-0.5 shrink-0 text-emas-400" /> Kode akses dikirim ke email yang Anda isi saat mengajukan permohonan.</li>
            <li class="flex gap-2.5"><Inbox :size="18" class="mt-0.5 shrink-0 text-emas-400" /> Periksa juga folder spam atau promosi pada email Anda.</li>
            <li class="flex gap-2.5">
              <Phone :size="18" class="mt-0.5 shrink-0 text-emas-400" />
              <span>Bila tetap tidak ada, hubungi petugas kami di <a href="tel:+628117672244" class="font-bold text-white underline underline-offset-2">+62 811-7672-244</a>.</span>
            </li>
          </ul>
          <Link href="/" class="relative mt-6 inline-flex items-center gap-1.5 font-bold text-emas-400 hover:underline">← Kembali ke portal publik</Link>
        </aside>
      </div>
    </section>

    <!-- Modal kirim ulang kode akses -->
    <div v-if="modal" class="fixed inset-0 z-[90] flex items-end justify-center bg-hijau-950/70 p-4 sm:items-center" @click.self="tutupModal">
      <div class="w-full max-w-md rounded-[24px] bg-white p-6 shadow-angkat sm:p-7" role="dialog" aria-modal="true" aria-labelledby="judul-kirim-ulang">
        <h2 id="judul-kirim-ulang" class="font-melayu text-2xl text-hijau-950">Kirim ulang kode akses</h2>
        <div class="pita-songket-tipis mt-3 w-20" aria-hidden="true"></div>

        <template v-if="!terkirim">
          <p class="mt-4 text-[0.95rem] text-tinta-soft">
            Masukkan nomor permohonan Anda. Kode akses baru akan dikirim ke email yang terdaftar pada permohonan tersebut.
          </p>
          <form class="mt-5" @submit.prevent="kirimKode">
            <label for="nomor_kirim_ulang" class="label-form">Nomor Permohonan</label>
            <input
              id="nomor_kirim_ulang"
              ref="inputModal"
              v-model="formKirim.nomor_permohonan"
              type="text"
              placeholder="PM-2026-00012"
              autocomplete="off"
              required
              class="input-form font-mono"
              :aria-invalid="formKirim.errors.nomor_permohonan ? 'true' : 'false'"
            />
            <p v-if="formKirim.errors.nomor_permohonan" class="galat-form">{{ formKirim.errors.nomor_permohonan }}</p>
            <div class="mt-6 flex flex-wrap justify-end gap-3">
              <button type="button" class="btn btn-garis" @click="tutupModal">Tutup</button>
              <button type="submit" class="btn btn-hijau" :disabled="formKirim.processing">
                {{ formKirim.processing ? 'Mengirim...' : 'Kirim kode baru' }}
              </button>
            </div>
          </form>
        </template>

        <template v-else>
          <p v-if="flash.error" class="mt-4 rounded-2xl border-2 border-merah-600/40 bg-merah-100/60 p-4 text-merah-800" role="alert">{{ flash.error }}</p>
          <p v-else class="mt-4 rounded-2xl border-2 border-hijau-200 bg-hijau-50 p-4 text-hijau-900" role="status">
            {{ flash.success || 'Bila nomor tersebut terdaftar, kode akses telah dikirim ke email pemohon.' }}
          </p>
          <div class="mt-6 flex justify-end">
            <button type="button" class="btn btn-hijau" @click="tutupModal">Tutup</button>
          </div>
        </template>
      </div>
    </div>
  </GuestLayout>
</template>

<script setup>
import { computed, nextTick, onUnmounted, ref, watch } from 'vue';
import { Link, useForm, usePage } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { Inbox, KeyRound, LifeBuoy, Mail, Phone } from '@lucide/vue';

const props = defineProps({
  nomor: { type: String, default: '' },
  // Dikirim controller, tetapi tidak ditampilkan di situs asli.
  diblokirSampai: { type: [String, Number], default: null },
});

const page = usePage();
const flash = computed(() => page.props.flash ?? {});

const form = useForm({ nomor_permohonan: props.nomor, kode_akses: '' });
const buka = () => form.post('/akses', { onError: () => { form.kode_akses = ''; } });

const modal = ref(false);
const terkirim = ref(false);
const inputModal = ref(null);
const formKirim = useForm({ nomor_permohonan: props.nomor });

const bukaModal = () => {
  modal.value = true;
  nextTick(() => inputModal.value?.focus());
};
const tutupModal = () => {
  modal.value = false;
  terkirim.value = false;
  formKirim.reset();
  formKirim.clearErrors();
};
const kirimKode = () => formKirim.post('/akses/kirim-kode', { preserveScroll: true, onSuccess: () => { terkirim.value = true; } });

const escape = (e) => { if (e.key === 'Escape') tutupModal(); };
watch(modal, (v) => (v ? window.addEventListener('keydown', escape) : window.removeEventListener('keydown', escape)));
onUnmounted(() => window.removeEventListener('keydown', escape));
</script>
