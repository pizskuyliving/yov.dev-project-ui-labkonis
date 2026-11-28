<template>
  <GuestLayout>
    <KepalaHalaman eyebrow="Panduan Pemohon" judul="Cara Pakai untuk Pemohon">
      <p>Dua halaman utama yang perlu Anda kenali: ajukan pengujian, lalu buka permohonan dengan nomor dan kode akses.</p>
      <template #aksi>
        <Link href="/panduan/alur" class="btn btn-hijau">Lihat alur 9 tahap <ArrowRight :size="18" /></Link>
        <a href="tel:+628117672244" class="btn btn-garis"><Phone :size="18" /> Bantuan: 0811-7672-244</a>
      </template>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap space-y-10">
        <article
          v-for="(k, i) in kartu"
          :key="k.judul"
          class="grid items-start gap-6 overflow-hidden rounded-[24px] border border-garis bg-white p-5 sm:p-7 lg:grid-cols-2 lg:gap-10"
        >
          <div :class="i % 2 ? 'lg:order-2' : ''">
            <div class="flex flex-wrap items-center gap-3">
              <span class="grid size-11 place-items-center rounded-full bg-emas-500 text-lg font-extrabold text-hijau-950">{{ i + 1 }}</span>
              <h2 class="font-melayu text-2xl text-hijau-950">{{ k.judul }}</h2>
            </div>
            <p class="mt-3 text-sm font-semibold text-tinta-muted">
              Menu: <code class="rounded bg-gading px-1.5 py-0.5 font-mono text-hijau-900">{{ k.menu }}</code>
            </p>
            <p class="mt-3 text-tinta-soft">{{ k.untuk }}</p>
            <ol class="mt-5 space-y-3">
              <li v-for="(l, j) in k.langkah" :key="j" class="flex gap-3">
                <span class="grid size-7 shrink-0 place-items-center rounded-full border-2 border-hijau-800 text-xs font-extrabold text-hijau-900">{{ j + 1 }}</span>
                <p class="pt-0.5 text-[0.95rem] text-tinta-soft">{{ l }}</p>
              </li>
            </ol>
            <div class="mt-6 flex gap-3 rounded-2xl bg-hijau-50 p-4 text-hijau-900">
              <CircleCheck :size="20" class="mt-0.5 shrink-0" />
              <p><strong>Hasilnya:</strong> {{ k.hasil }}</p>
            </div>
          </div>
          <div v-if="!gagal[k.judul]" class="rounded-[20px] border-[3px] border-emas-500 bg-gading p-1.5 shadow-lembut" :class="i % 2 ? 'lg:order-1' : ''">
            <img :src="k.gambar" :alt="`Tangkapan layar: ${k.judul}`" loading="lazy" class="block h-auto w-full rounded-[14px]" @error="gagal[k.judul] = true" />
          </div>
        </article>

        <div class="flex flex-col gap-4 rounded-[24px] border border-garis bg-gading p-6 sm:flex-row sm:items-center sm:justify-between">
          <p class="font-bold text-hijau-950">Materi pemohon:</p>
          <div class="flex flex-wrap gap-3">
            <a href="/demo/panduan-pemohon.pdf" target="_blank" rel="noopener" class="btn btn-garis"><FileText :size="18" /> Panduan pemohon (PDF)</a>
            <a href="/demo/tutorial-pemohon.mp4" target="_blank" rel="noopener" class="btn btn-garis"><PlayCircle :size="18" /> Video tutorial pemohon</a>
          </div>
        </div>

        <div class="anyaman relative overflow-hidden rounded-[24px] bg-hijau-900 p-6 text-white sm:p-8">
          <div class="motif-melayu pointer-events-none absolute right-0 top-0 hidden h-[200px] w-[260px] opacity-60 sm:block" aria-hidden="true"></div>
          <p class="relative max-w-2xl text-[1.05rem] leading-relaxed text-hijau-100/90">
            <strong class="font-melayu text-xl font-normal text-white">Bingung di tengah jalan? Jangan menebak.</strong><br />
            Catat nomor permohonan, lalu hubungi petugas di
            <a href="tel:+628117672244" class="font-bold text-emas-400 underline underline-offset-2">0811-7672-244</a>
            (Senin–Jumat, 08.00–16.00 WIB).
          </p>
        </div>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import { reactive } from 'vue';
import { Link } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { ArrowRight, CircleCheck, FileText, Phone, PlayCircle } from '@lucide/vue';

const gagal = reactive({});

const kartu = [
  {
    judul: 'Ajukan pengujian',
    menu: '/ajukan',
    gambar: '/demo/cara-pakai/pemohon-ajukan.png',
    untuk: 'Mengirim permohonan baru. Wajib masuk dengan akun Google.',
    langkah: [
      'Klik tombol "Ajukan Pengujian" di kanan atas.',
      'Masuk dengan akun Google. Akun ini menjadi identitas pemohon.',
      'Bagian 1 — Data Pemohon: pilih jenis, isi nama, alamat, dan kontak. Email mengikuti akun Google.',
      'Bagian 2 — Surat Permohonan: isi perihal, lalu unggah surat (PDF/JPG, maksimal 10 MB per berkas).',
      'Klik "Kirim Permohonan". Jenis pengujian tidak perlu dipilih sekarang — petugas akan menentukannya bersama Anda.',
    ],
    hasil: 'Nomor permohonan muncul. Kode akses dikirim ke email akun Google Anda.',
  },
  {
    judul: 'Masuk ke halaman pantau',
    menu: '/akses',
    gambar: '/demo/cara-pakai/pemohon-akses.gif',
    untuk: 'Melihat status permohonan dengan nomor + kode akses.',
    langkah: [
      'Buka tautan "Lacak Permohonan".',
      'Isi nomor permohonan (contoh: PM-2026-00023).',
      'Isi kode akses yang dikirim ke email.',
      'Klik "Masuk".',
    ],
    hasil: 'Halaman status permohonan Anda terbuka.',
  },
];
</script>
