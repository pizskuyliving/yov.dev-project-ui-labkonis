<script setup>
/**
 * Adegan alur layanan LABKONIS.
 * Satu jalan emas berkelok menghubungkan 9 tahap: kantor pemohon (1–4), lokasi proyek
 * (Jalur A/B), gedung laboratorium bergaya rumah Melayu Riau (5–6), lalu meja LHU dan
 * survei (7–9). Kotak sampel berjalan menyusuri jalan; penanda tahap menyala bergantian.
 * Butuh gsap + MotionPathPlugin + ScrollTrigger. Tanpa animasi, gambar tetap utuh.
 *
 * Komponen ini berdiri sendiri (tanpa props): isi tahap ada di konstanta `tahap` di bawah.
 * Saat dicetak, adegan diganti daftar sembilan tahap memakai AlurStep.
 */
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import {
  CalendarClock,
  CircleCheck,
  ClipboardCheck,
  CreditCard,
  Download,
  FileCheck,
  FileText,
  FlaskConical,
  Info,
  PackageCheck,
  Pause,
  Play,
  RotateCcw,
  Star,
} from '@lucide/vue'
import AlurStep from '@/Components/AlurStep.vue'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

/* ---------- Isi alur: 9 tahap + 2 jalur sampel ---------- */
const tahap = [
  { no: 1, oleh: 'pemohon', ikon: FileText, judul: 'Pengajuan Permohonan',
    poin: ['Pemohon mengisi data permohonan layanan.', 'Mengunggah surat permohonan dan dokumen pendukung (jika diperlukan).'] },
  { no: 2, oleh: 'petugas', ikon: ClipboardCheck, judul: 'Kaji Ulang Permintaan',
    poin: ['Pemeriksaan ketersediaan dan kemampuan layanan, meliputi: Personel, Peralatan, Bahan/Reagen.', 'Penetapan parameter pengujian dan estimasi biaya.'] },
  { no: 3, oleh: 'pemohon', ikon: FileCheck, judul: 'Persetujuan Layanan',
    poin: ['Penyampaian hasil kaji ulang kepada pemohon.', 'Persetujuan layanan oleh pemohon: jenis layanan, parameter, biaya, dan jadwal.'] },
  { no: 4, oleh: 'pemohon', ikon: CreditCard, judul: 'Pembayaran',
    poin: ['Pemohon melakukan pembayaran sesuai ketentuan.'],
    opsi: [
      { judul: 'Pembayaran Lunas (Standar)', teks: 'Dilakukan sebelum penerimaan sampel.' },
      { judul: 'Penundaan Pembayaran (Kondisi Khusus)', teks: 'Instansi pemerintah dengan kebutuhan penyelesaian administrasi (SPJ), atau mitra kerja sama dengan MoU/PKS.', khusus: true },
    ] },
  { no: 5, oleh: 'petugas', ikon: PackageCheck, judul: 'Penerimaan Sampel',
    poin: ['Pemeriksaan kondisi sampel: jumlah, kemasan, label, dan kelengkapan informasi.', 'Pencatatan dan pemberian kode sampel.', 'Penerbitan bukti penerimaan sampel.'] },
  { no: 6, oleh: 'petugas', ikon: FlaskConical, judul: 'Pengujian Laboratorium',
    poin: ['Pelaksanaan pengujian sesuai metode/SNI yang disepakati.', 'Pencatatan dan pengendalian mutu pengujian.'] },
  { no: 7, oleh: 'petugas', ikon: FileCheck, judul: 'Pembuatan dan Pengesahan LHU',
    poin: ['Penyusunan laporan hasil uji (LHU).', 'Pemeriksaan dan pengesahan laporan oleh Kepala UPT.'] },
  { no: 8, oleh: 'petugas', ikon: Download, judul: 'Penyerahan Laporan Hasil Uji',
    poin: ['Penyerahan LHU kepada pemohon.', 'Melalui sistem (tautan unduh) atau sesuai kesepakatan (cetak).'],
    catatan: 'Untuk layanan dengan penundaan pembayaran, LHU diserahkan setelah pelunasan piutang.' },
  { no: 9, oleh: 'pemohon', ikon: Star, judul: 'Survei Kepuasan Pelanggan',
    poin: ['Pemohon memberikan penilaian terhadap kualitas pelayanan laboratorium.'] },
]

const dataJalur = [
  { kode: 'A', judul: 'Pengambilan Sampel oleh Laboratorium', poin: ['Sampel diambil petugas laboratorium sesuai permintaan.', 'Dibuat Berita Acara Pengambilan Sampel.'] },
  { kode: 'B', judul: 'Penyerahan Sampel oleh Pemohon', poin: ['Sampel diserahkan langsung oleh pemohon ke laboratorium.', 'Disertai informasi sampel: nama, titik/lokasi, tanggal pengambilan, dan lainnya.'] },
]

const keteranganJalur = [
  { kode: 'A', teks: 'layanan dengan pengambilan sampel oleh laboratorium (jika dipilih pemohon).' },
  { kode: 'B', teks: 'layanan tanpa pengambilan sampel (sampel diserahkan langsung oleh pemohon).' },
]

const ketentuanTunda = [
  'Diajukan dengan alasan yang jelas.',
  'Memperoleh persetujuan pejabat berwenang (mis. Kasubbag TU).',
  'Dicatat sebagai piutang.',
  'Wajib dilunasi sesuai batas waktu berdasarkan ketentuan BLUD/SOP.',
]

const VIEW_W = 1440
const VIEW_H = 520
const DESK_Y = 80 // desktop: potong sedikit langit kosong di atas
const CAMERA = [720, 205, 470, 790, 1220] // pusat kamera ponsel per babak (0 = semua)

/* Penanda di sepanjang jalan: posisi = pecahan panjang jalan */
const PENANDA = [
  { kode: '1', babak: 1, f: 0.045 }, { kode: '2', babak: 1, f: 0.095 },
  { kode: '3', babak: 1, f: 0.145 }, { kode: '4', babak: 1, f: 0.195 },
  { kode: 'A/B', babak: 2, f: 0.325 },
  { kode: '5', babak: 3, f: 0.455 }, { kode: '6', babak: 3, f: 0.545 },
  { kode: '7', babak: 4, f: 0.715 }, { kode: '8', babak: 4, f: 0.8 }, { kode: '9', babak: 4, f: 0.925 },
]
const F_SITUS = 0.34
const F_RUMAH = 0.49
const F_PARKIR = 0.62 // mobil petugas menunggu di kanan gedung
const F_JEMPUT = 0.372 // berhenti tepat setelah penanda A/B
const F_TIBA = 0.408 // berhenti sebelum penanda 5, tidak menutupi tangga

const root = ref(null)
const svg = ref(null)
const jalanEl = ref(null)
const posisi = ref([]) // [{x,y}] per penanda
const current = ref(0)
const langkah = ref(-1) // indeks penanda yang sedang aktif
const playing = ref(false)
const looping = ref(false)
const jalur = ref('A')

const pilihan = ref(null) // penanda yang dipilih pengunjung (tetap tampil walau animasi berjalan)

