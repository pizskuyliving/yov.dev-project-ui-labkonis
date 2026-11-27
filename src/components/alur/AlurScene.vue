<script setup>
/**
 * Adegan perjalanan permohonan LABKONIS — panorama Riau dalam 4 babak:
 * 1 Pengajuan (kantor/laptop) · 2 Sampel (rumah Melayu tepi Sungai Siak)
 * 3 Pengujian (laboratorium) · 4 Hasil uji (LHU + survei).
 * Butuh gsap + ScrollTrigger + MotionPathPlugin. Tanpa animasi, gambar tetap utuh dan terbaca.
 */
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { Play, Pause, ArrowRight } from 'lucide-vue-next'
import { babak } from '@/data/site'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

const VIEW_W = 1440
const VIEW_H = 460
const CAMERA = [720, 190, 520, 915, 1275] // pusat kamera per babak (0 = semua)

const root = ref(null)
const svg = ref(null)
const current = ref(0)
const playing = ref(false)
const looping = ref(false)
const jalur = ref('A')
const pop = ref(null) // { title, detail, x, y, below }

const teksBabak = computed(() => {
  if (current.value === 0) return 'Pilih satu babak untuk melihatnya lebih lama, atau ikuti seluruh perjalanan. Titik emas pada gambar menandai apa saja yang diuji.'
  if (current.value === 2) {
    return jalur.value === 'A'
      ? 'Jalur A — petugas laboratorium datang ke lokasi, mengambil sampel, dan membuat Berita Acara Pengambilan Sampel.'
      : 'Jalur B — pemohon mengantar sampel sendiri ke laboratorium, lengkap dengan nama, titik lokasi, dan tanggal pengambilan.'
  }
  return babak[current.value - 1].teks
})

const hotspots = [
  { x: 196, y: 236, title: 'Formulir daring', detail: 'Isi data permohonan, pilih layanan, dan unggah surat permohonan.' },
  { x: 760, y: 440, title: 'Air & lingkungan', detail: 'Air sungai, air limbah, sedimen, udara ambien, dan emisi.' },
  { x: 893, y: 238, title: 'Kuat tekan beton', detail: 'Benda uji kubus dan silinder beton, paving block, bata merah.' },
  { x: 1046, y: 268, title: 'Tanah, agregat, aspal', detail: 'Penetrasi aspal, CBR tanah, gradasi agregat, Marshall.' },
  { x: 1372, y: 236, title: 'LHU elektronik', detail: 'Disahkan Kepala UPT, diunduh dari akun, dan bisa dicek keasliannya.' },
]

let ctx = null
let timeline = null
let touched = false
let reduced = false
let mobileMq = null
let lastWidth = 0

/* ---------- Kamera: di ponsel, gambar menampilkan satu babak ---------- */
function moveCamera(stage, instant) {
  if (!svg.value) return
  let box = [0, 0, VIEW_W, VIEW_H]
  if (mobileMq?.matches) {
    const r = svg.value.getBoundingClientRect()
    const w = Math.min(VIEW_W, (VIEW_H * r.width) / r.height)
    box = [Math.max(0, Math.min(VIEW_W - w, CAMERA[stage] - w / 2)), 0, w, VIEW_H]
  }
  gsap.to(svg.value, { attr: { viewBox: box.join(' ') }, duration: instant || reduced ? 0 : 1.1, ease: 'power2.inOut', overwrite: 'auto' })
}

function setStage(stage, instant) {
  current.value = stage
  pop.value = null
  moveCamera(stage, instant)
}

/* Keadaan awal tiap babak */
function resetState(stage) {
  ctx.add(() => {
    gsap.set('.form-line', { scaleX: stage >= 2 ? 1 : 0, transformOrigin: '0% 50%' })
    gsap.set('.ok-check', { scale: stage >= 2 ? 1 : 0, transformOrigin: '50% 50%' })
    gsap.set('.coin', { y: 0, opacity: 0 })
    gsap.set('.pay-light', { fill: stage >= 2 ? '#2a8f4a' : '#b3301b' })
    gsap.set('.truck', { x: jalur.value === 'A' ? 610 : 1500, y: 392, opacity: jalur.value === 'A' ? 1 : 0 })
    gsap.set('.porter', { opacity: jalur.value === 'B' && stage === 2 ? 1 : 0, x: 690, y: 392 })
    gsap.set('#sample-bottle', { x: stage >= 3 ? 806 : 734, y: stage >= 3 ? 330 : 388, opacity: 1 })
    gsap.set('.bottle-tilt', { rotation: 0, scaleX: 1, scaleY: 1, transformOrigin: '50% 100%' })
    gsap.set('.bottle-fill', { scaleY: stage >= 3 ? 1 : 0.15, transformOrigin: '50% 100%' })
    gsap.set('.splash ellipse', { opacity: 0 })
    gsap.set('.tube-fill', { scaleY: 1, transformOrigin: '50% 100%' })
    gsap.set('.press-head', { y: 0 })
    gsap.set('.crack', { strokeDashoffset: 0 })
    gsap.set('.machine-light', { fill: '#2a8f4a' })
    gsap.set('#paper, .confetti rect', { opacity: 0 })
    gsap.set('.lhu', { y: 0, opacity: 1, rotation: -3, transformOrigin: '50% 100%' })
    gsap.set('.lhu-line', { scaleX: 1, transformOrigin: '0% 50%' })
    gsap.set('.qr rect', { scale: 1, transformOrigin: '50% 50%' })
    gsap.set('.signature', { strokeDashoffset: 0 })
    gsap.set('.seal', { scale: 1, opacity: 1, transformOrigin: '50% 50%' })
    gsap.set('.star', { scale: 1, opacity: 1, transformOrigin: '50% 50%' })
  })
}

