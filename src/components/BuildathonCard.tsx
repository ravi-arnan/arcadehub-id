// Arcade Build-a-thon: Deploy Your AI Agent (+6 poin deploy + 1 poin bonus sosmed = 7 poin maks).
// Sumber: go.skills.google/arcade & skills.google/course_templates/1968 (23 Nov 2026).
//
// Otomatis terdeteksi jika badge "Arcade Build-a-thon: Deploy Your AI Agent" sudah masuk ke profil
// publik Google Skills peserta, atau dapat dicentang manual jika verifikasi form sudah dikirim.
import { useState, useEffect } from 'react'
import { BONUS_TASK, BUILDATHON_PTS, BUILDATHON_SOCIAL_PTS } from '../points'
import { CONFIG } from '../config'
import Collapse from './Collapse'
import ToggleButton from './ToggleButton'
import { IconArrowRight, IconTrophy, IconCheck } from '../icons'

const KEY_DEPLOY = 'gcaf2026_buildathon_deploy'
const KEY_SOCIAL = 'gcaf2026_buildathon_social'

const readFlag = (key: string): boolean => {
  try {
    return localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

const writeFlag = (key: string, val: boolean): void => {
  try {
    if (val) {
      localStorage.setItem(key, '1')
    } else {
      localStorage.removeItem(key)
    }
  } catch {
    /* private mode: klaim tidak persisten, bukan error */
  }
}

export const calcBuildathonPts = (deploy: boolean, social: boolean): number =>
  deploy ? BUILDATHON_PTS + (social ? BUILDATHON_SOCIAL_PTS : 0) : 0

export const readBuildathonPts = (): number =>
  calcBuildathonPts(readFlag(KEY_DEPLOY), readFlag(KEY_SOCIAL))

export interface BuildathonScore {
  hasBuildathon?: boolean
  buildathonBadge?: { title?: string; earned?: string | null } | null
  seasonBadges?: { title?: string; cat?: string; counts?: boolean; earned?: string | null }[]
  gameList?: string[]
  skillList?: string[]
  unknownList?: string[]
  total?: number
}

export interface BuildathonCardProps {
  score?: BuildathonScore | null
  bonusDone?: boolean
  onPtsChange?: (pts: number) => void
}

export const isBuildathonBadgeEarned = (score?: BuildathonScore | null): boolean => {
  if (!score) return false
  if (score.hasBuildathon) return true
  const all = [
    ...(score.seasonBadges?.map((b) => b.title) || []),
    ...(score.gameList || []),
    ...(score.skillList || []),
    ...(score.unknownList || []),
  ]
  return all.some((t) => /build-?a-?thon.*deploy/i.test(t || ''))
}

export default function BuildathonCard({ score, bonusDone = false, onPtsChange }: BuildathonCardProps) {
  const autoEarned = isBuildathonBadgeEarned(score)
  const [manualDeploy, setManualDeploy] = useState<boolean>(() => readFlag(KEY_DEPLOY))
  const [social, setSocial] = useState<boolean>(() => readFlag(KEY_SOCIAL))
  const [open, setOpen] = useState<boolean>(false)

  // Otomatis selesai jika badge ada di profil atau user mencentang manual
  const deployDone = autoEarned || manualDeploy
  const pts = calcBuildathonPts(deployDone, social)
  const maxPts = BUILDATHON_PTS + BUILDATHON_SOCIAL_PTS

  useEffect(() => {
    onPtsChange?.(pts)
  }, [pts, onPtsChange])

  const toggleDeploy = () => {
    if (autoEarned) return // badge sudah resmi di profil, tidak perlu uncheck
    const next = !manualDeploy
    setManualDeploy(next)
    writeFlag(KEY_DEPLOY, next)
  }

  const toggleSocial = () => {
    const next = !social
    setSocial(next)
    writeFlag(KEY_SOCIAL, next)
  }

  const totalWithExtras = (score?.total || 0) + (bonusDone ? BONUS_TASK : 0) + pts
  const baseBeforeBuildathon = (score?.total || 0) + (bonusDone ? BONUS_TASK : 0)
  const giveawayHint = (() => {
    if (!score) return null
    if (baseBeforeBuildathon >= 18 && baseBeforeBuildathon <= 49) {
      return `Poin dasar ${baseBeforeBuildathon} (rentang 18-49): memenuhi syarat Giveaway naik ke Trooper Tier (50 poin) setelah Build-a-thon terverifikasi.`
    }
    if (baseBeforeBuildathon >= 55 && baseBeforeBuildathon <= 74) {
      return `Poin dasar ${baseBeforeBuildathon} (rentang 55-74): memenuhi syarat Giveaway naik ke Ranger Tier (75 poin) setelah Build-a-thon terverifikasi.`
    }
    if (baseBeforeBuildathon < 18) {
      return `Poin dasar ${baseBeforeBuildathon}: kejar ${18 - baseBeforeBuildathon} poin lagi dari game/Skill Badge SEBELUM verifikasi Build-a-thon agar memenuhi syarat Giveaway ke Trooper Tier.`
    }
    if (baseBeforeBuildathon >= 50 && baseBeforeBuildathon <= 54) {
      return `Poin dasar ${baseBeforeBuildathon}: kejar ${55 - baseBeforeBuildathon} poin lagi dari game/Skill Badge SEBELUM verifikasi Build-a-thon agar memenuhi syarat Giveaway ke Ranger Tier.`
    }
    return `Poin dasar ${baseBeforeBuildathon} (sudah Ranger/Champion/Legend): Giveaway tidak memberi tier jump, tetapi tetap mendapat poin normal Build-a-thon.`
  })()

  return (
    <div className="card bonusms">
      <div className="card-h">
        <IconTrophy width="17" height="17" /> Arcade Build-a-thon: Deploy Your AI Agent
        <span className="bm-pts">+{maxPts} poin maks</span>
      </div>
      <div className="card-note" style={{ marginTop: 0 }}>
        Bangun dan deploy public AI agent (Evaluator, Navigator, atau Researcher) ke Cloud Run lewat Google Skills untuk meraih hingga <b>{maxPts} poin Arcade</b>. Terbuka untuk peserta baru maupun alumni Bonus Milestone.
        <div style={{ marginTop: 4 }}>
          Batas Submission Form: <b>25 Desember 2026, 23:59 IST (26 Des 2026, 01:29 WIB)</b>
        </div>
        <div style={{ marginTop: 6, padding: '8px 10px', borderRadius: 6, background: 'var(--bg-soft, rgba(255,255,255,0.04))', border: '1px solid var(--border, rgba(255,255,255,0.1))' }}>
          <b>Giveaway Naik 1 Tier Otomatis:</b> punya <b>18-49 poin</b> naik ke <b>Trooper (50)</b>, punya <b>55-74 poin</b> naik ke <b>Ranger (75)</b>. Ambang 18 atau 55 wajib tercapai <b>sebelum</b> poin Build-a-thon masuk (yang sudah verifikasi 23 Nov - 10 Des otomatis ikut).
          {giveawayHint && <div style={{ marginTop: 4 }}>{giveawayHint}</div>}
        </div>
      </div>

      <div className="bm-req">
        <div className="bm-rrow">
          <span className={'bm-dot' + (deployDone ? ' ok' : '')} aria-hidden>
            {deployDone ? <IconCheck style={{ width: 12, height: 12 }} /> : ''}
          </span>
          <span>
            Deploy &amp; verifikasi agent (+{BUILDATHON_PTS} poin):{' '}
            <b>{autoEarned ? 'Selesai di profil' : manualDeploy ? 'Selesai (klaim manual)' : 'Belum selesai'}</b>
          </span>
        </div>
        <div className="bm-rrow">
          <span className={'bm-dot' + (social ? ' ok' : '')} aria-hidden>
            {social ? <IconCheck style={{ width: 12, height: 12 }} /> : ''}
          </span>
          <span>
            Bonus video media sosial (+{BUILDATHON_SOCIAL_PTS} poin):{' '}
            <b>{social ? 'Selesai (klaim manual)' : 'Opsional'}</b>
          </span>
        </div>
      </div>

      <ul className="bm-gear">
        <li className={deployDone ? 'ok' : ''}>
          <a href={CONFIG.buildathonUrl} target="_blank" rel="noreferrer">
            Arcade Build-a-thon: Deploy Your AI Agent <IconArrowRight width="12" height="12" />
          </a>
          <span className="bm-gstat">
            {autoEarned ? 'Selesai di profil' : manualDeploy ? 'Klaim manual' : 'Belum'}
          </span>
        </li>
      </ul>

      <div className="bm-src">
        <a className="bm-srclink" href={CONFIG.buildathonUrl} target="_blank" rel="noreferrer">
          Challenge di Google Skills <IconArrowRight width="13" height="13" />
        </a>
        <a className="bm-srclink" href={CONFIG.buildathonGiveawayUrl} target="_blank" rel="noreferrer">
          Info Giveaway Naik Tier <IconArrowRight width="13" height="13" />
        </a>
        <a className="bm-srclink" href={CONFIG.buildathonFaqUrl} target="_blank" rel="noreferrer">
          FAQ Build-a-thon <IconArrowRight width="13" height="13" />
        </a>
        <a className="bm-srclink" href={CONFIG.arcadeUrl} target="_blank" rel="noreferrer">
          Halaman Arcade resmi <IconArrowRight width="13" height="13" />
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
          <li>Buka challenge <a href={CONFIG.buildathonUrl} target="_blank" rel="noreferrer">Arcade Build-a-thon: Deploy Your AI Agent</a> dan klaim Google Cloud credits (Steps 0-3).</li>
          <li>Build dan deploy public AI agent ke Cloud Run dengan Gemini Enterprise Agent Platform (Steps 4-5).</li>
          <li>Uji coba agent yang sudah live dan rekam demo singkatnya (Step 6).</li>
          <li>Submit agent untuk verifikasi (Step 7) guna memperoleh <b>{BUILDATHON_PTS} poin Arcade</b>.</li>
          <li>(Opsional) Posting screen recording live agent di media sosial mana pun dengan hashtag <b>#GoogleCloudArcade #GEAR #Arcadebuildathon</b> untuk <b>+{BUILDATHON_SOCIAL_PTS} poin bonus</b>.</li>
        </ol>
      </Collapse>

      <label className="bm-claim">
        <input
          type="checkbox"
          checked={deployDone}
          disabled={autoEarned}
          onChange={toggleDeploy}
        />
        <span>
          {autoEarned ? (
            <>
              <b>Telah selesai di Google Skills</b> (otomatis terdeteksi dari profil, +{BUILDATHON_PTS} poin)
            </>
          ) : (
            <>
              Sudah build, deploy, dan submit verifikasi agent di Google Skills (Steps 0-7, +{BUILDATHON_PTS} poin)
            </>
          )}
        </span>
      </label>

      <label className="bm-claim" style={!deployDone ? { opacity: 0.6 } : undefined}>
        <input
          type="checkbox"
          checked={deployDone && social}
          disabled={!deployDone}
          onChange={toggleSocial}
        />
        <span>
          Sudah posting screen recording live agent di media sosial dengan hashtag <b>#GoogleCloudArcade #GEAR #Arcadebuildathon</b> (+{BUILDATHON_SOCIAL_PTS} poin bonus)
        </span>
      </label>

      {pts > 0 && (
        <div className="bm-claimed">
          +{pts} poin Build-a-thon dihitung untukmu: <b>{totalWithExtras}</b> poin total.
          {autoEarned ? (
            <> Poin deploy (+{BUILDATHON_PTS}) otomatis terdeteksi dari profil Google Skills-mu{social ? ', ditambah 1 poin bonus posting media sosial.' : '.'}</>
          ) : (
            <> Angka ini <b>catatan pribadi di perangkat ini</b>, tidak ikut ke leaderboard publik, sampai diverifikasi oleh Google.</>
          )}
        </div>
      )}
    </div>
  )
}
