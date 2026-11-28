<template>
  <GuestLayout>
    <div id="beranda" class="landing-melayu">
      <!-- ================= HERO ================= -->
      <section class="relative overflow-hidden bg-gading">
        <div class="wrap relative grid items-center gap-12 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-20">
          <div>
            <p class="eyebrow">UPT Laboratorium Bahan Konstruksi · Provinsi Riau</p>
            <h1 class="judul-1 mt-4 text-hijau-950">
              Sains yang presisi,<br />
              <span class="text-hijau-700">tumbuh dari tanah Melayu.</span>
            </h1>
            <p class="lead mt-6 max-w-xl">
              LABKONIS menyatukan pengajuan, pengujian, pembayaran, dan hasil uji bahan
              konstruksi dalam satu portal yang transparan dirancang untuk Riau, dari hulu
              sungai sampai proyek pembangunan.
            </p>
            <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/ajukan" data-cta="hero_ajukan" class="btn btn-hijau">
                <LockKeyhole :size="18" />
                <span>Masuk untuk Mengajukan</span>
                <ArrowRight :size="18" />
              </Link>
              <Link href="/pantau" data-cta="hero_pantau" class="btn btn-garis">
                <Search :size="18" />
                <span>Lacak Permohonan</span>
              </Link>
            </div>
            <p class="mt-3 text-sm text-tinta-muted">Wajib akun Google · kode akses dikirim ke email Anda.</p>

            <ul class="mt-8 flex flex-wrap gap-2.5 text-[0.8rem] font-bold text-tinta-soft">
              <li class="flex items-center gap-2 rounded-full border border-garis bg-white px-3.5 py-2">
                <ShieldCheck :size="16" class="text-hijau-700" /> KAN LP-750-IDN
              </li>
              <li class="flex items-center gap-2 rounded-full border border-garis bg-white px-3.5 py-2">
                <Award :size="16" class="text-hijau-700" /> Registrasi Laboratorium Lingkungan
              </li>
              <li class="flex items-center gap-2 rounded-full border border-garis bg-white px-3.5 py-2">
                <Landmark :size="16" class="text-hijau-700" /> UPT DPUPRPKPP Riau
              </li>
            </ul>
          </div>

          <!-- Dokumentasi dalam bingkai lengkung seperti jendela rumah Melayu -->
          <div class="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
            <img src="/images/portal/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -right-8 -top-6 w-28 rotate-12 sm:-right-16 sm:w-40" />
            <img src="/images/portal/orn-flourish.webp" alt="" aria-hidden="true" class="pointer-events-none absolute -bottom-2 -left-12 hidden w-32 -scale-x-100 -rotate-12 opacity-80 sm:block" />
            <div class="relative rounded-t-[200px] border-[3px] border-emas-500 bg-white p-3 shadow-angkat">
              <!-- Medali logo LABKONIS di puncak lengkung -->
              <span class="absolute -top-[30px] left-1/2 z-10 grid size-[60px] -translate-x-1/2 place-items-center rounded-full border-[3px] border-emas-500 bg-white shadow-lembut">
                <img src="/images/portal/labkonis-lambang.png" alt="" width="314" height="320" class="size-10 object-contain" />
              </span>
              <!-- Foto utuh tanpa tertutup teks; media bergantian, berhenti saat kursor di atasnya -->
              <div
                class="relative aspect-square overflow-hidden rounded-t-[188px] bg-hijau-950"
                @mouseenter="pauseHeroMedia"
                @mouseleave="resumeHeroMedia"
              >
                <Transition name="portal-fade">
                  <div :key="`${activeMedia}-${activeHeroMedia.src}`" class="absolute inset-0">
                    <video
                      v-if="activeHeroMedia.type === 'video'"
                      :src="activeHeroMedia.src"
                      :poster="activeHeroMedia.poster"
                      autoplay
                      muted
                      playsinline
                      :loop="heroMedia.length === 1"
                      class="size-full object-cover"
                      @ended="nextHeroMedia"
                    ></video>
                    <img
                      v-else
                      :src="activeHeroMedia.src"
                      :alt="activeHeroMedia.alt"
                      :style="{ objectPosition: activeHeroMedia.position ?? 'center' }"
                      class="size-full object-cover"
                      loading="eager"
                    />
                  </div>
                </Transition>
              </div>
              <div class="anyaman flex items-end justify-between gap-3 rounded-b-[14px] bg-hijau-900 px-5 py-4">
                <div class="min-w-0">
                  <p class="eyebrow !text-emas-400">Dokumentasi Laboratorium</p>
                  <p class="mt-1 font-melayu text-lg leading-snug text-white sm:text-xl">Pengujian yang teliti, hasil yang dapat dilacak.</p>
                  <p class="mt-1 text-xs text-hijau-100/80" aria-live="polite">{{ activeHeroMedia.label }} · UPT Laboratorium Bahan Konstruksi</p>
                </div>
                <div v-if="heroMedia.length > 1" class="flex shrink-0 gap-1.5 pb-1" role="group" aria-label="Navigasi dokumentasi laboratorium">
                  <button
                    v-for="(media, index) in heroMedia"
                    :key="`${media.src}-${index}`"
                    type="button"
                    class="h-2 rounded-full transition-all duration-300"
                    :class="activeMedia === index ? 'w-6 bg-emas-500' : 'w-2 bg-white/40 hover:bg-white/70'"
                    :aria-label="`Tampilkan ${media.label}`"
                    :aria-current="activeMedia === index ? 'true' : undefined"
                    @click="pilihHeroMedia(index)"
                  ></button>
                </div>
              </div>
            </div>
            <div class="motif-melayu-edge mx-auto mt-4 h-6 w-2/3" aria-hidden="true"></div>
            <p class="mt-2 text-center">
              <span class="eyebrow block">Riau Melayu Modern</span>
              <span class="mt-1 block text-sm text-tinta-muted">Presisi laboratorium, akar budaya.</span>
            </p>
          </div>
        </div>
        <div class="pita-acanthus pointer-events-none absolute inset-x-0 bottom-0 h-7 md:h-9" aria-hidden="true"></div>
      </section>

      <!-- ================= LAYANAN ================= -->
      <section id="layanan" class="seksi scroll-mt-28">
        <div class="wrap">
          <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div class="max-w-2xl">
              <p class="eyebrow mb-3">Layanan</p>
              <h2 class="judul-2 text-hijau-950">Yang dibutuhkan proyek Anda.</h2>
              <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true"></div>
            </div>
            <p class="lead max-w-md">
              Empat unit layanan dengan personel, peralatan, dan ruang lingkup pengujian
              masing-masing. Pilih layanan, lalu lihat parameter dan tarifnya.
            </p>
          </div>

          <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            <li
              v-for="lab in laboratorium"
              :key="lab.kode"
              class="group relative flex flex-col overflow-hidden rounded-[24px] border border-garis bg-white p-5 transition-colors hover:border-hijau-700 sm:p-6"
            >
              <span class="absolute inset-x-0 top-0 h-1.5 bg-emas-500" aria-hidden="true"></span>
              <span class="motif-pucuk pointer-events-none absolute -bottom-6 -right-6 size-28 opacity-70 transition-opacity group-hover:opacity-100" aria-hidden="true"></span>
              <span class="relative grid size-12 place-items-center rounded-2xl bg-hijau-50 text-hijau-700 transition-colors group-hover:bg-emas-500 group-hover:text-hijau-950">
                <component :is="ikonLab(lab.kode)" :size="24" :stroke-width="1.8" />
              </span>
              <h3 class="relative mt-5 text-lg font-extrabold leading-snug text-hijau-950">{{ lab.nama }}</h3>
              <p class="relative mt-2 grow text-[0.92rem] text-tinta-soft">{{ lab.deskripsi }}</p>
              <p class="relative mt-5 border-t border-garis pt-4 text-sm font-bold text-hijau-800">
                {{ lab.jumlah_tampil }} {{ lab.satuan_tampil }}
              </p>
            </li>
          </ul>
          <div class="mt-8 flex flex-wrap gap-3">
            <Link href="/layanan" class="btn btn-hijau">
              <span>Rincian layanan &amp; tarif</span>
              <ArrowRight :size="18" />
            </Link>
            <Link href="/panduan/alur" class="btn btn-garis">Alur layanan</Link>
          </div>
        </div>
      </section>

      <!-- ================= ALUR PELAYANAN (garis waktu) ================= -->
      <section id="alur" class="scroll-mt-28 bg-gading pb-14 pt-10 md:pb-20 md:pt-14">
        <div ref="alurIsometrik" class="wrap alur-isometrik alur-polos" :class="{ 'is-visible': alurTampil }">
          <AlurGarisWaktu />
          <div class="alur-isometrik-action mt-6 flex justify-end">
            <Link href="/panduan/alur" class="btn btn-hijau">
              <span>Lihat Alur Secara Detail</span>
              <ArrowRight :size="18" />
            </Link>
          </div>
        </div>
      </section>

      <!-- ================= GALERI ================= -->
      <section id="galeri" class="seksi scroll-mt-28">
        <div class="wrap">
          <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div class="max-w-2xl">
              <p class="eyebrow mb-3">Galeri</p>
              <h2 class="judul-2 text-hijau-950">Dokumentasi Kegiatan</h2>
              <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true"></div>
            </div>
            <Link href="/galeri" class="btn btn-garis shrink-0">
              <span>Lihat semua dokumentasi</span>
              <ArrowRight :size="18" />
            </Link>
          </div>

          <div v-if="fotoGaleri.length" class="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_1fr]">
            <!-- Foto besar di kiri; berubah mengikuti kartu yang dipilih, bisa digeser di ponsel -->
            <div
              class="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[24px] bg-hijau-950 lg:aspect-auto lg:min-h-[400px]"
              @touchstart.passive="mulaiGeserGaleri"
              @touchend.passive="selesaiGeserGaleri"
            >
              <Transition name="galeri-feature" mode="out-in">
                <Link
                  :key="galeriAktifFoto.id"
                  href="/galeri"
                  class="absolute inset-0 block"
                  :aria-label="`Buka galeri: ${galeriAktifFoto.judul}`"
                  @click="cegahKlikGaleri"
                >
                  <img :src="galeriAktifFoto.url" :alt="galeriAktifFoto.judul" class="absolute inset-0 size-full object-cover" />
                  <div class="absolute inset-0 bg-gradient-to-t from-hijau-950/90 via-hijau-950/10 to-transparent"></div>
                  <div class="absolute inset-x-0 bottom-0 p-5 md:p-7">
                    <p class="eyebrow !text-emas-400">Dokumentasi Laboratorium</p>
                    <p class="mt-1 font-melayu text-2xl text-white md:text-3xl">{{ galeriAktifFoto.judul }}</p>
                    <p v-if="galeriAktifFoto.keterangan" class="mt-1 text-sm text-hijau-100/85">{{ galeriAktifFoto.keterangan }}</p>
                  </div>
                </Link>
              </Transition>
            </div>

            <!-- Tiga kartu: kartu pertama aktif dan menjadi penanda foto besar -->
            <div class="flex min-w-0 flex-col">
              <ul
                ref="daftarGaleri"
                class="-mx-1 flex grow snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0"
                aria-label="Pilih foto"
              >
                <li v-for="(kartu, posisi) in kartuGaleri" :key="kartu.id" class="w-[168px] shrink-0 snap-start sm:w-[190px] lg:w-auto">
                  <button
                    type="button"
                    class="flex h-full w-full flex-col rounded-[20px] border p-3 text-left transition-colors sm:p-4"
                    :class="posisi === 0 ? 'border-hijau-800 bg-hijau-800 text-white' : 'border-garis bg-white hover:border-hijau-700'"
                    :aria-label="`Tampilkan ${kartu.judul}`"
                    :aria-pressed="galeriAktif === kartu.index"
                    @click="pilihGaleri(kartu.index)"
                  >
                    <span class="eyebrow !text-[0.62rem] !tracking-[0.1em]" :class="posisi === 0 && '!text-emas-400'">
                      {{ posisi === 0 ? 'Sedang ditampilkan' : 'Dokumentasi' }}
                    </span>
                    <span class="mt-2 text-[0.95rem] font-extrabold leading-snug" :class="posisi === 0 ? 'text-white' : 'text-hijau-950'">{{ kartu.judul }}</span>
                    <span class="mt-2 hidden grow text-sm sm:block" :class="posisi === 0 ? 'text-hijau-100/85' : 'text-tinta-muted'">{{ kartu.keterangan }}</span>
                    <span class="mt-4 flex items-center justify-between text-[0.65rem] font-bold uppercase tracking-[0.1em]" :class="posisi === 0 ? 'text-hijau-100' : 'text-tinta-muted'">
                      <span class="hidden sm:inline">{{ posisi === 0 ? 'Foto utama' : 'Tampilkan' }}</span>
                      <span class="grid size-7 place-items-center rounded-full border" :class="posisi === 0 ? 'border-white/40' : 'border-garis'">
                        <ArrowUpRight :size="14" />
                      </span>
                    </span>
                  </button>
                </li>
              </ul>
              <div class="mt-4 flex items-center justify-between">
                <p class="flex items-center gap-3 text-sm text-tinta-muted">
                  <span class="font-bold text-hijau-900">{{ String(galeriAktif + 1).padStart(2, '0') }}</span>
                  <span class="h-px w-8 bg-garis" aria-hidden="true"></span>
                  <span>{{ String(fotoGaleri.length).padStart(2, '0') }}</span>
                  <span class="hidden sm:inline">· Geser foto untuk melihat lainnya</span>
                </p>
                <div class="flex gap-2">
                  <button type="button" class="grid size-11 place-items-center rounded-full border-2 border-hijau-900/15 hover:border-hijau-900/40" aria-label="Dokumentasi sebelumnya" @click="geserGaleri(-1)">
                    <ArrowLeft :size="18" />
                  </button>
                  <button type="button" class="grid size-11 place-items-center rounded-full border-2 border-hijau-900/15 hover:border-hijau-900/40" aria-label="Dokumentasi berikutnya" @click="geserGaleri(1)">
                    <ArrowRight :size="18" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="mt-10 flex flex-col items-start gap-4 rounded-[24px] border border-dashed border-garis bg-gading p-8">
            <p class="text-tinta-soft">Belum ada dokumentasi yang dipublikasikan.</p>
            <Link href="/galeri" class="btn btn-garis">
              <span>Buka galeri</span>
              <ArrowRight :size="16" />
            </Link>
          </div>
        </div>
      </section>

      <!-- ================= RIAU MELAYU MODERN ================= -->
      <section class="wrap pb-14 md:pb-20">
        <div class="anyaman relative overflow-hidden rounded-[28px] bg-hijau-900 px-6 py-10 text-white md:px-12 md:py-14">
          <img
            src="/images/portal/orn-flourish.webp"
            alt=""
            aria-hidden="true"
            data-parallax="0.06"
            class="pointer-events-none absolute -right-10 -top-6 hidden w-64 opacity-40 md:block"
          />
          <div class="relative grid gap-10 xl:grid-cols-[1fr_1.35fr] xl:items-center">
            <div>
              <p class="eyebrow !text-emas-400">Riau Melayu Modern</p>
              <h2 class="judul-2 mt-3">Bukan sekadar ornamen. Ini cara kami bekerja.</h2>
              <p class="mt-4 max-w-xl text-hijau-100/85">
                Presisi laboratorium dan ketelitian Melayu bukan dua hal yang bertentangan.
                Anyaman mengajarkan keteraturan; sungai mengajarkan keterbukaan; tenun
                mengajarkan kesabaran.
              </p>
              <Link href="/profil" class="mt-6 inline-flex items-center gap-2 font-bold text-emas-400 hover:text-emas-300">
                Kenali laboratorium kami <ArrowRight :size="18" />
              </Link>
            </div>
            <ul class="grid gap-3 sm:grid-cols-3">
              <li v-for="p in pilar" :key="p.judul" class="flex gap-4 rounded-[20px] border border-white/15 bg-white/5 p-5 sm:block">
                <component :is="p.icon" :size="24" :stroke-width="1.8" class="shrink-0 text-emas-400" />
                <div>
                  <h3 class="font-extrabold sm:mt-4">{{ p.judul }}</h3>
                  <p class="mt-1 text-sm text-hijau-100/80">{{ p.isi }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- ================= AKREDITASI ================= -->
      <section v-if="kredensial.length" class="relative pb-14 md:pb-20">
        <div class="motif-anyaman pointer-events-none absolute inset-x-0 bottom-0 top-1/3 [mask-image:linear-gradient(to_bottom,transparent,black_40%)]" aria-hidden="true"></div>
        <div class="wrap relative">
          <div class="max-w-2xl">
            <p class="eyebrow mb-3">Kepercayaan</p>
            <h2 class="judul-2 text-hijau-950">Akreditasi &amp; registrasi.</h2>
            <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true"></div>
            <p class="lead mt-4">Pengakuan formal atas kompetensi laboratorium kami.</p>
          </div>
          <ul class="mt-8 grid gap-4 md:grid-cols-2">
            <li v-for="s in kredensial" :key="s.id" class="rounded-[24px] border border-garis bg-white p-4 sm:p-5">
              <div class="flex items-center gap-4 sm:gap-5">
                <span class="grid h-14 w-20 shrink-0 place-items-center rounded-xl bg-gading p-2 sm:h-16 sm:w-24">
                  <img
                    :src="s.jenis === 'KLHK' ? '/images/portal/logo-klhk-lambang.png' : '/images/brand/logo-kan-mark.png'"
                    :alt="s.jenis_label"
                    class="max-h-full w-auto object-contain"
                  />
                </span>
                <span class="min-w-0">
                  <span class="eyebrow block !text-[0.65rem]">{{ s.jenis_label }}</span>
                  <span class="mt-1 block font-extrabold text-hijau-950">{{ s.nama }}</span>
                  <span class="block break-all text-sm font-semibold text-hijau-700">{{ s.nomor }}</span>
                  <span v-if="s.penerbit" class="block text-sm text-tinta-muted">{{ s.penerbit }}</span>
                  <a v-if="s.url" :href="s.url" target="_blank" rel="noopener" class="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-hijau-800 hover:text-hijau-700">
                    <Eye :size="15" /> Lihat sertifikat
                  </a>
                </span>
              </div>
              <div v-if="s.pendukung?.length" class="mt-4 border-t border-garis pt-4">
                <p class="eyebrow !text-[0.65rem] !text-tinta-muted">Lampiran &amp; suplemen</p>
                <div class="mt-2 flex flex-wrap gap-2">
                  <a
                    v-for="d in s.pendukung"
                    :key="d.id"
                    :href="d.url"
                    target="_blank"
                    rel="noopener"
                    class="inline-flex items-center gap-1.5 rounded-full border border-garis px-3 py-1.5 text-xs font-bold text-hijau-900 hover:border-hijau-700"
                  >
                    <FileText :size="14" />
                    <span>{{ d.nama }}</span>
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <!-- ================= FAQ ================= -->
      <section class="seksi relative bg-gading">
        <div class="motif-ombak pointer-events-none absolute inset-x-0 bottom-0 h-20" aria-hidden="true"></div>
        <div class="wrap relative max-w-[820px]">
          <p class="eyebrow mb-3">Pertanyaan umum</p>
          <h2 class="judul-2 text-hijau-950">Sebelum mengajukan.</h2>
          <div class="pita-songket-tipis mt-4 w-24" aria-hidden="true"></div>
          <ul class="mt-8 space-y-3">
            <li v-for="(f, i) in faq" :key="f.tanya" class="rounded-2xl border border-garis bg-white">
              <h3>
                <button
                  type="button"
                  class="flex w-full items-center justify-between gap-6 px-5 py-4 text-left font-bold text-hijau-950 hover:text-hijau-700"
                  :aria-expanded="faqBuka === i"
                  :aria-controls="`faq-${i}`"
                  @click="faqBuka = faqBuka === i ? -1 : i"
                >
                  {{ f.tanya }}
                  <span
                    class="grid size-8 shrink-0 place-items-center rounded-full bg-hijau-50 text-hijau-800 transition-transform duration-200"
                    :class="faqBuka === i && 'rotate-45 !bg-emas-500'"
                  >
                    <Plus :size="18" :stroke-width="2.4" />
                  </span>
                </button>
              </h3>
              <div :id="`faq-${i}`" class="grid transition-[grid-template-rows] duration-300" :class="faqBuka === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
                <p class="overflow-hidden px-5 text-tinta-soft" :class="faqBuka === i && 'pb-5'">{{ f.jawab }}</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <!-- ================= CTA ================= -->
      <section class="anyaman relative overflow-hidden bg-hijau-800 text-white">
        <div class="motif-melayu pointer-events-none absolute right-0 top-0 hidden h-full w-[420px] opacity-60 md:block" aria-hidden="true"></div>
        <div class="wrap relative flex flex-col justify-between gap-8 py-12 md:py-14 lg:flex-row lg:items-center">
          <div class="max-w-xl">
            <p class="eyebrow !text-emas-400">Mulai dari sini</p>
            <h2 class="judul-2 mt-3">Siap mengajukan pengujian?</h2>
            <p class="mt-3 text-hijau-100/85">
              Masuk dengan akun Google, lalu isi formulir. Kode akses dan riwayat permohonan
              tersimpan di akun Anda.
            </p>
          </div>
          <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/ajukan" data-cta="bottom_ajukan" class="btn btn-emas">
              <LockKeyhole :size="18" />
              <span>Masuk dengan Google</span>
              <ArrowRight :size="18" />
            </Link>
            <Link href="/pantau" data-cta="bottom_pantau" class="btn btn-garis-terang">
              <Search :size="18" />
              <span>Lacak Permohonan</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  </GuestLayout>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { Link } from '@inertiajs/vue3';
import AlurGarisWaktu from '@/Components/AlurGarisWaktu.vue';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import { gsap, reducedMotion } from '@/gsap-setup';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Droplets,
  Eye,
  FileText,
  Handshake,
  Landmark,
  LockKeyhole,
  MapPin,
  Mountain,
  Plus,
  Search,
  ShieldCheck,
  Users,
} from '@lucide/vue';

