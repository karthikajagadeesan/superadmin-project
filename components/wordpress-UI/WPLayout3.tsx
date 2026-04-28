'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { GridEntry } from './types'
import WPVideoCard from './WPVideoCard'
import WPPopup from './WPPopup'

interface Props { entries: GridEntry[] }

function getOffsetPattern(total: number): number[] {
  return total <= 8 ? [-30, 30, 0, -30, 30] : [0, 30, 0, -30, 0]
}

function groupEntries(entries: GridEntry[]): GridEntry[][] {
  const total   = entries.length
  const pattern = total > 8 ? [1, 2, 1, 1, 1, 2, 1] : [1, 1]
  const groups: GridEntry[][] = []
  let i = 0, patIdx = 0
  while (i < total) {
    const count = pattern[patIdx % pattern.length]
    groups.push(entries.slice(i, i + count))
    i += count
    patIdx++
  }
  return groups
}

export default function WPLayout3({ entries }: Props) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [popupIndex,   setPopupIndex]   = useState<number | null>(null)

  const title        = entries[0]?.s_title
  const description  = entries[0]?.s_cont
  const groups       = groupEntries(entries)
  const offsetPattern = getOffsetPattern(entries.length)
  
  const VISIBLE_COLS = 7
  const GAP_PX       = 20
  const maxSlide     = Math.max(0, groups.length - VISIBLE_COLS)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(s => (s >= maxSlide ? 0 : s + 1))
    }, 4000)
    return () => clearInterval(timer)
  }, [maxSlide])

  return (
    <section className="s22_master3">
      <div className="sec_title">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {/* Desktop: Grid with per-card fade effects */}
      <div className=" relative overflow-hidden hidden sm:block">
        <div
          className="swiper-wrapper gridlists flex transition-transform duration-300"
          style={{ 
            transform: `translateX(calc(-${currentSlide} * (100% + ${GAP_PX}px) / ${VISIBLE_COLS}))`,
            gap: `${GAP_PX}px`,
            alignItems: 'center'
          }}
        >
          {groups.map((group, slideIdx) => {
            const posInView = slideIdx - currentSlide
            let offsetPx = 0
            if (group.length === 1 && posInView >= 0 && posInView < VISIBLE_COLS) {
              offsetPx = offsetPattern[posInView % offsetPattern.length] ?? 0
            }

            const isSide = (posInView === 0 || posInView === 1 || posInView === 5 || posInView === 6)

            return (
              <div
                key={slideIdx}
                className={`swiper-slide flex-shrink-0 flex flex-col gap-[20px]`}
                style={{
                  width: `calc((100% - ${(VISIBLE_COLS - 1) * GAP_PX}px) / ${VISIBLE_COLS})`,
                  transform: `translateY(${offsetPx}px)`,
                  transition: 'transform 0.45s cubic-bezier(.22,.9,.35,1)',
                  willChange: 'transform' 
                }}
              >
                {group.map((entry, entryInCol) => {
                  const globalIdx = entries.indexOf(entry)
                  
                  let fadeEffect: 'none' | 'top' | 'bottom' = 'none'
                  if (isSide) {
                    if (offsetPx < 0) fadeEffect = 'top'
                    if (offsetPx > 0) fadeEffect = 'bottom'
                    
                    if (group.length === 2) {
                       if (entryInCol === 0) fadeEffect = 'top'
                       if (entryInCol === 1) fadeEffect = 'bottom'
                    }
                  }

                  return (
                    <WPVideoCard
                      key={entry.id ?? globalIdx}
                      entry={entry}
                      index={globalIdx}
                      fadeEffect={fadeEffect}
                      className="s22_col gridlist"
                      onClick={() => setPopupIndex(globalIdx)}
                    />
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      {/* Synchronized Navigation (Layout 4 style) for Desktop */}
      <div className="hidden sm:flex justify-end gap-4 mt-10">
        <button
          className={`w-12 h-12 border border-input rounded-md flex items-center justify-center transition-all bg-background hover:bg-accent hover:text-accent-foreground ${currentSlide === 0 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={() => setCurrentSlide(s => Math.max(0, s - 1))}
          disabled={currentSlide === 0}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          className={`w-12 h-12 border border-input rounded-md flex items-center justify-center transition-all bg-background hover:bg-accent hover:text-accent-foreground ${currentSlide >= maxSlide ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={() => setCurrentSlide(s => Math.min(maxSlide, s + 1))}
          disabled={currentSlide >= maxSlide}
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile grid remains with its original slider */}
      <div className="s22_slider_wrapper block sm:hidden">
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300"
            style={{ transform: `translateX(-${currentSlide * 50}%)` }}
          >
            {entries.map((entry, idx) => (
              <div key={entry.id ?? idx} className="swiper-slide s22_col flex-shrink-0 w-1/2 px-2">
                <div className="s22_image">
                  <WPVideoCard
                    entry={entry}
                    index={idx}
                    className=""
                    onClick={() => setPopupIndex(idx)}
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide(s => Math.max(0, s - 1))}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-background border border-input rounded-full w-10 h-10 flex items-center justify-center shadow z-10"
          >‹</button>
          <button
            onClick={() => setCurrentSlide(s => Math.min(entries.length - 2, s + 1))}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-background border border-input rounded-full w-10 h-10 flex items-center justify-center shadow z-10"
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
