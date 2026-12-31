import { gamePoints } from './pastGames.js'
import { isGame, categorize } from './gameRules.js'
import { classifyBadge } from './scoring.js'
import { DEADLINE, ARCADE_END } from './points.js'

export { categorize }

// Parse a public Google Cloud Skills Boost profile (skills.google / cloudskillsboost.google)
// and estimate Arcade Facilitator points. Best-effort: badge classification uses
// name heuristics because Google exposes no official API.

// Total poin Arcade = sepanjang Season 2026 (badge di luar ini diabaikan).
// PROGRAM_END disamakan ke ARCADE_END (25 Des 2026, 23:59 IST / 26 Des 2026, 01:29 WIB)
// supaya badge pasca-penutupan tidak ikut masuk total poin Season 2026. Karena tanggal badge
// di-parse sebagai 00:00:00 GMT-0700, badge "Dec 25, 2026" tetap masuk dan "Dec 26, 2026" ke atas ditolak.
export const PROGRAM_START = new Date('2026-01-01T00:00:00+07:00')
export const PROGRAM_END = ARCADE_END

// Milestone fasilitator HANYA menghitung badge yang di-earn dalam periode program
// fasilitator (dibuka 13 Jul 2026). Badge sebelum ini tidak mengisi milestone.
export const FACIL_START = new Date('2026-07-13T00:00:00+07:00')
// AKHIR periode milestone = DEADLINE program, bukan tanggal literal. Ini pernah meleset:
// saat DEADLINE diperpanjang 14 -> 29 Sep 2026 (commit 126abc5), baris ini tertinggal di
// 14 Sep, sehingga game/badge yang di-earn 15-29 Sep tidak mengisi milestone dan progres
// peserta terlihat mandek di angka lama padahal badge barunya terdeteksi. Ambil dari
// lib/points.js supaya dua angka ini tidak bisa berpisah lagi.
export const FACIL_END = DEADLINE

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ').trim()
}

// Host yang boleh dipakai sebagai sumber foto profil.
//
// Ini BUKAN kerapian, ini batas kepercayaan. HTML profil itu konten pihak ketiga, dan URL
// apa pun yang diambil dari sana akan kita simpan ke database lalu render sebagai <img>
// di halaman kita. Tanpa allowlist, siapa pun yang bisa mempengaruhi isi halaman profil
// bisa membuat browser peserta lain menembak host pilihannya. Cocokkan juga dengan
// img-src di CSP vercel.json; menambah host di sini tanpa menambahnya di sana cuma
// menghasilkan gambar yang diblokir diam-diam.
const AVATAR_HOSTS = new Set(['lh3.googleusercontent.com', 'cdn.qwiklabs.com'])

function pickAvatar(html) {
  const m = html.match(/<ql-avatar[^>]*\ssrc=['"]([^'"]+)['"]/i)
  if (!m) return null
  let u
  try { u = new URL(decodeEntities(m[1])) } catch { return null }
  if (u.protocol !== 'https:' || !AVATAR_HOSTS.has(u.hostname)) return null
  return u.toString()
}

export function parseProfile(html) {
  const nameM = html.match(/<h1[^>]*class="[^"]*ql-display-small[^"]*"[^>]*>([^<]+)<\/h1>/) ||
    html.match(/<h1[^>]*>([^<]+)<\/h1>/)
  const name = nameM ? decodeEntities(nameM[1]) : null

  const badges = []
  // badge = title span followed by "Earned <date>" body span.
  // Note: single-digit days render with two spaces ("Jul  7"), so allow \s+ and collapse.
  const re = /ql-title-medium[^>]*>\s*([^<]+?)\s*<\/span>\s*<span[^>]*ql-body-medium[^>]*>\s*Earned\s+([A-Za-z]+\s+\d{1,2},\s*\d{4})/g
  let m
  while ((m = re.exec(html))) {
    const title = decodeEntities(m[1])
    const raw = m[2].replace(/\s+/g, ' ').trim()
    const earned = new Date(raw + ' 00:00:00 GMT-0700') // parse as Pacific-time day (Skills Boost display TZ); OK for 2026 window boundaries
    badges.push({ title, earned: isNaN(earned) ? null : earned, raw })
  }
  return { name, badges, avatar: pickAvatar(html) }
}

const inRange = (b, s, e) => b.earned && b.earned >= s && b.earned <= e