const judulPenanda = (p) =>
  p.kode === 'A/B' ? 'Jalur A / Jalur B — sampel' : `${p.kode}. ${tahap.find((t) => String(t.no) === p.kode)?.judul}`
const judulPendek = (p) =>
  p.kode === 'A/B' ? 'Jalur sampel' : tahap.find((t) => String(t.no) === p.kode)?.judul

const detail = computed(() => {
  const i = pilihan.value ?? langkah.value
  if (i == null || i < 0) return null
  const p = PENANDA[i]
  if (p.kode === 'A/B') {
    const j = dataJalur.find((d) => d.kode === jalur.value)
    return { kode: `Jalur ${j.kode}`, judul: j.judul, poin: j.poin, jalur: true, oleh: 'jalur' }
  }
  const t = tahap.find((x) => String(x.no) === p.kode)
  return { kode: String(t.no), judul: t.judul, poin: t.poin, opsi: t.opsi, catatan: t.catatan, ikon: t.ikon, oleh: t.oleh }
})
const indeksTampil = computed(() => pilihan.value ?? langkah.value)

/* Di ponsel daftar tahap bisa digeser; tahap aktif selalu digeser ke tengah */
const daftarTahap = ref(null)
watch(indeksTampil, (i) => {
  const ol = daftarTahap.value
  if (!ol || i == null || i < 0 || ol.scrollWidth <= ol.clientWidth) return
  const li = ol.children[i]
  ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' })
})

let ctx = null
let timeline = null
let touched = false
let reduced = false
let mobileMq = null
let lastWidth = 0

/* ---------- Kamera ponsel: geser per babak, potong langit ---------- */
function moveCamera(stage, instant) {
  if (!svg.value) return
  let box = [0, DESK_Y, VIEW_W, VIEW_H - DESK_Y]
  if (mobileMq?.matches) {
    const r = svg.value.getBoundingClientRect()
    const h = 380
    const w = Math.min(VIEW_W, (h * r.width) / r.height)
    box = [Math.max(0, Math.min(VIEW_W - w, CAMERA[stage] - w / 2)), VIEW_H - h, w, h]
  }
  gsap.to(svg.value, { attr: { viewBox: box.join(' ') }, duration: instant || reduced ? 0 : 1.1, ease: 'power2.inOut', overwrite: 'auto' })
}

function setStage(stage, instant) {
  current.value = stage
  moveCamera(stage, instant)
}
function nyalakan(i) { langkah.value = i }

/* Posisi di jalan untuk motionPath */
const diJalan = (start, end) => ({ path: jalanEl.value, align: jalanEl.value, alignOrigin: [0.5, 0.92], start, end })

/* Keadaan awal tiap babak */
function resetState(stage) {
  const A = jalur.value === 'A'
  ctx.add(() => {
    gsap.set('.form-line', { scaleX: stage >= 2 ? 1 : 0, transformOrigin: '0% 50%' })
    gsap.set('.ok-check', { scale: stage >= 2 ? 1 : 0, transformOrigin: '50% 50%' })
    gsap.set('.coin', { y: 0, opacity: 0 })
    gsap.set('.pay-light', { fill: stage >= 2 ? '#2e9439' : '#e52317' })

    const fMobil = stage >= 3 ? F_TIBA : F_PARKIR
    gsap.set('.truck', { motionPath: diJalan(fMobil, fMobil), opacity: A ? 1 : 0 })
    gsap.set('.truck-cargo', { opacity: 0 })
    gsap.set('.truck-arah', { scaleX: 1, svgOrigin: '44 0' })
    gsap.set('.truck-teks', { scaleX: 1, svgOrigin: '30 0' })
    gsap.set('.porter', { motionPath: diJalan(F_SITUS - 0.04, F_SITUS - 0.04), opacity: 0 })
    gsap.set('.kotak-situs', { opacity: stage >= 3 ? 0 : 1, scale: 1, transformOrigin: '50% 100%' })
    gsap.set('.kotak-pintu', { opacity: 0, scale: 1, transformOrigin: '50% 100%' })

    gsap.set('.pintu', { fill: stage >= 4 ? '#faf7a8' : '#3d2310' })
    gsap.set('.jendela', { fill: stage >= 4 ? '#faf7a8' : '#5a2a14' })
    gsap.set('.gelembung', { scale: stage >= 4 ? 1 : 0, opacity: stage >= 4 ? 1 : 0, transformOrigin: '20% 90%' })
    gsap.set('.press-head', { y: 0 })
    gsap.set('.crack', { strokeDashoffset: stage >= 4 ? 0 : 1 })
    gsap.set('.jarum', { y: stage >= 4 ? 14 : 0 })

    gsap.set('#kertas', { opacity: 0 })
    gsap.set('.lhu', { opacity: 1, y: 0 })
    gsap.set('.lhu-line', { scaleX: 1, transformOrigin: '0% 50%' })
    gsap.set('.signature', { strokeDashoffset: 0 })
    gsap.set('.stempel', { scale: 1, opacity: 1, transformOrigin: '50% 50%' })
    gsap.set('.unduh', { opacity: 0, x: 0 })
    gsap.set('.bintang', { scale: 1, opacity: 1, transformOrigin: '50% 50%' })
  })
  langkah.value = { 0: -1, 1: -1, 2: 3, 3: 4, 4: 6 }[stage]
}

function babakPengajuan() {
  return gsap.timeline()
    .set('.form-line', { scaleX: 0 }).set('.ok-check', { scale: 0 }).set('.pay-light', { fill: '#e52317' })
    .call(nyalakan, [0])
    .to('.form-line', { scaleX: 1, duration: 0.4, stagger: 0.25, ease: 'power2.out' })
    .call(nyalakan, [1], '+=.2')
    .to('.kaca-pembesar', { x: 44, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 1 })
    .call(nyalakan, [2])
    .to('.ok-check', { scale: 1, duration: 0.45, ease: 'back.out(3)' })
    .call(nyalakan, [3], '+=.3')
    .fromTo('.coin', { y: -36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.22, ease: 'power1.in', immediateRender: false })
    .to('.coin', { y: 26, opacity: 0, duration: 0.28, stagger: 0.22, ease: 'power1.in' }, '<.28')
    .to('.pay-light', { fill: '#2e9439', duration: 0.2 })
}

