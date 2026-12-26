// SUMBER TUNGGAL metadata per rute: judul, deskripsi, dan URL kanoniknya.
//
// Dipakai dua-duanya oleh scripts/prerender.mjs, yang menulis satu file HTML per rute ke dist/
// DAN membangkitkan sitemap.xml. Sitemap TIDAK lagi ditulis tangan; kalau menambah halaman,
// cukup tambahkan entri di sini.
//
// Dijaga lib/seoRoutes.test.mjs: tes gagal kalau ada <Route> di src/App.jsx yang belum punya
// entri di sini, jadi halaman baru tidak bisa lolos tanpa metadata.
import { GAME_CATALOG } from './gameCatalog.js'
import { SKILL_CATALOG } from './skillCatalog.js'

export const SITE_URL = 'https://arcadehub.web.id'

const BRAND = 'Arcade Hub'

export const INFO_FAQ = [
  {
    q: 'Apa itu program ini?',
    a: 'Google Cloud Arcade Fasilitator 2026: program beasiswa coding gamifikasi dari Google Cloud (Cloud, AI, ML, Data Engineering). Gratis untuk semua WNI. Selesaikan game & skill badge, kumpulkan poin, tukar hadiah.',
  },
  {
    q: 'Bagaimana poin dihitung?',
    a: '1 Arcade Game = 1 poin (beberapa game spesial Januari sampai Juni 2026 bernilai 2-3 poin, lihat Game Terdahulu di Katalog). Setiap 2 Skill Badge = 1 poin. Milestone memberi bonus poin (hanya milestone tertinggi yang dihitung).',
  },
  {
    q: 'Apa itu Bonus Milestone (+10 poin)?',
    a: 'Proyek tambahan dari Google: bangun AI Agent pertamamu, dapat 10 Poin Arcade bonus. Syaratnya sudah terdaftar di kohort, Milestone 1 terbuka, dan 4 badge GEAR selesai. Panduan langkah demi langkah plus link dokumen instruksi dan form verifikasinya ada di tab Poin Saya, di kartu Bonus Milestone AI Agent.',
  },
  {
    q: 'Apa itu Arcade Build-a-thon (+7 poin)?',
    a: 'Tantangan mandiri di Google Skills (Deploy Your AI Agent) untuk membangun dan mendeploy public AI agent ke Cloud Run. Tersedia hingga 7 poin Arcade: 6 poin dari build, deploy, dan verifikasi agent, ditambah 1 poin bonus jika memposting screen recording demo live agent di media sosial dengan hashtag #GoogleCloudArcade #GEAR #Arcadebuildathon. Pengisian form verifikasi telah ditutup pada 25 Desember 2026 pukul 23:59 IST (26 Des 2026 pukul 01:29 WIB).',
  },
  {
    q: 'Apa itu Arcade Build-a-thon Giveaway (naik 1 tier)?',
    a: 'Program bonus penutupan season 2026: peserta yang menyelesaikan dan memverifikasi Arcade Build-a-thon: Deploy Your AI Agent sebelum penutupan mendapat kenaikan 1 tier otomatis. Poin awal 18-49 naik ke Trooper Tier (50 poin), dan Trooper dengan poin awal 55-74 naik ke Ranger Tier (75 poin). Syarat wajib: ambang 18 atau 55 poin harus sudah tercapai SEBELUM poin Build-a-thon ditambahkan. Peserta yang sudah verifikasi pada 23 November hingga 10 Desember otomatis ikut ter-upgrade. Peserta Ranger, Champion, dan Legend tetap mendapat +7 poin normal tanpa tier jump.',
  },
  {
    q: 'Kenapa poin saya 0 padahal punya badge?',
    a: 'Pastikan profil di-set PUBLIC. Yang dihitung hanya badge Arcade Season 2026 yang diraih mulai 5 Januari 2026 hingga 25 Desember 2026; badge dari tahun sebelumnya atau badge yang sudah pernah diselesaikan sebelumnya lalu diulang tidak masuk hitungan.',
  },
  {
    q: 'Berapa lab yang bisa saya kerjakan per hari?',
    a: 'Maksimum 15 lab dalam 24 jam. Batas ini tidak bisa dinaikkan.',
  },
  {
    q: 'Email pendaftaran tidak masuk?',
    a: 'Tambahkan googlecloudedu-noreply@google.com ke kontak/allowlist emailmu agar tidak masuk folder Spam/Promosi, lalu daftar ulang bila perlu.',
  },
  {
    q: 'Kapan penukaran hadiah (Prize Counter) dibuka & dikirim?',
    a: 'Season 2026 telah resmi berakhir pada 25 Desember 2026. Menurut pengumuman resmi di go.skills.google/arcade, Google akan mengirim email final points tally dalam beberapa minggu ke depan, disusul undangan Arcade Prize Counter 2026 yang dibuka serentak di awal 2027 setelah audit akhir selesai.',
  },
  {
    q: 'Kenapa poin di tracker ini bisa berbeda dari email Arcade Insider?',
    a: 'Arcade Hub adalah tracker komunitas (best-effort) dan tidak berafiliasi resmi dengan Google. Angka resmi tetap mengacu pada audit Google serta email bulanan Arcade Insider. Poin Bonus Fasilitator atau Build-a-thon juga baru tampil di laporan resmi setelah proses verifikasi Google selesai.',
  },
  {
    q: 'Bagaimana sistem kuota tier dan Waterfall bekerja?',
    a: 'Kuota slot per tier terbatas (Legend 2.500, Champion 3.000, Ranger 4.000, Trooper 6.000) dan dialokasikan first-come, first-served berdasarkan timestamp saat poinmu menembus ambang tier. Hadiah tidak akumulatif (hanya tier tertinggi yang diraih). Jika kuota tier atas sudah penuh, hak klaim otomatis turun ke tier di bawahnya (Waterfall).',
  },
  {
    q: 'Siapa yang boleh ikut, aturan Fair Play, dan jangkauan pengiriman hadiah?',
    a: 'Peserta wajib berusia minimal 18 tahun sesuai Terms of Service Google Skills (tidak ada pengecualian izin orang tua). Penggunaan script atau kecurangan berakibat diskualifikasi langsung, dengan jalur banding lewat support/komunitas resmi. Pengiriman swag tersedia ke Indonesia dan global kecuali negara dalam daftar pembatasan AS; klaim hadiah bersifat opsional.',
  },
]

