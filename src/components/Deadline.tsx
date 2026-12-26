import { useEffect, useState } from 'react'
import { ARCADE_END, getCountdown } from '../points'
import { IconClock } from '../icons'

// Format tanggal penutupan diturunkan dari ARCADE_END supaya tidak pernah out-of-sync.
// Tanpa timeZone eksplisit, browser di WITA/WIT menampilkan tanggal/jam lokal yang beda dari IST/WIB.
const CLOSE_IST = ARCADE_END.toLocaleString('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Kolkata',
})
const CLOSE_WIB = ARCADE_END.toLocaleString('id-ID', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Jakarta',
})

// Hitung mundur ke penutupan Google Skills Arcade Season 2026.
export default function Deadline() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(t)
  }, [])

  const { closed, days, hours, minutes } = getCountdown(ARCADE_END, now)
  if (closed) {
    return (
      <section className="dlcard closed" aria-label="Status penutupan Arcade Season 2026">
        <div className="dlcard-info">
          <div className="dlcard-h">
            <IconClock width="14" height="14" className="dl-ic" />
            <span>Arcade Season 2026</span>
          </div>
          <div className="dlcard-title">Program telah berakhir</div>
          <div className="dlcard-meta">
            {CLOSE_IST} IST ({CLOSE_WIB} WIB). Menunggu email final points tally dan undangan Prize Counter 2026 awal 2027.
          </div>
        </div>
      </section>
    )
  }

  const urgent = days < 7
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    <section
      className={'dlcard' + (urgent ? ' urgent' : '')}
      role="timer"
      aria-live="off"
      aria-label="Hitung mundur penutupan Arcade Season 2026"
    >
      <div className="dlcard-info">
        <div className="dlcard-h">
          <IconClock width="14" height="14" className="dl-ic" />
          <span>Arcade Season 2026</span>
        </div>
        <div className="dlcard-title">Berakhir dalam</div>
        <div className="dlcard-meta">{CLOSE_IST} IST ({CLOSE_WIB} WIB)</div>
      </div>
      <div className="dlcard-grid">
        <div className="dlcard-box">
          <span className="dlcard-num">{pad(days)}</span>
          <span className="dlcard-unit">Hari</span>
        </div>
        <div className="dlcard-box">
          <span className="dlcard-num">{pad(hours)}</span>
          <span className="dlcard-unit">Jam</span>
        </div>
        <div className="dlcard-box">
          <span className="dlcard-num">{pad(minutes)}</span>
          <span className="dlcard-unit">Menit</span>
        </div>
      </div>
    </section>
  )
}
