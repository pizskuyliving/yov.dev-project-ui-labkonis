<template>
  <!-- .portal-labkonis mengaktifkan tampilan Riau Melayu di styles.css (hanya di portal publik). -->
  <div class="portal-labkonis flex min-h-[100dvh] flex-col bg-white text-tinta antialiased">
    <a
      href="#konten-utama"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-emas-500 focus:px-4 focus:py-2 focus:font-bold focus:text-tinta"
    >
      Lewati ke konten utama
    </a>

    <AppAlert />
    <SeoHead />
    <WelcomeIntro />

    <!-- ================= BAR INSTANSI INDUK =================
         Ikut tergulir; hanya header di bawahnya yang menempel.
         pl-* memberi ruang untuk lencana logo yang menggantung di kiri. -->
    <div class="bg-hijau-950 text-[0.8rem] text-hijau-100 print:hidden">
      <div class="wrap-lebar flex h-10 items-center justify-between gap-4">
        <p class="min-w-0 truncate pl-[86px] lg:pl-[102px]">
          <span class="font-bold text-white">Dinas PUPRPKPP Provinsi Riau</span>
          <span class="hidden lg:inline"> &nbsp;&bull;&nbsp; UPT Laboratorium Bahan Konstruksi</span>
        </p>
        <div class="hidden shrink-0 items-center gap-5 whitespace-nowrap font-semibold md:flex">
          <Link href="/pantau" class="hover:text-emas-400">Pantau Progres</Link>
          <Link href="/verifikasi" class="hover:text-emas-400">Periksa Dokumen</Link>
          <a href="tel:+628117672244" class="font-bold text-emas-400 hover:text-emas-300">0811-7672-244</a>
        </div>
      </div>
    </div>

    <!-- ================= HEADER PUBLIK ================= -->
    <header ref="headerEl" class="sticky top-0 z-[55] print:hidden" :class="scrolled ? 'shadow-lembut' : ''">
      <div class="relative bg-white">
        <div class="wrap-lebar flex h-[76px] items-center gap-3 lg:h-[84px]">
          <!-- Lencana logo berbentuk tumpal (pucuk rebung): menggantung dari tepi atas bar instansi, garis emas di dalam, ujung bawah lancip.
               Tiga lapis dengan clip-path yang sama (bingkai hijau tua, garis emas, isi hijau) agar garis emas ikut ujung lancip. -->
          <Link
            href="/"
            class="lencana group relative z-10 -mt-10 shrink-0 self-start"
            aria-label="LABKONIS, ke beranda"
          >
            <span class="panji block bg-hijau-950 px-[5px] pb-[5px]">
            <span class="panji block bg-emas-500 px-[2px] pb-[2px]">
            <span class="panji flex flex-col items-center bg-hijau-900 px-2 pb-7 pt-[52px] lg:px-2.5 lg:pb-8 lg:pt-[56px]">
              <img
                src="/images/portal/labkonis-lambang.png"
                alt=""
                width="314"
                height="320"
                class="lambang h-[44px] w-auto transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 lg:h-[56px]"
              />
            </span>
            </span>
            </span>
          </Link>

          <Link href="/" class="mr-auto shrink-0 leading-tight xl:mr-2.5" tabindex="-1">
            <span class="block font-melayu text-xl text-hijau-900 lg:text-[1.35rem]">LABKONIS</span>
            <span class="hidden whitespace-nowrap text-[0.7rem] font-semibold text-tinta-soft sm:block">Laboratorium Bahan Konstruksi</span>
          </Link>

          <!-- Menu utama. Butir: halaman (href), bagian beranda (id), atau dropdown (sub). -->
          <nav class="hidden min-w-0 flex-1 justify-center xl:flex" aria-label="Navigasi utama" data-nav>
            <ul class="flex items-center gap-0.5">
              <li
                v-for="(item, i) in navItems"
                :key="item.label"
                class="relative"
                @mouseenter="item.sub && bukaMenu(i)"
                @mouseleave="item.sub && tutupMenuNanti()"
              >
                <button
                  v-if="item.sub"
                  type="button"
                  class="nav-link"
                  :class="{ 'is-active': itemAktif(item), 'is-open': menuTerbuka === i }"
                  :aria-expanded="menuTerbuka === i"
                  :aria-controls="`menu-sub-${i}`"
                  @click.stop="menuTerbuka = menuTerbuka === i ? null : i"
                >
                  {{ item.label }}
                  <ChevronDown :size="14" :stroke-width="2.6" class="transition-transform duration-200" :class="menuTerbuka === i && 'rotate-180'" />
                </button>
                <Link
                  v-else-if="item.href"
                  :href="item.href"
                  class="nav-link"
                  :class="{ 'is-active': itemAktif(item) }"
                >
                  {{ item.label }}
                </Link>
                <a
                  v-else
                  :href="`/#${item.id}`"
                  class="nav-link"
                  :class="{ 'is-active': activeSection === item.id }"
                  @click="handleAnchor($event, item.id)"
                >
                  {{ item.label }}
                </a>

                <transition name="dd">
                  <div v-if="item.sub && menuTerbuka === i" :id="`menu-sub-${i}`" class="absolute left-0 top-full z-50 pt-3">
                    <ul class="w-[300px] overflow-hidden rounded-2xl border border-garis bg-white p-2 shadow-angkat">
                      <li v-for="sub in item.sub" :key="sub.label">
                        <component
                          :is="sub.href ? Link : 'a'"
                          :href="sub.href ?? `/#${sub.id}`"
                          class="group flex gap-3 rounded-xl px-3 py-3 hover:bg-gading"
                          :class="subAktif(sub) && 'bg-hijau-50'"
                          @click="klikSub($event, sub)"
                        >
                          <span class="mt-2 size-2 shrink-0 rotate-45 bg-emas-500 transition-transform group-hover:scale-125" aria-hidden="true"></span>
                          <span>
                            <span class="block font-bold text-tinta group-hover:text-hijau-800" :class="subAktif(sub) && '!text-hijau-800'">{{ sub.label }}</span>
                            <span v-if="sub.keterangan" class="block text-sm text-tinta-muted">{{ sub.keterangan }}</span>
                          </span>
                        </component>
                      </li>
                    </ul>
                  </div>
                </transition>
              </li>
            </ul>
          </nav>

          <!-- Aksi. Pemohon masuk dengan akun Google (/masuk), petugas dengan email dinas (/login). -->
          <div class="hidden shrink-0 items-center gap-0.5 xl:flex">
            <template v-if="!user">
              <Link href="/masuk" class="nav-link !normal-case !tracking-normal !text-[0.875rem]" title="Masuk Pemohon">
                <UserRound :size="18" :stroke-width="2.3" />
                <span class="hidden 2xl:inline">Masuk Pemohon</span>
                <span class="sr-only 2xl:hidden">Masuk Pemohon</span>
              </Link>
              <Link href="/login" class="nav-link !normal-case !tracking-normal !text-[0.875rem] !text-tinta-soft" title="Masuk Petugas">
                <LogIn :size="18" :stroke-width="2.3" />
                <span class="hidden 2xl:inline">Masuk Petugas</span>
                <span class="sr-only 2xl:hidden">Masuk Petugas</span>
              </Link>
            </template>
            <Link v-else :href="dashboardHref" class="nav-link !normal-case !tracking-normal !text-[0.875rem]" title="Dashboard">
              <LayoutDashboard :size="18" :stroke-width="2.3" />
              <span class="hidden 2xl:inline">Dashboard</span>
              <span class="sr-only 2xl:hidden">Dashboard</span>
            </Link>
          </div>
          <Link
            href="/ajukan"
            data-cta="nav_ajukan"
            class="btn btn-emas hidden shrink-0 !px-4 !py-2.5 !text-[0.875rem] sm:inline-flex"
          >
            Ajukan Pengujian
            <ArrowRight :size="18" :stroke-width="2.4" />
          </Link>
          <button
            type="button"
            class="grid size-11 shrink-0 place-items-center rounded-full border-2 border-hijau-900/15 text-hijau-900 xl:hidden"
            :aria-expanded="mobileMenuOpen"
            aria-controls="menu-ponsel"
            :aria-label="mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <component :is="mobileMenuOpen ? X : Menu" :size="22" />
          </button>
        </div>
      </div>
      <div class="pita-songket" aria-hidden="true"></div>

      <!-- Menu ponsel: menempel tepat di bawah header, dapat digulir sendiri -->
      <transition name="drawer">
        <div
          v-if="mobileMenuOpen"
          id="menu-ponsel"
          class="fixed inset-x-0 bottom-0 overflow-y-auto overscroll-contain border-t border-garis bg-white xl:hidden"
          :style="{ top: `${drawerTop}px` }"
          data-lenis-prevent
        >
          <nav class="wrap-lebar py-6" aria-label="Menu ponsel">
            <ul class="divide-y divide-garis">
              <li v-for="(item, i) in navItems" :key="item.label" class="py-1">
                <div v-if="item.sub">
                  <button
                    type="button"
                    class="flex w-full items-center justify-between py-3 text-left text-lg font-extrabold uppercase tracking-wide text-hijau-900"
                    :aria-expanded="subMobileTerbuka === i"
                    @click="subMobileTerbuka = subMobileTerbuka === i ? null : i"
                  >
                    {{ item.label }}
                    <ChevronDown :size="20" class="shrink-0 transition-transform duration-200" :class="subMobileTerbuka === i && 'rotate-180'" />
                  </button>
                  <ul v-if="subMobileTerbuka === i" class="mb-3 space-y-1 border-l-2 border-emas-500 pl-4">
                    <li v-for="sub in item.sub" :key="sub.label">
                      <component
                        :is="sub.href ? Link : 'a'"
                        :href="sub.href ?? `/#${sub.id}`"
                        class="block rounded-lg py-2"
                        :class="subAktif(sub) ? 'text-hijau-800' : 'text-tinta'"
                        @click="klikSub($event, sub)"
                      >
                        <span class="block font-bold">{{ sub.label }}</span>
                        <span v-if="sub.keterangan" class="block text-sm text-tinta-muted">{{ sub.keterangan }}</span>
                      </component>
                    </li>
                  </ul>
                </div>
                <Link
                  v-else-if="item.href"
                  :href="item.href"
                  class="block py-3 text-lg font-extrabold uppercase tracking-wide"
                  :class="itemAktif(item) ? 'text-hijau-700' : 'text-hijau-900'"
                >
                  {{ item.label }}
                </Link>
                <a
                  v-else
                  :href="`/#${item.id}`"
                  class="block py-3 text-lg font-extrabold uppercase tracking-wide text-hijau-900"
                  @click="handleAnchor($event, item.id)"
                >
                  {{ item.label }}
                </a>
              </li>
            </ul>

            <div class="mt-6 grid gap-3">
              <Link href="/ajukan" class="btn btn-emas">Ajukan Pengujian <ArrowRight :size="18" /></Link>
              <template v-if="!user">
                <!-- Pemohon lebih dulu: merekalah pengunjung situs ini. -->
                <Link href="/masuk" class="btn btn-hijau"><UserRound :size="18" /> Masuk Pemohon</Link>
                <Link href="/akses" class="btn btn-garis"><KeyRound :size="18" /> Lacak dengan Kode Akses</Link>
                <Link href="/login" class="btn btn-garis"><LogIn :size="18" /> Masuk Petugas Lab</Link>
              </template>
              <Link v-else :href="dashboardHref" class="btn btn-garis"><LayoutDashboard :size="18" /> Buka Dashboard</Link>
            </div>
          </nav>
        </div>
      </transition>
    </header>

    <!-- Indikator gulir (digerakkan GSAP ScrollTrigger) -->
    <div ref="progressBar" class="scroll-progress pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[3px] bg-emas-500"></div>

    <!-- ================= PEMBERITAHUAN FLASH ================= -->
    <div class="pointer-events-none fixed left-0 right-0 top-24 z-[60] space-y-2 px-4 sm:left-auto sm:right-4 sm:w-96 sm:px-0">
      <transition-group
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0 translate-x-4"
        enter-to-class="opacity-100 translate-x-0"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100 translate-x-0"
        leave-to-class="opacity-0 translate-x-4"
      >
        <div
          v-for="notice in notices"
          :key="notice.id"
          class="pointer-events-auto flex items-start gap-3 rounded-2xl border border-garis bg-white px-4 py-3.5 shadow-angkat"
        >
          <component :is="notice.icon" :size="18" class="mt-0.5 shrink-0" :class="notice.color" />
          <p class="flex-1 text-[0.95rem] leading-relaxed text-tinta-soft">{{ notice.message }}</p>
          <button
            type="button"
            class="-m-1 rounded p-1 text-tinta-muted transition-colors hover:text-tinta"
            aria-label="Tutup notifikasi"
            @click="dismiss(notice.id)"
          >
            <X :size="14" />
          </button>
        </div>
      </transition-group>
    </div>

    <!-- ================= KONTEN ================= -->
    <main id="konten-utama" tabindex="-1" class="flex-1 pb-20 lg:pb-0">
      <slot />
    </main>

    <!-- CTA melekat di ponsel; area konten diberi padding bawah agar tidak tertutup. -->
    <StickyCta />
    <KonsultasiButton />

    <!-- ================= FOOTER PUBLIK ================= -->
    <footer class="anyaman relative bg-hijau-950 pb-20 text-hijau-100 print:hidden lg:pb-0">
      <div class="pita-songket rotate-180" aria-hidden="true"></div>
      <div class="wrap grid gap-10 py-12 md:grid-cols-2 md:py-16 lg:grid-cols-[1.3fr_1fr_1fr]">
        <!-- Identitas -->
        <div>
          <Link href="/" class="inline-flex items-center gap-3">
            <img src="/images/portal/labkonis-lambang.png" alt="" width="314" height="320" class="lambang h-14 w-auto" />
            <span>
              <span class="block font-melayu text-2xl text-white">LABKONIS</span>
              <span class="block text-sm font-semibold text-emas-400">Sistem Informasi Laboratorium Bahan Konstruksi</span>
            </span>
          </Link>
          <p class="mt-5 max-w-sm text-[0.95rem] text-hijau-100/85">
            UPT Laboratorium Bahan Konstruksi, Badan Layanan Umum Daerah (BLUD) Dinas PUPRPKPP Provinsi Riau.
          </p>
          <ul class="mt-6 flex flex-wrap gap-3">
            <li class="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[0.8rem] font-bold text-tinta">
              <img src="/images/brand/logo-kan-mark.png" alt="Logo KAN" class="h-6 w-auto object-contain" />
              Terakreditasi KAN {{ akreditasi }}
            </li>
            <li class="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[0.8rem] font-bold text-tinta">
              <img src="/images/portal/logo-klhk-lambang.png" alt="Logo KLHK" class="h-6 w-auto object-contain" />
              Laboratorium Lingkungan KLHK
            </li>
          </ul>
        </div>

        <!-- Kontak -->
        <div>
          <h2 class="eyebrow !text-emas-400">Hubungi Kami</h2>
          <ul class="mt-5 space-y-3.5 text-[0.95rem]">
            <li class="flex gap-3">
              <MapPin :size="18" class="mt-0.5 shrink-0 text-emas-400" />
              <a href="https://www.google.com/maps/search/?api=1&query=Jl.+Jend.+Sudirman+No.+197,+Pekanbaru" target="_blank" rel="noopener" class="hover:text-white">
                Jl. Jend. Sudirman No. 197, Tangkerang Selatan, Pekanbaru
              </a>
            </li>
            <li class="flex gap-3">
              <Phone :size="18" class="mt-0.5 shrink-0 text-emas-400" />
              <a href="tel:+628117672244" class="hover:text-white">+62 811-7672-244</a>
            </li>
            <li class="flex gap-3">
              <Mail :size="18" class="mt-0.5 shrink-0 text-emas-400" />
              <a href="mailto:lab_pu_riau@yahoo.com" class="break-all hover:text-white">lab_pu_riau@yahoo.com</a>
            </li>
            <li class="flex gap-3">
              <Clock :size="18" class="mt-0.5 shrink-0 text-emas-400" />
              Senin - Jumat, 08.00 - 16.00 WIB
            </li>
          </ul>
        </div>

        <!-- Layanan -->
        <div>
          <h2 class="eyebrow !text-emas-400">Layanan</h2>
          <ul class="mt-5 space-y-3 text-[0.95rem]">
            <li v-for="service in services" :key="service">
              <Link href="/#layanan" class="hover:text-white">{{ service }}</Link>
            </li>
          </ul>
          <Link href="/ajukan" data-cta="footer_ajukan" class="btn btn-emas mt-7">
            Ajukan Pengujian
            <ArrowRight :size="18" />
          </Link>
        </div>
      </div>
      <div class="border-t border-white/10">
        <!-- Ruang kanan dilebihkan: tombol Konsultasi melayang menutupi sudut kanan bawah. -->
        <p class="wrap py-5 text-[0.8rem] text-hijau-100/65 md:pr-44">
          &copy; {{ year }} UPT Laboratorium Bahan Konstruksi (LABKONIS) Dinas PUPRPKPP Provinsi Riau &middot;
          Jl. Jend. Sudirman No. 197, Tangkerang Selatan, Pekanbaru &middot;
          <Link href="/kebijakan-privasi" class="underline-offset-2 hover:text-white hover:underline">Kebijakan Privasi</Link>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { Link, usePage } from '@inertiajs/vue3';