export const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: INFO_FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
}

export const HOWTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Cara Menghubungkan Profil Google Skills ke Arcade Hub',
  description: 'Langkah menyetel visibilitas profil Google Skills (sebelumnya Cloud Skills Boost) menjadi publik dan menyalin URL untuk pelacakan poin Arcade otomatis.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Set profil jadi Public',
      text: 'Buka Google Skills (atau Cloud Skills Boost), buka menu profil, klik Edit profile, dan aktifkan pilihan Make profile public.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Buka halaman profil publik',
      text: 'Di menu profil Google Skills, klik tombol View public profile.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Salin dan tempel tautan profil',
      text: 'Salin alamat URL profil publik dari bilah alamat peramban, lalu tempelkan di tab Poin Saya di Arcade Hub.',
    },
  ],
}

export const CATALOG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Katalog Arcade Game dan Skill Badge 2026',
  description:
    GAME_CATALOG.length > 0
      ? 'Daftar game aktif dan skill badge resmi Google Cloud Arcade Season 2026.'
      : 'Arsip game Season 2026 dan daftar skill badge resmi Google Cloud Arcade Season 2026.',
  itemListElement:
    GAME_CATALOG.length > 0
      ? GAME_CATALOG.map((g, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: g.title,
          url: `https://www.cloudskillsboost.google/games/${g.game}`,
        }))
      : SKILL_CATALOG.map((s, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: s.name,
          url: `https://www.skills.google/course_templates/${s.id}`,
        })),
}

