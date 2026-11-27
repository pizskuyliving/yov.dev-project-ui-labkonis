<script setup>
import TopBar from '@/components/layout/TopBar.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import ConsultButton from '@/components/layout/ConsultButton.vue'
</script>

<template>
  <a href="#konten" class="skip-link">Lewati ke konten</a>
  <TopBar />
  <SiteHeader />
  <main id="konten">
    <RouterView />
  </main>
  <SiteFooter />
  <ConsultButton />
</template>
