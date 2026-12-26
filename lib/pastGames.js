// Game Arcade 2026 yang sudah ditutup ("Game over!"), Januari-Desember 2026.
// Sumber: section "Game over!" di go.skills.google/arcade (dicek ulang 26 Des 2026).
// September ditambahkan 1 Okt 2026, Oktober ditambahkan 2 Nov 2026, November ditambahkan 2 Des 2026,
// Desember ditambahkan 26 Des 2026 setelah season 2026 resmi berakhir.
// Dipakai untuk dua hal:
//   1. Referensi di katalog (game lama tidak bisa dikerjakan lagi, tapi poinnya tetap terhitung
//      di total Season 2026, jadi peserta perlu tahu asal poinnya).
//   2. Bobot poin: sebagian game spesial bernilai 2-3 poin, bukan 1. Tanpa tabel ini poin
//      Season peserta yang ikut bulan-bulan awal kehitung kurang.
// `pts` disalin apa adanya dari halaman resmi. Untuk beberapa game spesial Google
// menyembunyikan baris poinnya (di-comment di HTML); nilainya diambil dari comment itu.
//
// `alt` = judul badge yang SEBENARNYA tersimpan di profil peserta. Wajib ada tiap kali beda
// dengan `name`, dan itu sering: halaman arsip memakai label generik ("Arcade Voyage: July 2026")
// sedangkan badge-nya bertema ("Arcade Voyage: Cloud Storage and Data Governance"). Tanpa alias,
// game itu tidak pernah tercentang DAN poin spesialnya (2-3 poin) kehitung 1.
// Alias di bawah dikumpulkan dari profil publik peserta yang sudah terdaftar (3 Agu 2026).
// Untuk bulan berikutnya tidak perlu menebak: `title` di GAME_CATALOG sudah judul asli, jadi
// saat game bulan berjalan dipindah ke sini, salin `title`-nya jadi `alt`.
export const PAST_GAMES = [
  // Januari
  // `alt` untuk game yang judul asli di profil beda: Google kadang pakai format "Work Meets Play:
  // <Tema>" untuk game spesial, bukan format "Arcade <Nama>" seperti di halaman arsip. Tanpa alias,
  // badge ini lolos dari isGame() dan kehitung sebagai skill/unknown -- lihat issue Leontinus di
  // masukan 16 Sep 2026.
  { m: 1, name: 'Arcade Work- Life Refresh', pts: 2, alt: ['Work Life Refresh'] },
  { m: 1, name: 'Arcade A Cloud That Cares', pts: 1, alt: ['Work Meets Play: A Cloud That Cares'] },
  { m: 1, name: 'Arcade Base Camp January', pts: 1, alt: ['Arcade Base Camp January 2026'] },
  { m: 1, name: 'Arcade Certification Zone', pts: 1, alt: ['Google Skills Arcade Certification Zone January 2026'] },
  { m: 1, name: 'Level 1: January 2026', pts: 1 },
  { m: 1, name: 'Level 2: January 2026', pts: 1, alt: ['Level 2: Event-Driven Systems'] },
  { m: 1, name: 'Level 3: January 2026', pts: 1, alt: ['Level 3: Applied Generative AI'] },
  { m: 1, name: 'Week 1: January 2026', pts: 1, alt: ['Google Skills Arcade Trivia January 2026 Week 1'] },
  { m: 1, name: 'Week 2: January 2026', pts: 1, alt: ['Google Skills Arcade Trivia January 2026 Week 2'] },
  { m: 1, name: 'Week 3: January 2026', pts: 1, alt: ['Google Skills Arcade Trivia January 2026 Week 3'] },
  { m: 1, name: 'Week 4: January 2026', pts: 1, alt: ['Google Skills Arcade Trivia January 2026 Week 4'] },
  // Februari
  { m: 2, name: 'Arcade From Foundation to Wonders', pts: 3, alt: ['From Foundations To Wonders'] },
  { m: 2, name: 'Arcade Skills At the Pitch', pts: 3, alt: ['Skills At The Pitch'] },
  { m: 2, name: 'Arcade Journey Made Easy', pts: 1, alt: ['Work Meets Play: Journeys Made Easy'] },
  { m: 2, name: 'Arcade Base Camp February', pts: 1, alt: ['Arcade Base Camp February 2026'] },
  { m: 2, name: 'Arcade Adventure: February 2026', pts: 1 },
  { m: 2, name: 'Arcade Voyage: February 2026', pts: 1 },
  { m: 2, name: 'Arcade Trail: February 2026', pts: 1 },
  { m: 2, name: 'Sprint 1: February 2026', pts: 1, alt: ['Arcade February 2026 Sprint 1'] },
  { m: 2, name: 'Sprint 2: February 2026', pts: 1, alt: ['Arcade February 2026 Sprint 2'] },
  { m: 2, name: 'Sprint 3: February 2026', pts: 1, alt: ['Arcade February 2026 Sprint 3'] },
  { m: 2, name: 'Sprint 4: February 2026', pts: 1, alt: ['Arcade February 2026 Sprint 4'] },
  // Maret
  { m: 3, name: 'Arcade Holi-Istic Infrastrectures', pts: 2, alt: ['Holi-istic Infrastructures'] },
  { m: 3, name: 'Arcade Matrics in Motion', pts: 3, alt: ['Work Meets Play: Metrics in Motion'] },
  { m: 3, name: 'Arcade Base Camp March', pts: 1, alt: ['Arcade Base Camp March 2026'] },
  { m: 3, name: 'Arcade Adventure: March 2026', pts: 1 },
  { m: 3, name: 'Arcade Voyage: March 2026', pts: 1 },
  { m: 3, name: 'Arcade Trail: March 2026', pts: 1 },
  { m: 3, name: 'Sprint 1: March 2026', pts: 1, alt: ['Arcade March 2026 Sprint 1'] },
  { m: 3, name: 'Sprint 2: March 2026', pts: 1, alt: ['Arcade March 2026 Sprint 2'] },
  { m: 3, name: 'Sprint 3: March 2026', pts: 1, alt: ['Arcade March 2026 Sprint 3'] },
  { m: 3, name: 'Sprint 4: March 2026', pts: 1, alt: ['Arcade March 2026 Sprint 4'] },
  // April
  { m: 4, name: 'Arcade Dialogue Design', pts: 1, alt: ['Dialogue Design'] },
  { m: 4, name: 'Arcade Skills Spawn', pts: 3, alt: ['Works Meet Play: Skills Spawn'] },
  { m: 4, name: 'Arcade Base Camp April', pts: 1, alt: ['Arcade Base Camp April 2026'] },
  { m: 4, name: 'Arcade Adventure: April 2026', pts: 1 },
  { m: 4, name: 'Arcade Voyage: April 2026', pts: 1 },
  { m: 4, name: 'Arcade Trail: April 2026', pts: 1 },
  // Mei
  { m: 5, name: 'Arcade Skill Up Summer', pts: 1, alt: ['Skill Up Summer'] },
  { m: 5, name: 'Arcade Expressive Efficiency', pts: 3, alt: ['Work Meets Play: Expressive Efficiency'] },
  { m: 5, name: 'Arcade Base Camp May', pts: 1, alt: ['Arcade Base Camp May 2026'] },
  { m: 5, name: 'Arcade Adventure: May 2026', pts: 1 },
  { m: 5, name: 'Arcade Voyage: May 2026', pts: 1 },
  { m: 5, name: 'Arcade Trail: May 2026', pts: 1 },
  // Juni. Halaman resmi mengulang "Arcade Skill Up Summer" + "Arcade Expressive Efficiency"
  // dari Mei (art badge-nya beda, judulnya sama) — jadi badge yang sama, berjalan dua bulan.
  { m: 6, name: 'Arcade Base Camp June', pts: 1, alt: ['Arcade Base Camp June 2026'] },
  { m: 6, name: 'Arcade Adventure: June 2026', pts: 1 },
  { m: 6, name: 'Arcade Voyage: June 2026', pts: 1 },
  { m: 6, name: 'Arcade Trail: June 2026', pts: 1 },
  // Juli. Masuk daftar "Game over!" per 3 Agu 2026, termasuk Trail Juli yang sempat ditarik
  // (sekarang resmi ditutup, poinnya tetap 1 untuk yang sudah sempat menyelesaikannya).
  { m: 7, name: 'Arcade Safe Spaces', pts: 1, alt: ['Safe Spaces'] },
  { m: 7, name: 'Arcade Simulator: Data Mesh Architect', pts: 1 },
  { m: 7, name: 'Arcade Base Camp July', pts: 1, alt: ['Arcade Base Camp July 2026'] },
  { m: 7, name: 'Arcade Adventure: July 2026', pts: 1, alt: ['Arcade Adventure: Low-Code Development'] },
  { m: 7, name: 'Arcade Voyage: July 2026', pts: 1, alt: ['Arcade Voyage: Cloud Storage and Data Governance'] },
  { m: 7, name: 'Arcade Trail: July 2026', pts: 1, alt: ['Arcade Trail: Google Workspace Administration'] },
  // Agustus. Masuk daftar "Game over!" per 2 Sep 2026, termasuk Re-Trail (bonus run tengah bulan).
  // `alt` = judul badge bertema yang tersimpan di profil peserta (dari `title` GAME_CATALOG Agustus).
  { m: 8, name: 'Arcade Spans and Plans', pts: 1, alt: ['Spans and Plans'] },
  { m: 8, name: 'Arcade Simulator: Network Security Engineer', pts: 1 },
  { m: 8, name: 'Arcade Base Camp August', pts: 1, alt: ['Arcade Base Camp August 2026'] },
  { m: 8, name: 'Arcade Adventure: August 2026', pts: 1, alt: ['Arcade Adventure: Data Vault'] },
  { m: 8, name: 'Arcade Voyage: August 2026', pts: 1, alt: ['Arcade Voyage: Google Sheets'] },
  { m: 8, name: 'Arcade Trail: August 2026', pts: 1, alt: ['Arcade Trail: Cloud Delivery Systems'] },
  { m: 8, name: 'Arcade Re-Trail: August 2026', pts: 1, alt: ['Arcade Re-Trail: Vaults & Vectors'] },
  // September. Dipindah ke arsip 1 Okt 2026 karena bulan sudah berganti, jadi tidak ada lagi di
  // GAME_CATALOG. PENTING: daftar "Game over!" resmi BELUM memuatnya (halaman resmi masih
  // "Last refreshed: Sep 28, 2026" dan kartu September masih tampil dengan access code aktif),
  // jadi alternatifnya adalah menunggu. Poinnya disalin dari kartu bulan berjalan saat masih
  // aktif: keenamnya 1 poin, termasuk Pitch Perfect (kartu "Arcade points: 1" di halaman resmi).
  // `alt` = `title` GAME_CATALOG September, sesuai aturan di komentar atas file ini.
  { m: 9, name: 'Arcade Base Camp September', pts: 1, alt: ['Arcade Base Camp September 2026'] },
  { m: 9, name: 'Arcade Adventure: September 2026', pts: 1, alt: ['Arcade Adventure: Modern Cloud Architecture'] },
  { m: 9, name: 'Arcade Voyage: September 2026', pts: 1, alt: ['Arcade Voyage: App Modernization'] },
  { m: 9, name: 'Arcade Trail: September 2026', pts: 1, alt: ['Arcade Trail: Data Engineering and Security'] },
  { m: 9, name: 'Arcade Pitch Perfect', pts: 1, alt: ['Pitch Perfect'] },
  { m: 9, name: 'Arcade Simulator: DevOps Engineer', pts: 1 },
  // Oktober. Dipindah ke arsip 2 Nov 2026 karena bulan sudah berganti.
  // Keenamnya bernilai 1 poin, termasuk Trick-or-Metric (spesial Halloween).
  // `alt` = `title` GAME_CATALOG Oktober, sesuai aturan di komentar atas file ini.
  { m: 10, name: 'Arcade Base Camp October', pts: 1, alt: ['Arcade Base Camp October 2026'] },
  { m: 10, name: 'Arcade Adventure: October 2026', pts: 1, alt: ['Arcade Adventure: Google Cloud ML APIs'] },
  { m: 10, name: 'Arcade Voyage: October 2026', pts: 1, alt: ['Arcade Voyage: Language, Voice, and Multimodal Processing'] },
  { m: 10, name: 'Arcade Trail: October 2026', pts: 1, alt: ['Arcade Trail: Containers & Load Balancing'] },
  { m: 10, name: 'Arcade Trick-or-Metric', pts: 1, alt: ['Trick-or-Metric'] },
  { m: 10, name: 'Arcade Simulator: Site Reliability Engineer', pts: 1 },
  // November. Dipindah ke arsip 2 Des 2026 karena bulan sudah berganti.
  // Keenamnya bernilai 1 poin, termasuk Diwali in the Cloud (spesial Diwali).
  // `alt` = `title` GAME_CATALOG November (+ label Game Over resmi), sesuai aturan di atas.
  { m: 11, name: 'Arcade Base Camp November', pts: 1, alt: ['Arcade Base Camp November 2026'] },
  { m: 11, name: 'Arcade Adventure: November 2026', pts: 1, alt: ['Arcade Adventure: Cloud Infrastructure & App Scale'] },
  { m: 11, name: 'Arcade Voyage: November 2026', pts: 1, alt: ['Arcade Voyage: Python Apps & Data Analytics'] },
  { m: 11, name: 'Arcade Trail: November 2026', pts: 1, alt: ['Arcade Trail: Cloud Security & GKE Cost Control'] },
  { m: 11, name: 'Arcade Diwali in the Cloud', pts: 1, alt: ['Diwali in the Cloud', 'Diwali In the Arcade'] },
  { m: 11, name: 'Arcade Simulator: Cloud Infrastructure Engineer', pts: 1 },
  // Desember. Season 2026 resmi berakhir 25 Des 2026; seluruh game Desember sudah masuk
  // daftar "Game over!" di go.skills.google/arcade (dicek 26 Des 2026).
  // `alt` = `title` GAME_CATALOG Desember (+ label alternatif resmi), sesuai aturan di atas.
  { m: 12, name: 'Arcade Base Camp December', pts: 1, alt: ['Arcade Base Camp December 2026'] },
  { m: 12, name: 'Arcade Adventure: December 2026', pts: 1, alt: ['Arcade Adventure: App Deployment'] },
  { m: 12, name: 'Arcade Voyage: December 2026', pts: 1, alt: ['Arcade Voyage: Serverless Functions and Smart APIs'] },
  { m: 12, name: 'Arcade Trail: December 2026', pts: 1, alt: ['Arcade Trail: Speech AI and GKE Autopilot'] },
  { m: 12, name: "'Tis the Season", pts: 1, alt: ["Arcade Special: 'Tis the Season"] },
  { m: 12, name: 'Arcade Simulator: Cloud Network Engineer', pts: 1 },
]