export const PRIZES_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Tier Hadiah dan Merchandise Swag Arcade 2026',
  description: 'Daftar tier hadiah dan kuota penukaran merchandise resmi Arcade Season 2026.',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Tier Trooper (50 Poin)',
      description: 'Hadiah merchandise resmi untuk peserta dengan minimal 50 poin Arcade.',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Tier Ranger (75 Poin)',
      description: 'Hadiah merchandise resmi untuk peserta dengan minimal 75 poin Arcade.',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Tier Champion (95 Poin)',
      description: 'Hadiah merchandise resmi untuk peserta dengan minimal 95 poin Arcade.',
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: 'Tier Legend (120 Poin)',
      description: 'Hadiah merchandise resmi tier tertinggi untuk peserta dengan minimal 120 poin Arcade.',
    },
  ],
}

// Deskripsi ditulis per halaman, bukan disalin: deskripsi yang sama di semua URL adalah
// separuh dari masalah duplikat yang mau diperbaiki. Panjang diincar 120-160 karakter,
// rentang yang biasanya tidak dipotong Google.
export const SEO_ROUTES = [
  {
    path: '/',
    title: `${BRAND}: Tracker Poin Google Cloud Arcade Fasilitator 2026`,
    description: 'Hitung poin Google Cloud Arcade otomatis dari profil Cloud Skills Boost, pantau milestone fasilitator, tier hadiah, dan leaderboard guild. Gratis untuk komunitas.',
  },
  {
    path: '/leaderboard',
    title: `Leaderboard komunitas Arcade 2026 · ${BRAND}`,
    description: 'Papan peringkat peserta Google Cloud Arcade Fasilitator 2026 Indonesia. Cari nama, saring per guild, dan lihat siapa yang sudah menembus tiap milestone.',
    breadcrumb: 'Leaderboard',
  },
  {
    path: '/catalog',
    title: `Katalog badge dan game Arcade 2026 · ${BRAND}`,
    description: 'Arsip lengkap Arcade Game Januari sampai Desember 2026 dan seluruh skill badge resmi yang menambah poin, dengan penanda mana yang sudah kamu selesaikan.',
    schema: CATALOG_SCHEMA,
    breadcrumb: 'Katalog',
  },
  {
    path: '/prizes',
    title: `Tier Hadiah dan Merchandise Swag Arcade 2026 · ${BRAND}`,
    description: 'Rincian resmi tier hadiah Arcade 2026: Trooper, Ranger, Champion, Legend, kuota slot, bocoran merchandise resmi, dan mekanisme penukaran waterfall.',
    schema: PRIZES_SCHEMA,
    breadcrumb: 'Hadiah',
  },
  {
    path: '/info',
    title: `Panduan dan aturan program Arcade Fasilitator 2026 · ${BRAND}`,
    description: 'Cara ikut Google Cloud Arcade Fasilitator 2026: pendaftaran, cara membuat profil publik Cloud Skills Boost, sistem poin, tenggat, dan pertanyaan yang sering muncul.',
    schema: [FAQ_SCHEMA, HOWTO_SCHEMA],
    breadcrumb: 'Panduan & FAQ',
  },
  {
    path: '/contribute',
    title: `Ikut kontribusi ke Arcade Hub · ${BRAND}`,
    description: 'Arcade Hub open source dengan lisensi MIT. Lihat cara melaporkan bug, mengusulkan fitur, mengambil good first issue, dan mencantumkan namamu sebagai kontributor.',
    breadcrumb: 'Kontribusi',
  },
  {
    path: '/roadmap',
    title: `Roadmap pengembangan · ${BRAND}`,
    description: 'Apa yang sudah rilis, sedang dikerjakan, dan direncanakan untuk Arcade Hub. Urutannya digerakkan kebutuhan dan masukan komunitas fasilitator.',
    breadcrumb: 'Roadmap',
  },
  {
    path: '/guilds',
    title: `Perbandingan guild Arcade 2026 · ${BRAND}`,
    description: 'Peringkat guild peserta Arcade Fasilitator 2026: total poin, rata-rata per anggota, jumlah game dan badge, serta berapa anggota yang sudah menembus milestone.',
    breadcrumb: 'Guild',
  },
]

export const canonicalFor = (path) => SITE_URL + (path === '/' ? '/' : path)

export function breadcrumbSchemaFor(path, label) {
  if (path === '/' || !label) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Beranda',
        item: SITE_URL + '/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: label,
        item: canonicalFor(path),
      },
    ],
  }
}
