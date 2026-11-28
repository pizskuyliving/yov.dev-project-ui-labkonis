<template>
  <!-- Tombol konsultasi melayang.
       Muncul setelah pengunjung menggulir sedikit, supaya tidak menutupi hero.
       Pola ini umum dipakai portal layanan pemerintah; tampilannya memakai
       identitas LABKONIS: hijau daun + kuning Melayu. -->
  <transition
    enter-active-class="transition ease-out duration-200"
    enter-from-class="opacity-0 translate-y-3"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition ease-in duration-150"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-3"
  >
    <div v-if="terlihat" class="fixed bottom-24 right-5 z-50 print:hidden lg:bottom-5">
      <!-- Pilihan kontak -->
      <transition
        enter-active-class="transition ease-out duration-150"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition ease-in duration-100"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-2"
      >
        <div v-if="terbuka" class="mb-3 w-72 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-[20px] border border-garis bg-white shadow-angkat">
          <div class="anyaman bg-hijau-900 px-4 py-3.5 text-white">
            <p class="font-melayu text-lg">Butuh bantuan?</p>
            <p class="mt-0.5 text-[0.8rem] text-hijau-100/85">
              Tanyakan prosedur, tarif, atau persyaratan sebelum mengajukan.
            </p>
          </div>

          <ul class="p-2">
            <li v-for="kanal in kanalKontak" :key="kanal.label">
              <a
                :href="kanal.href"
                :target="kanal.luar ? '_blank' : undefined"
                :rel="kanal.luar ? 'noopener' : undefined"
                :data-cta="kanal.label === 'WhatsApp' ? 'consult_whatsapp' : 'consult_' + kanal.label.toLowerCase()"
                class="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-gading"
              >
                <span
                  class="grid size-9 shrink-0 place-items-center rounded-xl"
                  :class="kanal.warna"
                >
                  <component :is="kanal.icon" :size="17" />
                </span>
                <span class="min-w-0">
                  <span class="block text-[0.9rem] font-bold text-hijau-950">{{ kanal.label }}</span>
                  <span class="block truncate text-[0.8rem] text-tinta-muted">{{ kanal.nilai }}</span>
                </span>
              </a>
            </li>
          </ul>

          <p class="border-t border-garis px-4 pb-3 pt-2 text-[0.75rem] text-tinta-muted">
            Senin &ndash; Jumat, 08.00 &ndash; 16.00 WIB
          </p>
        </div>
      </transition>

      <!-- Tombol utama -->
      <button
        type="button"
        @click="terbuka = !terbuka"
        class="ml-auto flex items-center gap-2 rounded-full bg-hijau-900 py-3 pl-3.5 pr-4 text-white shadow-angkat ring-2 ring-emas-500 transition-colors duration-200 hover:bg-hijau-800 active:scale-[0.97]"
        :aria-expanded="terbuka"
        aria-label="Buka pilihan konsultasi"
      >
        <MessageCircle :size="20" class="shrink-0" />
        <span class="whitespace-nowrap text-sm font-bold">
          {{ terbuka ? 'Tutup' : 'Konsultasi' }}
        </span>
      </button>
    </div>
  </transition>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { Mail, MessageCircle, Phone } from '@lucide/vue';

const NOMOR_WA = '628117672244';
const TELEPON = '+628117672244';
// Email dan jam di footer/Konsultasi mengikuti situs klien (berbeda dari halaman Kontak).
const EMAIL = 'lab_pu_riau@yahoo.com';

const pesan = encodeURIComponent(
  'Selamat pagi, saya ingin bertanya tentang layanan pengujian UPT Laboratorium Bahan Konstruksi.'
);

const kanalKontak = [
  {
    label: 'WhatsApp',
    nilai: '+62 811-7672-244',
    href: `https://wa.me/${NOMOR_WA}?text=${pesan}`,
    icon: MessageCircle,
    warna: 'bg-hijau-50 text-hijau-700',
    luar: true,
  },
  {
    label: 'Telepon',
    nilai: '+62 811-7672-244',
    href: `tel:${TELEPON}`,
    icon: Phone,
    warna: 'bg-emas-100 text-emas-700',
    luar: false,
  },
  {
    label: 'Email',
    nilai: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: Mail,
    warna: 'bg-merah-100 text-merah-700',
    luar: false,
  },
];

const terlihat = ref(false);
const terbuka = ref(false);

const saatGulir = () => {
  terlihat.value = window.scrollY > 420;

  if (!terlihat.value) terbuka.value = false;
};

onMounted(() => {
  saatGulir();
  window.addEventListener('scroll', saatGulir, { passive: true });
});

onUnmounted(() => window.removeEventListener('scroll', saatGulir));
</script>
