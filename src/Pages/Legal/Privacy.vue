<template>
  <GuestLayout>
    <KepalaHalaman :remah="[{ label: 'Kebijakan Privasi' }]" judul="Kebijakan Privasi">
      <p>Kebijakan ini menjelaskan data yang diproses LABKONIS, tujuan pemrosesan, dan cara menghubungi pengelola.</p>
      <p class="text-sm font-semibold text-tinta-muted">Terakhir diperbarui: 18 November 2026</p>
    </KepalaHalaman>

    <section class="seksi">
      <div class="wrap max-w-3xl">
        <ol class="space-y-4">
          <li v-for="(b, i) in bagian" :key="b.judul" class="flex gap-4 rounded-[24px] border border-garis bg-white p-5 sm:gap-5 sm:p-6">
            <span class="grid size-10 shrink-0 place-items-center rounded-full bg-emas-500 font-extrabold text-hijau-950">{{ i + 1 }}</span>
            <div class="min-w-0">
              <h2 class="text-lg font-extrabold text-hijau-950">{{ b.judul }}</h2>
              <p class="mt-1.5 leading-relaxed text-tinta-soft">{{ b.isi }}</p>
            </div>
          </li>
          <li class="flex gap-4 rounded-[24px] border border-garis bg-white p-5 sm:gap-5 sm:p-6">
            <span class="grid size-10 shrink-0 place-items-center rounded-full bg-emas-500 font-extrabold text-hijau-950">{{ bagian.length + 1 }}</span>
            <div class="min-w-0">
              <h2 class="text-lg font-extrabold text-hijau-950">Hubungi kami</h2>
              <p class="mt-1.5 leading-relaxed text-tinta-soft">
                Pertanyaan tentang privasi dapat disampaikan ke
                <a href="mailto:lab.konstruksi@riau.go.id" class="break-all font-bold text-hijau-800 underline underline-offset-2">lab.konstruksi@riau.go.id</a>
                atau melalui halaman
                <Link href="/kontak" class="font-bold text-hijau-800 underline underline-offset-2">Kontak</Link>.
              </p>
            </div>
          </li>
        </ol>

        <div class="anyaman relative mt-10 overflow-hidden rounded-[24px] bg-hijau-900 p-6 text-white sm:p-8">
          <div class="motif-melayu pointer-events-none absolute right-0 top-0 hidden h-[200px] w-[260px] opacity-60 sm:block" aria-hidden="true"></div>
          <h2 class="relative font-melayu text-2xl">Punya pertanyaan lain?</h2>
          <p class="relative mt-2 max-w-lg text-hijau-100/85">Gunakan formulir kontak agar pertanyaan Anda tercatat dan dapat ditindaklanjuti.</p>
          <Link href="/kontak" class="btn btn-emas relative mt-6">Buka formulir kontak <ArrowRight :size="18" /></Link>
        </div>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import { Link } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import KepalaHalaman from '@/Components/KepalaHalaman.vue';
import { ArrowRight } from '@lucide/vue';

const bagian = [
  { judul: 'Data yang diproses', isi: 'Kami dapat memproses data identitas pemohon, kontak, instansi, dokumen permohonan, data sampel, hasil pengujian, tagihan, pembayaran, dan korespondensi yang Anda kirim melalui portal ini.' },
  { judul: 'Tujuan pemrosesan', isi: 'Data digunakan untuk menerima dan memproses permohonan, menjadwalkan pengambilan sampel, melakukan pengujian, menerbitkan laporan, mengelola pembayaran, memenuhi kewajiban hukum, serta meningkatkan mutu layanan.' },
  { judul: 'Dasar dan batas pemrosesan', isi: 'Pemrosesan dilakukan untuk pelaksanaan layanan yang Anda minta, kewajiban hukum instansi, dan kepentingan sah dalam penyelenggaraan laboratorium. Kami membatasi akses data sesuai peran dan tugas pengguna.' },
  { judul: 'Berbagi data', isi: 'Data tidak dijual. Data dapat dibagikan kepada unit kerja terkait, penyedia layanan teknis yang terikat perjanjian kerahasiaan, atau pihak berwenang bila diwajibkan hukum. Data publik hanya ditampilkan dalam bentuk terbatas dan disamarkan bila diperlukan.' },
  { judul: 'Keamanan dan penyimpanan', isi: 'Kami menerapkan pembatasan akses, enkripsi transportasi HTTPS, pencatatan aktivitas, validasi berkas, dan pengamanan sesi. Data disimpan selama diperlukan untuk layanan, kewajiban administrasi, dan ketentuan hukum yang berlaku.' },
  { judul: 'Cookie dan analitik', isi: 'Portal menggunakan cookie sesi yang diperlukan untuk login dan keamanan. Bila analitik diaktifkan, kami dapat memakai GA4 untuk statistik kunjungan dan interaksi tombol tanpa mengirim isi formulir atau data pribadi ke layanan analitik.' },
  { judul: 'Hak Anda', isi: 'Anda dapat meminta informasi mengenai data yang tersimpan, meminta pembetulan data yang tidak akurat, atau menyampaikan keberatan melalui kanal kontak resmi. Permintaan akan diverifikasi agar data tidak diberikan kepada pihak yang tidak berhak.' },
];
</script>