function stagePengajuan() {
  return gsap.timeline()
    .set('.form-line', { scaleX: 0 }).set('.ok-check', { scale: 0 }).set('.pay-light', { fill: '#b3301b' })
    .to('.form-line', { scaleX: 1, duration: 0.45, stagger: 0.3, ease: 'power2.out' })
    .to('.ok-check', { scale: 1, duration: 0.45, ease: 'back.out(3)' }, '+=.2')
    .fromTo('.coin', { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.25, ease: 'power1.in', immediateRender: false }, '+=.2')
    .to('.coin', { y: 34, opacity: 0, duration: 0.3, stagger: 0.25, ease: 'power1.in' }, '<.3')
    .to('.pay-light', { fill: '#2a8f4a', duration: 0.2 })
}

function stageSampel() {
  const tl = gsap.timeline().set('.bottle-fill', { scaleY: 0.15 })
  if (jalur.value === 'A') {
    tl.fromTo('.truck', { x: 1000, opacity: 0 }, { x: 610, opacity: 1, duration: 1.2, ease: 'power2.out', immediateRender: false })
      .to('.truck-body', { y: 1.5, duration: 0.12, yoyo: true, repeat: 3 }, '<.2')
  } else {
    tl.fromTo('.porter', { opacity: 0, x: 640 }, { opacity: 1, x: 690, duration: 0.8, ease: 'power1.out', immediateRender: false })
  }
  return tl
    .to('#sample-bottle', { x: 748, y: 414, duration: 0.6, ease: 'power2.inOut' })
    .to('.bottle-tilt', { rotation: -42, duration: 0.6, ease: 'power2.inOut' }, '<')
    .fromTo('.splash ellipse', { scale: 0.3, opacity: 0.9, transformOrigin: '50% 50%' },
      { scale: 2.4, opacity: 0, duration: 0.9, stagger: 0.25, ease: 'power1.out', immediateRender: false }, '>-.1')
    .to('.bottle-fill', { scaleY: 1, duration: 1, ease: 'power1.inOut' }, '<')
    .to('#sample-bottle', { x: 734, y: 388, duration: 0.5, ease: 'power2.out' })
    .to('.bottle-tilt', { rotation: 0, duration: 0.5, ease: 'back.out(2)' }, '<')
}

