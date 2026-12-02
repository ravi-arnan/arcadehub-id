// Game Arcade bulan berjalan. Ditaruh di lib/ (bukan src/) karena BUKAN cuma data tampilan:
// `lib/parseProfile.js` memakainya untuk memutuskan sebuah badge itu game atau badge keahlian,
// dan file itu jalan di serverless `api/*` yang tidak boleh mengimpor apa pun dari src/.
// `src/catalog.js` me-re-export dari sini supaya sisi UI tetap mengimpor dari satu tempat.
//
// Access code + game id (skills.google/games/{game}) berubah TIAP BULAN.
// Sumber: go.cloudskillsboost.google/arcade. Update bulanan.
//
// `re` HARUS memuat penanda khas bulan ini (nama tema atau bulannya), bukan cuma kata generik
// seperti /base ?camp/ atau /voyage/. Judul badge Agustus ("Arcade Base Camp August 2026",
// "Arcade Adventure: Data Vault") ikut tersimpan di profil peserta, jadi regex generik membuat
// game bulan lalu terbaca sebagai game bulan ini dan statusnya salah jadi "Selesai".
// `title` = judul resmi badge (dari <title> skills.google/games/{id}), dipakai test untuk
// membuktikan tiap regex cocok dengan judulnya sendiri dan tidak dengan game lain.
//
// Desember 2026 (dicek 2 Des 2026). November sudah dipindah ke PAST_GAMES (m: 11)
// karena bulan berganti, jadi daftar ini murni game bulan berjalan.
export const GAME_CATALOG = [
  { name: 'Arcade Base Camp', short: 'Base Camp', title: 'Arcade Base Camp December 2026', game: 7612, code: '1q-basecamp-3470', img: '/img/game-basecamp.webp', re: /base ?camp december/i },
  { name: 'Arcade Adventure', short: 'Adventure', title: 'Arcade Adventure: App Deployment', sub: 'App Deployment', game: 7609, code: '1q-deployment-2547', img: '/img/game-adventure.webp', re: /adventure.*app deployment/i },
  { name: 'Arcade Voyage', short: 'Voyage', title: 'Arcade Voyage: Serverless Functions and Smart APIs', sub: 'Serverless Functions and Smart APIs', game: 7610, code: '1q-functions-2502', img: '/img/game-voyage.webp', re: /voyage.*(serverless functions|smart apis)/i },
  { name: 'Arcade Trail', short: 'Trail', title: 'Arcade Trail: Speech AI and GKE Autopilot', sub: 'Speech AI and GKE Autopilot', game: 7611, code: '1q-autopilot-9102', img: '/img/game-trail.webp', re: /trail.*(speech ai|gke autopilot)/i },
  // Game spesial liburan Desember. Judul resminya "'Tis the Season" (tanpa awalan Arcade).
  { name: 'Arcade Special', short: 'Special', title: "'Tis the Season", sub: "'Tis the Season", game: 7614, code: '1q-holiday-4260', img: '/img/game-special.webp', re: /['’]?tis the season/i },
  { name: 'Arcade Simulator', short: 'Simulator', title: 'Arcade Simulator: Cloud Network Engineer', sub: 'Cloud Network Engineer', game: 7613, code: '1q-network-0192', img: '/img/game-new.webp', re: /simulator.*cloud network/i },
]