// Season = semua badge 2026 (untuk total poin). Facil = subset periode fasilitator (untuk milestone).
export function computePoints(badges) {
  const season = badges.filter((b) => inRange(b, PROGRAM_START, PROGRAM_END))
  const facil = badges.filter((b) => inRange(b, FACIL_START, FACIL_END))

  // Badge keahlian sekarang HARUS ada di SKILL_CATALOG, tidak lagi "apa pun yang bukan game".
  // Aturannya dipusatkan di lib/scoring.js, termasuk sakelar untuk membalik keputusan ini.
  const isSkill = (b) => { const c = classifyBadge(b.title); return c.kind === 'skill' && c.counts }
  const isBuildathon = (b) => /build-?a-?thon.*deploy/i.test(b.title || '')
  const isUnknown = (b) => !isBuildathon(b) && classifyBadge(b.title).kind === 'unknown'

  const sGames = season.filter((b) => isGame(b.title))
  const sSkills = season.filter(isSkill)
  const fGames = facil.filter((b) => isGame(b.title))
  const fSkills = facil.filter(isSkill)
  // Badge di dalam periode yang tidak berpoin: completion badge, atau skill badge baru yang
  // belum masuk katalog. Dihitung dan dikirim ke frontend supaya bisa ditampilkan, bukan
  // hilang diam-diam. Ini satu-satunya cara peserta tahu kenapa angkanya lebih kecil dari
  // jumlah badge yang mereka lihat di profil.
  const sUnknown = season.filter(isUnknown)
  const sBuildathon = season.filter(isBuildathon)

    // Tanggal badge BERPOIN terakhir, dipakai leaderboard sebagai pemutus urutan saat poin
    // sama: yang lebih dulu sampai di angka itu ditaruh lebih atas.
    //
    // Kenapa max, bukan min: badge terakhir itulah yang membawa peserta ke total sekarang,
    // jadi tanggalnya persis momen ia mencapai poinnya. Badge yang tidak berpoin sengaja
    // tidak ikut, kalau ikut, mengambil satu completion badge hari ini akan melempar
    // peserta ke urutan bawah tanpa poinnya berubah sedikit pun.
    //
    // Hanya game dan pasangan skill badge (2 skill = 1 poin) yang dihitung.
    // Skill badge ganjil yang belum berpasangan tidak menambah poin, sehingga tidak boleh
    // memajukan lastEarned dan merugikan posisi tie-break peserta.
    //
    // Ketelitiannya HARI, bukan jam: profil Skills Boost cuma menampilkan tanggal.
    const sortedSkills = sSkills.filter((b) => b.earned).sort((a, b) => a.earned.getTime() - b.earned.getTime())
    const pairedSkills = sortedSkills.slice(0, sortedSkills.length - (sortedSkills.length % 2))
    const scoringBadges = [...sGames.filter((b) => b.earned), ...pairedSkills]
    const lastEarned = scoringBadges.reduce((max, b) => (!max || b.earned > max ? b.earned : max), null)
    return {
      seasonGames: sGames.length,
      // Base poin pakai bobot, bukan jumlah: game spesial Jan-Jun bernilai 2-3 poin.
      seasonGamePoints: sGames.reduce((n, b) => n + gamePoints(b.title), 0),
      seasonSkills: sSkills.length,
      facilGames: fGames.length,
      facilSkills: fSkills.length,
      seasonUnknown: sUnknown.length,
      gameList: sGames.map((b) => b.title),
      skillList: sSkills.map((b) => b.title),
      unknownList: sUnknown.map((b) => b.title),
      seasonBadges: season.map((b) => ({
        title: b.title,
        earned: b.earned ? b.earned.toISOString() : null,
        cat: categorize(b.title),
        // Dipakai UI untuk meredupkan badge yang tidak menambah poin.
        counts: isBuildathon(b) ? true : classifyBadge(b.title).counts,
      })),
      hasBuildathon: sBuildathon.length > 0,
      buildathonBadge: sBuildathon[0] ? { title: sBuildathon[0].title, earned: sBuildathon[0].earned ? sBuildathon[0].earned.toISOString() : null } : null,
      totalBadges: badges.length,
      inWindowBadges: season.length,
      lastEarned,
    }
}

export function summarize(html) {
  const { name, badges, avatar } = parseProfile(html)
  return { name, avatar, ...computePoints(badges) }
}
