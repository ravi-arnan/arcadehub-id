import { useState, useMemo, useCallback, useDeferredValue, memo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  SKILL_CATALOG,
  GAME_CATALOG,
  PAST_GAMES,
  pastGameImg,
  pastGameEarned,
  courseUrl,
  gameUrl,
  skillImg,
  skillEarned,
  isNewSkill,
  norm,
  skillProblem,
  type CatalogGame,
} from '../catalog'
import { LAB_SOLUTIONS, SOLUTION_REPO } from '../../lib/labSolutions.js'
import { useMyProfile } from '../profile'
import { useWishlist } from '../wishlist'
import Tip from '../Tip'
import Collapse from '../components/Collapse'
import ToggleButton from '../components/ToggleButton'
import { BuildathonHighlight } from '../components/BuildathonHighlight'
import {
  IconGrid,
  IconList,
  IconArrowRight,
  IconAward,
  IconBookmark,
  IconZap,
  IconGithub,
  IconAlert,
  IconCheck,
} from '../icons'

const fmtPts = (n: number): string => (Number.isInteger(n) ? String(n) : n.toFixed(1))

export interface CatalogItem {
  key: string
  id?: number
  type: 'game' | 'skill'
  name: string
  title: string
  level?: string | null
  img?: string | null
  code?: string | null
  url?: string | null
  off?: string | null
  points: number
  done: boolean
  isNew?: boolean
  problem?: string | null
}

// Fast-track. Setiap skill badge diakhiri challenge lab, dan lab itu bisa langsung dikerjakan
// tanpa menyelesaikan lab-lab kursusnya dulu: badge tetap terbit. Ditulis sebagai satu banner,
// bukan penanda per kartu, karena berlaku untuk SEMUA skill badge. Penanda di 93 kartu yang
// isinya sama persis cuma menambah ramai tanpa menambah informasi.
function FastTrack() {
  return (
    <div className="fasttrack">
      <span className="ft-ic" aria-hidden>
        <IconZap width="18" height="18" />
      </span>
      <div>
        <div className="ft-t">Sudah bisa materinya? Lompat ke challenge lab</div>
        <div className="ft-p">
          Tiap skill badge ditutup satu <b>challenge lab</b>, dan lab itu boleh dikerjakan duluan tanpa
          menyelesaikan lab kursus di depannya. Selesai challenge lab, badge langsung terbit dan poinnya
          masuk. Buka course-nya, gulir ke aktivitas paling bawah yang bertanda <b>Challenge Lab</b>.
        </div>
        <div className="ft-p ft-warn">
          Sekali dimulai, waktunya jalan dan percobaan ulang butuh kredit lagi. Kalau belum yakin,
          kerjakan lab kursusnya dulu.
        </div>
      </div>
    </div>
  )
}

// Level resmi dari silabus fasilitator. Badge di luar silabus tidak punya level, ditaruh paling akhir.
const LEVEL_LABEL: Record<string, string> = {
  beginner: 'Pemula',
  intermediate: 'Menengah',
  advanced: 'Lanjutan',
}
const TYPE_LABEL = { game: 'Game', skill: 'Skill' }

function useCopyCode(code?: string | null): [boolean, () => Promise<void>] {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    if (!code) return
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard tak tersedia: kode tetap terlihat untuk disalin manual */
    }
  }
  return [copied, copy]
}

function CodeChip({
  code,
  copied,
  onCopy,
}: {
  code: string
  copied: boolean
  onCopy: () => void
}) {
  return (
    <button type="button" className="gc-code" onClick={onCopy} title="Salin access code">
      {copied ? 'Tersalin' : code}
    </button>
  )
}

function BadgeThumb({ it, onCopy }: { it: CatalogItem; onCopy: () => void }) {
  const title =
    it.type === 'game'
      ? `Buka ${it.name} di Google Skills` + (it.code ? ' (access code otomatis tersalin)' : '')
      : `Buka ${it.name} di Google Skills`
  const cls = 'bc-badge' + (it.type !== 'game' ? (it.img ? ' bc-badge-skill' : ' bc-skillthumb') : '')
  const thumb = it.img ? (
    <img src={it.img} alt={it.name} loading="lazy" decoding="async" />
  ) : (
    <IconAward width="34" height="34" />
  )
  if (!it.url) return <span className={cls}>{thumb}</span>
  return (
    <a className={cls} href={it.url} target="_blank" rel="noreferrer" onClick={onCopy} title={title}>
      {thumb}
    </a>
  )
}