// Judul badge di profil bisa beda spasi/tanda baca dengan halaman resmi (mis. "Work- Life"),
// jadi cocokkan pakai kunci yang sudah dibuang non-alfanumeriknya.
const key = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, '')
// Nama + semua aliasnya menunjuk ke entri yang sama.
const keysOf = (g) => [g.name, ...(g.alt || [])].map(key)
const PTS_BY_KEY = new Map(PAST_GAMES.flatMap((g) => keysOf(g).map((k) => [k, g.pts])))

// Set semua kunci (nama + alias) game terdahulu. Dipakai gameRules.isGame() supaya game yang
// sudah "Game over!" tetap terbaca game walau judulnya tidak memuat kata "Arcade" (mis. game
// spesial Agustus "Spans and Plans"). Tanpa ini, begitu bulan berganti, badge itu jatuh ke
// "skill"/unknown dan poinnya hilang diam-diam.
export const PAST_GAME_KEYS = new Set(PTS_BY_KEY.keys())

// true jika peserta punya badge ini. earnedKeys = Set judul badge yang sudah dinormalkan.
export const pastGameEarned = (g, earnedKeys) => keysOf(g).some((k) => earnedKeys.has(k))

// Poin resmi satu game badge: game spesial lama bisa 2-3, sisanya (termasuk semua game
// bulan berjalan) 1. Dipakai untuk menjumlahkan base poin Season.
export const gamePoints = (title) => PTS_BY_KEY.get(key(title)) ?? 1

// Art badge di /public/img/past/{slug}.webp, nama file diturunkan dari nama game (bukan field
// terpisah) supaya tidak bisa meleset. Dijaga test "setiap game punya art badge".
export const pastGameImg = (name) => `/img/past/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.webp`
