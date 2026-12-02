import React, { useEffect, useRef } from 'react'

// Dekorasi resmi tema Winter / Holiday Desember Google Cloud Arcade (go.skills.google/arcade).
// Menggunakan aset SVG piksel resmi: Pixel Christmas Tree, Hanging Ornaments, dan efek salju turun (SnowCanvas).

export interface HolidayElementProps {
  className?: string
  style?: React.CSSProperties
}

/**
 * Pixel Christmas Tree SVG 8-bit resmi Google Cloud Arcade
 * Dilengkapi lampu berkelip (tree-light-1/2) dan gerakan mengambang halus (treeBob).
 */
export const PixelTree: React.FC<HolidayElementProps> = ({ className, style }) => (
  <svg
    className={`pixel-tree-svg ${className || ''}`}
    style={style}
    viewBox="0 0 24 30"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Holiday Pixel Tree"
  >
    {/* Pixel Star */}
    <rect x="11" y="0" width="2" height="2" fill="#FFD54F" />
    <rect x="8" y="2" width="8" height="2" fill="#FFEE58" />
    <rect x="10" y="4" width="4" height="1" fill="#FFD54F" />
    <rect x="9" y="5" width="2" height="2" fill="#FFB300" />
    <rect x="13" y="5" width="2" height="2" fill="#FFB300" />
    <rect className="tree-light-1" x="11" y="2" width="2" height="2" fill="#FFF9C4" />

    {/* Tree Body */}
    <rect x="10" y="7" width="4" height="3" fill="#2E7D32" />
    <rect x="8" y="10" width="8" height="3" fill="#388E3C" />
    <rect x="6" y="13" width="12" height="4" fill="#2E7D32" />
    <rect x="4" y="17" width="16" height="4" fill="#388E3C" />
    <rect x="2" y="21" width="20" height="4" fill="#1B5E20" />
    <rect x="10" y="25" width="4" height="4" fill="#6D4C41" />

    {/* Twinkling Lights */}
    <rect className="tree-light-1" x="9" y="11" width="2" height="2" fill="#FF5252" />
    <rect className="tree-light-2" x="13" y="14" width="2" height="2" fill="#FFD54F" />
    <rect className="tree-light-1" x="7" y="18" width="2" height="2" fill="#4FC3F7" />
    <rect className="tree-light-2" x="15" y="19" width="2" height="2" fill="#FF5252" />
    <rect className="tree-light-1" x="6" y="22" width="2" height="2" fill="#FFD54F" />
    <rect className="tree-light-2" x="12" y="22" width="2" height="2" fill="#FF8A80" />
    <rect className="tree-light-1" x="17" y="22" width="2" height="2" fill="#81D4FA" />
  </svg>
)

const RedBauble: React.FC = () => (
  <svg className="xmas-svg-ornament" width="42" height="48" viewBox="0 0 14 16" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="0" width="4" height="2" fill="#FFD54F" />
    <rect x="4" y="2" width="6" height="2" fill="#B71C1C" />
    <rect x="2" y="4" width="10" height="2" fill="#E53935" />
    <rect x="1" y="6" width="12" height="5" fill="#D32F2F" />
    <rect x="2" y="11" width="10" height="2" fill="#B71C1C" />
    <rect x="4" y="13" width="6" height="2" fill="#8E0000" />
    <rect x="3" y="5" width="2" height="2" fill="#FFCDD2" />
    <rect x="1" y="8" width="12" height="1" fill="#FFD54F" />
    <rect x="3" y="9" width="2" height="1" fill="#FFD54F" />
    <rect x="9" y="9" width="2" height="1" fill="#FFD54F" />
  </svg>
)

const GreenBauble: React.FC = () => (
  <svg className="xmas-svg-ornament" width="42" height="48" viewBox="0 0 14 16" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="0" width="4" height="2" fill="#FFD54F" />
    <rect x="4" y="2" width="6" height="2" fill="#1B5E20" />
    <rect x="2" y="4" width="10" height="2" fill="#2E7D32" />
    <rect x="1" y="6" width="12" height="5" fill="#388E3C" />
    <rect x="2" y="11" width="10" height="2" fill="#2E7D32" />
    <rect x="4" y="13" width="6" height="2" fill="#1B5E20" />
    <rect x="3" y="5" width="2" height="2" fill="#C8E6C9" />
    <rect x="1" y="8" width="12" height="1" fill="#FFD54F" />
    <rect x="6" y="7" width="2" height="3" fill="#E53935" />
  </svg>
)

