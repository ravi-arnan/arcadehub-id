import { test } from 'node:test'
import assert from 'node:assert/strict'
import { classifyBadge, COUNT_UNKNOWN_BADGES } from './scoring.js'

// Judul di tes ini sengaja diambil dari katalog sungguhan, bukan karangan, supaya tes ikut
// gagal kalau suatu saat entri itu hilang dari katalog.
const A_SKILL = 'Monitoring in Google Cloud'                        // SKILL_CATALOG id 747
const A_SKILL_ALIAS = 'Get Started with Sensitive Data Protection'  // alias lama id 750
const A_COMPLETION = 'AI Boost Bites: Create Your Own Retro Arcade Game' // course biasa
const A_GAME = 'Pitch Perfect'                                       // Arcade Special Sep 2026

test('sakelar aturan: default mengikuti silabus resmi, badge asing tidak berpoin', () => {
  assert.equal(COUNT_UNKNOWN_BADGES, false)
})

test('classifyBadge: skill badge resmi terbaca skill dan berpoin', () => {
  const c = classifyBadge(A_SKILL)
  assert.equal(c.kind, 'skill')
  assert.equal(c.counts, true)
})

test('classifyBadge: nama lama skill badge tetap terbaca skill', () => {
  // Google mengganti nama badge tanpa mengganti course id, dan profil peserta menyimpan
  // judul saat di-earn. Kalau alias tidak dipakai, orang kehilangan poin karena rename.
  assert.equal(classifyBadge(A_SKILL_ALIAS).kind, 'skill')
})

test('classifyBadge: completion badge jatuh ke unknown dan TIDAK berpoin', () => {
  // Judul ini juga memuat kata "Arcade Game": pernah salah terhitung 1 poin game.
  const c = classifyBadge(A_COMPLETION)
  assert.equal(c.kind, 'unknown')
  assert.equal(c.counts, false)
})

test('classifyBadge: game menang atas kategori lain walau judulnya tidak memuat "Arcade"', () => {
  const c = classifyBadge(A_GAME)
  assert.equal(c.kind, 'game')
  assert.equal(c.counts, true)
})

test('classifyBadge: badge di luar katalog terbaca unknown', () => {
  assert.equal(classifyBadge('Badge Yang Belum Pernah Ada Di Katalog Mana Pun').kind, 'unknown')
})

// Dua judul ini benar-benar ada di profil peserta (dipanen dari 79 profil publik, Sep 2026) dan
// keduanya LOLOS dari deteksi sebelum diperbaiki: tidak memuat kata "Arcade", dan "Cloud Canvas"
// tidak punya entri di PAST_GAMES. Akibatnya badge game kehitung 0 poin dan jumlah game peserta
// lebih kecil dari yang terlihat di profilnya.
test('classifyBadge: game seri "Work Meets Play" tanpa kata "Arcade" tetap terbaca game', () => {
  const c = classifyBadge('Work Meets Play: Cloud Canvas')
  assert.equal(c.kind, 'game')
  assert.equal(c.counts, true)
})

test('classifyBadge: "Work Life Refresh" (Januari) terbaca game walau tanpa awalan Arcade', () => {
  const c = classifyBadge('Work Life Refresh')
  assert.equal(c.kind, 'game')
  assert.equal(c.counts, true)
})

// Game spesial Juni 2026. Profil peserta menulis "Logic Log", sedangkan arsip resmi Juni cuma
// menulis label generik, jadi judul ini tidak pernah masuk PAST_GAMES. Dibandingkan dengan
// ArcadeCalc (levelBadge, 1 poin) di 20 profil: ini satu-satunya game yang belum kita hitung.
test('classifyBadge: "Logic Log" (Juni) terbaca game', () => {
  const c = classifyBadge('Logic Log')
  assert.equal(c.kind, 'game')
  assert.equal(c.counts, true)
})

// DIKONFIRMASI Google Skills Support lewat arcade-facilitator@google.com (20 Sep 2026): tiga
// course "Google Cloud Database Migrations" bukan Skill Badge, peserta dapat Course Completion
// Badge. Sempat dihitung 0,5 poin selama beberapa jam, lalu dicabut. Tes ini menjaga supaya
// tidak ada yang menambahkannya lagi ke SKILL_CATALOG hanya karena ArcadeCalc menghitungnya.
test('"Google Cloud Database Migrations" BUKAN badge keahlian (course completion badge)', () => {
  const titles = [
    'Google Cloud Database Migrations: Strategy',
    'Google Cloud Database Migrations: Homogeneous',
    'Google Cloud Database Migrations: Heterogeneous',
  ]
  for (const t of titles) {
    const c = classifyBadge(t)
    assert.equal(c.kind, 'unknown', t)
    assert.equal(c.counts, false, t)
  }
})

test('classifyBadge: judul kosong, null, atau undefined tidak melempar', () => {
  assert.equal(classifyBadge('').kind, 'unknown')
  assert.equal(classifyBadge(null).kind, 'unknown')
  assert.equal(classifyBadge(undefined).counts, false)
})

test('classifyBadge: beda tanda baca dan kapitalisasi tetap cocok', () => {
  assert.equal(classifyBadge('monitoring in google cloud').kind, 'skill')
  assert.equal(classifyBadge('Monitoring in  Google Cloud!').kind, 'skill')
})

// Nama lama yang benar-benar muncul di laporan progress resmi Google, dipanen 5 Agu 2026 dari
// format "Nama Lama (Nama Baru)". Semuanya WAJIB terbaca skill, bukan unknown.
//
// Taruhannya naik sejak aturan poin diperketat: sebelumnya alias yang hilang cuma membuat kartu
// katalog tidak tercentang, badge-nya tetap menambah poin. Sekarang badge itu jatuh ke unknown
// dan TIDAK berpoin sama sekali, jadi peserta kehilangan poin gara-gara katalog kita telat.
const NAMA_LAMA_DI_LAPORAN_RESMI = [
  'Build a Data Mesh with Dataplex',
  'Cloud Run Functions: 3 Ways',
  'Get Started with Cloud Storage',
  'Cloud Speech API: 3 Ways',
  'Get Started with API Gateway',
  'Secure BigLake Data',
  // Google menghapus kata "Enterprise" pada judul live 1586 & 1682 (9 Des 2026);
  // versi lama dan baru sama-sama wajib berpoin.
  'Create Your First Gemini Application',
  'Create Your First Gemini Enterprise Application',
  'Orchestrate Multi-agent Workflows with Gemini',
  'Orchestrate Multi-agent Workflows with Gemini Enterprise',
  'Orchestrate Multi-agent Workflows',
]
test('nama lama badge di laporan resmi Google tetap berpoin', () => {
  for (const nama of NAMA_LAMA_DI_LAPORAN_RESMI) {
    const c = classifyBadge(nama)
    assert.equal(c.kind, 'skill', `"${nama}" terbaca ${c.kind}, alias-nya hilang dari SKILL_ALIASES`)
    assert.equal(c.counts, true, `"${nama}" tidak berpoin`)
  }
})