import {
  ArrowRight,
  ChevronDown,
  CircleCheck,
  CircleX,
  Clock,
  Info,
  KeyRound,
  LayoutDashboard,
  LogIn,
  Mail,
  MapPin,
  Menu,
  Phone,
  TriangleAlert,
  UserRound,
  X,
} from '@lucide/vue';
import KonsultasiButton from '@/Components/KonsultasiButton.vue';
import StickyCta from '@/Components/StickyCta.vue';
import AppAlert from '@/Components/AppAlert.vue';
import SeoHead from '@/Components/SeoHead.vue';
import WelcomeIntro from '@/Components/WelcomeIntro.vue';
import { getLenis, scrollToTarget } from '@/smooth-scroll';
import { gsap, reducedMotion } from '@/gsap-setup';

// Kode akreditasi KAN UPT Laboratorium Bahan Konstruksi.
const akreditasi = 'LP-750-IDN';

const page = usePage();
const user = computed(() => page.props.auth?.user);
const isPemohon = computed(() => user.value?.role?.code === 'ROLE_PUBLIC');
const dashboardHref = computed(() => (isPemohon.value ? '/pemohon/permohonan' : '/dashboard'));

/* ---------------- Flash notices ---------------- */
const noticeStyles = {
  success: { icon: CircleCheck, color: 'text-hijau-700' },
  error: { icon: CircleX, color: 'text-merah-600' },
  warning: { icon: TriangleAlert, color: 'text-emas-700' },
  info: { icon: Info, color: 'text-hijau-800' },
};

