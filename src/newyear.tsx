import React, { useEffect, useRef } from 'react'

// Dekorasi tema New Year 2027 (konsep serupa dengan tema Winter/Holiday di src/holiday.tsx):
// Pixel Firework Emblem di hero banner, ornamen gantung 8-bit, serta canvas kembang api
// dan konfeti emas lembut di latar belakang.

export interface NewYearElementProps {
  className?: string
  style?: React.CSSProperties
}

/**
 * Emblem starburst / kembang api piksel 8-bit untuk kedua sisi hero banner.
 * Memakai ulang kelas animasi bobbing (.pixel-tree-svg) dan kedip (.tree-light-1/2).
 */
export const PixelFireworkEmblem: React.FC<NewYearElementProps> = ({ className, style }) => (
  <svg
    className={`pixel-tree-svg ny-starburst-svg ${className || ''}`}
    style={style}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="New Year 2027 Pixel Starburst"
  >
    {/* Core */}
    <rect x="10" y="10" width="4" height="4" fill="#FFD54F" />
    <rect className="tree-light-1" x="11" y="11" width="2" height="2" fill="#FFFDE7" />

    {/* Cardinal rays */}
    <rect x="11" y="2" width="2" height="6" fill="#FFD54F" />
    <rect className="tree-light-2" x="11" y="0" width="2" height="2" fill="#FFF8E1" />
    <rect x="11" y="16" width="2" height="6" fill="#FFA726" />
    <rect className="tree-light-1" x="11" y="22" width="2" height="2" fill="#FFF8E1" />
    <rect x="2" y="11" width="6" height="2" fill="#FFD54F" />
    <rect className="tree-light-1" x="0" y="11" width="2" height="2" fill="#FFF8E1" />
    <rect x="16" y="11" width="6" height="2" fill="#FFA726" />
    <rect className="tree-light-2" x="22" y="11" width="2" height="2" fill="#FFF8E1" />

    {/* Diagonal sparkles */}
    <rect className="tree-light-1" x="4" y="4" width="2" height="2" fill="#A78BFA" />
    <rect x="6" y="6" width="2" height="2" fill="#FFD54F" />
    <rect className="tree-light-2" x="18" y="4" width="2" height="2" fill="#38BDF8" />
    <rect x="16" y="6" width="2" height="2" fill="#FFD54F" />
    <rect className="tree-light-2" x="4" y="18" width="2" height="2" fill="#38BDF8" />
    <rect x="6" y="16" width="2" height="2" fill="#FFA726" />
    <rect className="tree-light-1" x="18" y="18" width="2" height="2" fill="#FB7185" />
    <rect x="16" y="16" width="2" height="2" fill="#FFA726" />
  </svg>
)

const GoldStarOrnament: React.FC = () => (
  <svg className="xmas-svg-ornament" width="40" height="44" viewBox="0 0 14 15" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="0" width="2" height="3" fill="#FFF8E1" />
    <rect x="5" y="3" width="4" height="2" fill="#FFD54F" />
    <rect x="1" y="5" width="12" height="2" fill="#FFD54F" />
    <rect x="2" y="7" width="10" height="2" fill="#FFCA28" />
    <rect x="4" y="9" width="6" height="2" fill="#FFA000" />
    <rect x="3" y="11" width="3" height="2" fill="#FFCA28" />
    <rect x="8" y="11" width="3" height="2" fill="#FFCA28" />
    <rect x="2" y="13" width="2" height="2" fill="#FFD54F" />
    <rect x="10" y="13" width="2" height="2" fill="#FFD54F" />
    <rect x="6" y="5" width="2" height="3" fill="#FFFDE7" />
  </svg>
)

