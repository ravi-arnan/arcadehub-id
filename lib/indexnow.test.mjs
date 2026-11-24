import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getIndexNowKey, getIndexNowPayload, submitIndexNow } from '../scripts/indexnow.mjs'
import { SEO_ROUTES } from './seoRoutes.js'

test('getIndexNowKey menemukan file kunci hex 32 karakter yang valid di public/', () => {
  const { key, fileName } = getIndexNowKey()
  assert.match(key, /^[0-9a-f]{32}$/, 'kunci IndexNow harus berupa 32 karakter hex')
  assert.equal(fileName, `${key}.txt`, 'nama file harus <key>.txt')
})

test('getIndexNowPayload menghasilkan struktur JSON sesuai spesifikasi IndexNow', () => {
  const payload = getIndexNowPayload()
  assert.equal(payload.host, 'arcadehub.web.id')
  assert.match(payload.key, /^[0-9a-f]{32}$/)
  assert.equal(payload.keyLocation, `https://arcadehub.web.id/${payload.key}.txt`)
  assert.ok(Array.isArray(payload.urlList))
  assert.equal(payload.urlList.length, SEO_ROUTES.length)
  for (const u of payload.urlList) {
    assert.match(u, /^https:\/\/arcadehub\.web\.id\//)
  }
})

test('submitIndexNow dengan dryRun berhasil tanpa melakukan network call', async () => {
  const res = await submitIndexNow({ dryRun: true })
  assert.equal(res.ok, true)
  assert.equal(res.status, 200)
  assert.ok(res.payload)
})

test('submitIndexNow menangani respon HTTP 200/202 sukses dari mock fetch', async () => {
  let calledUrl = ''
  let calledBody = null

  const mockFetch = async (url, init) => {
    calledUrl = url
    calledBody = JSON.parse(init.body)
    return {
      status: 200,
      text: async () => 'OK',
    }
  }

  const res = await submitIndexNow({ fetchFn: mockFetch })
  assert.equal(res.ok, true)
  assert.equal(res.status, 200)
  assert.equal(calledUrl, 'https://api.indexnow.org/indexnow')
  assert.equal(calledBody.host, 'arcadehub.web.id')
})

test('submitIndexNow menangani status error HTTP dari mock fetch tanpa crash', async () => {
  const mockFetch = async () => ({
    status: 422,
    text: async () => 'Unprocessable Entity',
  })

  const res = await submitIndexNow({ fetchFn: mockFetch })
  assert.equal(res.ok, false)
  assert.equal(res.status, 422)
  assert.match(res.error, /Unprocessable Entity/)
})
