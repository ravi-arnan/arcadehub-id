import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'
import { m, AnimatePresence } from 'framer-motion'
import { titleFor } from '../routes'
import SpaceFX from '../SpaceFX'
import Nav from './Nav'
import Footer from './Footer'
import Deadline from './Deadline'
import RouteSkeleton from './RouteSkeleton'

// Tombol masukan (pakai Radix Popover) di-defer, tidak kritis untuk render awal.
const FeedbackBubble = lazy(() => import('../FeedbackBubble'))
// Modal pengumuman admin, isinya di config.ts (ANNOUNCEMENT).
const Announcement = lazy(() => import('../Announcement'))

export default function Layout() {
  const location = useLocation()
  useEffect(() => {
    document.title = titleFor(location.pathname)
  }, [location.pathname])

  // Topbar menyusut jadi pil setelah halaman di-scroll sedikit. Ambangnya
  // ditandai sentinel yang diparkir 20px dari puncak dokumen (lihat
  // .topbar-sentinel): begitu dia keluar viewport, state flip. Pakai
  // IntersectionObserver, bukan listener scroll, supaya scroll tidak memicu
  // re-render sama sekali, cuma satu flip saat lewat batas.
  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className={'page' + (stuck ? ' page-stuck' : '')}>
      <SpaceFX />
      <div className="topbar-sentinel" ref={sentinelRef} aria-hidden="true" />

      <header className={'topbar' + (stuck ? ' stuck' : '')}>
        <div className="topbar-inner">
          <Link to="/" className="brand">
            <span className="brand-title">ARCADE HUB</span>
          </Link>
          <Nav />
        </div>
      </header>

      <main className="main">
        <div className="app">
          <Deadline />
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.16, ease: 'easeOut' } }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.08, ease: 'easeIn' } }}
            >
              <Suspense fallback={<RouteSkeleton />}>
                <Outlet />
              </Suspense>
            </m.div>
          </AnimatePresence>
        </div>
      </main>

      <Footer />
      <Suspense fallback={null}>
        <FeedbackBubble />
      </Suspense>
      <Suspense fallback={null}>
        <Announcement />
      </Suspense>
    </div>
  )
}