const notices = ref([]);
let noticeSeq = 0;
let lastFlashSignature = '';

const dismiss = (id) => {
  notices.value = notices.value.filter((notice) => notice.id !== id);
};

const pushNotice = (type, message) => {
  const style = noticeStyles[type] ?? noticeStyles.info;
  const id = ++noticeSeq;

  notices.value = [...notices.value, { id, message, icon: style.icon, color: style.color }];
  window.setTimeout(() => dismiss(id), 7000);
};

watch(
  () => JSON.stringify(page.props.flash ?? {}),
  (signature) => {
    if (signature === lastFlashSignature) return;
    lastFlashSignature = signature;

    const flash = JSON.parse(signature);
    ['success', 'error', 'warning', 'info'].forEach((type) => {
      if (flash[type]) pushNotice(type, flash[type]);
    });
  },
  { immediate: true }
);

/** Nomor urut butir menu yang dropdown-nya sedang terbuka (desktop). */
const menuTerbuka = ref(null);

/** Nomor urut dropdown yang terbuka sebagai akordeon di menu ponsel. */
const subMobileTerbuka = ref(null);

/** Alamat halaman yang sedang dibuka, untuk menandai tautan aktif. */
const currentUrl = computed(() => page.url || '/');

/**
 * Menu portal publik.
 *
 *   { id }    — bagian di halaman depan, digulir perlahan
 *   { href }  — halaman tersendiri
 *   { sub }   — dropdown berisi tautan lain
 */
