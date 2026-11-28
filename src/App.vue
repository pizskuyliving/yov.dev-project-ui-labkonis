<template>
  <component :is="halaman.component" :key="halaman.key" v-bind="halaman.props" />
</template>

<script setup>
import {markRaw, nextTick, onMounted, onUnmounted, ref} from 'vue';
import Landing from '@/Pages/Landing/Index.vue';
import Profil from '@/Pages/Profil/Index.vue';
import Alur from '@/Pages/Panduan/Alur.vue';
import CaraPakai from '@/Pages/Panduan/CaraPakai.vue';
import Layanan from '@/Pages/Layanan/Index.vue';
import Galeri from '@/Pages/Galeri/Index.vue';
import Kontak from '@/Pages/Kontak/Index.vue';
import TerimaKasih from '@/Pages/Kontak/TerimaKasih.vue';
import Pengaduan from '@/Pages/Pengaduan/Index.vue';
import Pantau from '@/Pages/Pantau/Index.vue';
import Akses from '@/Pages/Akses/Index.vue';
import Verifikasi from '@/Pages/Verifikasi/Index.vue';
import Peraturan from '@/Pages/Peraturan/Index.vue';
import Privacy from '@/Pages/Legal/Privacy.vue';
import Unduhan from '@/Pages/Unduhan/Index.vue';
import Placeholder from '@/Pages/Placeholder.vue';
import {
    aksesProps,
    galeriProps,
    kontakProps,
    landingProps,
    layananProps,
    pantauProps,
    peraturanProps,
    profilProps,
    terimaKasihProps,
    unduhanProps,
    verifikasiProps,
} from '@/data/mock';
import {mockPath} from '@/shims/inertia';

const normalize = (value) => {
    const path = (value || '/').split('?')[0].replace(/\/+$/, '');
    return path === '' ? '/' : path;
};

const routes = {
    '/': {component: markRaw(Landing), props: landingProps},
    '/profil': {component: markRaw(Profil), props: profilProps},
    '/panduan/alur': {component: markRaw(Alur), props: {}},
    '/panduan/cara-pakai': {component: markRaw(CaraPakai), props: {}},
    '/layanan': {component: markRaw(Layanan), props: layananProps},
    // props berupa fungsi: dihitung dari query (?cari, ?jenis, ?page, ?npl) agar filter bisa dicoba.
    '/galeri': {component: markRaw(Galeri), props: galeriProps},
    '/kontak': {component: markRaw(Kontak), props: kontakProps},
    // Rute pratinjau saja; di aplikasi asli halaman ini tampil setelah formulir kontak terkirim.
    '/kontak/terima-kasih': {component: markRaw(TerimaKasih), props: terimaKasihProps},
    '/pengaduan': {component: markRaw(Pengaduan), props: {}},
    '/pantau': {component: markRaw(Pantau), props: pantauProps},
    '/akses': {component: markRaw(Akses), props: aksesProps},
    '/verifikasi': {component: markRaw(Verifikasi), props: verifikasiProps},
    '/peraturan': {component: markRaw(Peraturan), props: peraturanProps},
    '/kebijakan-privasi': {component: markRaw(Privacy), props: {}},
    '/unduhan': {component: markRaw(Unduhan), props: unduhanProps},
};

const muatHalaman = (url) => {
    const path = normalize(url.pathname);
    const tujuan = routes[path];
    if (!tujuan) return {component: markRaw(Placeholder), props: {target: path}};
    const props = typeof tujuan.props === 'function' ? tujuan.props(url.searchParams) : tujuan.props;
    // key = path + query, supaya halaman dipasang ulang dengan props baru.
    return {component: tujuan.component, props, key: path + url.search};
};

const halaman = ref(muatHalaman(new URL(window.location.href)));

const pindah = (href, simpanRiwayat = true, simpanScroll = false) => {
    const url = new URL(href, window.location.origin);
    const path = normalize(url.pathname);

    mockPath.value = path;
    halaman.value = muatHalaman(url);

    if (simpanRiwayat) {
        window.history.pushState({}, '', url.pathname + url.search + url.hash);
    }

    nextTick(() => {
        if (url.hash) {
            window.setTimeout(() => {
                document.querySelector(url.hash)?.scrollIntoView({behavior: 'smooth', block: 'start'});
            }, 80);
            return;
        }

        if (!simpanScroll) window.scrollTo({top: 0, behavior: 'auto'});
    });
};

const tangkapNavigasi = (event) => {
    pindah(event.detail.href, true, event.detail.simpanScroll);
};

const tangkapPopstate = () => {
    pindah(window.location.pathname + window.location.search + window.location.hash, false);
};

onMounted(() => {
    window.addEventListener('labkonis:mock-navigate', tangkapNavigasi);
    window.addEventListener('popstate', tangkapPopstate);

    if (window.location.pathname !== '/') {
        const path = normalize(window.location.pathname);
        if (routes[path]) {
            mockPath.value = path;
        }
    }
});

onUnmounted(() => {
    window.removeEventListener('labkonis:mock-navigate', tangkapNavigasi);
    window.removeEventListener('popstate', tangkapPopstate);
});
</script>
