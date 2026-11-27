<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDown, Menu, X, UserRound, LogIn, ArrowRight } from 'lucide-vue-next'
import { menu } from '@/data/site'

const route = useRoute()
const open = ref(null) // label dropdown yang terbuka
const mobileOpen = ref(false)
const headerEl = ref(null)
const drawerTop = ref(0) // posisi atas panel menu ponsel = tepi bawah header saat dibuka
const scrolled = ref(false)
let closeTimer = null

function isActive(item) {
  if (item.to === '/') return route.path === '/'
  return route.path.startsWith(item.to) || item.children?.some((c) => { const p = c.to.split('#')[0]; return p !== '/' && route.path === p })
}
function enter(label) { clearTimeout(closeTimer); open.value = label }
function leave() { closeTimer = setTimeout(() => (open.value = null), 140) }
function toggle(label) { open.value = open.value === label ? null : label }
function onKey(e) { if (e.key === 'Escape') { open.value = null; mobileOpen.value = false } }
function onScroll() { scrolled.value = window.scrollY > 40 }
function onDocClick(e) { if (!e.target.closest?.('[data-nav]')) open.value = null }

watch(() => route.fullPath, () => { open.value = null; mobileOpen.value = false })
// Kunci scroll di <html> (bukan <body>): body yang diberi overflow:hidden berubah menjadi
// wadah scroll sendiri karena <html> memakai overflow-x:clip, sehingga header sticky ikut hilang.
function kunciScroll(v) { document.documentElement.style.overflow = v ? 'hidden' : '' }
watch(mobileOpen, (v) => {
  if (v && headerEl.value) drawerTop.value = Math.max(0, headerEl.value.getBoundingClientRect().bottom)
  kunciScroll(v)
})
function onResize() { if (window.innerWidth >= 1280 && mobileOpen.value) mobileOpen.value = false }

onMounted(() => {
  // Bersihkan kunci scroll lama di <body>: bila tertinggal, header sticky (dan tombol menu) tidak menempel saat di-scroll
  document.body.classList.remove('overflow-hidden')
  document.body.style.overflow = ''
  kunciScroll(false)
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onKey)
  document.addEventListener('click', onDocClick)
  window.addEventListener('resize', onResize)
  onScroll()
})
onBeforeUnmount(() => {
  kunciScroll(false)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('click', onDocClick)
})
</script>

