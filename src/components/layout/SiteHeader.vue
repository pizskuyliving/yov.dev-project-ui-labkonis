<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDown, Menu, X, UserRound, LogIn, ArrowRight } from 'lucide-vue-next'
import { menu } from '@/data/site'

const route = useRoute()
const open = ref(null) // label dropdown yang terbuka
const mobileOpen = ref(false)
const scrolled = ref(false)
let closeTimer = null

function isActive(item) {
  if (item.to === '/') return route.path === '/'
  return route.path.startsWith(item.to) || item.children?.some((c) => route.path === c.to.split('#')[0])
}
function enter(label) { clearTimeout(closeTimer); open.value = label }
function leave() { closeTimer = setTimeout(() => (open.value = null), 140) }
function toggle(label) { open.value = open.value === label ? null : label }
function onKey(e) { if (e.key === 'Escape') { open.value = null; mobileOpen.value = false } }
function onScroll() { scrolled.value = window.scrollY > 40 }
function onDocClick(e) { if (!e.target.closest?.('[data-nav]')) open.value = null }

watch(() => route.fullPath, () => { open.value = null; mobileOpen.value = false })
watch(mobileOpen, (v) => document.body.classList.toggle('overflow-hidden', v))

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onKey)
  document.addEventListener('click', onDocClick)
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('click', onDocClick)
})
</script>

<template>
  <header class="sticky top-0 z-50" :class="scrolled ? 'shadow-lembut' : ''">
    <div class="relative bg-white">
      <div class="wrap flex h-[76px] items-center gap-6 lg:h-[84px]">
        <!-- Lencana logo: menggantung dari atas, garis emas, ujung bawah melengkung -->
        <RouterLink
          to="/"
          class="lencana group relative z-10 -mt-10 flex shrink-0 flex-col items-center self-start rounded-b-[999px] border-x-[3px] border-b-[3px] border-emas-500 bg-hijau-900 px-3 pb-4 pt-12 transition-[padding] duration-300 lg:pt-[52px]"
          :class="scrolled ? 'pb-3' : ''"
          aria-label="LABKONIS — ke beranda"
        >
          <span class="block rounded-[18px] bg-white p-1 shadow-lembut ring-2 ring-emas-400/60">
            <img src="/img/logo-ikon.webp" alt="" width="64" height="64" class="size-14 lg:size-16" />
          </span>
        </RouterLink>

        <div class="mr-auto hidden leading-tight sm:block xl:mr-2">
          <p class="font-display text-[1.35rem] text-hijau-900">LABKONIS</p>
          <p class="text-[0.72rem] font-semibold text-tinta-soft">Laboratorium Bahan Konstruksi</p>
        </div>
        <div class="mr-auto sm:hidden">
          <p class="font-display text-xl text-hijau-900">LABKONIS</p>
        </div>

        <!-- Menu utama -->
        <nav aria-label="Menu utama" class="mr-auto hidden xl:block" data-nav>
          <ul class="flex items-center gap-1">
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
                <ChevronDown :size="16" :stroke-width="2.6" class="transition-transform duration-200" :class="open === item.label ? 'rotate-180' : ''" />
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

        <div class="hidden items-center gap-1 lg:flex">
          <a href="#" class="nav-link !normal-case !tracking-normal"><UserRound :size="18" :stroke-width="2.2" /> Masuk pemohon</a>
          <a href="#" class="nav-link !normal-case !tracking-normal !text-tinta-soft"><LogIn :size="18" :stroke-width="2.2" /> Petugas</a>
        </div>
        <a href="#" class="btn btn-emas hidden !py-2.5 md:inline-flex">Ajukan pengujian <ArrowRight :size="18" :stroke-width="2.4" /></a>

        <button
          type="button"
          class="grid size-11 place-items-center rounded-full border-2 border-hijau-900/15 text-hijau-900 xl:hidden"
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
      <div v-if="mobileOpen" id="menu-ponsel" class="absolute inset-x-0 top-full h-[calc(100dvh-90px)] overflow-y-auto border-t border-garis bg-white xl:hidden">
        <nav aria-label="Menu ponsel" class="wrap py-6">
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
            <a href="#" class="btn btn-emas">Ajukan pengujian <ArrowRight :size="18" /></a>
            <a href="#" class="btn btn-garis"><UserRound :size="18" /> Masuk pemohon</a>
            <a href="#" class="btn btn-garis"><LogIn :size="18" /> Masuk petugas</a>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
@reference "../../style.css";

.nav-link {
  @apply inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.95rem] font-extrabold uppercase tracking-[0.03em] text-hijau-900 transition-colors hover:bg-hijau-50;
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
