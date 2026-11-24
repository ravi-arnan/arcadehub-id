// Pengiriman sinyal IndexNow ke mesin pencari (Bing, Yahoo, Naver, Seznam, Yandex).
// Protokol ini memberi tahu mesin pencari secara instan saat URL baru dibuat atau diperbarui,
// tanpa harus menunggu bot merayapi sitemap secara pasif.
//
// Menemukan file kunci hex di public/ secara otomatis dan menyusun payload sesuai spesifikasi
// IndexNow (https://www.indexnow.org/documentation).
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEO_ROUTES, SITE_URL, canonicalFor } from '../lib/seoRoutes.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')

export function getIndexNowKey() {
  const files = readdirSync(publicDir).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f))
  if (files.length === 0) {
    throw new Error('indexnow: file kunci [0-9a-f]{32}.txt tidak ditemukan di public/')
  }
  const fileName = files[0]
  const key = readFileSync(join(publicDir, fileName), 'utf8').trim()
  const expectedKey = fileName.replace(/\.txt$/, '')
  if (key !== expectedKey) {
    throw new Error(`indexnow: isi file ${fileName} (${key}) tidak sesuai dengan nama file (${expectedKey})`)
  }
  return { key, fileName }
}

export function getIndexNowPayload() {
  const { key, fileName } = getIndexNowKey()
  const host = new URL(SITE_URL).host
  const urlList = SEO_ROUTES.map((r) => canonicalFor(r.path))
  return {
    host,
    key,
    keyLocation: `${SITE_URL}/${fileName}`,
    urlList,
  }
}

export async function submitIndexNow(options = {}) {
  const { dryRun = false, fetchFn = globalThis.fetch } = options
  const payload = getIndexNowPayload()

  console.log(`indexnow: menyiapkan ${payload.urlList.length} URL untuk host ${payload.host}...`)
  if (dryRun) {
    console.log('indexnow: mode dry-run aktif, payload tidak dikirim ke endpoint luar')
    return { ok: true, status: 200, payload }
  }

  const res = await fetchFn('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })

  // IndexNow mengembalikan HTTP 200 (OK) atau HTTP 202 (Accepted) jika sukses
  if (res.status === 200 || res.status === 202) {
    console.log(`indexnow: sinyal URL berhasil diterima (HTTP ${res.status})`)
    return { ok: true, status: res.status, payload }
  }

  const responseText = await res.text().catch(() => '')
  console.error(`indexnow: respon tidak terduga (HTTP ${res.status}): ${responseText}`)
  return { ok: false, status: res.status, error: responseText, payload }
}

// Jalankan langsung jika dipanggil dari CLI
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const isDryRun = process.argv.includes('--dry-run')
  submitIndexNow({ dryRun: isDryRun })
    .then((result) => {
      if (!result.ok) process.exit(1)
    })
    .catch((err) => {
      console.error('indexnow: gagal:', err.message)
      process.exit(1)
    })
}