function stagePengujian() {
  return gsap.timeline()
    .to('#sample-bottle', { motionPath: { path: [{ x: 734, y: 388 }, { x: 770, y: 190 }, { x: 806, y: 330 }], curviness: 1.4 }, duration: 1.2, ease: 'power1.inOut' })
    .to('.bottle-tilt', { rotation: 12, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '<')
    .to('.bottle-tilt', { scaleY: 0.9, scaleX: 1.08, duration: 0.1, yoyo: true, repeat: 1 })
    .set('.tube-fill', { scaleY: 0 }, 0)
    .set('.crack', { strokeDashoffset: 1 }, 0)
    .set('.machine-light', { fill: '#e2a90a' }, 0)
    .to('.tube-fill', { scaleY: 1, duration: 0.5, stagger: 0.2, ease: 'power1.out' }, '>')
    .to('.press-head', { y: 18, duration: 0.9, ease: 'power2.in' }, '<')
    .to('.crack', { strokeDashoffset: 0, duration: 0.35, ease: 'power1.out' })
    .to('.press-head', { y: 0, duration: 0.5, ease: 'power2.out' }, '+=.2')
    .to('.machine-light', { fill: '#2a8f4a', duration: 0.2 }, '<')
}

function stageHasil() {
  return gsap.timeline()
    .set('.lhu-line', { scaleX: 0 }).set('.qr rect', { scale: 0 }).set('.signature', { strokeDashoffset: 1 })
    .set('.seal', { opacity: 0 }).set('.star', { scale: 0, opacity: 0 })
    .set('.lhu', { y: 18, opacity: 0.35 })
    .fromTo('#paper', { x: 1040, y: 280, scale: 0.3, opacity: 0, rotation: 0 }, { scale: 1, opacity: 1, duration: 0.25, immediateRender: false })
    .to('#paper', { motionPath: { path: [{ x: 1040, y: 280 }, { x: 1150, y: 150 }, { x: 1262, y: 300 }], curviness: 1.4 }, rotation: 340, duration: 0.9, ease: 'power1.inOut' })
    .to('#paper', { opacity: 0, scale: 0.5, duration: 0.15 })
    .to('.lhu', { y: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' }, '<-.1')
    .to('.lhu-line', { scaleX: 1, duration: 0.28, stagger: 0.07, ease: 'power2.out' })
    .to('.qr rect', { scale: 1, duration: 0.18, stagger: { each: 0.02, from: 'random' }, ease: 'back.out(3)' }, '<.2')
    .to('.signature', { strokeDashoffset: 0, duration: 0.55, ease: 'power1.inOut' })
    .fromTo('.seal', { scale: 2.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2.2)', immediateRender: false })
    .to('.lhu', { rotation: -1.4, duration: 0.05, yoyo: true, repeat: 3 }, '>-.12')
    .fromTo('.confetti rect', { x: 0, y: 0, opacity: 1, rotation: 0 },
      { x: () => gsap.utils.random(-90, 70), y: () => gsap.utils.random(-110, -10), rotation: () => gsap.utils.random(-240, 240),
        opacity: 0, duration: 1, ease: 'power2.out', stagger: 0.012, immediateRender: false }, '<')
    .to('.star', { scale: 1, opacity: 1, duration: 0.3, stagger: 0.12, ease: 'back.out(3)' }, '-=.4')
}

const BUILD = [null, stagePengajuan, stageSampel, stagePengujian, stageHasil]

function stopJourney() {
  timeline?.kill()
  timeline = null
  playing.value = false
  looping.value = false
}
function pauseJourney() {
  if (playing.value && timeline) { timeline.pause(); playing.value = false }
}
function showStage(stage) {
  touched = true
  stopJourney()
  resetState(stage)
  setStage(stage)
  if (stage) ctx.add(() => { timeline = BUILD[stage](); if (reduced) timeline.progress(1) })
}
function pickStage(stage) { showStage(current.value === stage ? 0 : stage) }
function pickJalur(j) { jalur.value = j; showStage(2) }

/* Perjalanan berulang sampai dijeda atau pengunjung memilih babak sendiri */
function playJourney() {
  stopJourney()
  resetState(1)
  ctx.add(() => {
    timeline = gsap.timeline({ repeat: reduced ? 0 : -1, repeatDelay: 1.2, onRepeat: () => resetState(1) })
      .call(setStage, [1]).add(stagePengajuan(), '+=.5')
      .call(setStage, [2], '+=.5').add(stageSampel(), '+=.4')
      .call(setStage, [3], '+=.6').add(stagePengujian(), '+=.3')
      .call(setStage, [4], '+=.6').add(stageHasil(), '+=.5')
      .to({}, { duration: 2.2 })
  })
  if (reduced) { timeline.progress(1); return }
  playing.value = true
  looping.value = true
}
function toggleJourney() {
  touched = true
  if (playing.value) pauseJourney()
  else if (looping.value && timeline) { timeline.play(); playing.value = true }
  else playJourney()
}

/* ---------- Titik emas ---------- */
function openPop(h, e) {
  e?.stopPropagation()
  touched = true
  pauseJourney()
  if (pop.value?.title === h.title) { pop.value = null; return }
  const el = e.currentTarget.getBoundingClientRect()
  const wrap = root.value.getBoundingClientRect()
  const x = el.left + el.width / 2 - wrap.left
  const y = el.top + el.height / 2 - wrap.top
  pop.value = { ...h, x: Math.max(130, Math.min(wrap.width - 130, x)), y, below: y < 170 }
}
function onDocClick() { pop.value = null }
function onKey(e) { if (e.key === 'Escape') pop.value = null }

/* Geser dengan jari di ponsel */
let touchX = null
function onTouchStart(e) { touchX = e.touches[0].clientX }
function onTouchEnd(e) {
  if (touchX === null || !mobileMq.matches) return
  const dx = e.changedTouches[0].clientX - touchX
  touchX = null
  if (Math.abs(dx) < 45) return
  showStage(Math.max(1, Math.min(4, (current.value || 1) + (dx < 0 ? 1 : -1))))
}
function onResize() {
  if (window.innerWidth === lastWidth) return
  lastWidth = window.innerWidth
  moveCamera(current.value, true)
  pop.value = null
}

onMounted(() => {
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  mobileMq = matchMedia('(max-width: 900px)')
  lastWidth = window.innerWidth
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)

  ctx = gsap.context(() => {}, root.value)
  resetState(0)
  setStage(0, true)
  if (reduced) return

  ctx.add(() => {
    /* Masuk: satu rangkaian saat adegan pertama kali terlihat */
    gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: root.value, start: 'top 80%', once: true },
      onComplete: () => { if (!touched) gsap.delayedCall(0.8, () => { if (!touched) playJourney() }) },
    })
      .from('#sun', { y: 90, opacity: 0, duration: 1.1 }, 0)
      .from('.layer-far', { y: 70, opacity: 0, duration: 1 }, 0.1)
      .from('.hills-mid', { y: 60, opacity: 0, duration: 0.9 }, 0.25)
      .from('.cloud', { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.7, stagger: 0.12 }, 0.35)
      .from('.part-1', { y: 46, opacity: 0, duration: 0.75, ease: 'back.out(1.3)' }, 0.5)
      .from('.part-2', { y: 46, opacity: 0, duration: 0.75, ease: 'back.out(1.3)' }, 0.65)
      .from('.part-3', { y: 46, opacity: 0, duration: 0.75, ease: 'back.out(1.3)' }, 0.8)
      .from('.part-4', { y: 46, opacity: 0, duration: 0.75, ease: 'back.out(1.3)' }, 0.95)
      .from('.hotspot', { scale: 0, transformOrigin: '50% 50%', duration: 0.45, stagger: 0.1, ease: 'back.out(3)' }, 1.3)

    /* Latar yang terus bergerak */
    gsap.utils.toArray('.cloud').forEach((c, i) => {
      gsap.to(c, { x: '+=1700', duration: 150 + i * 30, ease: 'none', repeat: -1, modifiers: { x: gsap.utils.unitize(gsap.utils.wrap(-700, 1000)) } })
    })
    gsap.to('.sun-rays', { rotation: 360, svgOrigin: '1330 80', duration: 60, ease: 'none', repeat: -1 })
    gsap.to('.sun-halo', { scale: 1.15, transformOrigin: '50% 50%', duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    gsap.utils.toArray('.tree-top').forEach((t, i) => {
      gsap.fromTo(t, { rotation: -1.6 }, { rotation: 1.6, transformOrigin: '50% 100%', duration: 2.4 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    })
    gsap.to('.wave-a', { x: 80, duration: 5, ease: 'none', repeat: -1 })
    gsap.to('.wave-b', { x: -80, duration: 8, ease: 'none', repeat: -1 })
    gsap.fromTo('.boat', { x: -260 }, { x: 1500, duration: 70, ease: 'none', repeat: -1 }).progress(0.15)
    gsap.to('.boat-hull', { y: 2.5, rotation: 1.6, transformOrigin: '50% 50%', duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    gsap.to('.hotspot-ring', { scale: 1.9, opacity: 0, transformOrigin: '50% 50%', duration: 1.8, ease: 'power1.out', repeat: -1, stagger: 0.4 })
    gsap.utils.toArray('.bird').forEach((b, i) => {
      gsap.fromTo(b, { x: -60 - i * 46, y: 150 + i * 16 }, { x: VIEW_W + 80, y: 70 + i * 22, duration: 26 + i * 4, ease: 'none', repeat: -1, delay: i * 3 })
    })

    /* Berhenti saat adegan di luar layar */
    ScrollTrigger.create({
      trigger: root.value, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => { if (looping.value && timeline && playing.value) self.isActive ? timeline.play() : timeline.pause() },
    })
  })
})

function onVisibility() {
  if (looping.value && timeline && playing.value) document.hidden ? timeline.pause() : timeline.play()
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisibility)

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('resize', onResize)
  timeline?.kill()
  ctx?.revert()
})
</script>

<template>
  <div class="overflow-hidden rounded-[28px] border-[3px] border-emas-500 bg-hijau-950 shadow-angkat">
    <div ref="root" class="relative" @touchstart.passive="onTouchStart" @touchend="onTouchEnd">
      <svg
        ref="svg"
        :viewBox="`0 0 ${VIEW_W} ${VIEW_H}`"
        preserveAspectRatio="xMidYMid slice"
        class="block h-[360px] w-full md:h-auto md:aspect-[1440/460]"
        role="img"
        aria-labelledby="alur-scene-title"
      >
        <title id="alur-scene-title">Ilustrasi perjalanan permohonan: pengajuan di kantor, pengambilan sampel di tepi Sungai Siak, pengujian di laboratorium, dan penerbitan Laporan Hasil Uji.</title>
        <defs>
          <linearGradient id="as-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#d7ecdc" />
            <stop offset="0.85" stop-color="#fbf6e9" />
          </linearGradient>
          <linearGradient id="as-river" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#3a8fae" />
            <stop offset="1" stop-color="#1f6a88" />
          </linearGradient>
          <clipPath id="as-bottle-clip"><rect x="-11" y="-50" width="22" height="48" rx="5" /></clipPath>
          <clipPath id="as-tube-clip">
            <rect x="984" y="276" width="10" height="52" rx="5" />
            <rect x="1002" y="276" width="10" height="52" rx="5" />
            <rect x="1020" y="276" width="10" height="52" rx="5" />
            <rect x="1038" y="276" width="10" height="52" rx="5" />
          </clipPath>
          <filter id="as-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0b2a18" flood-opacity="0.22" />
          </filter>
        </defs>

        <!-- Langit -->
        <rect width="1440" height="460" fill="url(#as-sky)" />

        <!-- Matahari -->
        <g id="sun">
          <circle class="sun-halo" cx="1330" cy="80" r="56" fill="#f8e29a" opacity="0.6" />
          <g class="sun-rays" stroke="#f2c230" stroke-width="4" stroke-linecap="round">
            <line x1="1330" y1="10" x2="1330" y2="26" /><line x1="1330" y1="134" x2="1330" y2="150" />
            <line x1="1260" y1="80" x2="1276" y2="80" /><line x1="1384" y1="80" x2="1400" y2="80" />
            <line x1="1280" y1="30" x2="1292" y2="42" /><line x1="1368" y1="118" x2="1380" y2="130" />
            <line x1="1380" y1="30" x2="1368" y2="42" /><line x1="1292" y1="118" x2="1280" y2="130" />
          </g>
          <circle cx="1330" cy="80" r="34" fill="#f2c230" />
        </g>

        <!-- Awan -->
        <g fill="#ffffff">
          <g class="cloud"><circle cx="210" cy="96" r="20" /><circle cx="236" cy="86" r="26" /><circle cx="266" cy="98" r="18" /><rect x="190" y="98" width="94" height="18" rx="9" /></g>
          <g class="cloud"><circle cx="640" cy="66" r="16" /><circle cx="662" cy="56" r="22" /><circle cx="688" cy="68" r="15" /><rect x="624" y="68" width="80" height="15" rx="7.5" /></g>
          <g class="cloud"><circle cx="1010" cy="118" r="18" /><circle cx="1036" cy="106" r="24" /><circle cx="1064" cy="118" r="16" /><rect x="992" y="118" width="88" height="17" rx="8.5" /></g>
        </g>

        <!-- Burung -->
        <g fill="none" stroke="#16241c" stroke-width="2" stroke-linecap="round">
          <path class="bird" d="M0 0 q6 -6 12 0 q6 -6 12 0" />
          <path class="bird" d="M0 0 q5 -5 10 0 q5 -5 10 0" />
        </g>

        <!-- Lapis jauh: bukit + Jembatan Siak -->
        <g class="layer-far">
          <path d="M0 320 C 200 250, 380 292, 560 262 S 900 242, 1100 282 S 1340 252, 1440 292 L1440 400 L0 400Z" fill="#c4e0c9" />
          <g stroke="#8fb79a" stroke-width="3" fill="none" stroke-linecap="round">
            <line x1="560" y1="318" x2="900" y2="318" stroke-width="5" />
            <line x1="648" y1="318" x2="648" y2="226" stroke-width="6" />
            <line x1="812" y1="318" x2="812" y2="226" stroke-width="6" />
            <path d="M648 232 L580 318 M648 232 L608 318 M648 232 L688 318 M648 232 L716 318 M812 232 L744 318 M812 232 L772 318 M812 232 L852 318 M812 232 L880 318" stroke-width="1.6" />
          </g>
        </g>

        <!-- Lapis tengah -->
        <path class="hills-mid" d="M0 352 C 180 316, 320 344, 480 330 S 820 314, 1000 340 S 1300 320, 1440 344 L1440 400 L0 400Z" fill="#a5d0ad" />

        <!-- Tanah tepi sungai -->
        <path d="M0 384 Q 360 376 720 384 T 1440 382 L1440 396 L0 396Z" fill="#7cb861" />

        <!-- Pohon -->
        <g>
          <g><rect x="40" y="340" width="6" height="46" fill="#7a5a3a" /><g class="tree-top" fill="#2a8f4a"><circle cx="43" cy="330" r="22" /><circle cx="30" cy="344" r="14" /><circle cx="56" cy="344" r="14" /></g></g>
          <g><rect x="660" y="352" width="5" height="34" fill="#7a5a3a" /><g class="tree-top" fill="#2a8f4a"><circle cx="662" cy="344" r="15" /><circle cx="652" cy="354" r="10" /></g></g>
          <g><rect x="1112" y="346" width="6" height="40" fill="#7a5a3a" /><g class="tree-top" fill="#1e7a3c"><circle cx="1115" cy="334" r="20" /><circle cx="1103" cy="348" r="13" /><circle cx="1127" cy="348" r="13" /></g></g>
          <g><rect x="1420" y="344" width="6" height="42" fill="#7a5a3a" /><g class="tree-top" fill="#2a8f4a"><circle cx="1423" cy="332" r="20" /></g></g>
        </g>

        <!-- ===== Babak 1: Pengajuan ===== -->
        <g class="part-1">
          <!-- meja -->
          <rect x="78" y="334" width="250" height="10" rx="3" fill="#b98a05" />
          <rect x="92" y="344" width="8" height="42" fill="#946e04" /><rect x="306" y="344" width="8" height="42" fill="#946e04" />
          <!-- laptop -->
          <g filter="url(#as-shadow)">
            <rect x="120" y="226" width="150" height="100" rx="8" fill="#ffffff" stroke="#14532d" stroke-width="3" />
            <rect x="120" y="226" width="150" height="18" rx="8" fill="#14532d" />
            <circle cx="132" cy="235" r="3" fill="#e2a90a" /><circle cx="142" cy="235" r="3" fill="#f8e29a" />
            <path d="M104 334 L286 334 L274 324 L116 324Z" fill="#16241c" />
          </g>
          <g fill="#c4e0c9"><rect x="136" y="256" width="96" height="9" rx="4.5" /><rect x="136" y="274" width="78" height="9" rx="4.5" /><rect x="136" y="292" width="88" height="9" rx="4.5" /></g>
          <g fill="#1e7a3c"><rect class="form-line" x="136" y="256" width="96" height="9" rx="4.5" /><rect class="form-line" x="136" y="274" width="78" height="9" rx="4.5" /><rect class="form-line" x="136" y="292" width="88" height="9" rx="4.5" /></g>
          <g class="ok-check"><circle cx="248" cy="298" r="13" fill="#2a8f4a" /><path d="M241 298 l5 5 l9 -10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></g>
          <!-- kotak bayar -->
          <g>
            <rect x="282" y="290" width="40" height="44" rx="6" fill="#14532d" />
            <rect x="292" y="296" width="20" height="4" rx="2" fill="#0b2a18" />
            <circle class="pay-light" cx="302" cy="322" r="5" fill="#b3301b" />
            <text x="302" y="312" text-anchor="middle" font-size="8" font-weight="800" fill="#f2c230" font-family="Plus Jakarta Sans, sans-serif">BAYAR</text>
          </g>
          <g fill="#e2a90a" stroke="#946e04" stroke-width="1.5"><circle class="coin" cx="302" cy="262" r="7" /><circle class="coin" cx="302" cy="262" r="7" /></g>
          <!-- pot -->
          <rect x="88" y="314" width="18" height="20" rx="3" fill="#b3301b" /><path d="M97 314 q-14 -18 -4 -30 M97 314 q12 -16 4 -32 M97 314 q0 -20 0 -26" stroke="#2a8f4a" stroke-width="3" fill="none" stroke-linecap="round" />
        </g>

        <!-- ===== Babak 2: Sampel — rumah Melayu tepi Sungai Siak ===== -->
        <g class="part-2">
          <!-- tiang panggung -->
          <g fill="#7a5a3a"><rect x="398" y="320" width="6" height="66" /><rect x="450" y="320" width="6" height="66" /><rect x="504" y="320" width="6" height="66" /><rect x="558" y="320" width="6" height="66" /><rect x="596" y="320" width="6" height="66" /></g>
          <!-- lantai & dinding -->
          <rect x="390" y="312" width="220" height="10" fill="#946e04" />
          <rect x="404" y="258" width="192" height="56" fill="#f3ead2" stroke="#7a5a3a" stroke-width="2" />
          <g fill="#7a5a3a" opacity="0.25"><rect x="404" y="270" width="192" height="2" /><rect x="404" y="284" width="192" height="2" /><rect x="404" y="298" width="192" height="2" /></g>
          <!-- jendela & pintu -->
          <g fill="#14532d"><rect x="420" y="272" width="22" height="26" rx="2" /><rect x="456" y="272" width="22" height="26" rx="2" /><rect x="522" y="272" width="22" height="26" rx="2" /><rect x="558" y="272" width="22" height="26" rx="2" /></g>
          <rect x="489" y="268" width="24" height="46" rx="2" fill="#8f2414" />
          <!-- tangga -->
          <g stroke="#7a5a3a" stroke-width="3"><line x1="480" y1="322" x2="470" y2="386" /><line x1="522" y1="322" x2="532" y2="386" /><line x1="478" y1="338" x2="524" y2="338" /><line x1="476" y1="354" x2="526" y2="354" /><line x1="474" y1="370" x2="528" y2="370" /></g>
          <!-- atap berlapis -->
          <path d="M376 262 L500 196 L624 262 Z" fill="#8f2414" />
          <path d="M392 262 L500 204 L608 262" fill="none" stroke="#e2a90a" stroke-width="2" />
          <rect x="384" y="258" width="232" height="6" fill="#6f1c10" />
          <path d="M432 238 L500 202 L568 238 L556 238 L500 210 L444 238 Z" fill="#b3301b" />
          <!-- selembayung -->
          <path d="M500 198 C 490 182, 478 178, 470 182 M500 198 C 510 182, 522 178, 530 182" fill="none" stroke="#e2a90a" stroke-width="3.5" stroke-linecap="round" />
          <!-- lambang ornamen pucuk rebung di lisplang -->
          <path d="M400 262 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 M552 262 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" fill="none" stroke="#f2c230" stroke-width="1.6" />

          <!-- Jalur B: pemohon membawa sampel -->
          <g class="porter">
            <circle cx="0" cy="-54" r="8" fill="#7a5a3a" />
            <rect x="-9" y="-46" width="18" height="28" rx="6" fill="#1e7a3c" />
            <rect x="-8" y="-18" width="6" height="18" fill="#16241c" /><rect x="2" y="-18" width="6" height="18" fill="#16241c" />
            <rect x="6" y="-40" width="16" height="14" rx="2" fill="#e2a90a" stroke="#946e04" />
          </g>
        </g>

        <!-- Sungai Siak -->
        <rect y="392" width="1440" height="68" fill="url(#as-river)" />
        <g fill="none" stroke="#ffffff" stroke-linecap="round">
          <path class="wave-a" d="M-120 410 q20 -6 40 0 t40 0 M120 424 q20 -6 40 0 t40 0 M420 412 q20 -6 40 0 t40 0 M880 426 q20 -6 40 0 t40 0 M1180 410 q20 -6 40 0 t40 0" stroke-width="2.5" opacity="0.55" />
          <path class="wave-b" d="M-40 442 q20 -6 40 0 t40 0 M300 446 q20 -6 40 0 t40 0 M640 440 q20 -6 40 0 t40 0 M1020 446 q20 -6 40 0 t40 0 M1340 440 q20 -6 40 0 t40 0" stroke-width="2" opacity="0.4" />
        </g>
        <g class="splash" fill="none" stroke="#ffffff" stroke-width="2.5">
          <ellipse cx="748" cy="414" rx="12" ry="3.5" /><ellipse cx="748" cy="414" rx="12" ry="3.5" /><ellipse cx="748" cy="414" rx="12" ry="3.5" />
        </g>

        <!-- Perahu Lancang Kuning -->
        <g class="boat">
          <g class="boat-hull">
            <path d="M0 428 Q 6 412 0 402 Q 18 420 40 422 L 140 422 Q 162 420 180 402 Q 174 412 180 428 Z" fill="#e2a90a" />
            <rect x="12" y="424" width="156" height="4" fill="#b3301b" />
            <path d="M56 422 L56 404 Q 90 392 124 404 L124 422 Z" fill="#8f2414" />
            <path d="M60 406 Q 90 396 120 406" fill="none" stroke="#f2c230" stroke-width="2" />
          </g>
        </g>

        <!-- Mobil petugas (Jalur A) -->
        <g class="truck">
          <g class="truck-body">
            <rect x="0" y="-36" width="72" height="28" rx="4" fill="#ffffff" stroke="#14532d" stroke-width="2.5" />
            <rect x="0" y="-24" width="72" height="5" fill="#e2a90a" />
            <path d="M72 -32 L92 -32 L102 -18 L102 -8 L72 -8 Z" fill="#14532d" />
            <path d="M78 -28 L90 -28 L96 -19 L78 -19 Z" fill="#c4e0c9" />
            <text x="36" y="-28" text-anchor="middle" font-size="7.5" font-weight="800" fill="#14532d" font-family="Plus Jakarta Sans, sans-serif">LABKONIS</text>
          </g>
          <circle cx="18" cy="-6" r="7" fill="#16241c" /><circle cx="18" cy="-6" r="2.5" fill="#e9dbb6" />
          <circle cx="84" cy="-6" r="7" fill="#16241c" /><circle cx="84" cy="-6" r="2.5" fill="#e9dbb6" />
        </g>

        <!-- ===== Babak 3: Laboratorium ===== -->
        <g class="part-3">
          <rect x="740" y="206" width="350" height="16" rx="4" fill="#14532d" />
          <rect x="752" y="222" width="326" height="164" fill="#ffffff" opacity="0.6" stroke="#c4e0c9" stroke-width="2" />
          <rect x="772" y="234" width="128" height="26" rx="5" fill="#1e7a3c" />
          <text x="836" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif">Laboratorium</text>
          <rect x="760" y="330" width="310" height="10" rx="2" fill="#e9dbb6" />
          <rect x="768" y="340" width="294" height="46" fill="#f3ead2" />
          <g fill="#b98a05"><rect x="800" y="360" width="26" height="3" rx="1.5" /><rect x="902" y="360" width="26" height="3" rx="1.5" /><rect x="1004" y="360" width="26" height="3" rx="1.5" /></g>

          <!-- mesin uji tekan beton -->
          <g>
            <rect x="860" y="246" width="8" height="84" fill="#4a5a50" /><rect x="918" y="246" width="8" height="84" fill="#4a5a50" />
            <rect x="852" y="240" width="82" height="12" rx="3" fill="#16241c" />
            <circle class="machine-light" cx="926" cy="246" r="3.5" fill="#2a8f4a" />
            <rect class="press-head" x="876" y="252" width="34" height="16" rx="2" fill="#6f7d74" />
            <rect x="876" y="296" width="34" height="34" fill="#b9b4a6" stroke="#8a857a" stroke-width="1.5" />
            <path class="crack" d="M893 296 L888 306 L896 314 L890 330" fill="none" stroke="#4a5a50" stroke-width="1.8" pathLength="1" stroke-dasharray="1" />
          </g>

          <!-- rak tabung reaksi -->
          <g>
            <g fill="#ffffff" stroke="#4a5a50" stroke-width="1.5">
              <rect x="984" y="276" width="10" height="52" rx="5" /><rect x="1002" y="276" width="10" height="52" rx="5" />
              <rect x="1020" y="276" width="10" height="52" rx="5" /><rect x="1038" y="276" width="10" height="52" rx="5" />
            </g>
            <g clip-path="url(#as-tube-clip)">
              <rect class="tube-fill" x="984" y="300" width="10" height="28" fill="#3a8fae" />
              <rect class="tube-fill" x="1002" y="294" width="10" height="34" fill="#e2a90a" />
              <rect class="tube-fill" x="1020" y="306" width="10" height="22" fill="#b3301b" />
              <rect class="tube-fill" x="1038" y="298" width="10" height="30" fill="#2a8f4a" />
            </g>
            <rect x="976" y="312" width="80" height="18" rx="2" fill="#946e04" />
          </g>
        </g>

        <!-- Botol sampel -->
        <g id="sample-bottle">
          <g class="bottle-tilt">
            <rect x="-13" y="-52" width="26" height="52" rx="6" fill="#ffffff" stroke="#14532d" stroke-width="2.5" />
            <g clip-path="url(#as-bottle-clip)"><rect class="bottle-fill" x="-11" y="-32" width="22" height="32" fill="#3a8fae" /></g>
            <rect x="-8" y="-40" width="16" height="9" rx="1.5" fill="#fbf6e9" stroke="#14532d" stroke-width="1" />
            <rect x="-7" y="-62" width="14" height="10" fill="#ffffff" stroke="#14532d" stroke-width="2.5" />
            <rect x="-9" y="-69" width="18" height="8" rx="2" fill="#e2a90a" />
          </g>
        </g>

        <!-- ===== Babak 4: Hasil uji ===== -->
        <g class="part-4">
          <g class="lhu" filter="url(#as-shadow)">
            <rect x="1188" y="218" width="168" height="168" rx="6" fill="#ffffff" stroke="#c4e0c9" stroke-width="2" />
            <rect x="1188" y="218" width="168" height="26" rx="6" fill="#14532d" />
            <text x="1202" y="236" font-size="12" font-weight="800" fill="#f2c230" font-family="Plus Jakarta Sans, sans-serif">LAPORAN HASIL UJI</text>
            <g fill="#c4e0c9">
              <rect class="lhu-line" x="1202" y="256" width="120" height="6" rx="3" />
              <rect class="lhu-line" x="1202" y="270" width="96" height="6" rx="3" />
              <rect class="lhu-line" x="1202" y="284" width="136" height="6" rx="3" />
              <rect class="lhu-line" x="1202" y="298" width="80" height="6" rx="3" />
            </g>
            <g class="qr" fill="#16241c">
              <rect x="1202" y="326" width="8" height="8" /><rect x="1218" y="326" width="8" height="8" /><rect x="1226" y="326" width="8" height="8" />
              <rect x="1202" y="334" width="8" height="8" /><rect x="1210" y="342" width="8" height="8" /><rect x="1226" y="342" width="8" height="8" />
              <rect x="1202" y="350" width="8" height="8" /><rect x="1218" y="350" width="8" height="8" /><rect x="1226" y="358" width="8" height="8" />
              <rect x="1210" y="358" width="8" height="8" />
            </g>
            <path class="signature" d="M1260 350 c8 -18 14 -18 12 0 c-2 12 10 -16 16 -6 c4 8 10 -6 18 -2 c4 2 8 4 14 0" fill="none" stroke="#1f4fa0" stroke-width="2.2" stroke-linecap="round" pathLength="1" stroke-dasharray="1" />
            <line x1="1256" y1="364" x2="1338" y2="364" stroke="#c4e0c9" stroke-width="1.5" />
            <g class="seal">
              <circle cx="1318" cy="330" r="17" fill="none" stroke="#b3301b" stroke-width="2.5" />
              <circle cx="1318" cy="330" r="11" fill="#b3301b" opacity="0.85" />
              <path d="M1318 322 l2.4 5 5.4 .6 -4 3.7 1.1 5.3 -4.9 -2.7 -4.9 2.7 1.1 -5.3 -4 -3.7 5.4 -.6Z" fill="#f2c230" />
            </g>
          </g>
          <!-- survei kepuasan -->
          <g fill="#e2a90a" stroke="#946e04" stroke-width="1.2">
            <path class="star" d="M1212 194 l3.5 7 7.7 1.1 -5.6 5.4 1.3 7.7 -6.9 -3.6 -6.9 3.6 1.3 -7.7 -5.6 -5.4 7.7 -1.1Z" />
            <path class="star" d="M1242 194 l3.5 7 7.7 1.1 -5.6 5.4 1.3 7.7 -6.9 -3.6 -6.9 3.6 1.3 -7.7 -5.6 -5.4 7.7 -1.1Z" />
            <path class="star" d="M1272 194 l3.5 7 7.7 1.1 -5.6 5.4 1.3 7.7 -6.9 -3.6 -6.9 3.6 1.3 -7.7 -5.6 -5.4 7.7 -1.1Z" />
            <path class="star" d="M1302 194 l3.5 7 7.7 1.1 -5.6 5.4 1.3 7.7 -6.9 -3.6 -6.9 3.6 1.3 -7.7 -5.6 -5.4 7.7 -1.1Z" />
            <path class="star" d="M1332 194 l3.5 7 7.7 1.1 -5.6 5.4 1.3 7.7 -6.9 -3.6 -6.9 3.6 1.3 -7.7 -5.6 -5.4 7.7 -1.1Z" />
          </g>
          <g class="confetti">
            <rect x="1270" y="230" width="6" height="10" fill="#e2a90a" /><rect x="1276" y="232" width="6" height="10" fill="#b3301b" /><rect x="1266" y="236" width="6" height="10" fill="#2a8f4a" />
            <rect x="1280" y="228" width="6" height="10" fill="#f2c230" /><rect x="1272" y="238" width="6" height="10" fill="#3a8fae" /><rect x="1262" y="230" width="6" height="10" fill="#b3301b" />
            <rect x="1284" y="236" width="6" height="10" fill="#2a8f4a" /><rect x="1268" y="226" width="6" height="10" fill="#e2a90a" /><rect x="1278" y="240" width="6" height="10" fill="#1e7a3c" />
            <rect x="1288" y="232" width="6" height="10" fill="#f2c230" /><rect x="1258" y="238" width="6" height="10" fill="#e2a90a" /><rect x="1274" y="224" width="6" height="10" fill="#b3301b" />
          </g>
        </g>

        <!-- Kertas terbang dari lab ke LHU -->
        <g id="paper">
          <rect x="-14" y="-18" width="28" height="36" rx="3" fill="#ffffff" stroke="#14532d" stroke-width="2" />
          <rect x="-8" y="-10" width="16" height="3" rx="1.5" fill="#c4e0c9" /><rect x="-8" y="-3" width="12" height="3" rx="1.5" fill="#c4e0c9" /><rect x="-8" y="4" width="14" height="3" rx="1.5" fill="#c4e0c9" />
        </g>

        <!-- Titik emas -->
        <g
          v-for="(h, i) in hotspots"
          :key="i"
          class="hotspot cursor-pointer"
          role="button"
          tabindex="0"
          :aria-label="`${h.title}: ${h.detail}`"
          :aria-expanded="pop?.title === h.title"
          @click="openPop(h, $event)"
          @keydown.enter.prevent="openPop(h, $event)"
          @keydown.space.prevent="openPop(h, $event)"
        >
          <circle class="hotspot-ring" :cx="h.x" :cy="h.y" r="13" fill="none" stroke="#e2a90a" stroke-width="3" />
          <circle :cx="h.x" :cy="h.y" r="13" fill="#ffffff" stroke="#e2a90a" stroke-width="4" />
          <circle :cx="h.x" :cy="h.y" r="5" fill="#16241c" />
        </g>
      </svg>

      <!-- Popover titik emas -->
      <div
        v-if="pop"
        class="pointer-events-auto absolute z-10 w-[240px] -translate-x-1/2 rounded-2xl bg-white p-4 text-sm shadow-angkat ring-1 ring-garis"
        :class="pop.below ? 'mt-6' : '-translate-y-full -mt-6'"
        :style="{ left: pop.x + 'px', top: pop.y + 'px' }"
        role="dialog"
        :aria-label="pop.title"
        @click.stop
      >
        <p class="font-extrabold text-hijau-900">{{ pop.title }}</p>
        <p class="mt-1 text-tinta-soft">{{ pop.detail }}</p>
        <a href="#" class="mt-2 inline-flex items-center gap-1 font-bold text-hijau-700 underline decoration-emas-500 underline-offset-2">Lihat parameternya <ArrowRight :size="14" /></a>
      </div>
    </div>

    <!-- Panel babak -->
    <div class="anyaman bg-hijau-900 text-white">
      <div class="grid grid-cols-2 gap-px bg-hijau-950/60 md:grid-cols-4" role="group" aria-label="Pilih babak">
        <button
          v-for="b in babak"
          :key="b.no"
          type="button"
          class="relative flex items-center gap-3 bg-hijau-900 px-4 py-4 text-left transition-colors hover:bg-hijau-800 md:px-6"
          :class="current === b.no ? '!bg-hijau-950' : ''"
          :aria-pressed="current === b.no"
          @click="pickStage(b.no)"
        >
          <span class="absolute inset-x-0 top-0 h-1 bg-emas-500 transition-transform duration-300" :class="current === b.no ? 'scale-x-100' : 'scale-x-0'" aria-hidden="true" />
          <span class="font-display text-2xl text-emas-400">{{ b.no }}</span>
          <span>
            <span class="block font-bold leading-tight">{{ b.nama }}</span>
            <span class="block text-xs text-hijau-100/70">Tahap {{ b.tahap.join(', ') }}</span>
          </span>
        </button>
      </div>
      <div class="flex flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-6">
        <div class="max-w-3xl">
          <div v-if="current === 2" class="mb-3 inline-flex rounded-full bg-hijau-950/60 p-1" role="group" aria-label="Pilih jalur sampel">
            <button v-for="j in ['A', 'B']" :key="j" type="button" class="rounded-full px-4 py-1.5 text-sm font-bold transition-colors" :class="jalur === j ? 'bg-emas-500 text-hijau-950' : 'text-hijau-100 hover:text-white'" :aria-pressed="jalur === j" @click="pickJalur(j)">
              Jalur {{ j }}
            </button>
          </div>
          <p class="text-[0.98rem] text-hijau-50" aria-live="polite">{{ teksBabak }}</p>
        </div>
        <button type="button" class="btn btn-emas shrink-0" @click="toggleJourney">
          <Pause v-if="playing" :size="18" /><Play v-else :size="18" />
          {{ playing ? 'Jeda perjalanan' : looping ? 'Lanjutkan perjalanan' : 'Ikuti perjalanan' }}
        </button>
      </div>
    </div>
  </div>
</template>