const searchUrl = (title: string): string =>
  'https://www.google.com/search?q=' + encodeURIComponent(`site:github.com "${title}"`)

const repoUrl = (path: string): string => `https://github.com/${SOLUTION_REPO}/blob/main/${path}`

function SolutionButton({ it, className }: { it: CatalogItem; className: string }) {
  if (it.type !== 'skill' || !it.id) return null
  const sol = (LAB_SOLUTIONS as Record<number | string, any>)[it.id]
  const href = sol ? repoUrl(sol.path) : searchUrl(it.title)
  const tip = sol
    ? `${sol.code} di repo fasilitator${sol.verified ? ', sudah diverifikasi' : ', belum diuji'}`
    : 'Cari panduan komunitas di GitHub'
  return (
    <Tip label={tip}>
      <a
        className={className + (sol ? ' has' : '')}
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={tip + ': ' + it.title}
        onClick={(e) => e.stopPropagation()}
      >
        <IconGithub width="14" height="14" />
      </a>
    </Tip>
  )
}

function SaveButton({
  saved,
  onSave,
  className,
}: {
  saved: boolean
  onSave: () => void
  className: string
}) {
  return (
    <button
      type="button"
      className={className + (saved ? ' on' : '')}
      onClick={onSave}
      aria-pressed={saved}
      title={saved ? 'Hapus dari target saya' : 'Tandai sebagai target saya'}
      aria-label={saved ? 'Hapus dari target saya' : 'Tandai sebagai target saya'}
    >
      <IconBookmark width="15" height="15" fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}

function ProblemTag({ why, className }: { why: string; className: string }) {
  return (
    <Tip label={'Badge bermasalah: ' + why}>
      <span className={className} role="img" aria-label="Badge bermasalah">
        <IconAlert width="13" height="13" />
      </span>
    </Tip>
  )
}

interface BadgeCardProps {
  it: CatalogItem
  saved: boolean
  onToggle: (key: string) => void
}

const BadgeCard = memo(function BadgeCard({
  it,
  saved,
  onToggle,
}: BadgeCardProps) {
  const [copied, copy] = useCopyCode(it.code)
  const handleSave = useCallback(() => onToggle(it.key), [onToggle, it.key])
  return (
    <div
      className={
        'badgecard' +
        (it.done ? ' done' : '') +
        (it.off ? ' off' : '') +
        (saved ? ' saved' : '')
      }
    >
      <div className="bc-top">
        <span className={'bc-tag ' + it.type}>{TYPE_LABEL[it.type]}</span>
        {it.isNew && <span className="bc-new" title="Badge unggulan batch terbaru">BARU</span>}
        {it.done && (
          <span className="bc-check" title="Selesai">
            <IconCheck style={{ width: 12, height: 12 }} />
            <span className="sr-only">Selesai</span>
          </span>
        )}
        <SaveButton saved={saved} onSave={handleSave} className="bc-save" />
        <BadgeThumb it={it} onCopy={copy} />
      </div>
      <div className="bc-body">
        <div className="bc-title">
          {it.title}
          {it.problem && <ProblemTag why={it.problem} className="bc-problem" />}
        </div>
        <div className="bc-meta">
          {it.code ? (
            <CodeChip code={it.code} copied={copied} onCopy={copy} />
          ) : it.level ? (
            <span className={'bc-lvl ' + it.level}>{LEVEL_LABEL[it.level]}</span>
          ) : (
            <span />
          )}
          <span className="bc-right">
            <span className="bc-pts">{fmtPts(it.points)} Poin</span>
            <SolutionButton it={it} className="bc-gh" />
          </span>
        </div>
        {it.off ? (
          <span className="bc-start off">Belum bisa dikerjakan</span>
        ) : (
          <a className="bc-start" href={it.url || undefined} target="_blank" rel="noreferrer" onClick={copy}>
            {it.type === 'game' ? 'Mulai Challenge' : 'Buka Badge'}{' '}
            <IconArrowRight width="15" height="15" />
          </a>
        )}
        {it.off && <div className="bc-offnote">{it.off}</div>}
      </div>
    </div>
  )
})

interface BadgeRowProps {
  it: CatalogItem
  saved: boolean
  onToggle: (key: string) => void
}

const BadgeRow = memo(function BadgeRow({
  it,
  saved,
  onToggle,
}: BadgeRowProps) {
  const [copied, copy] = useCopyCode(it.code)
  const handleSave = useCallback(() => onToggle(it.key), [onToggle, it.key])
  return (
    <div className={'badgerow' + (it.done ? ' done' : '') + (saved ? ' saved' : '')}>
      <SaveButton saved={saved} onSave={handleSave} className="br-save" />
      <span className={'br-tag ' + it.type}>{TYPE_LABEL[it.type]}</span>
      {it.isNew && <span className="bc-new">BARU</span>}
      {it.problem && <ProblemTag why={it.problem} className="br-problem" />}
      {it.url ? (
        <a className="br-title" href={it.url} target="_blank" rel="noreferrer" onClick={copy}>
          {it.title}
        </a>
      ) : (
        <span className="br-title">{it.title}</span>
      )}
      {it.code && <CodeChip code={it.code} copied={copied} onCopy={copy} />}
      <SolutionButton it={it} className="br-gh" />
      <span className="br-pts">{fmtPts(it.points)} Poin</span>
      <span className={'br-status' + (it.done ? ' ok' : '')}>
        {it.done ? (
          <>
            <IconCheck style={{ width: 13, height: 13, display: 'inline-block', verticalAlign: 'middle', marginRight: 4 }} />
            Selesai
          </>
        ) : it.off ? (
          'Ditunda'
        ) : (
          'Belum'
        )}
      </span>
    </div>
  )
})

const PG_MONTHS = [
  '',
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

interface PastGameWithDone {
  m: number
  name: string
  pts: number
  alt?: string[]
  done: boolean
}

const PastGames = memo(function PastGames({ gameBadges }: { gameBadges: { title?: string; name?: string }[] }) {
  const [open, setOpen] = useState(false)
  const done = useMemo(
    () => new Set(gameBadges.map((b) => norm(b.title || b.name || ''))),
    [gameBadges]
  )
  const months = useMemo(() => {
    const map = new Map<number, PastGameWithDone[]>()
    for (const g of PAST_GAMES) {
      if (!map.has(g.m)) map.set(g.m, [])
      map.get(g.m)!.push({ ...g, done: pastGameEarned(g, done) })
    }
    return [...map.entries()].sort((a, b) => b[0] - a[0])
  }, [done])
  const mine = PAST_GAMES.filter((g) => pastGameEarned(g, done))
  const minePts = mine.reduce((n, g) => n + g.pts, 0)

  return (
    <div className="card">
      <div className="card-h">
        Game Terdahulu <span className="card-tag">{mine.length}/{PAST_GAMES.length}</span>
        <ToggleButton open={open} onToggle={() => setOpen((o) => !o)} />
      </div>
      <div className="card-note" style={{ marginTop: 0, marginBottom: open ? 14 : 0 }}>
        Game Arcade Januari sampai November 2026 yang sudah ditutup. Tidak bisa dikerjakan lagi, tapi kalau kamu
        sempat main, poinnya tetap dihitung di total Season 2026
        {mine.length > 0 && <> (punyamu <b>{mine.length} game = {minePts} poin</b>)</>}.
      </div>
      <Collapse open={open}>
        {months.map(([m, items]) => (
          <div key={m} className="bmonth">
            <div className="bmonth-h">
              {PG_MONTHS[m]} 2026 <span>{items.length}</span>
            </div>
            <div className="bmonth-list">
              {items.map((g) => (
                <div key={g.name} className={'bi g pg' + (g.done ? ' pg-done' : '')}>
                  <img
                    className="pg-img"
                    src={pastGameImg(g.name)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="pg-name">
                    {g.done && (
                      <span className="pg-ok" aria-hidden>
                        <IconCheck style={{ width: 12, height: 12 }} />
                      </span>
                    )}
                    {g.name}
                  </span>
                  <span className="pg-pts">{g.pts} poin</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="blnote">
          Sumber: bagian "Game over!" di halaman resmi Google Skills Arcade (arsip 2 Des 2026).
          Game spesial bernilai 2–3 poin, sisanya 1 poin. “Arcade Skill Up Summer” dan “Arcade
          Expressive Efficiency” berjalan dua bulan (Mei–Juni) jadi hanya dihitung sekali.
        </div>
      </Collapse>
    </div>
  )
})

export default function Catalog() {
  const navigate = useNavigate()
  const { score } = useMyProfile()
  const [saved, toggleSaved] = useWishlist()
  const [q, setQ] = useState('')
  const deferredQ = useDeferredValue(q)
  const [type, setType] = useState<'all' | 'game' | 'skill'>('all')
  const [status, setStatus] = useState<'all' | 'todo' | 'saved' | 'done'>('all')
  const [view, setView] = useState<'grid' | 'list'>('grid')

  const earned = useMemo(
    () => new Set<string>((score?.skillList || []).map(norm)),
    [score]
  )
  const gameBadges = useMemo(
    () => (score?.seasonBadges || []).filter((b) => b.cat !== 'skill'),
    [score]
  )

  const items = useMemo<CatalogItem[]>(() => {
    const games: CatalogItem[] = (GAME_CATALOG as CatalogGame[]).map((g) => ({
      key: 'g-' + g.name,
      type: 'game',
      name: g.name,
      title: g.sub ? `${g.name}: ${g.sub}` : g.name,
      img: g.img + '?v=8',
      code: g.code || null,
      url: g.off || !g.game ? null : gameUrl(g.game),
      off: g.off || null,
      points: 1,
      done: gameBadges.some((b) => g.re.test(b.title || b.name || '')),
    }))
    const skills: CatalogItem[] = (SKILL_CATALOG as any[]).map((s) => ({
      key: 's-' + s.id,
      id: s.id,
      type: 'skill',
      name: s.name,
      title: s.name,
      level: s.level || null,
      img: skillImg(s.id),
      code: null,
      url: courseUrl(s.id),
      points: 0.5,
      done: skillEarned(s.id, s.name, earned),
      isNew: isNewSkill(s),
      problem: skillProblem(s.id),
    }))
    return [...games, ...skills]
  }, [gameBadges, earned])

  const gameCount = GAME_CATALOG.length
  const skillCount = SKILL_CATALOG.length
  const doneCount = items.filter((it) => it.done).length

  const savedItems = useMemo(
    () => items.filter((it) => saved.has(it.key)),
    [items, saved]
  )

  const shown = useMemo(() => {
    const query = deferredQ.trim().toLowerCase()
    return items.filter((it) => {
      if (type !== 'all' && it.type !== type) return false
      if (status === 'done' && !it.done) return false
      if (status === 'todo' && it.done) return false
      if (status === 'saved' && !saved.has(it.key)) return false
      if (query && !it.title.toLowerCase().includes(query)) return false
      return true
    })
  }, [items, type, status, saved, deferredQ])

  return (
    <div>
      <BuildathonHighlight score={score} />

      {!score && (
        <div className="lb-invite" style={{ marginTop: 16, marginBottom: 4 }}>
          <div>
            <div className="li-t">Pantau progress badge kamu</div>
            <div className="li-p">
              Hitung poin dulu di tab Poin Saya agar katalog menandai badge yang sudah kamu selesaikan.
            </div>
          </div>
          <button type="button" className="joinbtn" onClick={() => navigate('/')}>
            Hitung Poin Saya
          </button>
        </div>
      )}

      <div className="card" id="katalog">
        <h1 className="card-h">
          Katalog Badge <span className="card-tag">{doneCount}/{items.length}</span>
        </h1>

        <div className="catcontrols">
          <div className="cattabs">
            {(
              [
                ['all', 'Semua', items.length],
                ['game', 'Game', gameCount],
                ['skill', 'Skill', skillCount],
              ] as const
            )
              .filter(([k]) => k !== 'game' || gameCount > 0)
              .map(([k, l, n]) => (
                <button
                  type="button"
                  key={k}
                  className={type === k ? 'on' : ''}
                  onClick={() => setType(k)}
                >
                  {l} <span className="tabn">{n}</span>
                </button>
              ))}
          </div>
          <div className="catview" role="group" aria-label="Tampilan">
            <button
              type="button"
              className={view === 'grid' ? 'on' : ''}
              onClick={() => setView('grid')}
              title="Grid"
              aria-label="Grid"
            >
              <IconGrid width="16" height="16" />
            </button>
            <button
              type="button"
              className={view === 'list' ? 'on' : ''}
              onClick={() => setView('list')}
              title="List"
              aria-label="List"
            >
              <IconList width="16" height="16" />
            </button>
          </div>
        </div>

        <div className="catbar">
          <input
            className="fin catsearch"
            placeholder="Cari badge…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="catfilter">
            {(
              [
                ['all', 'Semua'],
                ['todo', 'Belum'],
                ['saved', 'Target'],
                ['done', 'Selesai'],
              ] as const
            ).map(([k, l]) => (
              <button
                type="button"
                key={k}
                className={status === k ? 'on' : ''}
                onClick={() => setStatus(k)}
              >
                {l}
                {k === 'saved' && savedItems.length > 0 && (
                  <span className="catn">{savedItems.length}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {type !== 'game' && <FastTrack />}

        {shown.length === 0 ? (
          <div className="card-note" style={{ textAlign: 'center', padding: '18px 0' }}>
            {status === 'saved' && savedItems.length === 0
              ? 'Belum ada target. Klik ikon bookmark di badge mana pun untuk menandainya sebagai target kamu.'
              : 'Tidak ada badge cocok.'}
          </div>
        ) : view === 'grid' ? (
          <div className="badgegrid">
            {shown.map((it) => (
              <BadgeCard
                key={it.key}
                it={it}
                saved={saved.has(it.key)}
                onToggle={toggleSaved}
              />
            ))}
          </div>
        ) : (
          <div className="badgelist">
            {shown.map((it) => (
              <BadgeRow
                key={it.key}
                it={it}
                saved={saved.has(it.key)}
                onToggle={toggleSaved}
              />
            ))}
          </div>
        )}

        <div className="card-note">
          Ikon GitHub di tiap <b>skill badge</b> membuka panduan lab. Yang <b>berwarna kuning</b> menuju runbook
          di repo fasilitator (
          <a href={`https://github.com/${SOLUTION_REPO}`} target="_blank" rel="noreferrer noopener">
            {SOLUTION_REPO}
          </a>
          ), lengkap dengan catatan checkpoint mana yang harus manual dan kapan terakhir diuji.
          Yang <b>redup</b> belum ada di repo itu, jadi tombolnya membuka pencarian panduan komunitas.
          Panduan komunitas tidak diverifikasi siapa pun. Pakai keduanya untuk memahami langkah yang
          bikin macet, bukan untuk menyalin jawaban: challenge lab mengacak soalnya, jadi badge yang
          didapat tanpa mengerti isinya tidak menolongmu di sana. Game tidak punya tombol ini karena
          satu game berisi beberapa lab, jadi tidak ada satu panduan yang mewakilinya.
        </div>

        <div className="card-note">
          Game: klik badge atau Mulai Challenge untuk buka di Google Skills (access code otomatis tersalin, tinggal tempel). Skill badge: 2 badge = 1 poin. Hanya skill badge resmi yang menambah poin; badge dari course biasa (completion badge) tidak dihitung program, jadi tidak didaftarkan di sini. Access code diperbarui tiap bulan mengikuti rilis Arcade.
        </div>
      </div>

      <PastGames gameBadges={gameBadges} />
    </div>
  )
}
