import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const DEV_LEADERBOARD_MEMBERS = [
  {
    id: 'demo-1',
    guild: 'UMUM',
    name: 'Peserta Demo 1',
    profile_url: 'https://www.cloudskillsboost.google/public_profiles/00000000-0000-0000-0000-000000000001',
    games: 74,
    skills: 79,
    total: 164,
    tier_idx: 3,
    last_earned: '2026-11-28T10:00:00.000Z',
    avatar: null,
    last_synced: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    guild: 'UMUM',
    name: 'Peserta Demo 2',
    profile_url: 'https://www.cloudskillsboost.google/public_profiles/00000000-0000-0000-0000-000000000002',
    games: 70,
    skills: 81,
    total: 162,
    tier_idx: 3,
    last_earned: '2026-11-27T10:00:00.000Z',
    avatar: null,
    last_synced: new Date().toISOString(),
  },
  {
    id: 'demo-3',
    guild: 'D4J-QEH',
    name: 'Peserta Demo 3',
    profile_url: 'https://www.cloudskillsboost.google/public_profiles/00000000-0000-0000-0000-000000000003',
    games: 55,
    skills: 83,
    total: 144,
    tier_idx: 3,
    last_earned: '2026-11-25T10:00:00.000Z',
    avatar: null,
    last_synced: new Date().toISOString(),
  },
  {
    id: 'demo-4',
    guild: 'UMUM',
    name: 'Peserta Demo 4',
    profile_url: 'https://www.cloudskillsboost.google/public_profiles/00000000-0000-0000-0000-000000000004',
    games: 68,
    skills: 71,
    total: 143,
    tier_idx: 3,
    last_earned: '2026-11-10T10:00:00.000Z',
    avatar: null,
    last_synced: new Date().toISOString(),
  },
  {
    id: 'demo-5',
    guild: 'D4J-QEH',
    name: 'Peserta Demo 5',
    profile_url: 'https://www.cloudskillsboost.google/public_profiles/00000000-0000-0000-0000-000000000005',
    games: 58,
    skills: 77,
    total: 142,
    tier_idx: 3,
    last_earned: '2026-11-05T10:00:00.000Z',
    avatar: null,
    last_synced: new Date().toISOString(),
  },
]

function devApiMock(): Plugin {
  return {
    name: 'dev-api-mock',
    configureServer(server) {
      server.middlewares.use('/api/leaderboard', (req, res, next) => {
        if (process.env.TURSO_DATABASE_URL || req.method !== 'GET') return next()
        res.statusCode = 200
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ members: DEV_LEADERBOARD_MEMBERS }))
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), devApiMock()],
  // WAJIB '/', jangan dikembalikan ke './'. Sejak scripts/prerender.mjs menulis halaman ke
  // subdirektori (dist/catalog/index.html dan seterusnya), path aset relatif akan diminta dari
  // /catalog/assets/... yang tidak ada, dan halamannya blank untuk siapa pun yang membuka link
  // langsung. Sisa aplikasi juga sudah memakai path absolut (/manifest.webmanifest,
  // /PressStart2P.woff2, dan seluruh isi public/sw.js), jadi ini sekalian menyeragamkan.
  base: '/',
  // Tanggal build disuntik saat compile, JANGAN ditulis tangan di komponen: tanggal yang
  // diketik manual pasti basi dan justru berbohong soal kapan situs terakhir diperbarui.
  // Nilainya ISO supaya bisa dipakai atribut <time dateTime>, formatnya diurus di UI.
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/react-router/') || id.includes('/react-router-dom/')) {
              return 'vendor-react'
            }
            if (id.includes('/framer-motion/') || id.includes('/motion-dom/') || id.includes('/motion-utils/')) {
              return 'vendor-motion'
            }
          }
        },
      },
    },
  },
})
