import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calc, scoreProfile, tierForPoints, pointBreakdown, ARCADE_END, getCountdown } from './points.js'

test('calc: milestone resmi', () => {
  assert.equal(calc(6, 14, false).total, 20)
  assert.equal(calc(8, 28, false).total, 40)
  assert.equal(calc(10, 42, false).total, 60)
  assert.equal(calc(12, 56, false).total, 80)
})

test('scoreProfile: total = base(season) + bonus milestone(facil)', () => {
  let r = scoreProfile(10, 38, 0, 0) // semua badge pra-fasilitator
  assert.equal(r.base, 29) // 10 + floor(38/2)=19
  assert.equal(r.mbonus, 0)
  assert.equal(r.milestoneIdx, -1)
  assert.equal(r.total, 29)

  r = scoreProfile(10, 38, 8, 28) // facil mencapai M2
  assert.equal(r.milestoneIdx, 1)
  assert.equal(r.mbonus, 18)
  assert.equal(r.total, 47)
})

test('scoreProfile: skill ganjil pakai floor', () => {
  assert.equal(scoreProfile(0, 7, 0, 0).base, 3)
})

test('scoreProfile: akun baru 0 badge -> semua nol, tanpa error', () => {
  const r = scoreProfile(0, 0, 0, 0)
  assert.equal(r.base, 0)
  assert.equal(r.mbonus, 0)
  assert.equal(r.milestoneIdx, -1)
  assert.equal(r.total, 0)
})

test('tierForPoints: batas tier hadiah', () => {
  assert.equal(tierForPoints(49), -1)
  assert.equal(tierForPoints(50), 0)
  assert.equal(tierForPoints(94), 1)
  assert.equal(tierForPoints(120), 3)
})

test('pointBreakdown: jumlah bagiannya sama dengan total yang tampil', () => {
  // Kasus nyata Ravi 8 Agu 2026: 11 game, 29 skill badge, M2 -> total 43.
  const b = pointBreakdown({ base: 25, skills: 29, mbonus: 18 })
  assert.equal(b.gamePoints, 11)
  assert.equal(b.skillPoints, 14)
  assert.equal(b.skillLeftover, 1)
  assert.equal(b.mbonus, 18)
  assert.equal(b.total, 43)
  assert.equal(b.grandTotal, 43) // bonus AI Agent belum diklaim
})

test('pointBreakdown: game spesial bernilai >1 poin tetap terpisah dari poin skill', () => {
  // 8 game tapi 11 poin game (game Jan-Jun 2026 ada yang 2-3 poin), 28 skill badge.
  const b = pointBreakdown({ base: 25, skills: 28, mbonus: 18 })
  assert.equal(b.skillPoints, 14)
  assert.equal(b.gamePoints, 11)
  assert.equal(b.skillLeftover, 0)
})

test('pointBreakdown: bonus AI Agent dan Build-a-thon hanya masuk grandTotal, bukan total', () => {
  const b = pointBreakdown({ base: 25, skills: 29, mbonus: 18 }, true, 7)
  assert.equal(b.task, 10)
  assert.equal(b.buildathon, 7)
  assert.equal(b.total, 43)
  assert.equal(b.grandTotal, 60)

  const bDeployOnly = pointBreakdown({ base: 25, skills: 29, mbonus: 18 }, false, 6)
  assert.equal(bDeployOnly.buildathon, 6)
  assert.equal(bDeployOnly.total, 43)
  assert.equal(bDeployOnly.grandTotal, 49)

  assert.equal(pointBreakdown({}, false, 99).buildathon, 7)
  assert.equal(pointBreakdown({}, false, -5).buildathon, 0)
})

test('pointBreakdown: nol/kosong aman, tidak pernah negatif', () => {
  assert.deepEqual(pointBreakdown(), { gamePoints: 0, skillPoints: 0, skillLeftover: 0, mbonus: 0, task: 0, buildathon: 0, total: 0, grandTotal: 0 })
  assert.equal(pointBreakdown({ base: 0, skills: 5, mbonus: 0 }).gamePoints, 0)
})

test('ARCADE_END: 25 Des 2026 23:59 IST sama dengan 26 Des 2026 01:29 WIB', () => {
  assert.equal(ARCADE_END.getTime(), new Date('2026-12-26T01:29:00+07:00').getTime())
})

test('getCountdown: hitung sisa hari, jam, menit dan clamp saat lewat deadline', () => {
  const before = new Date('2026-12-20T21:10:00+08:00') // 20 Des 20:10 WIB -> sisa 5 hari 5 jam 19 menit
  assert.deepEqual(getCountdown(ARCADE_END, before), { closed: false, days: 5, hours: 5, minutes: 19 })

  assert.deepEqual(getCountdown(ARCADE_END, ARCADE_END), { closed: true, days: 0, hours: 0, minutes: 0 })
  assert.deepEqual(getCountdown(ARCADE_END, ARCADE_END.getTime() + 60000), { closed: true, days: 0, hours: 0, minutes: 0 })
})
