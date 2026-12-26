import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SEO_ROUTES, SITE_URL, canonicalFor, INFO_FAQ, FAQ_SCHEMA, HOWTO_SCHEMA, CATALOG_SCHEMA, PRIZES_SCHEMA, breadcrumbSchemaFor } from './seoRoutes.js'

// App.tsx dibaca sebagai TEKS, bukan diimpor: file itu TSX dan `node --test` tidak bisa
// mem-parse-nya. Rute "*" dilewati karena itu penangkap 404, bukan halaman.
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')
const appRoutes = [...app.matchAll(/<Route\s+path="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((p) => p !== '*')
  .map((p) => '/' + p.replace(/^\//, ''))

const seoPaths = SEO_ROUTES.map((r) => r.path)

// Ini penjagaan terpentingnya: halaman baru yang lupa didaftarkan akan mewarisi metadata
// halaman depan, termasuk canonical-nya, dan itu MEMBERI TAHU Google bahwa halaman itu
// duplikat halaman depan. Akibatnya halaman baru justru dikeluarkan dari indeks.
test('setiap rute di App.jsx punya metadata SEO sendiri', () => {
  assert.ok(appRoutes.length >= 7, `cuma ${appRoutes.length} rute terbaca, regex-nya mungkin rusak`)
  for (const r of appRoutes) {
    assert.ok(seoPaths.includes(r), `rute ${r} ada di App.jsx tapi belum punya entri di lib/seoRoutes.js`)
  }
})

test('tidak ada metadata untuk rute yang sudah tidak ada', () => {
  const boleh = new Set(['/', ...appRoutes])
  for (const p of seoPaths) {
    assert.ok(boleh.has(p), `seoRoutes memuat ${p} yang bukan rute aplikasi lagi`)
  }
})

test('path unik dan selalu diawali garis miring', () => {
  assert.equal(new Set(seoPaths).size, seoPaths.length, 'ada path duplikat')
  for (const p of seoPaths) assert.match(p, /^\//, `path tidak diawali garis miring: ${p}`)
})

// Judul dan deskripsi yang sama persis di banyak URL adalah separuh dari masalah duplikat
// yang mau diperbaiki prerender. Kalau ini gagal, prerender-nya jadi sia-sia.
test('judul dan deskripsi unik di tiap rute', () => {
  const judul = SEO_ROUTES.map((r) => r.title)
  const desk = SEO_ROUTES.map((r) => r.description)
  assert.equal(new Set(judul).size, judul.length, 'ada judul yang dipakai dua rute')
  assert.equal(new Set(desk).size, desk.length, 'ada deskripsi yang dipakai dua rute')
})

test('deskripsi berada di panjang yang tidak dipotong hasil pencarian', () => {
  for (const r of SEO_ROUTES) {
    assert.ok(r.description.length >= 70, `deskripsi ${r.path} terlalu pendek (${r.description.length})`)
    assert.ok(r.description.length <= 200, `deskripsi ${r.path} terlalu panjang (${r.description.length})`)
    assert.ok(r.title.length <= 90, `judul ${r.path} terlalu panjang (${r.title.length})`)
  }
})

test('metadata bebas karakter yang merusak atribut HTML', () => {
  // Nilainya ditulis ke dalam content="..." saat prerender, jadi tanda kutip ganda akan
  // memutus atributnya. Em dash ikut dijaga karena konvensi repo melarangnya.
  for (const r of SEO_ROUTES) {
    for (const [nama, v] of [['judul', r.title], ['deskripsi', r.description]]) {
      assert.doesNotMatch(v, /"/, `${nama} ${r.path} memuat tanda kutip ganda`)
      assert.doesNotMatch(v, /—/, `${nama} ${r.path} memuat em dash`)
      assert.doesNotMatch(v, /[<>]/, `${nama} ${r.path} memuat kurung siku`)
    }
  }
})

test('canonicalFor menghasilkan URL absolut tanpa garis miring ganda', () => {
  assert.equal(canonicalFor('/'), `${SITE_URL}/`)
  assert.equal(canonicalFor('/catalog'), `${SITE_URL}/catalog`)
  for (const r of SEO_ROUTES) {
    const u = canonicalFor(r.path)
    assert.match(u, /^https:\/\//, `canonical tidak absolut: ${u}`)
    assert.doesNotMatch(u.slice(8), /\/\//, `ada garis miring ganda: ${u}`)
  }
})

test('INFO_FAQ terisi dan bebas karakter terlarang', () => {
  assert.ok(INFO_FAQ.length >= 5, 'FAQ harus memiliki minimal 5 item')
  for (const item of INFO_FAQ) {
    assert.ok(item.q && typeof item.q === 'string', 'pertanyaan FAQ tidak boleh kosong')
    assert.ok(item.a && typeof item.a === 'string', 'jawaban FAQ tidak boleh kosong')
    assert.doesNotMatch(item.q, /—/, `pertanyaan "${item.q}" memuat em dash`)
    assert.doesNotMatch(item.a, /—/, `jawaban "${item.q}" memuat em dash`)
  }
})

test('FAQ_SCHEMA terstruktur valid untuk FAQPage schema.org', () => {
  assert.equal(FAQ_SCHEMA['@context'], 'https://schema.org')
  assert.equal(FAQ_SCHEMA['@type'], 'FAQPage')
  assert.equal(FAQ_SCHEMA.mainEntity.length, INFO_FAQ.length)
  for (const entity of FAQ_SCHEMA.mainEntity) {
    assert.equal(entity['@type'], 'Question')
    assert.ok(entity.name)
    assert.equal(entity.acceptedAnswer['@type'], 'Answer')
    assert.ok(entity.acceptedAnswer.text)
  }
  const infoRoute = SEO_ROUTES.find((r) => r.path === '/info')
  assert.ok(infoRoute.schema.includes(FAQ_SCHEMA), 'rute /info harus memuat FAQ_SCHEMA')
})

test('HOWTO_SCHEMA terstruktur valid untuk HowTo schema.org', () => {
  assert.equal(HOWTO_SCHEMA['@context'], 'https://schema.org')
  assert.equal(HOWTO_SCHEMA['@type'], 'HowTo')
  assert.equal(HOWTO_SCHEMA.step.length, 3)
  for (const step of HOWTO_SCHEMA.step) {
    assert.equal(step['@type'], 'HowToStep')
    assert.ok(step.name)
    assert.ok(step.text)
  }
  const infoRoute = SEO_ROUTES.find((r) => r.path === '/info')
  assert.ok(infoRoute.schema.includes(HOWTO_SCHEMA), 'rute /info harus memuat HOWTO_SCHEMA')
})

test('CATALOG_SCHEMA terstruktur valid untuk ItemList schema.org', () => {
  assert.equal(CATALOG_SCHEMA['@context'], 'https://schema.org')
  assert.equal(CATALOG_SCHEMA['@type'], 'ItemList')
  assert.ok(CATALOG_SCHEMA.itemListElement.length > 0)
  for (const item of CATALOG_SCHEMA.itemListElement) {
    assert.equal(item['@type'], 'ListItem')
    assert.ok(item.name)
    assert.match(item.url, /^https:\/\/www\.(cloudskillsboost\.google\/games|skills\.google\/course_templates)\//)
  }
  const catalogRoute = SEO_ROUTES.find((r) => r.path === '/catalog')
  assert.equal(catalogRoute.schema, CATALOG_SCHEMA, 'rute /catalog harus memuat CATALOG_SCHEMA')
})

test('PRIZES_SCHEMA terstruktur valid untuk ItemList schema.org', () => {
  assert.equal(PRIZES_SCHEMA['@context'], 'https://schema.org')
  assert.equal(PRIZES_SCHEMA['@type'], 'ItemList')
  assert.equal(PRIZES_SCHEMA.itemListElement.length, 4)
  for (const item of PRIZES_SCHEMA.itemListElement) {
    assert.equal(item['@type'], 'ListItem')
    assert.ok(item.name)
    assert.ok(item.description)
  }
  const prizesRoute = SEO_ROUTES.find((r) => r.path === '/prizes')
  assert.equal(prizesRoute.schema, PRIZES_SCHEMA, 'rute /prizes harus memuat PRIZES_SCHEMA')
})

test('subrute memiliki breadcrumb label dan menghasilkan schema BreadcrumbList valid', () => {
  assert.equal(breadcrumbSchemaFor('/', undefined), null)
  for (const r of SEO_ROUTES) {
    if (r.path === '/') continue
    assert.ok(r.breadcrumb, `rute ${r.path} harus memiliki label breadcrumb`)
    assert.doesNotMatch(r.breadcrumb, /—/, `breadcrumb ${r.path} memuat em dash`)
    const schema = breadcrumbSchemaFor(r.path, r.breadcrumb)
    assert.ok(schema)
    assert.equal(schema['@context'], 'https://schema.org')
    assert.equal(schema['@type'], 'BreadcrumbList')
    assert.equal(schema.itemListElement.length, 2)
    assert.equal(schema.itemListElement[0].item, `${SITE_URL}/`)
    assert.equal(schema.itemListElement[1].item, canonicalFor(r.path))
    assert.equal(schema.itemListElement[1].name, r.breadcrumb)
  }
})

test('index.html memiliki robots tag, og:locale, og:image:alt, llms.txt link, dan noscript fallback', () => {
  const indexHtml = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  assert.match(indexHtml, /<meta name="robots" content="[^"]*max-image-preview:large[^"]*" \/>/)
  assert.match(indexHtml, /<meta property="og:locale" content="id_ID" \/>/)
  assert.match(indexHtml, /<meta property="og:image:alt" content="[^"]+" \/>/)
  assert.match(indexHtml, /<link rel="help" type="text\/markdown" href="\/llms\.txt" \/>/)
  assert.match(indexHtml, /"sameAs":/)
  assert.match(indexHtml, /<noscript>[\s\S]*?<\/noscript>/)
  assert.match(indexHtml, /<noscript>[\s\S]*?<a href="\/catalog"[\s\S]*?<\/noscript>/)
})

test('setiap halaman di src/pages memiliki tag h1 untuk aksesibilitas dan Bing SEO', () => {
  const pages = [...app.matchAll(/import\('\.\/pages\/([^']+)'\)|import\s+\w+\s+from\s+'\.\/pages\/([^']+)'/g)]
    .map((m) => m[1] || m[2])
  assert.ok(pages.length >= 8, `hanya ${pages.length} halaman terbaca di App.tsx`)
  for (const name of pages) {
    const src = readFileSync(new URL(`../src/pages/${name}.tsx`, import.meta.url), 'utf8')
    assert.match(src, /<h1[\s>]/, `halaman src/pages/${name}.tsx belum memiliki tag <h1>`)
  }
})
