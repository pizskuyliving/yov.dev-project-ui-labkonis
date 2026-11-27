import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'beranda', component: () => import('./views/HomeView.vue'), meta: { title: 'Beranda' } },
  { path: '/profil', name: 'profil', component: () => import('./views/ProfilView.vue'), meta: { title: 'Profil' } },
  { path: '/layanan/alur', name: 'alur', component: () => import('./views/AlurView.vue'), meta: { title: 'Alur Layanan' } },
  // Halaman lain belum termasuk lingkup UI ini; diarahkan ke beranda.
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 132, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${to.meta.title ?? 'LABKONIS'} — LABKONIS Riau`
})

export default router