const CandyCane: React.FC<{ flip?: boolean }> = ({ flip }) => (
  <svg
    className="xmas-svg-ornament"
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    width="38"
    height="54"
    viewBox="0 0 12 17"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="4" y="0" width="4" height="2" fill="#FFF" />
    <rect x="2" y="1" width="2" height="3" fill="#D32F2F" />
    <rect x="8" y="1" width="2" height="3" fill="#5D4037" />
    <rect x="2" y="4" width="2" height="2" fill="#FFF" />
    <rect x="8" y="4" width="2" height="2" fill="#FFF" />
    <rect x="8" y="6" width="2" height="2" fill="#D32F2F" />
    <rect x="8" y="8" width="2" height="2" fill="#FFF" />
    <rect x="8" y="10" width="2" height="2" fill="#5D4037" />
    <rect x="8" y="12" width="2" height="2" fill="#FFF" />
    <rect x="8" y="14" width="2" height="2" fill="#D32F2F" />
    <rect x="8" y="16" width="2" height="1" fill="#FFF" />
  </svg>
)

const HolidayBell: React.FC = () => (
  <svg className="xmas-svg-ornament" width="44" height="48" viewBox="0 0 14 15" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="1" width="3" height="2" fill="#2E7D32" />
    <rect x="8" y="1" width="3" height="2" fill="#2E7D32" />
    <rect x="6" y="1" width="2" height="2" fill="#E53935" />
    <rect x="5" y="3" width="4" height="2" fill="#FFD54F" />
    <rect x="4" y="5" width="6" height="3" fill="#FFCA28" />
    <rect x="3" y="8" width="8" height="3" fill="#FFB300" />
    <rect x="1" y="11" width="12" height="2" fill="#FFA000" />
    <rect x="5" y="5" width="1" height="5" fill="#FFF9C4" />
    <rect x="6" y="13" width="2" height="2" fill="#D32F2F" />
  </svg>
)

/**
 * Ornamen gantung piksel di sisi kiri & kanan layar lebar (disembunyikan di layar kecil agar tidak menutupi konten).
 */
export const HolidayOrnaments: React.FC = () => (
  <>
    <div className="hang-xmas-decor hang-xmas-left" aria-hidden="true">
      <div className="xmas-garland-trio">
        <div className="hanging-item sway-slow">
          <div className="hang-string" style={{ height: 24 }} />
          <RedBauble />
        </div>
        <div className="hanging-item sway-medium">
          <div className="hang-string" style={{ height: 46 }} />
          <CandyCane />
        </div>
        <div className="hanging-item sway-bell">
          <div className="hang-string" style={{ height: 20 }} />
          <HolidayBell />
        </div>
      </div>
    </div>

    <div className="hang-xmas-decor hang-xmas-right" aria-hidden="true">
      <div className="xmas-garland-trio">
        <div className="hanging-item sway-bell">
          <div className="hang-string" style={{ height: 20 }} />
          <HolidayBell />
        </div>
        <div className="hanging-item sway-medium">
          <div className="hang-string" style={{ height: 46 }} />
          <CandyCane flip />
        </div>
        <div className="hanging-item sway-slow">
          <div className="hang-string" style={{ height: 24 }} />
          <GreenBauble />
        </div>
      </div>
    </div>
  </>
)

interface Flake {
  x: number
  y: number
  r: number
  speedY: number
  speedX: number
  opacity: number
}

/**
 * Efek salju turun lembut di latar belakang (mengikuti #snowCanvas resmi Arcade Desember).
 * Dibatasi ~30 FPS, otomatis berhenti saat tab tidak aktif atau prefers-reduced-motion.
 */
export const HolidaySnow: React.FC = () => {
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
    const count = isMobile ? 24 : 52

    const flakes: Flake[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.4 + 1.2,
      speedY: Math.random() * 1.1 + 0.5,
      speedX: Math.random() * 0.6 - 0.3,
      opacity: Math.random() * 0.5 + 0.25,
    }))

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

    let animId = 0
    let lastTime = 0
    const FPS_INTERVAL = 1000 / 30

    const drawSnow = (time: number) => {
      animId = requestAnimationFrame(drawSnow)
      if (isHidden) return

      const delta = time - lastTime
      if (delta < FPS_INTERVAL) return
      lastTime = time - (delta % FPS_INTERVAL)

      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`
        ctx.fill()

        f.y += f.speedY
        f.x += f.speedX + Math.sin(f.y * 0.01) * 0.28

        if (f.y > height) {
          f.y = -8
          f.x = Math.random() * width
        }
        if (f.x > width) f.x = 0
        if (f.x < 0) f.x = width
      }
    }

    animId = requestAnimationFrame(drawSnow)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="holiday-snow-canvas" aria-hidden="true" />
}