function babakSampel() {
  const tl = gsap.timeline().call(nyalakan, [4])
  if (jalur.value === 'A') {
    tl.set('.truck', { opacity: 1 })
      // berbalik menghadap kiri, menuju lokasi proyek
      .to('.truck-arah', { scaleX: -1, svgOrigin: '44 0', duration: 0.25, ease: 'power1.inOut' })
      .to('.truck-teks', { scaleX: -1, svgOrigin: '30 0', duration: 0.25, ease: 'power1.inOut' }, '<')
      .to('.truck', { motionPath: diJalan(F_PARKIR, F_JEMPUT), duration: 2, ease: 'power1.inOut' }, '<.1')
      .to('.kotak-situs', { scale: 1.25, duration: 0.15, yoyo: true, repeat: 1 })
      .to('.kotak-situs', { opacity: 0, duration: 0.2 })
      .to('.truck-cargo', { opacity: 1, duration: 0.2 }, '<')
      // berbalik lagi menghadap kanan, kembali ke gedung laboratorium
      .to('.truck-arah', { scaleX: 1, svgOrigin: '44 0', duration: 0.25, ease: 'power1.inOut' }, '+=.2')
      .to('.truck-teks', { scaleX: 1, svgOrigin: '30 0', duration: 0.25, ease: 'power1.inOut' }, '<')
      .to('.truck', { motionPath: diJalan(F_JEMPUT, F_TIBA), duration: 1.2, ease: 'power1.inOut' }, '<.1')
  } else {
    tl.set('.truck', { opacity: 0 })
      .to('.kotak-situs', { opacity: 0, duration: 0.2 })
      .to('.porter', { opacity: 1, duration: 0.3 }, '<')
      .to('.porter', { motionPath: diJalan(F_SITUS - 0.04, F_TIBA), duration: 2.4, ease: 'none' })
      .to('.porter-langkah', { rotation: 8, transformOrigin: '50% 0%', duration: 0.2, yoyo: true, repeat: 11, ease: 'sine.inOut' }, '<')
  }
  return tl
}

function babakPengujian() {
  return gsap.timeline()
    .set('.gelembung', { scale: 0, opacity: 0 }).set('.crack', { strokeDashoffset: 1 }).set('.jarum', { y: 0 })
    .call(nyalakan, [5])
    .fromTo('.kotak-pintu', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, immediateRender: false })
    .to('.kotak-pintu', { scale: 0.2, opacity: 0, duration: 0.5, ease: 'power2.in' }, '+=.3')
    .to('.pintu', { fill: '#faf7a8', duration: 0.3 }, '<.2')
    .to('.jendela', { fill: '#faf7a8', duration: 0.25, stagger: 0.12 })
    .call(nyalakan, [6])
    .to('.gelembung', { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.8)' })
    .to('.press-head', { y: 26, duration: 0.9, ease: 'power2.in' })
    .to('.jarum', { y: 14, duration: 0.9, ease: 'power1.inOut' }, '<')
    .to('.crack', { strokeDashoffset: 0, duration: 0.3, ease: 'power1.out' })
    .to('.press-head', { y: 0, duration: 0.5, ease: 'power2.out' }, '+=.2')
}

