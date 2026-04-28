'use client'

import { useState } from 'react'
import { GridEntry } from './types'
import WPVideoCard from './WPVideoCard'
import WPPopup from './WPPopup'

interface Props { entries: GridEntry[] }

export default function WPLayout1({ entries }: Props) {
  const [popupIndex, setPopupIndex] = useState<number | null>(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  const title       = entries[0]?.s_title
  const description = entries[0]?.s_cont

  return (
    <section className="s22_master">
      {/* Section Title */}
      <div className="sec_title">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {/* Desktop: Tilted Fan Grid — d_t_v hidden on mobile via CSS */}
      <div className="s22_master">
        <div className="s22_row d_t_v">
          {entries.map((entry, idx) => (
            <WPVideoCard
              key={entry.id ?? idx}
              entry={entry}
              index={idx}
              className="s22_col deck_grid popvideo"
              onClick={() => setPopupIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Mobile: simple slider — s22_slider_wrapper hidden on desktop via CSS */}
      <div className="s22_slider_wrapper">
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300"
            style={{ transform: `translateX(-${currentSlide * 50}%)` }}
          >
            {entries.map((entry, idx) => (
              <div
                key={entry.id ?? idx}
                className="swiper-slide s22_col flex-shrink-0 w-1/2 px-2"
              >
                <WPVideoCard
                  entry={entry}
                  index={idx}
                  className="s22_image"
                  onClick={() => setPopupIndex(idx)}
                />
              </div>
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide(s => Math.max(0, s - 1))}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow z-10"
          >‹</button>
          <button
            onClick={() => setCurrentSlide(s => Math.min(entries.length - 2, s + 1))}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow z-10"
          >›</button>
        </div>
      </div>

      {popupIndex !== null && (
        <WPPopup
          entries={entries}
          currentIndex={popupIndex}
          onClose={() => setPopupIndex(null)}
          onNavigate={setPopupIndex}
        />
      )}
    </section>
  )
}
