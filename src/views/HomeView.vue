<script setup>
import { ref } from 'vue'
import {
  ArrowRight, Search, ShieldCheck, Award, Landmark, Droplets, Mountain, Building2, Truck,
  BookOpen, Users, Handshake, Plus, LogIn,
} from 'lucide-vue-next'
import SectionHead from '@/components/ui/SectionHead.vue'
import GaleriSorot from '@/components/home/GaleriSorot.vue'
import { layanan, babak, akreditasi, faq, statistik } from '@/data/site'

const ikonLayanan = { air: Droplets, tanah: Mountain, bangunan: Building2, sampel: Truck }
const faqBuka = ref(0)

const nilai = [
  { ikon: BookOpen, judul: 'Warisan', teks: 'Motif anyaman dan warna Riau dipakai sebagai bahasa visual, dikurasi bersama perajin lokal.' },
  { ikon: Users, judul: 'Wawasan', teks: 'Edukasi pengujian bahan konstruksi dalam bahasa yang mudah dipahami masyarakat.' },
  { ikon: Handshake, judul: 'Kolaborasi', teks: 'Ruang kerja sama dengan kampus, asosiasi, kontraktor, dan komunitas Melayu Riau.' },
]
</script>

<template>
  <!-- ========== HERO ========== -->
  <section class="relative overflow-hidden bg-gading">
    <img src="/img/bg-lattice.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -right-24 top-0 hidden h-full w-auto opacity-60 lg:block" />
    <div class="wrap relative grid items-center gap-12 pb-24 pt-16 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-20">
      <div>
        <p class="text-[0.95rem] font-semibold text-hijau-700">UPT Laboratorium Bahan Konstruksi, Provinsi Riau</p>
        <h1 class="judul-1 mt-4 text-hijau-950">Sains yang presisi, tumbuh dari tanah Melayu.</h1>
        <p class="lead mt-6 max-w-xl">
          Ajukan pengujian, setujui penawaran, bayar, dan unduh hasil uji bahan konstruksi dalam satu portal — dari hulu sungai sampai proyek pembangunan.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#" class="btn btn-hijau"><LogIn :size="18" /> Masuk untuk mengajukan</a>
          <a href="#" class="btn btn-garis"><Search :size="18" /> Lacak permohonan</a>
        </div>
        <p class="mt-3 text-sm text-tinta-muted">Masuk dengan akun Google. Kode akses dikirim ke email Anda.</p>

        <ul class="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-gading-300 pt-6 text-sm font-semibold text-tinta-soft">
          <li class="flex items-center gap-2"><ShieldCheck :size="18" class="text-hijau-700" /> Terakreditasi KAN LP-750-IDN</li>
          <li class="flex items-center gap-2"><Award :size="18" class="text-hijau-700" /> Laboratorium Lingkungan KLHK</li>
          <li class="flex items-center gap-2"><Landmark :size="18" class="text-hijau-700" /> BLUD Dinas PUPRPKPP Riau</li>
        </ul>
      </div>

      <!-- Foto dalam bingkai pintu lengkung -->
      <div class="relative mx-auto w-full max-w-[400px]">
        <img src="/img/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -right-16 -top-10 w-44 rotate-12 opacity-90" />
        <div class="relative rounded-t-[200px] border-[3px] border-emas-500 bg-white p-3 shadow-angkat">
          <div class="relative aspect-[4/5] overflow-hidden rounded-t-[188px] bg-hijau-950">
            <img src="/img/foto-aspal.webp" alt="Petugas menuang aspal untuk uji penetrasi" class="size-full object-cover" />
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hijau-950/95 to-transparent p-6 pt-20">
              <p class="font-display text-xl leading-snug text-white">Pengujian yang teliti, hasil yang dapat dilacak.</p>
              <p class="mt-1 text-sm text-hijau-100/80">Uji penetrasi aspal</p>
            </div>
          </div>
        </div>
        <div class="absolute -bottom-6 -left-6 rounded-2xl bg-hijau-900 px-5 py-4 text-white shadow-angkat ring-2 ring-emas-500 md:-left-12">
          <p class="font-display text-3xl text-emas-400">{{ statistik.jenisPengujian }}</p>
          <p class="text-sm text-hijau-100">jenis pengujian tersedia</p>
        </div>
      </div>
    </div>
    <img src="/img/orn-acanthus.webp" alt="" aria-hidden="true" class="pointer-events-none absolute bottom-0 left-0 h-10 w-full object-cover object-left opacity-80" />
  </section>

  <!-- ========== LAYANAN ========== -->
  <section class="py-20 lg:py-24">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHead title="Yang dibutuhkan proyek Anda." lead="Empat unit layanan, masing-masing dengan personel, peralatan, dan ruang lingkup pengujiannya sendiri." />
        <div class="flex gap-3">
          <a href="#" class="btn btn-hijau">Rincian layanan &amp; tarif</a>
          <RouterLink to="/layanan/alur" class="btn btn-garis">Alur layanan</RouterLink>
        </div>
      </div>

      <ul class="mt-12 grid gap-px overflow-hidden rounded-[28px] border border-garis bg-garis md:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="l in layanan"
          :key="l.kode"
          class="group flex flex-col bg-white p-7 transition-colors hover:bg-gading"
        >
          <span class="grid size-12 place-items-center rounded-2xl bg-hijau-50 text-hijau-700 transition-colors group-hover:bg-emas-500 group-hover:text-hijau-950">
            <component :is="ikonLayanan[l.kode]" :size="24" :stroke-width="1.8" />
          </span>
          <h3 class="mt-6 text-lg font-extrabold leading-snug text-hijau-950">Laboratorium {{ l.nama }}</h3>
          <p class="mt-3 grow text-[0.95rem] text-tinta-soft">{{ l.ringkas }}</p>
          <ul class="mt-5 flex flex-wrap gap-1.5">
            <li v-for="c in l.contoh" :key="c" class="rounded-full bg-gading-200 px-2.5 py-1 text-xs font-semibold text-tinta-soft">{{ c }}</li>
          </ul>
          <p class="mt-6 flex items-baseline gap-2 border-t border-garis pt-4">
            <span class="font-display text-3xl text-hijau-800">{{ l.jenis }}</span>
            <span class="text-sm text-tinta-muted">{{ l.kode === 'sampel' ? 'jenis pengambilan' : 'jenis pengujian' }}</span>
          </p>
        </li>
      </ul>
    </div>
  </section>

  <!-- ========== ALUR RINGKAS ========== -->
  <section class="anyaman relative overflow-hidden bg-hijau-900 py-20 text-white lg:py-24">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHead dark title="Empat babak, sembilan tahap." lead="Anda cukup bertindak di tiga tahap: mengajukan, menyetujui, dan membayar. Sisanya dikerjakan petugas laboratorium." />
        <RouterLink to="/layanan/alur" class="btn btn-emas shrink-0">Lihat alur lengkap <ArrowRight :size="18" /></RouterLink>
      </div>

      <ol class="relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
        <div class="absolute left-6 right-6 top-6 hidden h-0.5 bg-emas-500/40 md:block" aria-hidden="true" />
        <li v-for="b in babak" :key="b.no" class="relative">
          <span class="relative grid size-12 place-items-center rounded-full bg-emas-500 font-display text-xl text-hijau-950 ring-[6px] ring-hijau-900">{{ b.no }}</span>
          <h3 class="mt-5 text-lg font-extrabold">{{ b.nama }}</h3>
          <p class="mt-1 text-sm font-semibold text-emas-400">Tahap {{ b.tahap.join(', ') }}</p>
          <p class="mt-3 text-[0.95rem] text-hijau-100/80">{{ b.teks }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- ========== GALERI ========== -->
  <section class="py-20 lg:py-24">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHead title="Dokumentasi kegiatan" lead="Pengujian di laboratorium dan pengambilan sampel di lapangan." />
        <a href="#" class="btn btn-garis shrink-0">Semua dokumentasi</a>
      </div>
      <div class="mt-10"><GaleriSorot /></div>
    </div>
  </section>

  <!-- ========== NILAI BUDAYA ========== -->
  <section class="relative overflow-hidden bg-gading py-20 lg:py-24">
    <img src="/img/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -left-20 top-1/2 hidden w-72 -translate-y-1/2 -scale-x-100 opacity-40 lg:block" />
    <div class="wrap relative grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
      <div>
        <h2 class="judul-2 text-hijau-950">Bukan sekadar ornamen. Ini cara kami bekerja.</h2>
        <p class="lead mt-5">
          Presisi laboratorium dan ketelitian Melayu bukan dua hal yang bertentangan. Anyaman mengajarkan keteraturan, sungai mengajarkan keterbukaan, tenun mengajarkan kesabaran.
        </p>
        <RouterLink to="/profil" class="mt-7 inline-flex items-center gap-2 font-bold text-hijau-800 underline decoration-emas-500 decoration-2 underline-offset-4 hover:text-hijau-950">
          Kenali laboratorium kami <ArrowRight :size="18" />
        </RouterLink>
      </div>
      <ul class="grid gap-4 sm:grid-cols-3">
        <li v-for="n in nilai" :key="n.judul" class="rounded-[24px] border border-gading-300 bg-white p-6">
          <component :is="n.ikon" :size="26" :stroke-width="1.7" class="text-emas-600" />
          <h3 class="mt-5 font-display text-xl text-hijau-950">{{ n.judul }}</h3>
          <p class="mt-2 text-[0.92rem] text-tinta-soft">{{ n.teks }}</p>
        </li>
      </ul>
    </div>
  </section>

  <!-- ========== AKREDITASI + FAQ ========== -->
  <section class="py-20 lg:py-24">
    <div class="wrap grid gap-16 lg:grid-cols-[1fr_1.25fr]">
      <div>
        <SectionHead title="Akreditasi & registrasi" lead="Pengakuan formal atas kompetensi laboratorium kami." />
        <ul class="mt-8 space-y-4">
          <li v-for="a in akreditasi" :key="a.kode" class="flex items-center gap-5 rounded-[24px] border border-garis p-5">
            <span class="grid h-16 w-24 shrink-0 place-items-center rounded-xl bg-gading p-2"><img :src="a.logo" :alt="a.lembaga" class="max-h-full w-auto" /></span>
            <span>
              <span class="block font-extrabold text-hijau-950">{{ a.judul }}</span>
              <span class="mt-0.5 block font-semibold text-hijau-700">{{ a.nomor }}</span>
              <span class="block text-sm text-tinta-muted">{{ a.lembaga }}</span>
            </span>
          </li>
        </ul>
      </div>

      <div>
        <SectionHead title="Sebelum mengajukan" />
        <ul class="mt-8 divide-y divide-garis border-y border-garis">
          <li v-for="(f, i) in faq" :key="f.q">
            <h3>
              <button
                type="button"
                class="flex w-full items-center justify-between gap-6 py-5 text-left font-bold text-hijau-950 hover:text-hijau-700"
                :aria-expanded="faqBuka === i"
                :aria-controls="`faq-${i}`"
                @click="faqBuka = faqBuka === i ? -1 : i"
              >
                {{ f.q }}
                <span class="grid size-8 shrink-0 place-items-center rounded-full bg-hijau-50 text-hijau-800 transition-transform duration-200" :class="faqBuka === i ? 'rotate-45 bg-emas-500' : ''">
                  <Plus :size="18" :stroke-width="2.4" />
                </span>
              </button>
            </h3>
            <div :id="`faq-${i}`" class="grid transition-[grid-template-rows] duration-300" :class="faqBuka === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
              <p class="overflow-hidden pr-12 text-tinta-soft" :class="faqBuka === i ? 'pb-5' : ''">{{ f.a }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- ========== CTA ========== -->
  <section class="wrap pb-20">
    <div class="anyaman relative overflow-hidden rounded-[32px] bg-hijau-900 px-7 py-12 text-white md:px-14">
      <img src="/img/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -bottom-16 -right-10 w-64 opacity-30" />
      <div class="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div class="max-w-xl">
          <h2 class="judul-2">Siap mengajukan pengujian?</h2>
          <p class="mt-3 text-hijau-100/85">Masuk dengan akun Google, lalu isi formulir. Kode akses dan riwayat permohonan tersimpan di akun Anda.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <a href="#" class="btn btn-emas"><LogIn :size="18" /> Masuk dengan Google</a>
          <a href="#" class="btn btn-garis-terang"><Search :size="18" /> Lacak permohonan</a>
        </div>
      </div>
    </div>
  </section>
</template>
