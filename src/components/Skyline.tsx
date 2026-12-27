import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const artworks = ['sunset', 'linework', 'engraving', 'silhouette', 'pixel'];

export default function Skyline() {
  const [artwork, setArtwork] = useState(0);
  return <figure className="skyline">
    <button className="skyline-button" onClick={() => setArtwork((artwork + 1) % artworks.length)} aria-label={`Bratislava skyline, ${artworks[artwork]} artwork. Click to change illustration.`}>
      <AnimatePresence initial={false}>
        <motion.div key={artwork} className="skyline-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .18, ease: 'easeOut' }}>
          <img src={`/assets/skyline-${artworks[artwork]}.png`} className={`skyline-image theme-sensitive${artwork === 0 ? ' sunset-light' : ''}`} width="776" height="158" alt="Bratislava Castle, Old Town, and the SNP Bridge over the Danube" />
          {artwork === 0 && <svg className="sunset-dark theme-sensitive" viewBox="0 0 776 158" width="776" height="158" aria-hidden="true">
            <image href="/assets/ab7fcf89d07b1d37.svg" x="4" y="20" width="768" height="102" />
            <image href="/assets/279aa810f447b8a2.svg" x="1.2" y="31.5" width="246.6" height="91.292" />
            <image href="/assets/ce714989bcd10746.svg" x="179.3" y="11.25" width="368.5" height="111.55" />
            <image href="/assets/8637258d05bebf92.svg" x="536.2" y="16.3" width="239.5" height="106.4" />
            <image href="/assets/11618e66cea656d4.svg" x="1" y="121" width="774" height="27.7" />
          </svg>}
        </motion.div>
      </AnimatePresence>
    </button>
    <figcaption>Located in Bratislava, Slovakia.</figcaption>
  </figure>;
}
