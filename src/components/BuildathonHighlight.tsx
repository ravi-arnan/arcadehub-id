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
    <div className="card bh-card">
      <div className="bh-grid">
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
            What kind of AI agent would you build if you could launch it today?
          </p>

          <p className="bh-desc">
            Give your own AI agent a real job: train it to act as an Evaluator, Navigator, or Researcher.
            Take it live in minutes, and <b className="bh-gold">score up to 7 Arcade points:</b>
          </p>

          <div className="bh-rewards">
            <p className="bh-reward-line">
              <b className="bh-gold">6 Arcade Points</b> for building, deploying and verifying your agent.
            </p>
            <p className="bh-reward-line">
              <b className="bh-gold">1 Bonus Arcade Point</b> for posting a screen recording of your live agent on social media with:
              <br />
              <code className="bh-reward-code">#GoogleCloudArcade #GEAR #Arcadebuildathon</code>
            </p>
            <p className="bh-reward-line">
              <b className="bh-gold">Giveaway Naik 1 Tier:</b> poin awal <b>18-49</b> naik ke <b>Trooper (50)</b>, poin awal <b>55-74</b> naik ke <b>Ranger (75)</b>. Ambang 18/55 wajib tercapai <b>sebelum</b> poin Build-a-thon masuk.{' '}
              <a href={CONFIG.buildathonGiveawayUrl} target="_blank" rel="noreferrer">Lihat aturan resmi</a>.
            </p>
          </div>

          <p className="bh-deadline-text">
            Batas Submission Form: <b>25 Desember 2026, 23:59 IST (26 Des 2026, 01:29 WIB)</b>
          </p>

          <div className="bh-actions">
            <a
              href={CONFIG.buildathonUrl}
              target="_blank"
              rel="noreferrer"
              className="bh-btn bh-btn-primary"
            >
              Get started!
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
      </div>
    </div>
  )
})
