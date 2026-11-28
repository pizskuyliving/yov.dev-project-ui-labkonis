<template>
  <GuestLayout>
    <KepalaHalaman :remah="[{ label: 'Kontak' }]" judul="Hubungi Kami">
      <p>
        Punya pertanyaan tentang layanan, tarif, atau persyaratan pengujian? Kirim pesan melalui formulir di bawah.
        Tim layanan akan menindaklanjuti pada hari kerja.
      </p>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <!-- Formulir -->
        <form class="rounded-[24px] border border-garis bg-white p-5 shadow-lembut sm:p-8" novalidate @submit.prevent="kirim">
          <h2 class="font-melayu text-2xl text-hijau-950">Formulir pertanyaan</h2>
          <p class="mt-1.5 text-[0.95rem] text-tinta-soft">Isi data yang dapat dihubungi. Jangan kirim kata sandi atau data pembayaran sensitif.</p>
          <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true"></div>

          <input type="hidden" name="submission_token" :value="form.submission_token" />
          <!-- Honeypot: dibiarkan kosong oleh manusia. -->
          <div class="sr-only" aria-hidden="true">
            <label for="website">Website</label>
            <input id="website" v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
          </div>

          <div class="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label for="nama" class="label-form">Nama lengkap <span class="text-merah-600">*</span></label>
              <input id="nama" v-model="form.name" type="text" maxlength="150" autocomplete="name" required class="input-form" :aria-invalid="form.errors.name ? 'true' : 'false'" :aria-describedby="form.errors.name ? 'nama-error' : undefined" />
              <p v-if="form.errors.name" id="nama-error" class="galat-form">{{ form.errors.name }}</p>
            </div>
            <div>
              <label for="email" class="label-form">Email <span class="text-merah-600">*</span></label>
              <input id="email" v-model="form.email" type="email" maxlength="150" autocomplete="email" required class="input-form" :aria-invalid="form.errors.email ? 'true' : 'false'" :aria-describedby="form.errors.email ? 'email-error' : undefined" />
              <p v-if="form.errors.email" id="email-error" class="galat-form">{{ form.errors.email }}</p>
            </div>
            <div>
              <label for="telepon" class="label-form">Nomor telepon/WhatsApp</label>
              <input id="telepon" v-model="form.phone" type="tel" maxlength="30" autocomplete="tel" class="input-form" aria-describedby="telepon-hint" :aria-invalid="form.errors.phone ? 'true' : 'false'" />
              <p id="telepon-hint" class="petunjuk-form">Opsional, agar petugas dapat menghubungi Anda.</p>
              <p v-if="form.errors.phone" id="telepon-error" class="galat-form">{{ form.errors.phone }}</p>
            </div>
            <div>
              <label for="subjek" class="label-form">Subjek <span class="text-merah-600">*</span></label>
              <input id="subjek" v-model="form.subject" type="text" maxlength="180" required class="input-form" :aria-invalid="form.errors.subject ? 'true' : 'false'" :aria-describedby="form.errors.subject ? 'subjek-error' : undefined" />
              <p v-if="form.errors.subject" id="subjek-error" class="galat-form">{{ form.errors.subject }}</p>
            </div>
            <div class="sm:col-span-2">
              <label for="pesan" class="label-form">Pesan <span class="text-merah-600">*</span></label>
              <textarea id="pesan" v-model="form.message" rows="6" minlength="10" maxlength="3000" required class="input-form" aria-describedby="pesan-hint" :aria-invalid="form.errors.message ? 'true' : 'false'"></textarea>
              <p id="pesan-hint" class="petunjuk-form">Minimal 10 karakter, maksimal 3.000 karakter.</p>
              <p v-if="form.errors.message" id="pesan-error" class="galat-form">{{ form.errors.message }}</p>
            </div>
          </div>

          <div class="mt-5">
            <label class="flex items-start gap-3 text-[0.95rem] text-tinta-soft">
              <input v-model="form.setuju" type="checkbox" required class="mt-1 size-5 shrink-0 accent-hijau-800" :aria-invalid="form.errors.setuju ? 'true' : 'false'" :aria-describedby="form.errors.setuju ? 'setuju-error' : undefined" />
              <span>
                Saya menyetujui pemrosesan data sesuai
                <Link href="/kebijakan-privasi" class="font-bold text-hijau-800 underline underline-offset-2">Kebijakan Privasi</Link>.
                <span class="text-merah-600">*</span>
              </span>
            </label>
            <p v-if="form.errors.setuju" id="setuju-error" class="galat-form">{{ form.errors.setuju }}</p>
          </div>

          <p v-if="form.errors.website" role="alert" class="galat-form">{{ form.errors.website }}</p>

          <button type="submit" class="btn btn-hijau mt-7 w-full sm:w-auto" :disabled="form.processing">
            <Send :size="18" />
            {{ form.processing ? 'Mengirim…' : 'Kirim pertanyaan' }}
          </button>
        </form>

        <!-- Kolom samping -->
        <aside class="space-y-5" aria-label="Informasi kontak">
          <div class="anyaman relative overflow-hidden rounded-[24px] bg-hijau-900 p-6 text-white">
            <span class="motif-pucuk pointer-events-none absolute -bottom-10 -right-10 size-32 opacity-40" aria-hidden="true"></span>
            <h2 class="relative flex items-center gap-2 font-melayu text-xl"><MapPin :size="20" class="text-emas-400" /> Alamat</h2>
            <address class="relative mt-3 not-italic leading-relaxed text-hijau-100/90">
              UPT Laboratorium Bahan Konstruksi<br />
              Jl. Jenderal Sudirman No. 197<br />
              Tangkerang Selatan, Pekanbaru<br />
              Riau
            </address>
          </div>

          <div class="rounded-[24px] border border-garis bg-white p-6">
            <h2 class="flex items-center gap-2 font-melayu text-xl text-hijau-950"><Phone :size="20" class="text-hijau-700" /> Telepon &amp; Surel</h2>
            <ul class="mt-4 space-y-3 text-[0.95rem]">
              <li><a href="tel:+628117672244" class="flex items-center gap-2 font-semibold text-hijau-900 hover:underline"><Phone :size="16" class="shrink-0" /> +62 811-7672-244</a></li>
              <li><a href="mailto:lab.konstruksi@riau.go.id" class="flex items-center gap-2 break-all font-semibold text-hijau-900 hover:underline"><Mail :size="16" class="shrink-0" /> lab.konstruksi@riau.go.id</a></li>
            </ul>
            <a
              href="https://wa.me/628117672244?text=Selamat%20pagi%2C%20saya%20ingin%20bertanya%20tentang%20layanan%20LABKONIS."
              target="_blank"
              rel="noopener"
              class="btn btn-emas mt-5 w-full"
            >
              <MessageCircle :size="18" /> Chat WhatsApp
            </a>
          </div>

          <div class="rounded-[24px] border border-garis bg-white p-6">
            <h2 class="flex items-center gap-2 font-melayu text-xl text-hijau-950"><Clock :size="20" class="text-hijau-700" /> Jam Layanan</h2>
            <dl class="mt-4 divide-y divide-garis text-[0.95rem]">
              <div v-for="j in jam" :key="j.hari" class="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5">
                <dt class="text-tinta-soft">{{ j.hari }}</dt>
                <dd class="font-bold" :class="j.tutup ? 'text-merah-700' : 'text-hijau-900'">{{ j.waktu }}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import { Link, useForm } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from '@lucide/vue';

const props = defineProps({
  submissionToken: { type: String, required: true },
});

const form = useForm({
  submission_token: props.submissionToken,
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  setuju: false,
  website: '',
});

const kirim = () => form.post('/kontak', { preserveScroll: true });

const jam = [
  { hari: 'Senin – Kamis', waktu: '07.30 – 16.00' },
  { hari: 'Jumat', waktu: '07.30 – 16.30' },
  { hari: 'Sabtu – Minggu', waktu: 'Tutup', tutup: true },
];
</script>