const navItems = computed(() => [
  { href: '/', label: 'Beranda' },

  {
    label: 'Profil',
    sub: [
      { href: '/profil', label: 'Profil Lengkap', keterangan: 'Tugas, motto, struktur, dan sejarah' },
      { href: '/profil#tentang', label: 'Tentang Laboratorium', keterangan: 'Ringkasan unit kerja' },
      { href: '/profil#akreditasi', label: 'Akreditasi & Registrasi', keterangan: 'Pengakuan resmi KAN dan KLHK' },
    ],
  },

  {
    label: 'Layanan',
    sub: [
      { href: '/layanan#tarif', label: 'Tarif Layanan', keterangan: 'Tarif per jenis pengujian' },
      { href: '/panduan/alur', label: 'Alur Layanan', keterangan: 'Tahapan hingga LHP terbit' },
    ],
  },

  {
    label: 'Informasi',
    sub: [
      { href: '/pantau', label: 'Pantau Progres', keterangan: 'Cek progres dengan nomor persetujuan layanan' },
      { href: '/akses', label: 'Lacak dengan Kode Akses', keterangan: 'Buka rincian lengkap permohonan' },
      { href: '/peraturan', label: 'Peraturan & Regulasi', keterangan: 'Pergub dan dasar hukum layanan' },
      { href: '/verifikasi', label: 'Periksa Keaslian Dokumen', keterangan: 'LHP, tagihan, surat kerja, dan tanda tangan' },
      { href: '/galeri', label: 'Galeri Kegiatan', keterangan: 'Dokumentasi pengujian dan sampling' },
    ],
  },

  { href: '/kontak', label: 'Kontak' },
  { href: '/pengaduan', label: 'Pengaduan' },
]);

