// Tema Halloween (Oktober 2026): nonaktif setelah Oktober selesai.
export const HALLOWEEN: boolean = false

// Tema Diwali (November 2026): nonaktif setelah November selesai.
export const DIWALI: boolean = false

// Tema Winter / Holiday (Desember 2026): nonaktif setelah Desember 2026 selesai.
export const HOLIDAY: boolean = false

// Tema New Year 2027 (Januari 2027): palet midnight indigo + emas sampanye,
// kembang api & konfeti lembut, ornamen gantung piksel, dan starburst di hero banner.
export const NEW_YEAR: boolean = true

export interface AnnouncementLink {
  label: string
  href: string
}

export interface AnnouncementConfig {
  id: string | null
  date?: string
  title: string
  body: string[]
  links?: AnnouncementLink[]
  signature?: string
}

// Pengumuman admin, muncul sekali per pengunjung saat buka web.
// Cara pakai: ganti `id` tiap bikin pengumuman baru (itu yang bikin modal muncul
// lagi buat semua orang). Set `id: null` kalau lagi tidak ada pengumuman.
// `links` opsional: URL ditulis lengkap di sini (bukan ambil dari CONFIG) karena
// tiap pengumuman bisa menunjuk dokumen yang berbeda.
export const ANNOUNCEMENT: AnnouncementConfig = {
  id: '2026-12-26-season-2026-ended',
  date: '26 Desember 2026',
  title: 'Google Skills Arcade 2026 Resmi Berakhir',
  body: [
    'Google telah resmi menutup seluruh game dan challenge Google Skills Arcade Season 2026 per 25 Desember 2026. Keenam game Desember 2026 kini sudah dipindahkan ke arsip Game Terdahulu di halaman Katalog.',
    'Tahap berikutnya adalah Arcade Prize Counter 2026. Menurut pengumuman resmi di go.skills.google/arcade, email final points tally akan dikirim dalam beberapa minggu ke depan, disusul undangan Prize Counter di awal 2027.',
    'Pantau inbox (termasuk folder Spam/Promosi) dari email resmi Google dan tetap cek progres terakhirmu di halaman Poin Saya atau Hadiah.',
  ],
  links: [
    { label: 'Halaman Arcade resmi', href: 'https://go.skills.google/arcade' },
    { label: 'Lihat arsip Katalog', href: '/catalog' },
    { label: 'Cek Tier Hadiah', href: '/prizes' },
    { label: 'Forum Arcade resmi', href: 'https://discuss.google.dev/c/172' },
  ],
  signature: 'R',
}

export interface AppConfig {
  referralCode: string
  registerUrl: string
  whatsappUrl: string
  regOpen: string
  regClose: string
  arcadeUrl: string
  buildathonUrl: string
  buildathonGiveawayUrl: string
  buildathonFaqUrl: string
  tiersForumUrl: string
  prizeCounterForumUrl: string
  waterfallForumUrl: string
  subscribeForumUrl: string
  arcadeForumUrl: string
  wcPlayerUrl: string
  wcLeaderboardUrl: string
  catalogUrl: string
  profileHelp: string
  spamEmail: string
  bonusForumUrl: string
  bonusDocUrl: string
  bonusFormUrl: string
  bonusVerifierEmail: string
  repoUrl: string
  issuesUrl: string
  goodFirstIssuesUrl: string
  contributingUrl: string
  addYourselfUrl: string
}

// Konfigurasi guild fasilitator, ubah di sini kalau ganti kode/link.
export const CONFIG: AppConfig = {
  referralCode: 'GCAF26-ID-D4J-QEH',
  registerUrl: 'https://bit.ly/PesertaGoogleArcade26',
  whatsappUrl: 'https://chat.whatsapp.com/F2nCFAiffFgCjHAVvOXr0d',
  regOpen: '13 Juli 2026, 09.00 WIB',
  regClose: '29 September 2026, 23.59 WIB',
  arcadeUrl: 'https://go.skills.google/arcade',
  buildathonUrl: 'https://www.skills.google/course_templates/1968?utm_source=arcade-hub',
  buildathonGiveawayUrl: 'https://discuss.google.dev/t/the-arcade-build-a-thon-giveaway/422341',
  buildathonFaqUrl: 'https://discuss.google.dev/t/the-arcade-build-a-thon-faqs/422340',
  tiersForumUrl: 'https://discuss.google.dev/t/google-skills-arcade-2026-tiers/371066',
  prizeCounterForumUrl: 'https://discuss.google.dev/t/google-skills-arcade-2026-prize-counter-update/347189',
  waterfallForumUrl: 'https://discuss.google.dev/t/riding-the-waterfall-in-the-cloud/402709',
  subscribeForumUrl: 'https://discuss.google.dev/t/have-you-subscribed-to-the-skills-boost-arcade/244682',
  arcadeForumUrl: 'https://discuss.google.dev/c/172',
  // Weekly challenge peserta (Dicoding). Short link sengaja dipakai apa adanya:
  // tujuannya bisa berganti tanpa perlu ubah kode.
  wcPlayerUrl: 'https://dicoding.id/Arcade26-WCPlayer',
  wcLeaderboardUrl: 'https://dicoding.id/Arcade26-PlayerLeaderboard',
  catalogUrl: 'https://www.skills.google/catalog',
  profileHelp: 'https://www.skills.google/my_account/profile#public-visibility',
  spamEmail: 'googlecloudedu-noreply@google.com',
  // Bonus Milestone 2026 (+10 poin, bikin AI Agent pertama). Diumumkan 31 Jul 2026.
  bonusForumUrl: 'https://discuss.google.dev/t/arcade-facilitator-2026-bonus-milestone/386412',
  bonusDocUrl: 'https://docs.google.com/document/d/1RjwwiKY0fGyMm9wt5t4exXaA7pM3IU45FBOOPtmgUdo/preview',
  bonusFormUrl: 'https://dicoding.id/Arcade-BonusMilestone',
  bonusVerifierEmail: 'arcade-agent-verifier@google.com',
  // Open source
  repoUrl: 'https://github.com/ravi-arnan/arcadehub-id',
  issuesUrl: 'https://github.com/ravi-arnan/arcadehub-id/issues',
  goodFirstIssuesUrl: 'https://github.com/ravi-arnan/arcadehub-id/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22',
  contributingUrl: 'https://github.com/ravi-arnan/arcadehub-id/blob/main/CONTRIBUTING.md',
  addYourselfUrl: 'https://github.com/ravi-arnan/arcadehub-id/edit/main/src/contributors.ts',
}
