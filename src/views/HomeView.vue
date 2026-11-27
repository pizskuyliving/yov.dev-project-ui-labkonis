<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import {
  ArrowRight, Search, ShieldCheck, Award, Landmark, Droplets, Mountain, Building2, MapPin,
  BookOpen, Users, Handshake, Plus, Lock,
} from 'lucide-vue-next'
import SectionHead from '@/components/ui/SectionHead.vue'
import GaleriSorot from '@/components/home/GaleriSorot.vue'
import { layanan, akreditasi, faq } from '@/data/site'

const ikonLayanan = { air: Droplets, tanah: Mountain, bangunan: Building2, sampel: MapPin }
const faqBuka = ref(-1)

/* Hero: dua foto bergantian seperti situs asli (berhenti saat kursor di atas foto) */
const heroMedia = [
  { src: '/img/foto-penetrasi-aspal.webp', alt: 'Petugas menuang aspal ke cawan uji penetrasi di UPT Laboratorium Bahan Konstruksi', label: 'Uji Penetrasi Aspal', posisi: '50% 62%' },
  { src: '/img/foto-detail-aspal.webp', alt: 'Detail proses penuangan sampel aspal dalam pengujian laboratorium', label: 'Detail Pengujian Aspal', posisi: '50% 50%' },
]
const heroAktif = ref(0)
const heroItem = computed(() => heroMedia[heroAktif.value])
let heroTimer = null
const heroJalan = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  heroBerhenti()
  heroTimer = setInterval(() => (heroAktif.value = (heroAktif.value + 1) % heroMedia.length), 7000)
}
const heroBerhenti = () => clearInterval(heroTimer)
const heroPilih = (i) => { heroAktif.value = i; heroJalan() }
onMounted(heroJalan)
onBeforeUnmount(heroBerhenti)

const nilai = [
  { ikon: BookOpen, judul: 'Warisan', teks: 'Motif anyaman dan warna Riau sebagai bahasa visual yang dikurasi bersama perajin lokal.' },
  { ikon: Users, judul: 'Wawasan', teks: 'Edukasi pengujian bahan konstruksi dalam bahasa yang mudah dipahami publik.' },
  { ikon: Handshake, judul: 'Kolaborasi', teks: 'Ruang kerja sama dengan kampus, asosiasi, kontraktor, dan komunitas Melayu Riau.' },
]
</script>