/** Bagian halaman yang dipantau untuk penanda menu aktif. */
const navSections = computed(() =>
  navItems.value.flatMap((item) => {
    if (item.sub) return item.sub.filter((sub) => sub.id).map((sub) => sub.id);
    return item.id ? [item.id] : [];
  })
);

const alamat = (tujuan) => (tujuan ?? '').split('#')[0].split('?')[0];

/**
 * Apakah butir menu ini sedang aktif. Dibandingkan dengan alamat halaman.
 * Halaman depan ('/') hanya aktif bila memang persis di sana.
 */
const itemAktif = (item) => {
  const sekarang = alamat(currentUrl.value);

  if (item.sub) {
    return item.sub.some((sub) => sub.href && alamat(sub.href) === sekarang && alamat(sub.href) !== '/');
  }

  if (item.href === '/') return sekarang === '/';

  return alamat(item.href) === sekarang;
};

const activeSection = ref('beranda');
const subAktif = (sub) => (sub.href ? currentUrl.value === sub.href : activeSection.value === sub.id);

/* Dropdown desktop: buka saat kursor masuk, tutup dengan jeda kecil agar tidak berkedip. */
let tutupTimer = null;
const bukaMenu = (i) => {
  window.clearTimeout(tutupTimer);
  menuTerbuka.value = i;
};
const tutupMenuNanti = () => {
  tutupTimer = window.setTimeout(() => (menuTerbuka.value = null), 140);
};