const props = defineProps({
  laboratorium: { type: Array, default: () => [] },
  sertifikat: { type: Array, default: () => [] },
  galeri: { type: Array, default: () => [] },
});

/** Dokumentasi terbaru yang tampil sebagai pratinjau di beranda. */
const fotoGaleri = computed(() => props.galeri.filter((item) => item.jenis !== 'PDF').slice(0, 8));
const galeriAktif = ref(0);
const galeriAktifFoto = computed(() => fotoGaleri.value[galeriAktif.value] ?? fotoGaleri.value[0]);

/**
 * Tiga kartu di kanan: foto aktif lebih dulu, lalu dua dokumentasi berikutnya.
 * Dengan begitu foto besar dan kartu selalu berbicara tentang hal yang sama.
 */
const kartuGaleri = computed(() => {
  const total = fotoGaleri.value.length;
  if (!total) return [];

  return Array.from({ length: Math.min(3, total) }, (_, posisi) => {
    const index = (galeriAktif.value + posisi) % total;

    return { ...fotoGaleri.value[index], index };
  });
});

const pilihGaleri = (index) => {
  galeriAktif.value = index;
};

const geserGaleri = (arah) => {
  const total = fotoGaleri.value.length;
  if (total < 2) return;

  galeriAktif.value = (galeriAktif.value + arah + total) % total;
};

