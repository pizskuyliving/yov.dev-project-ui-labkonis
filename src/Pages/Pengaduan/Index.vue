<template>
  <GuestLayout>
    <KepalaHalaman :remah="[{ label: 'Pengaduan' }]" eyebrow="Pengaduan" judul="Pengaduan & Transparansi">
      <p>
        Sampaikan pengaduan atau permintaan informasi melalui kanal resmi pemerintah agar tercatat pada sistem yang berlaku.
      </p>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap">
        <div class="flex gap-3 rounded-[24px] border-2 border-emas-500 bg-emas-100/40 p-5 text-[0.95rem] text-tinta-soft sm:p-6">
          <Info :size="22" class="mt-0.5 shrink-0 text-emas-700" aria-hidden="true" />
          <p>
            Pilih kanal sesuai jenis laporan Anda. Kanal pemerintah digunakan untuk pengaduan pelayanan publik, dugaan
            pelanggaran, gratifikasi, peraturan, dan permohonan informasi. Untuk pertanyaan teknis laboratorium, gunakan
            formulir <Link href="/kontak" class="font-bold text-hijau-800 underline underline-offset-2">Kontak</Link>.
          </p>
        </div>

        <ul class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(k, i) in kanal" :key="k.href">
            <a
              :href="k.href"
              target="_blank"
              rel="noopener noreferrer"
              class="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-garis bg-white p-6 transition-shadow hover:shadow-angkat"
            >
              <span class="motif-pucuk pointer-events-none absolute -bottom-8 -right-8 size-28 opacity-50" aria-hidden="true"></span>
              <div class="relative flex items-center justify-between gap-3">
                <span class="grid size-12 place-items-center rounded-2xl bg-hijau-900 text-emas-400"><component :is="k.ikon" :size="22" /></span>
                <span class="font-melayu text-3xl text-emas-600">{{ String(i + 1).padStart(2, '0') }}</span>
              </div>
              <h2 class="relative mt-5 text-lg font-extrabold text-hijau-950">{{ k.judul }}</h2>
              <p class="relative mt-2 grow text-[0.95rem] text-tinta-soft">{{ k.teks }}</p>
              <span class="relative mt-5 inline-flex items-center gap-1.5 font-bold text-hijau-800 group-hover:underline">
                Buka kanal resmi <ExternalLink :size="16" />
              </span>
            </a>
          </li>
        </ul>

        <div class="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div class="rounded-[24px] border border-garis bg-white p-6 sm:p-8">
            <h2 class="judul-2 text-hijau-950">Agar laporan tercatat dengan baik</h2>
            <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true"></div>
            <ol class="mt-6 space-y-4">
              <li v-for="(t, i) in tips" :key="i" class="flex gap-4">
                <span class="grid size-8 shrink-0 place-items-center rounded-full bg-emas-500 text-sm font-extrabold text-hijau-950">{{ i + 1 }}</span>
                <p class="pt-1 text-tinta-soft">{{ t }}</p>
              </li>
            </ol>
          </div>
          <div class="anyaman relative flex flex-col justify-center overflow-hidden rounded-[24px] bg-hijau-900 p-6 text-white sm:p-8">
            <div class="motif-melayu pointer-events-none absolute right-0 top-0 h-[200px] w-[260px] opacity-60" aria-hidden="true"></div>
            <p class="relative font-melayu text-2xl">Butuh bantuan teknis atau informasi layanan laboratorium?</p>
            <Link href="/kontak" class="btn btn-emas relative mt-6 self-start">Kembali ke Kontak <ArrowRight :size="18" /></Link>
          </div>
        </div>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import { Link } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { ArrowRight, ExternalLink, FileSearch, HandCoins, Info, Megaphone, Scale, ShieldAlert } from '@lucide/vue';

const kanal = [
  { judul: 'Pengaduan Masyarakat', href: 'https://www.lapor.go.id/', ikon: Megaphone, teks: 'Kanal LAPOR! untuk menyampaikan keluhan, aspirasi, atau laporan pelayanan publik. Sertakan kronologi, lokasi, dan bukti pendukung agar laporan mudah ditindaklanjuti.' },
  { judul: 'Whistleblowing System', href: 'https://wispu.pu.go.id/', ikon: ShieldAlert, teks: 'Laporkan dugaan pelanggaran, penyalahgunaan wewenang, atau benturan kepentingan melalui Wispu PU. Kanal ini menyediakan perlindungan bagi pelapor.' },
  { judul: 'Pengendalian Gratifikasi', href: 'https://gol.itjen.pu.go.id/', ikon: HandCoins, teks: 'Laporkan penerimaan atau permintaan gratifikasi di lingkungan PUPR melalui kanal resmi Pengendalian Gratifikasi.' },
  { judul: 'JDIH', href: 'https://jdih.pu.go.id/', ikon: FileSearch, teks: 'Akses produk hukum, peraturan, dan dokumen legal yang berlaku di lingkungan Kementerian Pekerjaan Umum dan Perumahan Rakyat.' },
  { judul: 'E-PPID', href: 'https://eppid.pu.go.id/', ikon: Scale, teks: 'Ajukan permohonan informasi publik dan pantau prosesnya melalui layanan PPID elektronik sesuai ketentuan keterbukaan informasi.' },
];

const tips = [
  'Tulis kronologi secara singkat: apa yang terjadi, kapan, dan di mana.',
  'Lampirkan bukti pendukung yang relevan, tetapi jangan mengirim data pribadi yang tidak diperlukan.',
  'Gunakan satu kanal sesuai jenis laporan agar tidak terjadi duplikasi.',
  'Simpan nomor tiket atau bukti pengiriman untuk memantau tindak lanjut.',
];
</script>
