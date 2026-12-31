import React from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion'
import * as Tooltip from '@radix-ui/react-tooltip'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import ErrorBoundary from './ErrorBoundary'
import { ProfileProvider } from './profile'
import { HALLOWEEN, HOLIDAY, NEW_YEAR } from './config'
import './index.css'

// Tema musiman mengganti palet lewat class di <html> (lihat blok html.halloween / html.holiday / html.newyear di index.css).
// Dipasang sebelum render supaya tidak ada kedipan warna lama.
document.documentElement.classList.toggle('halloween', HALLOWEEN)
document.documentElement.classList.toggle('holiday', HOLIDAY)
document.documentElement.classList.toggle('newyear', NEW_YEAR)

const rootEl = document.getElementById('root')
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <ErrorBoundary>
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">
            <Tooltip.Provider delayDuration={250} skipDelayDuration={400}>
              <BrowserRouter>
                <ProfileProvider>
                  <App />
                </ProfileProvider>
              </BrowserRouter>
            </Tooltip.Provider>
          </MotionConfig>
        </LazyMotion>
      </ErrorBoundary>
      <Analytics />
      <SpeedInsights />
    </React.StrictMode>
  )
}

// Moved out of an inline <script> in index.html so the CSP can stay script-src
// 'self'. Registering after the bundle loads instead of on window load costs
// nothing: the worker only matters from the second visit onward.
// Hanya di production. Di dev, worker ini meng-cache URL modul Vite yang
// hash-nya berubah tiap re-optimize dependensi, jadi halaman bisa kebagian
// campuran modul lama dan baru: dua salinan React sekaligus, lalu "Invalid
// hook call". Sekalian bersihkan worker sisa dari dev sebelumnya.
if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  } else {
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => regs.forEach((r) => r.unregister()))
      .catch(() => {})
  }
}
