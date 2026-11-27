<script setup>
// Pemetaan nama → ikon lucide, supaya data (site.js) cukup menyimpan nama string.
import {
  FileText, ClipboardCheck, FileCheck, CreditCard, PackageCheck, FlaskConical,
  FileSignature, Download, Star, Droplets, Mountain, Building2, Truck,
} from 'lucide-vue-next'

const props = defineProps({ name: { type: String, required: true }, size: { type: [Number, String], default: 20 } })
const map = {
  FileText, ClipboardCheck, FileCheck, CreditCard, PackageCheck, FlaskConical,
  FileSignature, Download, Star, Droplets, Mountain, Building2, Truck,
}
</script>

<template>
  <component :is="map[props.name] ?? FileText" :size="props.size" :stroke-width="1.8" aria-hidden="true" />
</template>