// Di ponsel kartu berupa deret geser; kembalikan ke awal setiap foto aktif berganti.
const daftarGaleri = ref(null);
watch(galeriAktif, () => daftarGaleri.value?.scrollTo({ left: 0, behavior: reducedMotion() ? 'auto' : 'smooth' }));

let galeriMulaiX = null;
let galeriBaruSwipe = false;

const mulaiGeserGaleri = (event) => {
  galeriMulaiX = event.touches?.[0]?.clientX ?? null;
  galeriBaruSwipe = false;
};

const selesaiGeserGaleri = (event) => {
  if (galeriMulaiX === null) return;

  const akhirX = event.changedTouches?.[0]?.clientX ?? galeriMulaiX;
  const jarak = akhirX - galeriMulaiX;
  galeriMulaiX = null;

  if (Math.abs(jarak) < 36) return;

  galeriBaruSwipe = true;
  geserGaleri(jarak > 0 ? -1 : 1);
  window.setTimeout(() => {
    galeriBaruSwipe = false;
  }, 0);
};

const cegahKlikGaleri = (event) => {
  if (!galeriBaruSwipe) return;
  event.preventDefault();
  event.stopPropagation();
};

/** Kredensial hanya dua; lampiran dan suplemen KAN menjadi dokumen pendukung. */
const kredensial = computed(() => {
  const kan = props.sertifikat.find(
    (s) => s.jenis === 'KAN' && !/lampiran|suplemen/i.test(s.nama),
  );

  const klhk = props.sertifikat.find((s) => s.jenis === 'KLHK');

  const pendukung = props.sertifikat.filter((s) => /lampiran|suplemen/i.test(s.nama));

  return [
    kan ? { ...kan, pendukung } : null,
    klhk,
  ].filter(Boolean);
});