function babakHasil() {
  return gsap.timeline()
    .set('.lhu-line', { scaleX: 0 }).set('.signature', { strokeDashoffset: 1 }).set('.stempel', { opacity: 0 })
    .set('.lhu', { opacity: 0.3, y: 12 }).set('.bintang', { scale: 0, opacity: 0 })
    .call(nyalakan, [7])
    .fromTo('#kertas', { x: 740, y: 384, scale: 0.4, opacity: 0, rotation: 0 }, { scale: 1, opacity: 1, duration: 0.25, immediateRender: false })
    .to('#kertas', { motionPath: { path: [{ x: 740, y: 384 }, { x: 930, y: 180 }, { x: 1110, y: 320 }], curviness: 1.3 }, rotation: 360, duration: 1, ease: 'power1.inOut' })
    .to('#kertas', { opacity: 0, scale: 0.5, duration: 0.15 })
    .to('.lhu', { opacity: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' }, '<-.1')
    .to('.lhu-line', { scaleX: 1, duration: 0.25, stagger: 0.07, ease: 'power2.out' })
    .to('.signature', { strokeDashoffset: 0, duration: 0.5, ease: 'power1.inOut' })
    .fromTo('.stempel', { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2.2)', immediateRender: false })
    .call(nyalakan, [8], '+=.2')
    .fromTo('.unduh', { x: 0, opacity: 1 }, { x: 150, opacity: 0, duration: 0.9, ease: 'power1.in', immediateRender: false })
    .call(nyalakan, [9])
    .to('.bintang', { scale: 1, opacity: 1, duration: 0.3, stagger: 0.12, ease: 'back.out(3)' })
}

const BUILD = [null, babakPengajuan, babakSampel, babakPengujian, babakHasil]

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
function pickJalur(j) { jalur.value = j; pilihan.value = 4; showStage(2) }
function pickPenanda(i) { pilihan.value = i; showStage(PENANDA[i].babak) }
function semua() { pilihan.value = null; showStage(0) }

/* Seluruh perjalanan, berulang sampai dijeda atau pengunjung memilih babak */
function playJourney() {
  stopJourney()
  pilihan.value = null
  resetState(1)
  ctx.add(() => {
    timeline = gsap.timeline({ repeat: reduced ? 0 : -1, repeatDelay: 1.2, onRepeat: () => resetState(1) })
      .call(setStage, [1]).add(babakPengajuan(), '+=.5')
      .call(setStage, [2], '+=.5').add(babakSampel(), '+=.4')
      .call(setStage, [3], '+=.5').add(babakPengujian(), '+=.3')
      .call(setStage, [4], '+=.6').add(babakHasil(), '+=.4')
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

/* Geser dengan jari di ponsel */
let touchX = null
function onTouchStart(e) { touchX = e.touches[0].clientX }
function onTouchEnd(e) {
  if (touchX === null || !mobileMq.matches) return
  const dx = e.changedTouches[0].clientX - touchX
  touchX = null
  if (Math.abs(dx) < 45) return
  pilihan.value = null
  showStage(Math.max(1, Math.min(4, (current.value || 1) + (dx < 0 ? 1 : -1))))
}
function onResize() {
  if (window.innerWidth === lastWidth) return
  lastWidth = window.innerWidth
  moveCamera(current.value, true)
}
function onVisibility() {
  if (looping.value && timeline && playing.value) document.hidden ? timeline.pause() : timeline.play()
}

onMounted(async () => {
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  mobileMq = matchMedia('(max-width: 900px)')
  lastWidth = window.innerWidth
  window.addEventListener('resize', onResize)
  document.addEventListener('visibilitychange', onVisibility)

  const len = jalanEl.value.getTotalLength()
  posisi.value = PENANDA.map((p) => { const pt = jalanEl.value.getPointAtLength(len * p.f); return { x: pt.x, y: pt.y } })
  await nextTick()

  ctx = gsap.context(() => {}, root.value)
  resetState(0)
  setStage(0, true)
  if (reduced) return

  ctx.add(() => {
    /* Masuk: satu rangkaian saat adegan pertama terlihat */
    gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: root.value, start: 'top 80%', once: true },
      // Lewat ctx agar ctx.revert() ikut membatalkan panggilan ini bila halaman ditinggalkan.
      onComplete: () => { if (!touched) ctx.add(() => gsap.delayedCall(0.8, () => { if (!touched) playJourney() })) },
    })
      .from('.bukit-jauh', { y: 60, opacity: 0, duration: 1 }, 0)
      .from('.bukit-dekat', { y: 50, opacity: 0, duration: 0.9 }, 0.15)
      .from('.awan', { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.7, stagger: 0.12 }, 0.3)
      .from('.jalan-emas', { opacity: 0, duration: 0.4 }, 0.4)
      .fromTo('.jalan-tepi', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, 0.4)
      .from('.part-1', { y: 40, opacity: 0, duration: 0.7, ease: 'back.out(1.3)' }, 0.6)
      .from('.part-2', { y: 40, opacity: 0, duration: 0.7, ease: 'back.out(1.3)' }, 0.75)
      .from('.rumah-badan', { y: 40, opacity: 0, duration: 0.7, ease: 'back.out(1.3)' }, 0.9)
      .from('.rumah-atap', { scaleY: 0, transformOrigin: '50% 100%', duration: 0.6, ease: 'back.out(1.6)' }, 1.15)
      .from('.selembayung', { scale: 0, transformOrigin: '50% 100%', duration: 0.4, ease: 'back.out(3)' }, 1.6)
      .from('.part-4', { y: 40, opacity: 0, duration: 0.7, ease: 'back.out(1.3)' }, 1.05)
      .from('.penanda', { scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.07, ease: 'back.out(3)' }, 1.5)

    /* Latar yang bergerak pelan */
    gsap.utils.toArray('.awan').forEach((c, i) => {
      gsap.to(c, { x: '+=1700', duration: 140 + i * 35, ease: 'none', repeat: -1, modifiers: { x: gsap.utils.unitize(gsap.utils.wrap(-500, 1200)) } })
    })
    gsap.utils.toArray('.daun-kelapa').forEach((d, i) => {
      gsap.fromTo(d, { rotation: -2.5 }, { rotation: 2.5, svgOrigin: d.dataset.o, duration: 2.6 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    })
    gsap.to('.jalan-garis', { strokeDashoffset: -48, duration: 2.4, ease: 'none', repeat: -1 })
    gsap.to('.penanda-aktif-cincin', { scale: 1.5, opacity: 0, transformOrigin: '50% 50%', duration: 1.4, ease: 'power1.out', repeat: -1 })

    ScrollTrigger.create({
      trigger: root.value, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => { if (looping.value && timeline && playing.value) self.isActive ? timeline.play() : timeline.pause() },
    })
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  document.removeEventListener('visibilitychange', onVisibility)
  timeline?.kill()
  ctx?.revert()
})
</script>

<template>
  <section class="seksi">
    <div class="wrap">
      <ul class="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-tinta-soft">
        <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-hijau-800"></span> Tahap pelayanan</li>
        <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-emas-500 ring-2 ring-emas-600/40"></span> Percabangan jalur sampel</li>
        <li class="flex items-center gap-2"><span class="size-2.5 rounded-full bg-merah-600"></span> Kondisi khusus</li>
      </ul>

      <!-- Adegan animasi (layar) -->
      <div class="print:hidden">
        <div class="overflow-hidden rounded-[24px] border-[3px] border-emas-500 bg-hijau-950 shadow-angkat md:rounded-[28px]">
          <div ref="root" class="relative" @touchstart.passive="onTouchStart" @touchend="onTouchEnd">
            <svg
              ref="svg"
              :viewBox="`0 ${DESK_Y} ${VIEW_W} ${VIEW_H - DESK_Y}`"
              preserveAspectRatio="xMidYMid slice"
              class="block h-[340px] w-full sm:h-[400px] md:h-auto md:aspect-[1440/440]"
              role="img"
              aria-labelledby="alur-scene-title"
            >
              <title id="alur-scene-title">Ilustrasi alur layanan: pemohon mengajukan dan membayar, sampel diambil atau diantar, diuji di gedung laboratorium bergaya rumah Melayu Riau, lalu Laporan Hasil Uji diterbitkan.</title>
              <defs>
                <linearGradient id="as-langit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#e6f3d8" />
                  <stop offset="0.8" stop-color="#fefce8" />
                </linearGradient>
                <pattern id="as-rumbai" width="10" height="7" patternUnits="userSpaceOnUse">
                  <path d="M0 0 L5 7 L10 0 Z" fill="#f1cf07" />
                </pattern>
                <pattern id="as-kisi" width="10" height="10" patternUnits="userSpaceOnUse">
                  <rect width="10" height="10" fill="#f1cf07" />
                  <path d="M5 1 L9 5 L5 9 L1 5 Z" fill="#8a5a2b" />
                </pattern>
                <clipPath id="as-gelembung-clip"><circle cx="930" cy="214" r="62" /></clipPath>
                <filter id="as-bayang" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#063d1a" flood-opacity="0.2" />
                </filter>
              </defs>

              <!-- Langit & awan -->
              <rect width="1440" height="520" fill="url(#as-langit)" />
              <g fill="#ffffff" transform="translate(0 50)">
                <g class="awan"><ellipse cx="190" cy="92" rx="54" ry="16" /><ellipse cx="214" cy="80" rx="30" ry="18" /></g>
                <g class="awan"><ellipse cx="560" cy="62" rx="44" ry="13" /><ellipse cx="578" cy="52" rx="24" ry="14" /></g>
                <g class="awan"><ellipse cx="1180" cy="98" rx="58" ry="16" /><ellipse cx="1150" cy="86" rx="30" ry="17" /></g>
              </g>

              <!-- Bukit -->
              <path class="bukit-jauh" d="M0 380 C 220 300, 420 352, 640 318 S 1020 300, 1220 340 S 1380 320, 1440 330 L1440 470 L0 470Z" fill="#c3e0a8" />
              <path class="bukit-dekat" d="M0 420 C 200 380, 380 410, 560 398 S 960 384, 1160 408 S 1360 392, 1440 404 L1440 470 L0 470Z" fill="#9fcb7d" />

              <!-- Pohon kelapa di belakang -->
              <g>
                <g v-for="k in [{ x: 330, h: 150, c: '#2e9439' }, { x: 606, h: 210, c: '#58a74a' }, { x: 880, h: 200, c: '#58a74a' }, { x: 1420, h: 170, c: '#2e9439' }]" :key="k.x">
                  <path :d="`M${k.x} 470 Q ${k.x - 14} ${470 - k.h / 2} ${k.x + 6} ${470 - k.h}`" fill="none" stroke="#8a6a44" stroke-width="7" stroke-linecap="round" />
                  <g class="daun-kelapa" :data-o="`${k.x + 6} ${470 - k.h}`" fill="none" :stroke="k.c" stroke-width="6" stroke-linecap="round">
                    <path :d="`M${k.x + 6} ${470 - k.h} q -30 -16 -58 8`" /><path :d="`M${k.x + 6} ${470 - k.h} q 30 -16 58 8`" />
                    <path :d="`M${k.x + 6} ${470 - k.h} q -22 -30 -46 -26`" /><path :d="`M${k.x + 6} ${470 - k.h} q 22 -30 46 -26`" />
                    <path :d="`M${k.x + 6} ${470 - k.h} q -4 -26 4 -40`" />
                  </g>
                </g>
              </g>

              <!-- Tanah -->
              <path d="M0 450 Q 360 440 720 450 T 1440 446 L1440 520 L0 520Z" fill="#6fb557" />

              <!-- Jalan emas berkelok yang menghubungkan semua tahap -->
              <g class="jalan-emas">
                <path class="jalan-tepi" d="M20 488 C 140 488, 170 466, 260 466 S 400 494, 480 490 S 600 466, 740 466 S 880 496, 980 490 S 1120 466, 1220 468 S 1360 492, 1430 488" fill="none" stroke="#f1cf07" stroke-width="30" stroke-linecap="round" pathLength="1" stroke-dasharray="1" />
                <path ref="jalanEl" d="M20 488 C 140 488, 170 466, 260 466 S 400 494, 480 490 S 600 466, 740 466 S 880 496, 980 490 S 1120 466, 1220 468 S 1360 492, 1430 488" fill="none" stroke="#fdf4a7" stroke-width="22" stroke-linecap="round" />
                <path class="jalan-garis" d="M20 488 C 140 488, 170 466, 260 466 S 400 494, 480 490 S 600 466, 740 466 S 880 496, 980 490 S 1120 466, 1220 468 S 1360 492, 1430 488" fill="none" stroke="#f1cf07" stroke-width="2.5" stroke-dasharray="14 10" />
              </g>

              <!-- ===== Babak 1: kantor pemohon ===== -->
              <g class="part-1">
                <rect x="76" y="404" width="236" height="9" rx="3" fill="#dcbd15" />
                <rect x="88" y="413" width="7" height="44" fill="#b49a00" /><rect x="292" y="413" width="7" height="44" fill="#b49a00" />
                <!-- kursi & pemohon -->
                <rect x="94" y="390" width="34" height="6" rx="3" fill="#8a5a2b" /><rect x="96" y="396" width="5" height="60" fill="#8a5a2b" />
                <rect x="88" y="350" width="6" height="46" rx="3" fill="#8a5a2b" />
                <circle cx="114" cy="336" r="11" fill="#c68a5a" /><path d="M103 334 q11 -14 22 0 v-6 h-22z" fill="#16241c" />
                <path d="M100 386 v-30 q0 -10 14 -10 q14 0 14 10 v12 l22 8 v6 h-26 v4z" fill="#12913e" />
                <!-- laptop -->
                <g filter="url(#as-bayang)">
                  <rect x="152" y="324" width="104" height="76" rx="6" fill="#ffffff" stroke="#0a5a26" stroke-width="3" />
                  <rect x="152" y="324" width="104" height="14" rx="6" fill="#0a5a26" />
                  <path d="M140 404 L268 404 L260 398 L148 398Z" fill="#16241c" />
                </g>
                <g fill="#c3e0a8"><rect x="164" y="348" width="64" height="7" rx="3.5" /><rect x="164" y="362" width="50" height="7" rx="3.5" /><rect x="164" y="376" width="58" height="7" rx="3.5" /></g>
                <g fill="#12913e"><rect class="form-line" x="164" y="348" width="64" height="7" rx="3.5" /><rect class="form-line" x="164" y="362" width="50" height="7" rx="3.5" /><rect class="form-line" x="164" y="376" width="58" height="7" rx="3.5" /></g>
                <g class="kaca-pembesar"><circle cx="176" cy="362" r="9" fill="#ffffff" fill-opacity="0.4" stroke="#dcbd15" stroke-width="2.5" /><line x1="182" y1="368" x2="189" y2="375" stroke="#dcbd15" stroke-width="3" stroke-linecap="round" /></g>
                <g class="ok-check"><circle cx="240" cy="378" r="11" fill="#2e9439" /><path d="M234 378 l4 4 l8 -9" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" /></g>
                <!-- terminal bayar -->
                <rect x="270" y="364" width="36" height="40" rx="5" fill="#0a5a26" />
                <rect x="274" y="369" width="28" height="13" rx="2" fill="#c3e0a8" />
                <text x="288" y="378.3" text-anchor="middle" font-size="6.5" font-weight="800" letter-spacing="0.2" fill="#0a5a26" font-family="Plus Jakarta Sans, sans-serif">BAYAR</text>
                <circle class="pay-light" cx="288" cy="393" r="4.5" fill="#e52317" />
                <g fill="#f1cf07" stroke="#b49a00" stroke-width="1.5"><circle class="coin" cx="288" cy="348" r="6.5" /><circle class="coin" cx="288" cy="348" r="6.5" /></g>
              </g>

              <!-- ===== Babak 2: lokasi proyek ===== -->
              <g class="part-2">
                <rect x="398" y="384" width="18" height="76" fill="#b9b4a6" /><rect x="446" y="404" width="18" height="56" fill="#b9b4a6" />
                <g stroke="#7a5a3a" stroke-width="2.5"><line x1="402" y1="384" x2="402" y2="368" /><line x1="412" y1="384" x2="412" y2="364" /><line x1="450" y1="404" x2="450" y2="388" /><line x1="460" y1="404" x2="460" y2="390" /></g>
                <path d="M478 460 Q 498 418 520 418 Q 542 418 556 460Z" fill="#c9a77a" />
                <g fill="#a68558"><circle cx="500" cy="440" r="2.5" /><circle cx="518" cy="430" r="2.5" /><circle cx="530" cy="446" r="2.5" /><circle cx="510" cy="452" r="2.5" /></g>
                <path d="M364 460 L374 430 L384 460Z" fill="#e52317" /><rect x="368" y="444" width="12" height="4" fill="#ffffff" />
                <!-- kotak sampel menunggu -->
                <g class="kotak-situs">
                  <rect x="420" y="438" width="26" height="22" rx="2" fill="#f1cf07" stroke="#b49a00" stroke-width="2" />
                  <rect x="426" y="444" width="14" height="6" rx="1" fill="#ffffff" />
                </g>
              </g>

              <!-- ===== Babak 3: gedung laboratorium bergaya rumah Melayu Riau ===== -->
              <g class="part-3">
                <g class="rumah-badan">
                  <!-- alas putih -->
                  <rect x="584" y="440" width="312" height="14" fill="#fefce8" stroke="#e6e2b8" />
                  <!-- sayap kiri & kanan -->
                  <rect x="572" y="378" width="56" height="62" fill="#8a5a2b" />
                  <rect x="852" y="378" width="56" height="62" fill="#8a5a2b" />
                  <g fill="#f1cf07"><rect x="586" y="392" width="12" height="30" rx="1" /><rect x="602" y="392" width="12" height="30" rx="1" /><rect x="866" y="392" width="12" height="30" rx="1" /><rect x="882" y="392" width="12" height="30" rx="1" /></g>
                  <!-- badan utama -->
                  <rect x="628" y="362" width="224" height="78" fill="#7a4a22" />
                  <rect class="jendela" x="642" y="376" width="20" height="24" rx="1" fill="#5a2a14" />
                  <rect class="jendela" x="668" y="376" width="20" height="24" rx="1" fill="#5a2a14" />
                  <rect class="jendela" x="792" y="376" width="20" height="24" rx="1" fill="#5a2a14" />
                  <rect class="jendela" x="818" y="376" width="20" height="24" rx="1" fill="#5a2a14" />
                  <rect class="pintu" x="720" y="370" width="40" height="50" fill="#3d2310" stroke="#f1cf07" stroke-width="3" />
                  <!-- pagar kisi emas -->
                  <rect x="636" y="410" width="78" height="14" fill="url(#as-kisi)" stroke="#dcbd15" stroke-width="1.5" />
                  <rect x="766" y="410" width="78" height="14" fill="url(#as-kisi)" stroke="#dcbd15" stroke-width="1.5" />
                  <!-- tangga tengah -->
                  <path d="M716 424 L764 424 L782 470 L698 470Z" fill="#fdf4a7" />
                  <g stroke="#e6e2b8" stroke-width="2"><line x1="712" y1="436" x2="768" y2="436" /><line x1="707" y1="448" x2="773" y2="448" /><line x1="703" y1="460" x2="777" y2="460" /></g>
                  <path d="M716 424 L698 470 M764 424 L782 470" stroke="#e52317" stroke-width="5" stroke-linecap="round" />
                  <!-- kotak sampel di pintu -->
                  <g class="kotak-pintu"><rect x="727" y="404" width="26" height="20" rx="2" fill="#f1cf07" stroke="#b49a00" stroke-width="2" /><rect x="733" y="409" width="14" height="5" rx="1" fill="#fff" /></g>
                </g>

                <g class="rumah-atap">
                  <!-- atap bawah yang lebar, lis emas berumbai -->
                  <path d="M548 382 L610 352 L870 352 L932 382Z" fill="#e52317" />
                  <rect x="546" y="380" width="388" height="5" fill="#f6dc01" />
                  <rect x="548" y="385" width="384" height="7" fill="url(#as-rumbai)" />
                  <!-- pita gelap berhias -->
                  <rect x="622" y="336" width="236" height="16" fill="#5a2a14" />
                  <g fill="#f1cf07"><circle cx="642" cy="344" r="2.5" /><circle cx="672" cy="344" r="2.5" /><circle cx="702" cy="344" r="2.5" /><circle cx="740" cy="344" r="3" /><circle cx="778" cy="344" r="2.5" /><circle cx="808" cy="344" r="2.5" /><circle cx="838" cy="344" r="2.5" /></g>
                  <!-- lis atap atas -->
                  <path d="M592 336 L888 336 L872 322 L608 322Z" fill="#e52317" />
                  <rect x="588" y="333" width="304" height="5" fill="#f6dc01" />
                  <rect x="592" y="338" width="296" height="6" fill="url(#as-rumbai)" />
                  <!-- pelana tinggi dengan ukiran emas -->
                  <path d="M634 326 L740 176 L846 326Z" fill="#8f2414" />
                  <path d="M628 328 L740 170 L852 328" fill="none" stroke="#f6dc01" stroke-width="9" stroke-linejoin="round" />
                  <g fill="none" stroke="#f6dc01" stroke-width="3" stroke-linecap="round">
                    <line x1="668" y1="300" x2="812" y2="300" />
                    <path d="M684 316 q14 -12 28 0 q14 12 28 0 q14 -12 28 0 q14 12 28 0" />
                    <line x1="692" y1="262" x2="788" y2="262" />
                    <path d="M704 286 c 8 -14 22 -14 24 -2 M776 286 c -8 -14 -22 -14 -24 -2 M740 292 c -10 -6 -10 -18 0 -22 c 10 4 10 16 0 22" />
                    <path d="M716 250 c 6 -12 18 -12 24 -2 c 6 -10 18 -10 24 2" />
                    <path d="M740 238 c -8 -6 -8 -16 0 -22 c 8 6 8 16 0 22" />
                  </g>
                </g>
                <!-- selembayung bersilang -->
                <g class="selembayung" fill="none" stroke="#f6dc01" stroke-width="6" stroke-linecap="round">
                  <path d="M740 176 C 734 160, 724 150, 712 146" />
                  <path d="M740 176 C 746 160, 756 150, 768 146" />
                  <line x1="740" y1="176" x2="740" y2="150" stroke-width="3" />
                </g>

                <!-- gelembung: isi pengujian di dalam laboratorium -->
                <g class="gelembung">
                  <path d="M872 262 L846 292 L890 270Z" fill="#ffffff" stroke="#f1cf07" stroke-width="3" stroke-linejoin="round" />
                  <circle cx="930" cy="214" r="64" fill="#ffffff" stroke="#f1cf07" stroke-width="4" />
                  <g clip-path="url(#as-gelembung-clip)">
                    <rect x="866" y="250" width="128" height="30" fill="#fdf4a7" />
                    <!-- mesin uji tekan beton -->
                    <rect x="882" y="178" width="6" height="74" fill="#4a5a50" /><rect x="922" y="178" width="6" height="74" fill="#4a5a50" />
                    <rect x="876" y="172" width="58" height="10" rx="2" fill="#16241c" />
                    <rect class="press-head" x="892" y="182" width="26" height="12" rx="2" fill="#6f7d74" />
                    <rect x="892" y="222" width="26" height="28" fill="#b9b4a6" stroke="#8a857a" stroke-width="1.5" />
                    <path class="crack" d="M905 222 L901 232 L908 240 L903 250" fill="none" stroke="#4a5a50" stroke-width="1.8" pathLength="1" stroke-dasharray="1" />
                    <!-- penetrasi aspal -->
                    <rect x="944" y="186" width="4" height="64" fill="#4a5a50" />
                    <rect x="944" y="186" width="34" height="6" fill="#4a5a50" />
                    <g class="jarum"><rect x="966" y="192" width="10" height="8" fill="#dcbd15" /><line x1="971" y1="200" x2="971" y2="222" stroke="#16241c" stroke-width="2" /></g>
                    <rect x="958" y="232" width="26" height="18" rx="2" fill="#16241c" />
                    <rect x="958" y="232" width="26" height="4" fill="#4a5a50" />
                  </g>
                </g>
              </g>

              <!-- Kendaraan petugas (Jalur A) -->
              <g class="truck">
                <g class="truck-arah">
                <rect x="-2" y="-34" width="64" height="26" rx="4" fill="#ffffff" stroke="#0a5a26" stroke-width="2.5" />
                <rect x="-2" y="-22" width="64" height="4" fill="#f1cf07" />
                <path d="M62 -30 L80 -30 L90 -17 L90 -8 L62 -8Z" fill="#0a5a26" />
                <path d="M67 -26 L78 -26 L84 -18 L67 -18Z" fill="#c3e0a8" />
                <g class="truck-teks"><text x="30" y="-26" text-anchor="middle" font-size="7" font-weight="800" fill="#0a5a26" font-family="Plus Jakarta Sans, sans-serif">LABKONIS</text></g>
                <g class="truck-cargo"><rect x="18" y="-50" width="24" height="16" rx="2" fill="#f1cf07" stroke="#b49a00" stroke-width="2" /></g>
                <circle cx="14" cy="-6" r="7" fill="#16241c" /><circle cx="14" cy="-6" r="2.5" fill="#e9dbb6" />
                <circle cx="74" cy="-6" r="7" fill="#16241c" /><circle cx="74" cy="-6" r="2.5" fill="#e9dbb6" />
                </g>
              </g>

              <!-- Pemohon mengantar sampel (Jalur B) -->
              <g class="porter">
                <circle cx="0" cy="-52" r="8" fill="#c68a5a" /><path d="M-8 -54 q8 -10 16 0 v-4 h-16z" fill="#16241c" />
                <rect x="-9" y="-44" width="18" height="26" rx="6" fill="#2e9439" />
                <g class="porter-langkah"><rect x="-8" y="-18" width="6" height="18" fill="#16241c" /></g>
                <rect x="2" y="-18" width="6" height="18" fill="#16241c" />
                <rect x="6" y="-40" width="18" height="15" rx="2" fill="#f1cf07" stroke="#b49a00" stroke-width="1.5" />
              </g>

              <!-- ===== Babak 4: LHU & survei ===== -->
              <g class="part-4">
                <rect x="1030" y="416" width="190" height="8" rx="3" fill="#dcbd15" />
                <rect x="1042" y="424" width="7" height="34" fill="#b49a00" /><rect x="1200" y="424" width="7" height="34" fill="#b49a00" />
                <g class="lhu" filter="url(#as-bayang)">
                  <rect x="1062" y="262" width="126" height="150" rx="5" fill="#ffffff" stroke="#c3e0a8" stroke-width="2" />
                  <rect x="1062" y="262" width="126" height="24" rx="5" fill="#0a5a26" />
                  <text x="1125" y="279" text-anchor="middle" font-size="12" font-weight="800" fill="#f6dc01" font-family="Plus Jakarta Sans, sans-serif">LHU</text>
                  <g fill="#c3e0a8">
                    <rect class="lhu-line" x="1076" y="298" width="96" height="6" rx="3" />
                    <rect class="lhu-line" x="1076" y="312" width="78" height="6" rx="3" />
                    <rect class="lhu-line" x="1076" y="326" width="98" height="6" rx="3" />
                    <rect class="lhu-line" x="1076" y="340" width="60" height="6" rx="3" />
                  </g>
                  <path class="signature" d="M1080 386 c6 -14 12 -14 10 0 c-2 10 8 -12 14 -4 c4 6 8 -4 14 -2" fill="none" stroke="#1f4fa0" stroke-width="2" stroke-linecap="butt" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" />
                  <line x1="1076" y1="396" x2="1132" y2="396" stroke="#c3e0a8" stroke-width="1.5" />
                  <g class="stempel">
                    <circle cx="1158" cy="378" r="18" fill="none" stroke="#e52317" stroke-width="2.5" />
                    <text x="1158" y="383" text-anchor="middle" font-size="12" font-weight="800" fill="#e52317" font-family="Plus Jakarta Sans, sans-serif">SAH</text>
                  </g>
                </g>
                <!-- unduh ke ponsel pemohon -->
                <g class="unduh">
                  <circle cx="1206" cy="330" r="12" fill="#2e9439" />
                  <path d="M1206 323 v12 M1201 330 l5 5 l5 -5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <!-- ponsel survei -->
                <g filter="url(#as-bayang)">
                  <rect x="1300" y="286" width="84" height="150" rx="14" fill="#16241c" />
                  <rect x="1307" y="300" width="70" height="120" rx="6" fill="#ffffff" />
                </g>
                <rect x="1315" y="310" width="54" height="8" rx="4" fill="#c3e0a8" />
                <text x="1342" y="342" text-anchor="middle" font-size="9" font-weight="700" fill="#4a5a50" font-family="Plus Jakarta Sans, sans-serif">Survei</text>
                <g fill="#f1cf07" stroke="#b49a00" stroke-width="0.8" stroke-linejoin="round">
                  <g v-for="i in 5" :key="i" :transform="`translate(${1342 + (i - 3) * 12} 360)`">
                    <path class="bintang" d="M0 -5 L1.5 -1.8 L4.8 -1.5 L2.3 0.9 L3 4.2 L0 2.5 L-3 4.2 L-2.3 0.9 L-4.8 -1.5 L-1.5 -1.8Z" />
                  </g>
                </g>
                <rect x="1317" y="388" width="50" height="16" rx="8" fill="#12913e" />
                <text x="1342" y="399.5" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" font-family="Plus Jakarta Sans, sans-serif">Kirim</text>
              </g>

              <!-- Kertas LHU terbang dari gedung -->
              <g id="kertas">
                <rect x="-13" y="-17" width="26" height="34" rx="3" fill="#ffffff" stroke="#0a5a26" stroke-width="2" />
                <rect x="-8" y="-10" width="16" height="3" rx="1.5" fill="#c3e0a8" /><rect x="-8" y="-3" width="12" height="3" rx="1.5" fill="#c3e0a8" /><rect x="-8" y="4" width="14" height="3" rx="1.5" fill="#c3e0a8" />
              </g>

              <!-- Penanda tahap di sepanjang jalan -->
              <g
                v-for="(p, i) in PENANDA"
                v-show="posisi[i]"
                :key="p.kode"
                class="penanda cursor-pointer"
                role="button"
                tabindex="0"
                :aria-label="`Tampilkan ${judulPenanda(p)}`"
                :transform="posisi[i] ? `translate(${posisi[i].x} ${posisi[i].y - 34})` : undefined"
                @click="pickPenanda(i)"
                @keydown.enter.prevent="pickPenanda(i)"
                @keydown.space.prevent="pickPenanda(i)"
              >
                <title>{{ judulPenanda(p) }}</title>
                <line x1="0" y1="14" x2="0" y2="30" stroke="#b49a00" stroke-width="2" />
                <circle v-if="langkah === i" class="penanda-aktif-cincin" r="16" fill="none" stroke="#f1cf07" stroke-width="3" />
                <circle
                  r="15"
                  stroke-width="3"
                  :fill="langkah === i ? '#f1cf07' : i < langkah ? '#0a5a26' : '#ffffff'"
                  :stroke="i <= langkah ? '#b49a00' : '#f1cf07'"
                />
                <text
                  y="4.5"
                  text-anchor="middle"
                  :font-size="p.kode.length > 1 ? 9 : 13"
                  font-weight="800"
                  font-family="Plus Jakarta Sans, sans-serif"
                  :fill="langkah === i ? '#063d1a' : i < langkah ? '#ffffff' : '#0a5a26'"
                >{{ p.kode }}</text>
              </g>
            </svg>
          </div>

          <!-- Panel tahap -->
          <div class="anyaman bg-hijau-900 text-white">
            <ol ref="daftarTahap" class="flex snap-x gap-px overflow-x-auto bg-hijau-950/60 [scrollbar-width:none] md:grid md:grid-cols-5 md:overflow-visible" aria-label="Pilih tahap">
              <li v-for="(p, i) in PENANDA" :key="p.kode" class="min-w-[150px] flex-1 snap-start md:min-w-0">
                <button
                  type="button"
                  class="relative flex h-full w-full items-start gap-2.5 bg-hijau-900 px-3.5 py-3 text-left transition-colors hover:bg-hijau-800 md:flex-col md:gap-1.5 lg:flex-row lg:gap-2.5"
                  :class="indeksTampil === i ? '!bg-hijau-950' : ''"
                  :aria-pressed="indeksTampil === i"
                  @click="pickPenanda(i)"
                >
                  <span class="absolute inset-x-0 top-0 h-1 bg-emas-500 transition-transform duration-300" :class="indeksTampil === i ? 'scale-x-100' : 'scale-x-0'" aria-hidden="true" />
                  <span
                    class="grid h-7 min-w-7 shrink-0 place-items-center rounded-full px-1.5 text-xs font-extrabold"
                    :class="indeksTampil === i ? 'bg-emas-500 text-hijau-950' : i < langkah ? 'bg-hijau-700 text-white' : 'bg-hijau-950/70 text-emas-400'"
                  >{{ p.kode }}</span>
                  <span class="min-w-0 text-[0.8rem] font-bold leading-tight [overflow-wrap:anywhere]">{{ judulPendek(p) }}</span>
                </button>
              </li>
            </ol>

            <div class="flex flex-col gap-5 px-5 py-5 md:flex-row md:items-start md:justify-between md:gap-8 md:px-6 md:py-6">
              <div class="min-w-0 grow" aria-live="polite">
                <p v-if="!detail" class="max-w-2xl text-[0.98rem] text-hijau-50">
                  Klik nomor tahap pada jalan atau pada daftar di atas untuk melihat rinciannya. Kotak kuning adalah sampel Anda.
                </p>
                <div v-else>
                  <div class="flex flex-wrap items-center gap-3">
                    <span class="rounded-full px-3 py-1 text-xs font-extrabold" :class="detail.oleh === 'pemohon' ? 'bg-emas-500 text-hijau-950' : detail.oleh === 'jalur' ? 'bg-merah-600 text-white' : 'bg-white text-hijau-900'">
                      {{ detail.oleh === 'pemohon' ? 'Giliran pemohon' : detail.oleh === 'jalur' ? 'Percabangan jalur sampel' : 'Dikerjakan petugas' }}
                    </span>
                    <div v-if="detail.jalur" class="inline-flex rounded-full bg-hijau-950/60 p-1" role="group" aria-label="Pilih jalur sampel">
                      <button v-for="j in ['A', 'B']" :key="j" type="button" class="rounded-full px-4 py-1 text-sm font-bold transition-colors" :class="jalur === j ? 'bg-emas-500 text-hijau-950' : 'text-hijau-100 hover:text-white'" :aria-pressed="jalur === j" @click="pickJalur(j)">
                        Jalur {{ j }}
                      </button>
                    </div>
                  </div>
                  <h3 class="mt-3 font-melayu text-xl md:text-2xl">
                    <span class="text-emas-400">{{ detail.kode }}.</span> {{ detail.judul }}
                  </h3>
                  <ul class="mt-3 grid gap-1.5 text-[0.95rem] text-hijau-50">
                    <li v-for="pt in detail.poin" :key="pt" class="flex gap-2.5"><CircleCheck :size="18" class="mt-0.5 shrink-0 text-emas-400" />{{ pt }}</li>
                  </ul>
                  <div v-if="detail.opsi" class="mt-4 grid gap-3 sm:grid-cols-2">
                    <div v-for="o in detail.opsi" :key="o.judul" class="rounded-2xl border p-4" :class="o.khusus ? 'border-merah-600/60 bg-merah-600/15' : 'border-white/20 bg-white/5'">
                      <p class="font-bold" :class="o.khusus ? 'text-emas-300' : ''">{{ o.judul }}</p>
                      <p class="mt-1 text-sm text-hijau-100/85">{{ o.teks }}</p>
                    </div>
                  </div>
                  <!-- Rincian yang sebelumnya berupa kartu terpisah di bawah animasi -->
                  <p v-if="detail.jalur" class="mt-4 flex gap-2.5 rounded-2xl border border-white/20 bg-white/5 p-4 text-sm text-hijau-50">
                    <Info :size="18" class="mt-0.5 shrink-0 text-emas-300" />
                    <span><strong class="text-emas-300">Jalur {{ jalur }}:</strong> {{ keteranganJalur.find((k) => k.kode === jalur)?.teks }}</span>
                  </p>
                  <div v-if="detail.opsi" class="mt-3 rounded-2xl border border-merah-600/60 bg-merah-600/15 p-4">
                    <p class="flex items-center gap-2 text-sm font-bold text-emas-300"><CalendarClock :size="18" /> Ketentuan Penundaan Pembayaran</p>
                    <ul class="mt-2 grid gap-1.5 text-sm text-hijau-50">
                      <li v-for="k in ketentuanTunda" :key="k" class="flex gap-2.5"><CircleCheck :size="16" class="mt-0.5 shrink-0 text-emas-300" />{{ k }}</li>
                    </ul>
                  </div>
                  <p v-if="detail.catatan" class="mt-4 flex gap-2.5 rounded-2xl border border-merah-600/60 bg-merah-600/15 p-4 text-sm text-hijau-50">
                    <Info :size="18" class="mt-0.5 shrink-0 text-emas-300" />{{ detail.catatan }}
                  </p>
                </div>
              </div>
              <div class="flex shrink-0 gap-2">
                <button type="button" class="btn btn-emas grow md:grow-0" @click="toggleJourney">
                  <Pause v-if="playing" :size="18" /><Play v-else :size="18" />
                  {{ playing ? 'Jeda' : looping ? 'Lanjutkan' : 'Putar alur' }}
                </button>
                <button v-if="current !== 0 || pilihan !== null" type="button" class="btn btn-garis-terang !px-3.5" aria-label="Tampilkan semua tahap" title="Tampilkan semua tahap" @click="semua">
                  <RotateCcw :size="18" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Versi cetak: seluruh tahap sebagai kartu -->
      <div class="hidden gap-3 print:grid print:grid-cols-3">
        <AlurStep v-for="t in tahap" :key="t.no" :number="t.no" :title="t.judul" :icon="t.ikon" :last="t.no === 9">
          <ul class="list-disc space-y-1 pl-5">
            <li v-for="pt in t.poin" :key="pt">{{ pt }}</li>
            <li v-for="o in t.opsi ?? []" :key="o.judul"><strong>{{ o.judul }}:</strong> {{ o.teks }}</li>
          </ul>
          <p v-if="t.catatan" class="mt-2 font-semibold text-merah-700">{{ t.catatan }}</p>
        </AlurStep>
      </div>

      <!-- Keterangan: di layar sudah tampil di panel rincian animasi; tetap ikut saat dicetak -->
      <div class="mt-6 hidden gap-4 print:grid print:grid-cols-2">
        <div class="rounded-[24px] border border-garis bg-white p-6">
          <h3 class="flex items-center gap-2 font-extrabold text-hijau-950"><Info :size="20" class="text-hijau-700" /> Keterangan</h3>
          <dl class="mt-4 space-y-2 text-[0.95rem]">
            <div v-for="k in keteranganJalur" :key="k.kode">
              <dt class="inline font-bold text-merah-600">Jalur {{ k.kode }}: </dt>
              <dd class="inline text-tinta-soft">{{ k.teks }}</dd>
            </div>
          </dl>
        </div>
        <div class="rounded-[24px] border border-merah-600/30 bg-merah-100/50 p-6">
          <h3 class="flex items-center gap-2 font-extrabold text-merah-700"><CalendarClock :size="20" /> Ketentuan Penundaan Pembayaran</h3>
          <ul class="mt-4 space-y-2 text-[0.95rem]">
            <li v-for="k in ketentuanTunda" :key="k" class="flex gap-2.5"><CircleCheck :size="18" class="mt-0.5 shrink-0 text-merah-600" />{{ k }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
