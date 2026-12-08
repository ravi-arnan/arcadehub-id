// Rincian dari mana poin datang: game, skill badge, bonus milestone.
//
// Sebelum ini yang tampil cuma chip "Base Arcade" yang sudah mencampur game + skill badge,
// jadi tidak ada cara melihat berapa poin datang dari mana. Angkanya diturunkan dari data yang
// sudah ada (lihat pointBreakdown di points.ts), tidak ada request tambahan.
import { MS, pointBreakdown, type ScoreBreakdownInput } from '../points'

export interface PointBreakdownProps {
  score?: ScoreBreakdownInput | null
  bonusDone?: boolean
  buildathonPts?: number
}

export default function PointBreakdown({ score, bonusDone, buildathonPts = 0 }: PointBreakdownProps) {
  const b = pointBreakdown(score || {}, bonusDone, buildathonPts)
  const games = score?.games || 0
  const skills = score?.skills || 0
  const msIdx = score?.tierIdx ?? -1
  const hasFacil = score?.facilGames != null && score?.facilSkills != null
  const facilSuffix = hasFacil ? ` (periode fasilitator: ${score?.facilGames} game, ${score?.facilSkills} badge)` : ''

  const rows = [
    {
      k: 'game',
      label: 'Arcade Games',
      // Jumlah game != poin game: sebagian game Jan-Jun 2026 bernilai 2-3 poin.
      sub: games === b.gamePoints ? `${games} game x 1 poin` : `${games} game (ada yang bernilai lebih dari 1 poin)`,
      pts: b.gamePoints,
    },
    {
      k: 'skill',
      label: 'Skill Badges',
      sub: `${skills} badge, tiap 2 badge = 1 poin` + (b.skillLeftover ? ' (1 badge lagi untuk +1)' : ''),
      pts: b.skillPoints,
    },
    {
      k: 'ms',
      label: 'Bonus Milestone',
      sub: (msIdx >= 0 ? MS[msIdx].n + ' tercapai' : 'belum ada milestone tercapai') + facilSuffix,
      pts: b.mbonus,
    },
  ]

  return (
    <div className="pbd">
      <div className="pbd-h">Rincian Poin</div>
      <ul className="pbd-rows">
        {rows.map((r) => (
          <li key={r.k} className={'pbd-row' + (r.pts ? '' : ' zero')}>
            <span className="pbd-lab">
              {r.label}
              <span className="pbd-sub">{r.sub}</span>
            </span>
            <span className="pbd-pts">{r.pts}</span>
          </li>
        ))}
        <li className="pbd-row pbd-total">
          <span className="pbd-lab">Total</span>
          <span className="pbd-pts">{b.total}</span>
        </li>
        {/* Baris ekstra hanya muncul kalau bonus AI Agent / Build-a-thon diklaim. Sengaja DI BAWAH
            total dan diberi label lokal: klaim manual di perangkat ini, tidak ikut ke leaderboard,
            jadi tidak boleh diam-diam menggeser angka besar di atas. */}
        {b.buildathon > 0 && (
          <li className="pbd-row pbd-extra">
            <span className="pbd-lab">
              Arcade Build-a-thon<span className="pbd-sub">klaim lokal, tidak masuk leaderboard</span>
            </span>
            <span className="pbd-pts">+{b.buildathon}</span>
          </li>
        )}
        {b.task > 0 && (
          <li className="pbd-row pbd-extra">
            <span className="pbd-lab">
              Bonus AI Agent<span className="pbd-sub">klaim lokal, tidak masuk leaderboard</span>
            </span>
            <span className="pbd-pts">+{b.task}</span>
          </li>
        )}
        {(b.task > 0 || b.buildathon > 0) && (
          <li className="pbd-row pbd-total">
            <span className="pbd-lab">Total dengan bonus</span>
            <span className="pbd-pts">{b.grandTotal}</span>
          </li>
        )}
      </ul>
    </div>
  )
}