<template>
  <!-- ========== HERO ========== -->
  <section class="relative overflow-hidden bg-gading">
    <div class="wrap relative grid items-center gap-12 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-20">
      <div>
        <p class="eyebrow">UPT Laboratorium Bahan Konstruksi · Provinsi Riau</p>
        <h1 class="judul-1 mt-4 text-hijau-950">Sains yang presisi,<br /><span class="text-hijau-700">tumbuh dari tanah Melayu.</span></h1>
        <p class="lead mt-6 max-w-xl">
          LABKONIS menyatukan pengajuan, pengujian, pembayaran, dan hasil uji bahan konstruksi dalam satu portal yang transparan dirancang untuk Riau, dari hulu sungai sampai proyek pembangunan.
        </p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="/masuk" class="btn btn-hijau"><Lock :size="18" /> Masuk untuk Mengajukan <ArrowRight :size="18" /></a>
          <a href="/akses" class="btn btn-garis"><Search :size="18" /> Lacak Permohonan</a>
        </div>
        <p class="mt-3 text-sm text-tinta-muted">Wajib akun Google · kode akses dikirim ke email Anda.</p>

        <ul class="mt-8 flex flex-wrap gap-2.5 text-[0.8rem] font-bold text-tinta-soft">
          <li class="flex items-center gap-2 rounded-full border border-garis bg-white px-3.5 py-2"><ShieldCheck :size="16" class="text-hijau-700" /> KAN LP-750-IDN</li>
          <li class="flex items-center gap-2 rounded-full border border-garis bg-white px-3.5 py-2"><Award :size="16" class="text-hijau-700" /> Registrasi Laboratorium Lingkungan</li>
          <li class="flex items-center gap-2 rounded-full border border-garis bg-white px-3.5 py-2"><Landmark :size="16" class="text-hijau-700" /> UPT DPUPRPKPP Riau</li>
        </ul>
      </div>

      <!-- Foto dalam bingkai lengkung -->
      <div class="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
        <img src="/img/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -right-8 -top-6 w-28 rotate-12 sm:-right-16 sm:w-40" />
        <img src="/img/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -bottom-2 -left-12 hidden w-32 -scale-x-100 -rotate-12 opacity-80 sm:block" />
        <div class="relative rounded-t-[200px] border-[3px] border-emas-500 bg-white p-3 shadow-angkat">
          <span class="absolute -top-7 left-1/2 z-10 grid size-14 -translate-x-1/2 place-items-center rounded-full border-[3px] border-emas-500 bg-white shadow-lembut">
            <img src="/img/logo-ikon.webp" alt="" class="size-9" />
          </span>
          <!-- Foto utuh tanpa tertutup teks; dua foto bergantian, aksi pengujian di tengah bingkai -->
          <div class="relative aspect-square overflow-hidden rounded-t-[188px] bg-hijau-950" @mouseenter="heroBerhenti" @mouseleave="heroJalan">
            <Transition name="hero-fade">
              <img :key="heroItem.src" :src="heroItem.src" :alt="heroItem.alt" width="880" height="880" class="absolute inset-0 size-full object-cover" :style="{ objectPosition: heroItem.posisi }" />
            </Transition>
          </div>
          <div class="anyaman flex items-end justify-between gap-3 rounded-b-[14px] bg-hijau-900 px-5 py-4">
            <div class="min-w-0">
              <p class="eyebrow !text-emas-400">Dokumentasi Laboratorium</p>
              <p class="mt-1 font-display text-lg leading-snug text-white sm:text-xl">Pengujian yang teliti, hasil yang dapat dilacak.</p>
              <p class="mt-1 text-xs text-hijau-100/80" aria-live="polite">{{ heroItem.label }} · UPT Laboratorium Bahan Konstruksi</p>
            </div>
            <div class="flex shrink-0 gap-1.5 pb-1" role="group" aria-label="Pilih foto">
              <button
                v-for="(m, i) in heroMedia"
                :key="m.src"
                type="button"
                class="h-2 rounded-full transition-all duration-300"
                :class="i === heroAktif ? 'w-6 bg-emas-500' : 'w-2 bg-white/40 hover:bg-white/70'"
                :aria-label="`Tampilkan foto ${m.label}`"
                :aria-pressed="i === heroAktif"
                @click="heroPilih(i)"
              />
            </div>
          </div>
        </div>
        <p class="mt-4 text-center">
          <span class="eyebrow block">Riau Melayu Modern</span>
          <span class="mt-1 block text-sm text-tinta-muted">Presisi laboratorium, akar budaya.</span>
        </p>
      </div>
    </div>
    <div class="pita-acanthus pointer-events-none absolute inset-x-0 bottom-0 h-7 md:h-9" aria-hidden="true" />
  </section>

  <!-- ========== LAYANAN ========== -->
  <section id="layanan" class="seksi scroll-mt-28">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHead eyebrow="Layanan" title="Yang dibutuhkan proyek Anda." />
        <p class="lead max-w-md">Empat unit layanan dengan personel, peralatan, dan ruang lingkup pengujian masing-masing. Pilih layanan, lalu lihat parameter dan tarifnya.</p>
      </div>

      <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        <li v-for="l in layanan" :key="l.kode" class="group relative flex flex-col overflow-hidden rounded-[24px] border border-garis bg-white p-5 transition-colors hover:border-hijau-700 sm:p-6">
          <span class="absolute inset-x-0 top-0 h-1.5 bg-emas-500" aria-hidden="true" />
          <span class="grid size-12 place-items-center rounded-2xl bg-hijau-50 text-hijau-700 transition-colors group-hover:bg-emas-500 group-hover:text-hijau-950">
            <component :is="ikonLayanan[l.kode]" :size="24" :stroke-width="1.8" />
          </span>
          <h3 class="mt-5 text-lg font-extrabold leading-snug text-hijau-950">{{ l.nama }}</h3>
          <p class="mt-2 grow text-[0.92rem] text-tinta-soft">{{ l.ringkas }}</p>
          <p class="mt-5 border-t border-garis pt-4 text-sm font-bold text-hijau-800">{{ l.jumlah }}</p>
        </li>
      </ul>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="/#tarif" class="btn btn-hijau">Rincian layanan &amp; tarif <ArrowRight :size="18" /></a>
        <RouterLink to="/panduan/alur" class="btn btn-garis">Alur layanan</RouterLink>
      </div>
    </div>
  </section>

  <!-- ========== ALUR (infografis) ========== -->
  <section id="alur" class="scroll-mt-28 bg-gading pb-14 pt-10 md:pb-20 md:pt-14">
    <div class="wrap">
      <figure class="overflow-hidden rounded-[24px] border-[3px] border-emas-500 bg-white p-2 shadow-lembut md:p-3">
        <!-- Di ponsel infografis tetap berukuran terbaca dan bisa digeser ke samping -->
        <div class="overflow-x-auto rounded-[16px] [scrollbar-width:thin] md:overflow-visible" tabindex="0" aria-label="Infografis alur pelayanan, geser untuk melihat semua tahap">
          <img src="/img/infografis-alur-pelayanan.webp" width="1672" height="941" alt="Infografis alur pelayanan laboratorium: sembilan tahap dari pengajuan permohonan sampai survei kepuasan pelanggan, dengan Jalur A dan Jalur B untuk sampel." class="w-full min-w-[760px] rounded-[16px] md:min-w-0" />
        </div>
      </figure>
      <div class="mt-6 flex justify-end">
        <RouterLink to="/panduan/alur" class="btn btn-hijau">Lihat Alur Secara Detail <ArrowRight :size="18" /></RouterLink>
      </div>
    </div>
  </section>

  <!-- ========== GALERI ========== -->
  <section class="seksi">
    <div class="wrap">
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHead eyebrow="Galeri" title="Dokumentasi Kegiatan" />
        <a href="/galeri" class="btn btn-garis shrink-0">Lihat semua dokumentasi <ArrowRight :size="18" /></a>
      </div>
      <div class="mt-10"><GaleriSorot /></div>
    </div>
  </section>

  <!-- ========== RIAU MELAYU MODERN ========== -->
  <section class="wrap pb-14 md:pb-20">
    <div class="anyaman relative overflow-hidden rounded-[28px] bg-hijau-900 px-6 py-10 text-white md:px-12 md:py-14">
      <img src="/img/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -right-10 -top-6 hidden w-64 opacity-40 md:block" />
      <div class="relative grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div>
          <p class="eyebrow !text-emas-400">Riau Melayu Modern</p>
          <h2 class="judul-2 mt-3">Bukan sekadar ornamen. Ini cara kami bekerja.</h2>
          <p class="mt-4 text-hijau-100/85">Presisi laboratorium dan ketelitian Melayu bukan dua hal yang bertentangan. Anyaman mengajarkan keteraturan; sungai mengajarkan keterbukaan; tenun mengajarkan kesabaran.</p>
          <RouterLink to="/profil" class="mt-6 inline-flex items-center gap-2 font-bold text-emas-400 hover:text-emas-300">Kenali laboratorium kami <ArrowRight :size="18" /></RouterLink>
        </div>
        <ul class="grid gap-3 sm:grid-cols-3">
          <li v-for="n in nilai" :key="n.judul" class="flex gap-4 rounded-[20px] border border-white/15 bg-white/5 p-5 sm:block">
            <component :is="n.ikon" :size="24" :stroke-width="1.8" class="shrink-0 text-emas-400" />
            <div>
              <h3 class="font-extrabold sm:mt-4">{{ n.judul }}</h3>
              <p class="mt-1 text-sm text-hijau-100/80">{{ n.teks }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- ========== AKREDITASI ========== -->
  <section class="pb-14 md:pb-20">
    <div class="wrap">
      <SectionHead eyebrow="Kepercayaan" title="Akreditasi & registrasi." lead="Pengakuan formal atas kompetensi laboratorium kami." />
      <ul class="mt-8 grid gap-4 md:grid-cols-2">
        <li v-for="a in akreditasi" :key="a.kode" class="flex items-center gap-4 rounded-[24px] border border-garis bg-white p-4 sm:gap-5 sm:p-5">
          <span class="grid h-14 w-20 shrink-0 place-items-center rounded-xl bg-gading p-2 sm:h-16 sm:w-24"><img :src="a.logo" :alt="a.lembaga" class="max-h-full w-auto" /></span>
          <span class="min-w-0">
            <span class="eyebrow block !text-[0.65rem]">{{ a.label }}</span>
            <span class="mt-1 block font-extrabold text-hijau-950">{{ a.judul }}</span>
            <span class="block break-all text-sm font-semibold text-hijau-700">{{ a.nomor }}</span>
            <span class="block text-sm text-tinta-muted">{{ a.lembaga }}</span>
          </span>
        </li>
      </ul>
    </div>
  </section>

  <!-- ========== FAQ ========== -->
  <section class="seksi bg-gading">
    <div class="wrap max-w-[820px]">
      <SectionHead eyebrow="Pertanyaan Umum" title="Sebelum mengajukan." />
      <ul class="mt-8 space-y-3">
        <li v-for="(f, i) in faq" :key="f.q" class="rounded-2xl border border-garis bg-white">
          <h3>
            <button
              type="button"
              class="flex w-full items-center justify-between gap-6 px-5 py-4 text-left font-bold text-hijau-950 hover:text-hijau-700"
              :aria-expanded="faqBuka === i"
              :aria-controls="`faq-${i}`"
              @click="faqBuka = faqBuka === i ? -1 : i"
            >
              {{ f.q }}
              <span class="grid size-8 shrink-0 place-items-center rounded-full bg-hijau-50 text-hijau-800 transition-transform duration-200" :class="faqBuka === i ? 'rotate-45 !bg-emas-500' : ''">
                <Plus :size="18" :stroke-width="2.4" />
              </span>
            </button>
          </h3>
          <div :id="`faq-${i}`" class="grid transition-[grid-template-rows] duration-300" :class="faqBuka === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
            <p class="overflow-hidden px-5 text-tinta-soft" :class="faqBuka === i ? 'pb-5' : ''">{{ f.a }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <!-- ========== CTA ========== -->
  <section class="anyaman relative overflow-hidden bg-hijau-800 text-white">
    <div class="wrap relative flex flex-col justify-between gap-8 py-12 md:py-14 lg:flex-row lg:items-center">
      <div class="max-w-xl">
        <p class="eyebrow !text-emas-400">Mulai dari sini</p>
        <h2 class="judul-2 mt-3">Siap mengajukan pengujian?</h2>
        <p class="mt-3 text-hijau-100/85">Masuk dengan akun Google, lalu isi formulir. Kode akses dan riwayat permohonan tersimpan di akun Anda.</p>
      </div>
      <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href="/masuk" class="btn btn-emas"><Lock :size="18" /> Masuk dengan Google <ArrowRight :size="18" /></a>
        <a href="/akses" class="btn btn-garis-terang"><Search :size="18" /> Lacak Permohonan</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-fade-enter-active, .hero-fade-leave-active { transition: opacity 0.8s ease; }
.hero-fade-enter-from, .hero-fade-leave-to { opacity: 0; }
</style>
