// Tema Halloween (Oktober 2026): nonaktif setelah Oktober selesai.
export const HALLOWEEN: boolean = false

// Tema Diwali (November 2026): nonaktif setelah November selesai.
export const DIWALI: boolean = false

// Tema Winter / Holiday (Desember 2026): menghidupkan efek salju, Pixel Tree,
// ornamen gantung 8-bit, serta palet musim dingin mengikuti halaman Arcade resmi Google.
export const HOLIDAY: boolean = true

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
  id: '2026-12-13-buildathon-giveaway',
  date: '13 Desember 2026',
  title: 'Arcade Build-a-thon Giveaway: Naik 1 Tier Otomatis',
  body: [
    'Google mengumumkan Arcade Build-a-thon Giveaway untuk penutupan season 2026. Selesaikan dan verifikasi course Arcade Build-a-thon: Deploy Your AI Agent untuk mendapat kenaikan 1 tier otomatis: No Tier (18-49 poin) naik ke Trooper Tier (50 poin), dan Trooper Tier (55-74 poin) naik ke Ranger Tier (75 poin).',
    'Syarat penting: ambang 18 atau 55 poin wajib sudah tercapai SEBELUM poin Build-a-thon ditambahkan. Jika baru tembus 18 atau 55 setelah poin Build-a-thon masuk, kamu tidak memenuhi syarat. Selesaikan game Desember atau Skill Badge terlebih dahulu jika poin masih kurang.',
    'Peserta yang sudah menyelesaikan dan memverifikasi antara 23 November hingga 10 Desember otomatis ikut ter-upgrade tanpa perlu submit ulang. Peserta Ranger (75+), Champion (95+), dan Legend (120+) tidak mendapat tier jump, tetapi tetap meraih +7 poin normal.',
  ],
  links: [
    { label: 'Pengumuman resmi di Forum', href: 'https://discuss.google.dev/t/the-arcade-build-a-thon-giveaway/422341' },
    { label: 'FAQ Build-a-thon', href: 'https://discuss.google.dev/t/the-arcade-build-a-thon-faqs/422340' },
    { label: 'Cek poin saya', href: '/' },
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