const DiscoBall: React.FC = () => (
  <svg className="xmas-svg-ornament" width="42" height="46" viewBox="0 0 14 15" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="0" width="4" height="2" fill="#FFD54F" />
    <rect x="4" y="2" width="6" height="2" fill="#C4B5FD" />
    <rect x="2" y="4" width="10" height="2" fill="#A78BFA" />
    <rect x="1" y="6" width="12" height="4" fill="#7C3AED" />
    <rect x="2" y="10" width="10" height="2" fill="#5B21B6" />
    <rect x="4" y="12" width="6" height="2" fill="#4C1D95" />
    {/* Facet highlights */}
    <rect x="4" y="4" width="2" height="2" fill="#FFFDE7" />
    <rect x="8" y="4" width="2" height="2" fill="#DDD6FE" />
    <rect x="2" y="6" width="2" height="2" fill="#38BDF8" />
    <rect x="6" y="6" width="2" height="2" fill="#FFF8E1" />
    <rect x="10" y="6" width="2" height="2" fill="#FDE68A" />
    <rect x="4" y="8" width="2" height="2" fill="#DDD6FE" />
    <rect x="8" y="8" width="2" height="2" fill="#38BDF8" />
    <rect x="6" y="10" width="2" height="2" fill="#FFD54F" />
  </svg>
)

const PartyPopper: React.FC<{ flip?: boolean }> = ({ flip }) => (
  <svg
    className="xmas-svg-ornament"
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    width="42"
    height="46"
    viewBox="0 0 14 15"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Confetti bursts */}
    <rect x="9" y="0" width="2" height="2" fill="#38BDF8" />
    <rect x="12" y="2" width="2" height="2" fill="#FB7185" />
    <rect x="7" y="2" width="2" height="2" fill="#FFF8E1" />
    <rect x="11" y="5" width="2" height="2" fill="#A78BFA" />
    {/* Cone */}
    <rect x="5" y="4" width="3" height="2" fill="#FFD54F" />
    <rect x="4" y="6" width="5" height="2" fill="#FFA726" />
    <rect x="3" y="8" width="5" height="2" fill="#FFD54F" />
    <rect x="2" y="10" width="4" height="2" fill="#F59E0B" />
    <rect x="1" y="12" width="3" height="2" fill="#D97706" />
    <rect x="4" y="8" width="2" height="1" fill="#FFFDE7" />
    <rect x="3" y="10" width="1" height="1" fill="#FB7185" />
  </svg>
)

const YearBadge2027: React.FC = () => (
  <svg className="xmas-svg-ornament" width="48" height="30" viewBox="0 0 24 15" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="0" width="22" height="15" rx="2" fill="#171B42" />
    <rect x="1" y="0" width="22" height="2" fill="#FFD54F" />
    <rect x="1" y="13" width="22" height="2" fill="#F59E0B" />
    <rect x="0" y="2" width="2" height="11" fill="#FFD54F" />
    <rect x="22" y="2" width="2" height="11" fill="#FFD54F" />
    {/* "27" pixel numerals */}
    <rect x="5" y="4" width="6" height="1.5" fill="#FFF8E1" />
    <rect x="9.5" y="5.5" width="1.5" height="2" fill="#FFD54F" />
    <rect x="5" y="7" width="6" height="1.5" fill="#FFF8E1" />
    <rect x="5" y="8.5" width="1.5" height="2" fill="#FFD54F" />
    <rect x="5" y="10" width="6" height="1.5" fill="#FFF8E1" />
    <rect x="13" y="4" width="6" height="1.5" fill="#FFF8E1" />
    <rect x="17.5" y="5.5" width="1.5" height="2" fill="#FFD54F" />
    <rect x="16" y="7.5" width="1.5" height="2" fill="#FFD54F" />
    <rect x="14.5" y="9.5" width="1.5" height="2" fill="#FFF8E1" />
  </svg>
)

/**
 * Ornamen gantung piksel New Year 2027 di sisi kiri dan kanan layar lebar.
 * Otomatis disembunyikan di bawah 1240px dan memudar saat navbar menyusut.
 */
export const NewYearOrnaments: React.FC = () => (
  <>
    <div className="hang-xmas-decor hang-xmas-left" aria-hidden="true">
      <div className="xmas-garland-trio">
        <div className="hanging-item sway-slow">
          <div className="hang-string ny-string" style={{ height: 24 }} />
          <GoldStarOrnament />
        </div>
        <div className="hanging-item sway-medium">
          <div className="hang-string ny-string" style={{ height: 48 }} />
          <DiscoBall />
        </div>
        <div className="hanging-item sway-bell">
          <div className="hang-string ny-string" style={{ height: 22 }} />
          <PartyPopper />
        </div>
      </div>
    </div>

    <div className="hang-xmas-decor hang-xmas-right" aria-hidden="true">
      <div className="xmas-garland-trio">
        <div className="hanging-item sway-bell">
          <div className="hang-string ny-string" style={{ height: 22 }} />
          <PartyPopper flip />
        </div>
        <div className="hanging-item sway-medium">
          <div className="hang-string ny-string" style={{ height: 44 }} />
          <YearBadge2027 />
        </div>
        <div className="hanging-item sway-slow">
          <div className="hang-string ny-string" style={{ height: 24 }} />
          <GoldStarOrnament />
        </div>
      </div>
    </div>
  </>
)

