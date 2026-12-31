// Bonus Milestone 2026: +10 poin untuk membangun AI Agent pertama.
// Sumber: discuss.google.dev/t/arcade-facilitator-2026-bonus-milestone/386412 (31 Jul 2026).
//
// Statusnya TIDAK bisa dibaca dari public profile (verifikasinya lewat form Google berisi
// Project ID + Billing Account ID), jadi klaimnya manual dan disimpan lokal saja. Sengaja TIDAK
// dikirim ke leaderboard: itu angka yang bisa diklaim siapa pun tanpa bukti.
// ponytail: localStorage, cukup sampai ada endpoint verifikasi resmi yang bisa dicek.
import { useState } from 'react'
import { BONUS_TASK } from '../points'
import { GEAR_BADGES, SKILL_CATALOG, courseUrl, skillEarned, norm } from '../catalog'
import { CONFIG } from '../config'
import Collapse from './Collapse'
import ToggleButton from './ToggleButton'
import { IconArrowRight, IconTrophy, IconCheck } from '../icons'

const KEY = 'gcaf2026_bonus_done'
// Diekspor supaya Rincian Poin bisa memakai nilai awal yang sama tanpa menduplikasi kuncinya.
export const readBonusClaim = (): boolean => {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}
const read = readBonusClaim
const write = (v: boolean): void => {
  try {
    if (v) {
      localStorage.setItem(KEY, '1')
    } else {
      localStorage.removeItem(KEY)
    }
  } catch {
    /* private mode: klaim tidak persisten, bukan error */
  }
}

export interface BonusMilestoneScore {
  skillList?: any[]
  tierIdx?: number
  total?: number
}

export interface BonusMilestoneProps {
  score?: BonusMilestoneScore | null
  onClaimChange?: (claimed: boolean) => void
}

export default function BonusMilestone({ score, onClaimChange }: BonusMilestoneProps) {
  const [done, setDone] = useState<boolean>(read)
  const [open, setOpen] = useState<boolean>(false)

  const earned = new Set<string>((score?.skillList || []).map(norm))
  const gear = GEAR_BADGES.map((id) => {
    const s = SKILL_CATALOG.find((x) => x.id === id)
    return { id, name: s?.name || String(id), done: s ? skillEarned(s.id, s.name, earned) : false }
  })
  const gearDone = gear.filter((g) => g.done).length
  // Syarat resmi: Milestone 1 sudah terbuka. tierIdx = index milestone tertinggi (-1 = belum ada).
  const msOk = (score?.tierIdx ?? -1) >= 0

  const toggle = () => {
    const v = !done
    setDone(v)
    write(v)
    onClaimChange?.(v)
  }

  return (
    <div className="card bonusms">
      <div className="card-h">
        <IconTrophy width="17" height="17" /> Bonus Milestone AI Agent
        <span className="bm-pts">+{BONUS_TASK} poin</span>
      </div>
      <div className="card-note" style={{ marginTop: 0 }}>
        Proyek tambahan untuk membangun AI Agent pertama di Google Cloud dengan hadiah <b>{BONUS_TASK} poin bonus</b> di luar poin game dan badge.
        <div style={{ marginTop: 4 }}>
          Status: <b>periode fasilitator dan form verifikasi Bonus Milestone telah berakhir.</b> Jika sudah mengirim form, tunggu hasil verifikasi dan email final points tally dari Google.
        </div>
      </div>

      <div className="bm-req">
        <div className="bm-rrow">
          <span className={'bm-dot' + (msOk ? ' ok' : '')} aria-hidden>
            {msOk ? <IconCheck style={{ width: 12, height: 12 }} /> : ''}
          </span>
          <span>Milestone 1 sudah terbuka {msOk ? '' : '(syarat ikut)'}</span>
        </div>
        <div className="bm-rrow">
          <span className={'bm-dot' + (gearDone === gear.length ? ' ok' : '')} aria-hidden>
            {gearDone === gear.length ? <IconCheck style={{ width: 12, height: 12 }} /> : ''}
          </span>
          <span>4 badge GEAR selesai <b>{gearDone}/{gear.length}</b></span>
        </div>
      </div>

      <ul className="bm-gear">
        {gear.map((g) => (
          <li key={g.id} className={g.done ? 'ok' : ''}>
            <a href={courseUrl(g.id)} target="_blank" rel="noreferrer">
              {g.name} <IconArrowRight width="12" height="12" />
            </a>
            <span className="bm-gstat">{g.done ? 'Selesai' : 'Belum'}</span>
          </li>
        ))}
      </ul>

      {/* Sumber resmi ditaruh di luar Collapse: sebelumnya cuma ada di dalam langkah yang
          tertutup, jadi orang tidak tahu ada dokumen panduannya sama sekali. */}
      <div className="bm-src">
        <a className="bm-srclink" href={CONFIG.bonusDocUrl} target="_blank" rel="noreferrer">
          Dokumen instruksi resmi <IconArrowRight width="13" height="13" />
        </a>
        <a className="bm-srclink" href={CONFIG.bonusForumUrl} target="_blank" rel="noreferrer">
          Pengumuman lengkap Google <IconArrowRight width="13" height="13" />
        </a>
      </div>

      <ToggleButton
        open={open}
        onToggle={() => setOpen((o) => !o)}
        className="bm-toggle"
        showLabel="Lihat langkah lengkap"
        hideLabel="Sembunyikan langkah"
      />
      <Collapse open={open}>
        <ol className="bm-steps">
          <li>Selesaikan 4 badge GEAR di atas. Badge ini juga tetap menambah poin milestone biasa.</li>
          <li>Aktifkan Google Cloud free trial (90 hari, kredit 300 dolar) pakai email yang kamu daftarkan. Lewati kalau billing-mu sudah aktif.</li>
          <li>Ikuti <a href={CONFIG.bonusDocUrl} target="_blank" rel="noreferrer">dokumen instruksi</a> untuk membangun agent-nya. Jangan lewatkan langkah terakhir: beri akses ke <b>{CONFIG.bonusVerifierEmail}</b> supaya proyekmu bisa diverifikasi.</li>
          <li>Isi <a href={CONFIG.bonusFormUrl} target="_blank" rel="noreferrer">form verifikasi</a> dengan Project ID dan Billing Account ID (18 karakter) dari Cloud Console.</li>
        </ol>
        <p className="card-note">Detail resmi ada di <a href={CONFIG.bonusForumUrl} target="_blank" rel="noreferrer">pengumuman forum Google Developer</a>. Syarat lain: sudah terdaftar di kohort Arcade Facilitator 2026 dan punya GEAR Badge + Arcade GEAR Badge di Google Developer Profile.</p>
      </Collapse>

      <label className="bm-claim">
        <input type="checkbox" checked={done} onChange={toggle} />
        <span>Sudah saya kerjakan dan form verifikasinya sudah dikirim</span>
      </label>
      {done && (
        <div className="bm-claimed">
          +{BONUS_TASK} poin dihitung untukmu: <b>{(score?.total || 0) + BONUS_TASK}</b> poin total.
          Angka ini <b>catatan pribadi di perangkat ini</b>, tidak ikut ke leaderboard, karena Google yang memverifikasi lewat form, bukan kami.
        </div>
      )}
    </div>
  )
}
