// Banner resmi Google Cloud Arcade global (go.skills.google/arcade)
// Menggunakan banner resmi responsif Desember 2026: header-desktop.webp di desktop dan header-mobile.webp di mobile.
// Dilengkapi dekorasi Pixel Tree selama tema HOLIDAY = true, PixelFireworkEmblem saat NEW_YEAR = true, atau Pixel Diya saat DIWALI = true.
import { memo } from 'react'
import { DIWALI, HOLIDAY, NEW_YEAR } from '../config'
import { PixelDiya } from '../diwali'
import { PixelTree } from '../holiday'
import { PixelFireworkEmblem } from '../newyear'

export default memo(function ArcadeHero() {
  return (
    <div className="ahero" role="img" aria-label="Google Cloud Arcade: The Arcade">
      <picture>
        <source
          media="(max-width: 640px)"
          srcSet="/img/arcade/header-mobile.webp?v=dec1"
          width="1200"
          height="836"
        />
        <img
          src="/img/arcade/header-desktop.webp?v=dec1"
          alt="Google Cloud Arcade: The Arcade"
          className="ahero-img"
          width="2400"
          height="538"
          loading="eager"
          decoding="async"
        />
      </picture>
      {NEW_YEAR && (
        <>
          <div className="ah-tree ah-tree-left" aria-hidden="true">
            <PixelFireworkEmblem />
          </div>
          <div className="ah-tree ah-tree-right" aria-hidden="true">
            <PixelFireworkEmblem />
          </div>
        </>
      )}
      {HOLIDAY && (
        <>
          <div className="ah-tree ah-tree-left" aria-hidden="true">
            <PixelTree />
          </div>
          <div className="ah-tree ah-tree-right" aria-hidden="true">
            <PixelTree />
          </div>
        </>
      )}
      {DIWALI && (
        <>
          <div className="ah-diya ah-diya-left" aria-hidden="true">
            <PixelDiya />
          </div>
          <div className="ah-diya ah-diya-right" aria-hidden="true">
            <PixelDiya />
          </div>
        </>
      )}
    </div>
  )
})