<template>
  <header ref="headerEl" class="sticky top-0 z-50" :class="scrolled ? 'shadow-lembut' : ''">
    <div class="relative bg-white">
      <div class="wrap-lebar flex h-[76px] items-center gap-3 lg:h-[84px]">
        <!-- Lencana logo: menggantung dari atas, garis emas, ujung bawah melengkung -->
        <RouterLink
          to="/"
          class="lencana group relative z-10 -mt-10 flex shrink-0 flex-col items-center self-start rounded-b-[999px] border-x-[3px] border-b-[3px] border-emas-500 bg-hijau-900 px-2.5 pb-3.5 pt-11 transition-[padding] duration-300 lg:px-3 lg:pb-4 lg:pt-[52px]"
          :class="scrolled ? 'pb-3' : ''"
          aria-label="LABKONIS — ke beranda"
        >
          <span class="block rounded-[18px] bg-white p-1 shadow-lembut ring-2 ring-emas-400/60">
            <img src="/img/logo-ikon.webp" alt="" width="64" height="64" class="size-12 lg:size-16" />
          </span>
        </RouterLink>

        <RouterLink to="/" class="mr-auto shrink-0 leading-tight xl:mr-2.5" tabindex="-1">
          <span class="block font-display text-xl text-hijau-900 lg:text-[1.35rem]">LABKONIS</span>
          <span class="hidden whitespace-nowrap text-[0.7rem] font-semibold text-tinta-soft sm:block">Laboratorium Bahan Konstruksi</span>
        </RouterLink>

        <!-- Menu utama -->
        <nav aria-label="Menu utama" class="hidden min-w-0 flex-1 justify-center xl:flex" data-nav>
          <ul class="flex items-center gap-0.5">
            <li v-for="item in menu" :key="item.label" class="relative" @mouseenter="item.children && enter(item.label)" @mouseleave="item.children && leave()">
              <RouterLink
                v-if="!item.children"
                :to="item.to"
                class="nav-link"
                :class="isActive(item) ? 'is-active' : ''"
              >{{ item.label }}</RouterLink>
              <button
                v-else
                type="button"
                class="nav-link"
                :class="[isActive(item) ? 'is-active' : '', open === item.label ? 'is-open' : '']"
                :aria-expanded="open === item.label"
                :aria-controls="`dd-${item.label}`"
                @click.stop="toggle(item.label)"
              >
                {{ item.label }}
                <ChevronDown :size="14" :stroke-width="2.6" class="transition-transform duration-200" :class="open === item.label ? 'rotate-180' : ''" />
              </button>

              <Transition name="dd">
                <div v-if="item.children && open === item.label" :id="`dd-${item.label}`" class="absolute left-0 top-full pt-3">
                  <ul class="w-[300px] overflow-hidden rounded-2xl border border-garis bg-white p-2 shadow-angkat">
                    <li v-for="c in item.children" :key="c.label">
                      <RouterLink :to="c.to" class="group flex gap-3 rounded-xl px-3 py-3 hover:bg-gading">
                        <span class="mt-2 size-2 shrink-0 rotate-45 bg-emas-500 transition-transform group-hover:scale-125" aria-hidden="true" />
                        <span>
                          <span class="block font-bold text-tinta group-hover:text-hijau-800">{{ c.label }}</span>
                          <span class="block text-sm text-tinta-muted">{{ c.desc }}</span>
                        </span>
                      </RouterLink>
                    </li>
                  </ul>
                </div>
              </Transition>
            </li>
          </ul>
        </nav>

        <div class="hidden shrink-0 items-center gap-0.5 xl:flex">
          <a href="/masuk" class="nav-link !normal-case !tracking-normal !text-[0.875rem]" title="Masuk Pemohon"><UserRound :size="18" :stroke-width="2.3" /><span class="hidden 2xl:inline">Masuk Pemohon</span><span class="sr-only 2xl:hidden">Masuk Pemohon</span></a>
          <a href="/login" class="nav-link !normal-case !tracking-normal !text-[0.875rem] !text-tinta-soft" title="Masuk Petugas"><LogIn :size="18" :stroke-width="2.3" /><span class="hidden 2xl:inline">Masuk Petugas</span><span class="sr-only 2xl:hidden">Masuk Petugas</span></a>
        </div>
        <a href="/ajukan" class="btn btn-emas hidden shrink-0 !px-4 !py-2.5 !text-[0.875rem] sm:inline-flex xl:ml-0">Ajukan Pengujian <ArrowRight :size="18" :stroke-width="2.4" /></a>
        <button
          type="button"
          class="grid size-11 shrink-0 place-items-center rounded-full border-2 border-hijau-900/15 text-hijau-900 xl:hidden"
          :aria-expanded="mobileOpen"
          aria-controls="menu-ponsel"
          :aria-label="mobileOpen ? 'Tutup menu' : 'Buka menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" :size="22" /><Menu v-else :size="22" />
        </button>
      </div>
    </div>
    <div class="pita-songket" aria-hidden="true" />

    <!-- Menu ponsel -->
    <Transition name="drawer">
      <div v-if="mobileOpen" id="menu-ponsel" class="fixed inset-x-0 bottom-0 overflow-y-auto overscroll-contain border-t border-garis bg-white xl:hidden" :style="{ top: `${drawerTop}px` }">
        <nav aria-label="Menu ponsel" class="wrap-lebar py-6">
          <ul class="divide-y divide-garis">
            <li v-for="item in menu" :key="item.label" class="py-1">
              <RouterLink v-if="!item.children" :to="item.to" class="block py-3 text-lg font-extrabold uppercase tracking-wide text-hijau-900">{{ item.label }}</RouterLink>
              <details v-else class="group">
                <summary class="flex cursor-pointer list-none items-center justify-between py-3 text-lg font-extrabold uppercase tracking-wide text-hijau-900">
                  {{ item.label }} <ChevronDown :size="20" class="transition-transform group-open:rotate-180" />
                </summary>
                <ul class="mb-3 space-y-1 border-l-2 border-emas-500 pl-4">
                  <li v-for="c in item.children" :key="c.label">
                    <RouterLink :to="c.to" class="block py-2">
                      <span class="block font-bold">{{ c.label }}</span>
                      <span class="block text-sm text-tinta-muted">{{ c.desc }}</span>
                    </RouterLink>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
          <div class="mt-6 grid gap-3">
            <a href="/ajukan" class="btn btn-emas">Ajukan Pengujian <ArrowRight :size="18" /></a>
            <a href="/masuk" class="btn btn-garis"><UserRound :size="18" /> Masuk Pemohon</a>
            <a href="/login" class="btn btn-garis"><LogIn :size="18" /> Masuk Petugas</a>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
@reference "../../style.css";

.nav-link {
  @apply inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.8125rem] font-bold uppercase tracking-[0.04em] text-hijau-900 transition-colors hover:bg-hijau-50 min-[1400px]:text-[0.875rem];
}
.nav-link.is-active,
.nav-link.is-open {
  @apply bg-hijau-50 text-hijau-700;
}
.nav-link.is-active {
  box-shadow: inset 0 -3px 0 var(--color-emas-500);
}
.lencana {
  box-shadow: 0 14px 24px -14px rgb(11 42 24 / 0.65);
}

.dd-enter-active, .dd-leave-active { transition: opacity 0.16s ease, transform 0.16s ease; }
.dd-enter-from, .dd-leave-to { opacity: 0; transform: translateY(-6px); }
.drawer-enter-active, .drawer-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.drawer-enter-from, .drawer-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
