<template>
  <GuestLayout>
    <!-- ============================================================
         KEPALA HALAMAN
    ============================================================ -->
    <section class="anyaman relative overflow-hidden bg-hijau-900 text-white">
      <div class="motif-melayu pointer-events-none absolute right-0 top-0 hidden h-[320px] w-[420px] md:block" aria-hidden="true"></div>
      <div class="wrap relative pb-12 pt-10 lg:pb-16 lg:pt-12">
        <nav aria-label="Remah halaman">
          <ol class="flex flex-wrap items-center gap-1.5 text-sm text-hijau-100/75">
            <li><Link href="/" class="hover:underline">Beranda</Link></li>
            <li class="flex items-center gap-1.5">
              <ChevronRight :size="14" aria-hidden="true" />
              <span aria-current="page" class="font-semibold text-white">Profil</span>
            </li>
          </ol>
        </nav>
        <div class="mt-6 max-w-2xl">
          <p class="eyebrow mb-3 !text-emas-400">Profil Laboratorium</p>
          <h1 class="judul-1 text-white">UPT Laboratorium Bahan Konstruksi</h1>
          <p class="mt-5 text-[1.05rem] leading-relaxed text-hijau-100/85">
            Badan Layanan Umum Daerah pada Dinas Pekerjaan Umum, Penataan Ruang, Perumahan,
            Kawasan Permukiman dan Pertanahan Provinsi Riau.
          </p>
        </div>
        <ul class="mt-7 flex flex-wrap gap-2.5 text-[0.8rem] font-bold">
          <li class="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2">
            <ShieldCheck :size="16" class="text-emas-400" /> Terakreditasi KAN {{ akreditasi }}
          </li>
          <li class="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2">
            <Leaf :size="16" class="text-emas-400" /> Laboratorium Lingkungan KLHK
          </li>
          <li v-if="alamat">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Jl.+Jend.+Sudirman+No.+197,+Pekanbaru"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 hover:bg-white/20"
            >
              <MapPin :size="16" class="shrink-0 text-emas-400" /> {{ alamat }}
            </a>
          </li>
        </ul>
      </div>
      <div class="pita-songket-tipis absolute inset-x-0 bottom-0 bg-hijau-950" aria-hidden="true"></div>
    </section>

    <!-- ============================================================
         PUSAT TAUTAN — panel pengantar, lalu dua kolom tautan.
    ============================================================ -->
    <section class="relative bg-gading py-10 md:py-14">
      <div class="motif-anyaman pointer-events-none absolute inset-0 opacity-60" aria-hidden="true"></div>
      <div class="wrap relative grid gap-8 lg:grid-cols-3 lg:gap-10">
        <div class="anyaman relative flex flex-col overflow-hidden rounded-[24px] bg-hijau-900 p-6 text-white md:p-7">
          <div
            v-if="fotoUtama"
            class="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
            :style="{ backgroundImage: `url(${fotoUtama})` }"
            aria-hidden="true"
          ></div>
          <div class="relative flex grow flex-col">
            <img src="/images/portal/labkonis-lambang.png" alt="LABKONIS" width="314" height="320" class="h-14 w-auto self-start drop-shadow-[0_4px_6px_rgb(3_30_12/0.45)]" />
            <h2 class="mt-5 font-melayu text-2xl">Lebih dekat dengan LaBaKon</h2>
            <p class="mt-2 grow text-[0.95rem] text-hijau-100/85">
              Kenali unit layanan, nilai kerja, struktur organisasi dan susunan operasional,
              serta perjalanan laboratorium bahan konstruksi Provinsi Riau.
            </p>
            <div class="mt-8 grid gap-2.5">
              <Link href="/ajukan" class="btn btn-emas">
                <span>Ajukan Pengujian</span>
                <ArrowRight :size="18" />
              </Link>
              <Link href="/galeri" class="btn btn-garis-terang">
                <ImageIcon :size="18" />
                <span>Lihat dokumentasi</span>
              </Link>
            </div>
          </div>
        </div>

        <nav aria-labelledby="nav-profil">
          <h3 id="nav-profil" class="eyebrow">Profil</h3>
          <ul class="mt-3 divide-y divide-garis border-y border-garis">
            <li v-for="tautan in tautanProfil" :key="tautan.id">
              <button
                type="button"
                class="flex w-full items-center justify-between gap-4 py-3 text-left font-semibold text-hijau-950 hover:text-hijau-700"
                @click="goTo(tautan.id)"
              >
                {{ tautan.label }}
                <ChevronRight :size="18" class="shrink-0 text-tinta-muted" />
              </button>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="nav-layanan">
          <h3 id="nav-layanan" class="eyebrow">Layanan</h3>
          <ul class="mt-3 divide-y divide-garis border-y border-garis">
            <li v-for="lab in laboratorium" :key="lab.kode">
              <Link href="/#layanan" class="flex items-center justify-between gap-4 py-3 hover:text-hijau-700">
                <span>
                  <span class="block font-semibold text-hijau-950">{{ lab.nama }}</span>
                  <span class="block text-sm text-tinta-muted">{{ lab.jumlah_produk }} produk &middot; {{ lab.jumlah_parameter }} jenis pengujian</span>
                </span>
                <ChevronRight :size="18" class="shrink-0 text-tinta-muted" />
              </Link>
            </li>
            <li v-for="tautan in tautanLayanan" :key="tautan.href">
              <Link :href="tautan.href" class="flex items-center justify-between gap-4 py-3 font-semibold text-hijau-950 hover:text-hijau-700">
                {{ tautan.label }}
                <ArrowUpRight :size="18" class="shrink-0 text-tinta-muted" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>

    <!-- ============================================================
         SAMBUTAN KEPALA DINAS
    ============================================================ -->
    <section id="sambutan" class="seksi scroll-mt-28">
      <div class="wrap grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-14">
        <aside class="mx-auto w-full max-w-[300px]">
          <div class="relative rounded-t-[150px] border-[3px] border-emas-500 bg-gading p-3">
            <span class="absolute -top-[26px] left-1/2 z-10 grid size-[52px] -translate-x-1/2 place-items-center rounded-full border-[3px] border-emas-500 bg-white shadow-lembut">
              <img src="/images/portal/labkonis-lambang.png" alt="" width="314" height="320" class="size-8 object-contain" />
            </span>
            <div class="grid aspect-[4/5] place-items-center rounded-t-[138px] bg-hijau-50">
              <span class="grid size-24 place-items-center rounded-full border-2 border-hijau-200 bg-white text-hijau-700">
                <UserRound :size="44" :stroke-width="1.5" />
              </span>
              <span class="sr-only">Foto belum tersedia</span>
            </div>
          </div>
          <p class="eyebrow mt-5">Penanggung Jawab</p>
          <p class="mt-1 text-sm text-tinta-soft">
            Plt. Kepala Dinas Pekerjaan Umum, Penataan Ruang, Perumahan,
            Kawasan Permukiman dan Pertanahan (PUPRPKPP) Provinsi Riau
          </p>
          <p class="mt-2 font-extrabold text-hijau-950">ZULFAHMI, ST., MT</p>
        </aside>
        <div class="max-w-[68ch]">
          <Quote :size="36" class="text-emas-500" aria-hidden="true" />
          <p class="eyebrow mt-4">Sambutan</p>
          <h2 class="judul-2 mt-2 text-hijau-950">Sambutan Kepala Dinas</h2>
          <p class="mt-6 font-bold text-hijau-900">Assalamu’alaikum Warahmatullahi Wabarakatuh,</p>
          <div class="mt-4 space-y-4 text-[1.02rem] leading-[1.75] text-tinta-soft">
            <p>
              Selamat datang di website UPT Laboratorium Bahan Konstruksi Dinas
              PUPRPKPP Provinsi Riau yang bernama LABKONIS (Laboratorium Bahan
              Konstruksi Information System).
            </p>
            <p>
              Kehadiran LABKONIS merupakan langkah nyata dalam modernisasi pelayanan
              publik melalui pemanfaatan teknologi digital. Melalui sistem ini, para
              pemangku kepentingan mulai dari instansi pemerintah, rumah sakit,
              perusahaan, akademisi, hingga masyarakat umum dapat mengakses informasi
              layanan dan mengajukan permohonan pengujian sampel dengan lebih mudah,
              cepat, dan transparan, kapan saja dan dari mana saja.
            </p>
            <p>
              Mulai dari pengajuan permohonan, informasi estimasi biaya, pemantauan
              proses pengujian, hingga penerbitan Laporan Hasil Uji (LHU), seluruh
              tahapan pelayanan kini terintegrasi dalam satu sistem untuk mendukung
              hasil pengujian yang tertib dan dapat dipertanggungjawabkan.
            </p>
            <p>
              Selamat memanfaatkan layanan LABKONIS. Terima kasih atas kepercayaan
              dan kerja sama yang telah terjalin.
            </p>
          </div>
          <p class="mt-6 font-bold text-hijau-900">Wassalamu’alaikum Warahmatullahi Wabarakatuh.</p>
          <div class="mt-6 border-t border-garis pt-5">
            <p class="text-sm text-tinta-muted">
              Plt. Kepala Dinas Pekerjaan Umum, Penataan Ruang, Perumahan,
              Kawasan Permukiman dan Pertanahan (PUPRPKPP) Provinsi Riau
            </p>
            <p class="mt-1 font-extrabold text-hijau-950">ZULFAHMI, ST., MT</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
         SKALA — angka pokok laboratorium
    ============================================================ -->
    <section v-if="statistik.length" class="border-y border-garis bg-white">
      <dl class="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
        <div v-for="angka in statistik" :key="angka.label" class="flex flex-col border-t-2 border-emas-500 pt-4">
          <dt class="order-2 mt-1 font-extrabold text-hijau-950">{{ angka.label }}</dt>
          <dd class="order-1 font-melayu text-4xl text-hijau-800">
            <CountUp :value="angka.nilai" />
          </dd>
          <dd class="order-3 text-sm text-tinta-muted">{{ angka.keterangan }}</dd>
        </div>
      </dl>
    </section>

    <!-- ============================================================
         01 SEKILAS — gambar di kiri, keterangan di kanan.
    ============================================================ -->
    <section id="tentang" class="seksi scroll-mt-28">
      <div class="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <figure class="relative overflow-hidden rounded-[24px] bg-hijau-950 shadow-angkat">
          <img
            v-if="fotoSekilas"
            :src="fotoSekilas"
            alt="Kegiatan laboratorium"
            class="aspect-[5/4] w-full object-cover"
          />
          <div v-else class="grid aspect-[5/4] place-items-center text-hijau-200">
            <ImageIcon :size="52" />
          </div>
          <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hijau-950/90 to-transparent p-5 pt-16">
            <span class="eyebrow block !text-emas-400">LaBaKon</span>
            <span class="font-bold text-white">Pengujian dan pengambilan sampel</span>
          </figcaption>
        </figure>
        <div>
          <p class="eyebrow">01 · Sekilas</p>
          <h2 class="judul-2 mt-2 text-hijau-950">Laboratorium milik Pemerintah Provinsi Riau</h2>
          <div class="mt-5 space-y-4 text-[1.02rem] leading-[1.75] text-tinta-soft">
            <p>
              UPT Laboratorium Bahan Konstruksi dibentuk melalui Peraturan Gubernur Riau Nomor 46 Tahun 2020
              dan ditetapkan sebagai <strong class="text-hijau-900">Badan Layanan Umum Daerah</strong>
              melalui Keputusan Gubernur Riau Nomor Kpts.330/V/2024. Tarif layanannya mengikuti Peraturan
              Gubernur Nomor 28 Tahun 2024.
            </p>
            <p>
              Kompetensinya diakui Komite Akreditasi Nasional dengan kode
              <strong class="text-hijau-900">{{ akreditasi }}</strong><span v-if="registrasi">, dan teregistrasi sebagai Laboratorium Lingkungan dengan nomor
              <strong class="break-all text-hijau-900">{{ registrasi }}</strong></span>.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
         02 TUGAS DAN FUNGSI
    ============================================================ -->
    <section id="tugas" class="seksi scroll-mt-28 bg-gading">
      <div class="wrap">
        <p class="eyebrow">02 · Tugas dan Fungsi</p>
        <h2 class="judul-2 mt-2 text-hijau-950">Tugas dan fungsi</h2>
        <p v-if="tugas.dasar_hukum" class="lead mt-4 max-w-3xl">{{ tugas.dasar_hukum }}</p>
        <div class="mt-10 grid gap-5 lg:grid-cols-[1fr_1.5fr]">
          <article class="self-start rounded-[24px] border border-garis bg-white p-6 md:p-7">
            <h3 class="eyebrow !text-hijau-700">Tugas</h3>
            <p class="mt-3 leading-[1.75] text-tinta-soft">{{ tugas.tugas }}</p>
          </article>
          <article class="rounded-[24px] border border-garis bg-white p-6 md:p-7">
            <h3 class="eyebrow">Fungsi</h3>
            <ol class="mt-3 space-y-3">
              <li v-for="f in tugas.fungsi" :key="f.huruf" class="flex gap-4">
                <span class="w-5 shrink-0 font-bold text-merah-600">{{ f.huruf }}.</span>
                <span class="text-tinta-soft">{{ f.isi }}</span>
              </li>
            </ol>
          </article>
        </div>
      </div>
    </section>

    <!-- ============================================================
         03 MOTTO DAN NILAI KERJA
    ============================================================ -->
    <section id="motto" class="anyaman seksi relative scroll-mt-28 overflow-hidden bg-hijau-900 text-white">
      <div class="pita-songket-tipis absolute inset-x-0 top-0" aria-hidden="true"></div>
      <div class="wrap">
        <p class="eyebrow !text-emas-400">03 · Motto</p>
        <h2 class="judul-2 mt-2">AMANTU, enam nilai kerja</h2>
        <p class="mt-4 max-w-2xl text-hijau-100/85">
          Akurat, Mutu, Akuntabel, Nyaman, Tanggap, dan Unggul menjadi pegangan personel
          laboratorium dalam melayani setiap permohonan.
        </p>
        <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="nilai in motto" :key="`${nilai.huruf}-${nilai.judul}`" class="rounded-[20px] border border-white/15 bg-white/5 p-5 md:p-6">
            <span class="font-melayu text-4xl leading-none text-emas-400">{{ nilai.huruf }}</span>
            <h3 class="mt-3 text-lg font-extrabold">{{ nilai.judul }}</h3>
            <p class="mt-1 text-[0.95rem] text-hijau-100/80">{{ nilai.keterangan }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============================================================
         04 STRUKTUR ORGANISASI
    ============================================================ -->
    <section id="struktur" class="seksi scroll-mt-28">
      <div class="wrap">
        <p class="eyebrow">04 · Struktur</p>
        <h2 class="judul-2 mt-2 text-hijau-950">Struktur Organisasi Struktural</h2>
        <p class="lead mt-4 max-w-3xl">
          Struktur kelembagaan UPT Laboratorium Bahan Konstruksi pada Dinas Pekerjaan Umum,
          Penataan Ruang, Perumahan, Kawasan Permukiman dan Pertanahan Provinsi Riau.
        </p>
        <StrukturOrganisasi />
      </div>
    </section>

    <!-- ============================================================
         05 SUSUNAN OPERASIONAL LAYANAN
    ============================================================ -->
    <section id="operasional" class="seksi scroll-mt-28 bg-gading">
      <div class="wrap">
        <p class="eyebrow">05 · Operasional</p>
        <h2 class="judul-2 mt-2 text-hijau-950">Susunan Operasional Layanan</h2>
        <p class="lead mt-4 max-w-3xl">
          Peran yang menjalankan layanan laboratorium, dari penerimaan permohonan sampai
          penerbitan laporan hasil pengujian, serta pembagian tugas operasional sehari-hari.
        </p>
        <ol class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(peran, i) in struktur" :key="peran.nama" class="relative overflow-hidden rounded-[20px] border border-garis bg-white p-5">
            <span class="motif-pucuk pointer-events-none absolute -bottom-8 -right-8 size-24 opacity-50" aria-hidden="true"></span>
            <span class="relative grid size-9 place-items-center rounded-full bg-hijau-800 text-sm font-extrabold text-emas-400">
              {{ String(i + 1).padStart(2, '0') }}
            </span>
            <h3 class="mt-4 font-extrabold leading-snug text-hijau-950">{{ peran.nama }}</h3>
            <p class="mt-1.5 text-sm text-tinta-soft">{{ peran.tugas }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============================================================
         06 SEJARAH SINGKAT
    ============================================================ -->
    <section id="sejarah" class="seksi relative scroll-mt-28">
      <!-- Tenun Riau sebagai pita tipis di tepi kanan -->
      <div class="motif-tenun pointer-events-none absolute inset-y-0 right-0 w-16 opacity-50 [mask-image:linear-gradient(to_left,black,transparent)] md:w-1/4" aria-hidden="true"></div>
      <div class="wrap relative">
        <p class="eyebrow">06 · Sejarah</p>
        <h2 class="judul-2 mt-2 text-hijau-950">Perjalanan laboratorium</h2>
        <p class="lead mt-4 max-w-3xl">
          Nomenklatur dan kewenangannya berubah mengikuti perkembangan organisasi Pemerintah
          Provinsi Riau, sejak tahun 2001 hingga kini.
        </p>
        <ol class="relative mt-10 border-l-2 border-emas-500 pl-7 md:pl-10">
          <li v-for="item in sejarah" :key="item.tahun" class="relative pb-8 last:pb-0">
            <span class="absolute -left-[35px] top-6 size-3 rotate-45 bg-emas-500 ring-4 ring-white md:-left-[47px]" aria-hidden="true"></span>
            <div class="rounded-2xl border border-garis bg-white p-5">
              <p class="font-melayu text-xl text-merah-600">{{ item.tahun }}</p>
              <h3 class="mt-1 font-extrabold text-hijau-950">{{ item.judul }}</h3>
              <p class="mt-1 text-[0.95rem] text-tinta-soft">{{ item.isi }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============================================================
         07 AKREDITASI DAN REGISTRASI
    ============================================================ -->
    <section v-if="kredensial.length" id="akreditasi" class="seksi relative scroll-mt-28 bg-gading">
      <div class="motif-ombak pointer-events-none absolute inset-x-0 bottom-0 h-20" aria-hidden="true"></div>
      <div class="wrap relative">
        <p class="eyebrow">07 · Kredensial</p>
        <h2 class="judul-2 mt-2 text-hijau-950">Akreditasi dan registrasi</h2>
        <p class="lead mt-4 max-w-3xl">
          Dua kredensial utama: akreditasi KAN dan registrasi laboratorium lingkungan.
          Lampiran serta suplemen akreditasi tergabung pada kartu KAN.
        </p>
        <ul class="mt-10 grid gap-4 md:grid-cols-2">
          <li v-for="s in kredensial" :key="s.id" class="rounded-[24px] border border-garis bg-white p-5 sm:p-6">
            <div class="flex items-center gap-4 sm:gap-5">
              <span class="grid h-16 w-24 shrink-0 place-items-center rounded-xl bg-gading p-2">
                <img
                  :src="s.jenis === 'KLHK' ? '/images/portal/logo-klhk-lambang.png' : '/images/brand/logo-kan-mark.png'"
                  :alt="s.jenis_label"
                  class="max-h-full w-auto object-contain"
                />
              </span>
              <span class="min-w-0">
                <span class="eyebrow block !text-[0.65rem]">{{ s.jenis_label }}</span>
                <h3 class="mt-1 font-extrabold text-hijau-950">{{ s.nama }}</h3>
                <span class="block break-all text-sm font-semibold text-hijau-700">{{ s.nomor }}</span>
                <span v-if="s.penerbit" class="block text-sm text-tinta-muted">{{ s.penerbit }}</span>
                <span v-if="s.berlaku_sampai" class="block text-sm text-tinta-muted">Berlaku sampai {{ formatTanggal(s.berlaku_sampai) }}</span>
                <a
                  v-if="s.ada_berkas"
                  :href="s.url"
                  target="_blank"
                  rel="noopener"
                  class="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-hijau-800 hover:text-hijau-700"
                >
                  <FileSearch :size="15" />
                  Lihat sertifikat
                </a>
              </span>
            </div>
            <div v-if="s.pendukung?.length" class="mt-4 border-t border-garis pt-4">
              <p class="eyebrow !text-[0.65rem] !text-tinta-muted">Dokumen pendukung KAN</p>
              <div class="mt-2 flex flex-wrap gap-2">
                <a
                  v-for="d in s.pendukung"
                  :key="d.id"
                  :href="d.url"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-1.5 rounded-full border border-garis px-3 py-1.5 text-xs font-bold text-hijau-900 hover:border-hijau-700"
                >
                  <FileText :size="14" />
                  {{ d.nama }}
                  <span v-if="d.nomor" class="font-semibold text-tinta-muted">· {{ d.nomor }}</span>
                </a>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============================================================
         08 DOKUMENTASI
    ============================================================ -->
    <section v-if="galeriTampil.length" class="anyaman seksi bg-hijau-950 text-white">
      <div class="wrap">
        <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p class="eyebrow !text-emas-400">08 · Dokumentasi</p>
            <h2 class="judul-2 mt-2">Kegiatan laboratorium</h2>
            <p class="mt-3 text-hijau-100/85">Pengujian di laboratorium dan pengambilan sampel di lapangan.</p>
          </div>
          <Link href="/galeri" class="btn btn-garis-terang shrink-0">
            <ImageIcon :size="18" />
            <span>Lihat semua dokumentasi</span>
            <ArrowRight :size="18" />
          </Link>
        </div>
        <ul class="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          <li v-for="foto in galeriTampil" :key="foto.id" class="group relative overflow-hidden rounded-[20px] bg-hijau-900">
            <img
              v-if="foto.jenis !== 'PDF'"
              :src="foto.url"
              :alt="foto.judul"
              loading="lazy"
              class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div v-else class="grid aspect-[4/3] place-items-center text-emas-400">
              <FileText :size="26" />
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-hijau-950/90 to-transparent"></div>
            <p class="absolute inset-x-0 bottom-0 p-3 text-sm font-bold md:p-4">{{ foto.judul }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============================================================
         AJAKAN
    ============================================================ -->
    <section class="relative overflow-hidden bg-hijau-900 text-white">
      <div class="motif-melayu pointer-events-none absolute right-0 top-0 hidden h-full w-[420px] opacity-60 md:block" aria-hidden="true"></div>
      <div class="wrap relative flex flex-col justify-between gap-8 py-12 md:py-14 lg:flex-row lg:items-center">
        <div class="max-w-xl">
          <h2 class="judul-2">Ingin menguji bahan atau mengambil sampel?</h2>
          <p class="mt-3 text-hijau-100/85">
            Ajukan permohonan secara online tanpa membuat akun, lalu pantau prosesnya hingga
            Laporan Hasil Pengujian terbit.
          </p>
        </div>
        <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/ajukan" class="btn btn-emas">
            <span>Ajukan Pengujian</span>
            <ArrowRight :size="18" />
          </Link>
          <Link href="/akses" class="btn btn-garis-terang">
            <FileSearch :size="18" />
            <span>Lacak Permohonan</span>
          </Link>
        </div>
      </div>
    </section>
  </GuestLayout>
</template>

<script setup>
import { computed } from 'vue';
import { Link } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import CountUp from '@/Components/CountUp.vue';
import StrukturOrganisasi from '@/Components/StrukturOrganisasi.vue';
import { scrollToTarget } from '@/smooth-scroll';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  FileSearch,
  FileText,
  Image as ImageIcon,
  Leaf,
  MapPin,
  Quote,
  ShieldCheck,
  UserRound,
} from '@lucide/vue';

const props = defineProps({
  akreditasi: { type: String, default: 'LP-750-IDN' },
  registrasi: { type: String, default: '' },
  alamat: { type: String, default: '' },
  motto: { type: Array, default: () => [] },
  tugas: { type: Object, default: () => ({ dasar_hukum: '', tugas: '', fungsi: [] }) },
  struktur: { type: Array, default: () => [] },
  sejarah: { type: Array, default: () => [] },
  statistik: { type: Array, default: () => [] },
  laboratorium: { type: Array, default: () => [] },
  sertifikat: { type: Array, default: () => [] },
  galeri: { type: Array, default: () => [] },
});

/** Foto pembuka: dokumentasi kegiatan pertama yang berupa foto. */
const fotoUtama = computed(() => props.galeri.find((item) => item.jenis === 'FOTO')?.url || null);

/** Foto untuk bagian sekilas — diambil dari dokumentasi berikutnya. */
const fotoSekilas = computed(() => {
  const foto = props.galeri.filter((item) => item.jenis === 'FOTO');

  return foto[1]?.url ?? foto[0]?.url ?? null;
});


/**
 * Kredensial publik hanya dua: akreditasi KAN dan registrasi KLHK.
 * Lampiran serta suplemen KAN digabung sebagai dokumen pendukung kartu KAN.
 */
const kredensial = computed(() => {
  const kan = props.sertifikat.find(
    (s) => s.jenis === 'KAN' && !/lampiran|suplemen/i.test(s.nama),
  );

  const klhk = props.sertifikat.find((s) => s.jenis === 'KLHK');

  const pendukung = props.sertifikat.filter((s) => /lampiran|suplemen/i.test(s.nama));

  return [
    kan ? { ...kan, pendukung } : null,
    klhk,
  ].filter(Boolean);
});

/** Dokumentasi yang tampil di bagian bawah halaman. */
const galeriTampil = computed(() => props.galeri.slice(0, 4));

const formatTanggal = (nilai) => {
  if (!nilai) return '-';

  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(nilai));
};

/** Bagian-bagian halaman ini, dipakai panel pusat tautan. */
const tautanProfil = [
  { id: 'sambutan', label: 'Sambutan Kepala Dinas' },
  { id: 'tentang', label: 'Sekilas Laboratorium' },
  { id: 'tugas', label: 'Tugas dan Fungsi' },
  { id: 'motto', label: 'Motto dan Nilai Kerja' },
  { id: 'struktur', label: 'Struktur Organisasi Struktural' },
  { id: 'operasional', label: 'Susunan Operasional Layanan' },
  { id: 'sejarah', label: 'Sejarah Singkat' },
  { id: 'akreditasi', label: 'Akreditasi dan Registrasi' },
];

const tautanLayanan = [
  { href: '/layanan#tarif', label: 'Tarif Layanan' },
  { href: '/#alur', label: 'Alur Layanan' },
  { href: '/peraturan', label: 'Peraturan & Regulasi' },
  { href: '/verifikasi', label: 'Periksa Keaslian Dokumen' },
  { href: '/unduhan', label: 'Aplikasi Android' },
];

const goTo = (id) => {
  const el = document.getElementById(id);
  if (el) scrollToTarget(el);
};
</script>