const pilar = [
  { judul: 'Warisan', isi: 'Motif anyaman dan warna Riau sebagai bahasa visual yang dikurasi bersama perajin lokal.', icon: BookOpen },
  { judul: 'Wawasan', isi: 'Edukasi pengujian bahan konstruksi dalam bahasa yang mudah dipahami publik.', icon: Users },
  { judul: 'Kolaborasi', isi: 'Ruang kerja sama dengan kampus, asosiasi, kontraktor, dan komunitas Melayu Riau.', icon: Handshake },
];

const faq = [
  { tanya: 'Apakah harus punya akun untuk mengajukan?', jawab: 'Ya. Pengajuan baru memerlukan akun Google. Akun dipakai untuk mengirim kode akses dan menghubungkan riwayat permohonan.' },
  { tanya: 'Bagaimana cara memantau permohonan?', jawab: 'Gunakan nomor persetujuan layanan (NPL) pada halaman Pantau Progres. Untuk rincian lengkap, buka permohonan dengan nomor permohonan dan kode akses dari email Anda.' },
  { tanya: 'Berapa lama pengujian?', jawab: 'Durasi bergantung pada jenis parameter dan antrean laboratorium. Perkiraan waktu tampil pada detail layanan.' },
  { tanya: 'Bagaimana pembayaran?', jawab: 'Tagihan terbit setelah Persetujuan Layanan. Pembayaran dilakukan melalui transfer dan bukti diunggah ke sistem.' },
  { tanya: 'Apakah sampel bisa diambil petugas?', jawab: 'Bisa, untuk layanan yang memerlukan pengambilan di lokasi. Jadwal dan petugas akan diatur oleh Koordinator Teknis.' },
];
const faqBuka = ref(-1);