interface Confetti {
  x: number
  y: number
  w: number
  h: number
  speedY: number
  speedX: number
  rot: number
  rotSpeed: number
  color: string
  opacity: number
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  color: string
}

const COLORS = ['#FFD54F', '#FFF8E1', '#A78BFA', '#38BDF8', '#FB7185']

/**
 * Efek kembang api lembut + konfeti emas di latar belakang (pengganti HolidaySnow).
 * Dibatasi ~30 FPS, otomatis berhenti saat tab tidak aktif atau prefers-reduced-motion.
 */
export const NewYearFireworks: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const isMobile = width < 768
    const confettiCount = isMobile ? 16 : 32
    const sparkCount = isMobile ? 18 : 26

    const confetti: Confetti[] = Array.from({ length: confettiCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      w: Math.random() * 3 + 2.5,
      h: Math.random() * 2 + 1.8,
      speedY: Math.random() * 0.8 + 0.35,
      speedX: Math.random() * 0.4 - 0.2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.08,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: Math.random() * 0.4 + 0.22,
    }))

    const sparks: Spark[] = []
    let nextBurst = 400

    const spawnBurst = () => {
      // Kembang api ditaruh di tepi kiri/kanan atau bagian atas supaya tidak mengganggu teks tengah
      const cx =
        Math.random() < 0.5
          ? width * (0.08 + Math.random() * 0.22)
          : width * (0.7 + Math.random() * 0.22)
      const cy = height * (0.12 + Math.random() * 0.36)
      const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)]
      const altColor = Math.random() < 0.5 ? '#FFF8E1' : '#FFD54F'
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.14
        const speed = 1.1 + Math.random() * 2.1
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 28 + Math.floor(Math.random() * 18),
          size: Math.random() < 0.4 ? 3 : 2,
          color: i % 3 === 0 ? altColor : baseColor,
        })
      }
    }

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    let isHidden = document.hidden
    const handleVisibility = () => {
      isHidden = document.hidden
    }

    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibility)

    // Satu burst awal agar langsung terasa hidup saat halaman terbuka
    spawnBurst()

    let animId = 0
    let lastTime = 0
    const FPS_INTERVAL = 1000 / 30

    const draw = (time: number) => {
      animId = requestAnimationFrame(draw)
      if (isHidden) return

      const delta = time - lastTime
      if (delta < FPS_INTERVAL) return
      lastTime = time - (delta % FPS_INTERVAL)

      nextBurst -= delta
      if (nextBurst <= 0 && sparks.length < sparkCount * 3) {
        spawnBurst()
        nextBurst = 1400 + Math.random() * 1100
      }

      ctx.clearRect(0, 0, width, height)

      // Konfeti jatuh halus
      for (const c of confetti) {
        ctx.save()
        ctx.translate(c.x, c.y)
        ctx.rotate(c.rot)
        ctx.globalAlpha = c.opacity
        ctx.fillStyle = c.color
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h)
        ctx.restore()

        c.y += c.speedY
        c.x += c.speedX + Math.sin(c.y * 0.015) * 0.25
        c.rot += c.rotSpeed

        if (c.y > height + 8) {
          c.y = -8
          c.x = Math.random() * width
        }
        if (c.x > width + 8) c.x = -8
        if (c.x < -8) c.x = width + 8
      }

      // Percikan kembang api 8-bit (kotak kecil)
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.96
        s.vy = s.vy * 0.96 + 0.04
        s.life += 1
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1)
          continue
        }
        const alpha = (1 - s.life / s.maxLife) * 0.85
        ctx.globalAlpha = alpha
        ctx.fillStyle = s.color
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size)
      }
      ctx.globalAlpha = 1
    }

    animId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="holiday-snow-canvas ny-canvas" aria-hidden="true" />
}
