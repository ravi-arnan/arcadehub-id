import { memo } from 'react'
import { useNavigate } from 'react-router-dom'
import { CONFIG } from '../config'
import { IconArrowRight } from '../icons'

export interface BuildathonHighlightProps {
  score?: unknown
}

export const BuildathonHighlight = memo(function BuildathonHighlight({}: BuildathonHighlightProps) {
  const navigate = useNavigate()

  return (
    <div className="bh-pair">
      <article className="card bh-card">
        <div className="bh-media">
          <img
            src="/img/arcade/buildathon-robo.webp"
            alt="Arcade Build-a-thon: Deploy Your AI Agent"
            className="bh-img"
            width="600"
            height="400"
            loading="lazy"
          />
        </div>

        <div className="bh-content">
          <h2 className="bh-title">
            Arcade Build-a-thon:
            <span className="bh-title-sub">Deploy Your AI Agent</span>
          </h2>

          <p className="bh-lead">
            Tantangan membangun dan mendeploy public AI agent ke Cloud Run dalam hitungan menit.
          </p>

          <p className="bh-desc">
            Peserta melatih AI agent sebagai Evaluator, Navigator, atau Researcher untuk meraih hingga <b className="bh-gold">7 Poin Arcade:</b>
          </p>

          <ul className="bh-rewards">
            <li className="bh-reward-line">
              <b className="bh-gold">6 Poin Arcade</b> untuk build, deploy, dan verifikasi agent.
            </li>
            <li className="bh-reward-line">
              <b className="bh-gold">1 Poin Bonus</b> untuk posting screen recording live agent di media sosial dengan hashtag:
              <br />
              <code className="bh-reward-code">#GoogleCloudArcade #GEAR #Arcadebuildathon</code>
            </li>
          </ul>

          <p className="bh-deadline-text">
            Status: <b>Ditutup (25 Des 2026, 23:59 IST / 26 Des, 01:29 WIB)</b>
          </p>

          <div className="bh-actions">
            <a
              href={CONFIG.buildathonUrl}
              target="_blank"
              rel="noreferrer"
              className="bh-btn bh-btn-primary"
            >
              Lihat detail challenge
            </a>
            <button
              type="button"
              className="bh-btn bh-btn-secondary"
              onClick={() => navigate('/')}
            >
              Cek di Poin Saya <IconArrowRight width="12" height="12" />
            </button>
          </div>
        </div>
      </article>

      <article className="card bh-card">
        <div className="bh-media">
          <img
            src="/img/arcade/buildathon-giveaway.webp"
            alt="Arcade Build-a-thon Giveaway: Naik 1 Tier Otomatis"
            className="bh-img"
            width="600"
            height="400"
            loading="lazy"
          />
        </div>

        <div className="bh-content">
          <h2 className="bh-title">
            Arcade Build-a-thon
            <span className="bh-title-sub">Giveaway</span>
          </h2>

          <p className="bh-lead">
            Ringkasan aturan kenaikan 1 tier otomatis untuk peserta yang lolos verifikasi sebelum penutupan Season 2026.
          </p>

          <p className="bh-desc">
            Peserta yang menyelesaikan dan memverifikasi course <b className="bh-gold">Deploy Your AI Agent</b> mendapat kenaikan 1 tier otomatis:
          </p>

          <ul className="bh-rewards">
            <li className="bh-reward-line">
              <b className="bh-gold">18-49 poin</b> naik otomatis ke <b>Trooper Tier (50 poin)</b>.
            </li>
            <li className="bh-reward-line">
              <b className="bh-gold">55-74 poin</b> naik otomatis ke <b>Ranger Tier (75 poin)</b>.
            </li>
            <li className="bh-reward-line">
              <b>Syarat wajib:</b> ambang 18 atau 55 poin harus sudah tercapai <b>sebelum</b> poin Build-a-thon ditambahkan. Peserta yang sudah verifikasi pada 23 Nov - 10 Des otomatis ikut ter-upgrade.
            </li>
          </ul>

          <div className="bh-actions">
            <a
              href={CONFIG.buildathonGiveawayUrl}
              target="_blank"
              rel="noreferrer"
              className="bh-btn bh-btn-primary"
            >
              Lihat aturan resmi
            </a>
            <a
              href={CONFIG.buildathonFaqUrl}
              target="_blank"
              rel="noreferrer"
              className="bh-btn bh-btn-secondary"
            >
              FAQ Build-a-thon <IconArrowRight width="12" height="12" />
            </a>
          </div>
        </div>
      </article>
    </div>
  )
})