/**
 * Media hero, tampil dalam bingkai persegi.
 * Untuk video cukup tambahkan objek
 * { type: 'video', src: '/images/landing/hero-lab.mp4', poster: '/images/landing/lab-pengujian.jpg', label: 'Aktivitas laboratorium' }.
 */
const heroMedia = [
  {
    type: 'image',
    src: '/images/landing/lab-pengujian.jpg',
    alt: 'Teknisi melakukan pengujian sampel di Laboratorium Bahan Konstruksi',
    label: 'Uji Penetrasi Aspal',
    position: '42% 50%',
    duration: 7000,
  },
  {
    type: 'image',
    src: '/images/landing/lab-pengujian-detail.jpg',
    alt: 'Detail proses penuangan sampel aspal dalam pengujian laboratorium',
    label: 'Detail Pengujian Aspal',
    position: '40% 50%',
    duration: 7000,
  },
];

const activeMedia = ref(0);
const activeHeroMedia = computed(() => heroMedia[activeMedia.value] ?? heroMedia[0]);

const alurIsometrik = ref(null);
const alurTampil = ref(false);
let alurObserver = null;
let alurFallback = null;

const siapkanAnimasiAlur = () => {
  if (!alurIsometrik.value) {
    return;
  }

  if (reducedMotion() || typeof IntersectionObserver === 'undefined') {
    alurTampil.value = true;
    return;
  }

  alurFallback = window.setTimeout(() => {
    alurTampil.value = true;
    alurObserver?.disconnect();
    alurObserver = null;
  }, 4500);

  alurObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return;
      }

      alurTampil.value = true;
      window.clearTimeout(alurFallback);
      alurFallback = null;
      alurObserver?.disconnect();
      alurObserver = null;
    },
    { threshold: 0.16, rootMargin: '0px 0px -80px 0px' },
  );

  alurObserver.observe(alurIsometrik.value);
};