/** Layanan di footer. Dikirim controller lewat props; nilai bawaan dipakai di paket pratinjau. */
const layananBawaan = [
  'Layanan Laboratorium Air dan Lingkungan',
  'Layanan Laboratorium Bahan Bangunan',
  'Layanan Pengambilan Sampel Uji',
  'Layanan Laboratorium Tanah, Aggregat dan Aspal',
];
const services = computed(() => (page.props.layananRingkas?.length ? page.props.layananRingkas : layananBawaan));

const year = new Date().getFullYear();

const progressBar = ref(null);
let progressTween = null;

const headerEl = ref(null);
const drawerTop = ref(0);
const mobileMenuOpen = ref(false);
const scrolled = ref(false);

/*
 * Kunci gulir halaman saat menu ponsel terbuka.
 * Dikunci di <html>, bukan <body>: body yang diberi overflow hidden berubah
 * menjadi wadah gulir sendiri (html memakai overflow-x: clip), sehingga header
 * sticky dan tombol menu ikut hilang saat halaman sudah digulir.
 */
const kunciGulir = (kunci) => {
  document.documentElement.style.overflow = kunci ? 'hidden' : '';
  const lenis = getLenis();
  if (lenis) kunci ? lenis.stop() : lenis.start();
};

// Menu ponsel menempel tepat di tepi bawah header pada saat dibuka.
watch(mobileMenuOpen, (terbuka) => {
  if (terbuka && headerEl.value) drawerTop.value = Math.max(0, headerEl.value.getBoundingClientRect().bottom);
  if (!terbuka) subMobileTerbuka.value = null;
  kunciGulir(terbuka);
});

// Halaman depan memiliki #beranda; bila ada, tautan bagian digulir di tempat.
const isLanding = () => !!document.getElementById('beranda');

