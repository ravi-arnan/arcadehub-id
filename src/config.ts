// Tema Halloween (Oktober 2026): nonaktif setelah Oktober selesai.
export const HALLOWEEN: boolean = false

// Tema Diwali (November 2026): menghidupkan dekorasi Pixel Diya dan Sky Lantern
// mengikuti halaman Arcade resmi Google yang bulan ini merayakan Diwali.
export const DIWALI: boolean = true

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
  id: '2026-11-23-buildathon',
  date: '23 November 2026',
  title: 'Arcade Build-a-thon: Deploy Your AI Agent (+7 poin)',
  body: [
    'Event baru Arcade Build-a-thon: Deploy Your AI Agent sudah live di Google Skills. Bangun dan deploy public AI agent (Evaluator, Navigator, atau Researcher) ke Cloud Run untuk meraih hingga 7 poin Arcade: 6 poin untuk build, deploy & verifikasi agent, ditambah 1 poin bonus jika memposting screen recording demo live agent di media sosial dengan hashtag #GoogleCloudArcade #GEAR #Arcadebuildathon.',
    'Event ini terbuka untuk peserta baru maupun yang pernah mengerjakan Bonus Milestone AI Agent sebelumnya. Progresnya kini bisa dicatat di tab Poin Saya.',
    'Pengingat penting: selesaikan 6 game Arcade November 2026 sebelum 24 November 2026, sebelum game Desember rilis bulan depan.',
  ],
  links: [
    { label: 'Mulai Arcade Build-a-thon', href: 'https://www.skills.google/course_templates/1968?utm_source=arcade-hub' },
    { label: 'Catat poin di Poin Saya', href: '/' },
    { label: 'Halaman Arcade resmi', href: 'https://go.skills.google/arcade' },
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
  // Weekly challenge peserta (Dicoding). Short link sengaja dipakai apa adanya:
  // tujuannya bisa berganti tanpa perlu ubah kode.
  wcPlayerUrl: 'https://dicoding.id/Arcade26-WCPlayer',
  wcLeaderboardUrl: 'https://dicoding.id/Arcade26-PlayerLeaderboard',
  catalogUrl: 'https://www.cloudskillsboost.google/catalog',
  profileHelp: 'https://www.cloudskillsboost.google/my_account/profile#public-visibility',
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