let mediaTimer = null;
let mediaPaused = false;

const bersihkanMediaTimer = () => {
  if (mediaTimer) {
    clearTimeout(mediaTimer);
    mediaTimer = null;
  }
};

const jadwalkanMedia = () => {
  bersihkanMediaTimer();

  if (mediaPaused || reducedMotion() || heroMedia.length < 2) {
    return;
  }

  if (activeHeroMedia.value.type === 'video') {
    return;
  }

  mediaTimer = setTimeout(() => {
    nextHeroMedia();
  }, activeHeroMedia.value.duration ?? 7000);
};

const nextHeroMedia = () => {
  if (heroMedia.length < 2) {
    return;
  }

  activeMedia.value = (activeMedia.value + 1) % heroMedia.length;
  jadwalkanMedia();
};

const pilihHeroMedia = (index) => {
  activeMedia.value = index;
  jadwalkanMedia();
};

const pauseHeroMedia = () => {
  mediaPaused = true;
  bersihkanMediaTimer();
};

const resumeHeroMedia = () => {
  mediaPaused = false;
  jadwalkanMedia();
};

let parallaxContext = null;

onMounted(() => {
  siapkanAnimasiAlur();

  if (reducedMotion()) return;

  parallaxContext = gsap.context(() => {
    gsap.utils.toArray('[data-parallax]').forEach((element) => {
      const speed = Number(element.dataset.parallax || 0.08);
      const distance = Math.max(16, speed * 260);

      gsap.fromTo(
        element,
        { y: distance },
        {
          y: -distance,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      );
    });
  });

  jadwalkanMedia();
});

onUnmounted(() => {
  parallaxContext?.revert();
  parallaxContext = null;
  alurObserver?.disconnect();
  alurObserver = null;
  window.clearTimeout(alurFallback);
  alurFallback = null;
  bersihkanMediaTimer();
});

/** Ikon mengikuti kode laboratorium. */
const ikonLab = (kode) =>
  ({
    AIR: Droplets,
    TANAH: Mountain,
    BANGUNAN: Building2,
    SAMPLING: MapPin,
  })[kode] ?? Building2;
</script>