const handleAnchor = (event, id) => {
  const menuWasOpen = mobileMenuOpen.value;
  mobileMenuOpen.value = false;
  if (!isLanding()) return; // tautan biasa: biarkan navigasi normal

  event.preventDefault();

  const scroll = () => {
    const el = document.getElementById(id);
    if (!el) return;

    scrollToTarget(el);
    activeSection.value = id;
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${id}`);
  };

  // Tunggu menu ponsel tertutup agar posisi tujuan terukur dengan benar.
  if (menuWasOpen) window.setTimeout(scroll, 220);
  else scroll();
};

const klikSub = (event, sub) => {
  menuTerbuka.value = null;
  if (!sub.href) handleAnchor(event, sub.id);
  else mobileMenuOpen.value = false;
};

let scrollFrame = null;

// Menandai bagian yang judulnya baru saja lewat di bawah header.
const updateActiveSection = () => {
  const sections = navSections.value.map((id) => document.getElementById(id)).filter(Boolean);

  if (!sections.length) {
    activeSection.value = '';
    return;
  }

  const line = 120;
  let current = sections[0];
  let closest = Infinity;

  for (const section of sections) {
    const distance = Math.abs(section.getBoundingClientRect().top - line);
    if (distance < closest) {
      closest = distance;
      current = section;
    }
  }

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
    current = sections[sections.length - 1];
  }

  activeSection.value = current.id;
};

const onScroll = () => {
  scrolled.value = window.scrollY > 40;

  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = null;
    updateActiveSection();
  });
};

const scrollToHash = () => {
  const hash = window.location.hash;
  if (!hash || hash.length < 2) return;

  const el = document.querySelector(hash);
  if (!el) return;

  window.setTimeout(() => scrollToTarget(el), 150);
};

// Inertia dapat berpindah halaman tanpa memuat ulang layout; gulir ke bagian yang dituju.
watch(
  () => page.url,
  () => nextTick(scrollToHash),
);

const onKey = (event) => {
  if (event.key !== 'Escape') return;
  menuTerbuka.value = null;
  mobileMenuOpen.value = false;
};
const onDocClick = (event) => {
  if (!event.target.closest?.('[data-nav]')) menuTerbuka.value = null;
};
const onResize = () => {
  if (window.innerWidth >= 1280 && mobileMenuOpen.value) mobileMenuOpen.value = false;
};

onMounted(() => {
  // Bersihkan kunci gulir lama yang mungkin tertinggal di <body>.
  document.body.classList.remove('overflow-hidden');
  document.body.style.overflow = '';
  kunciGulir(false);

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  document.addEventListener('keydown', onKey);
  document.addEventListener('click', onDocClick);
  scrollToHash();
  window.requestAnimationFrame(updateActiveSection);

  // Indikator gulir.
  if (progressBar.value && !reducedMotion()) {
    progressTween = gsap.fromTo(
      progressBar.value,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.25 },
      }
    );
  }
});

onUnmounted(() => {
  kunciGulir(false);
  window.clearTimeout(tutupTimer);
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onResize);
  document.removeEventListener('keydown', onKey);
  document.removeEventListener('click', onDocClick);
  if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
  progressTween?.scrollTrigger?.kill();
  progressTween?.kill();
  progressTween = null;
});
</script>

<style scoped>
.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  white-space: nowrap;
  border-radius: 9999px;
  padding: 0.5rem 0.625rem;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #0a5a26;
  transition: background-color 0.15s ease, color 0.15s ease;
}

@media (min-width: 1400px) {
  .nav-link {
    font-size: 0.875rem;
  }
}

.nav-link:hover,
.nav-link.is-active,
.nav-link.is-open {
  background-color: #f1f8e9;
}

.nav-link.is-active,
.nav-link.is-open {
  color: #12913e;
}

.nav-link.is-active {
  box-shadow: inset 0 -3px 0 #f6dc01;
}

.lencana {
  /* drop-shadow mengikuti bentuk tumpal; box-shadow akan berbentuk kotak */
  filter: drop-shadow(0 8px 10px rgb(11 42 24 / 0.4));
}

.panji {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 22px), 50% 100%, 0 calc(100% - 22px));
}

.lambang {
  filter: drop-shadow(0 4px 6px rgb(3 30 12 / 0.45));
}

.dd-enter-active,
.dd-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.dd-enter-from,
.dd-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
