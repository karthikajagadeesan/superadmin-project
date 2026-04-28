'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { GridEntry } from './types'
import WPVideoCard from './WPVideoCard'
import WPPopup from './WPPopup'

interface Props { entries: GridEntry[] }

const ITEM_HEIGHTS = ['40vh', '55vh', '30vh', '38vh', '50vh', '35vh', '60vh', '52vh']
const PAGE_SIZE = 8

export default function WPLayout4({ entries }: Props) {
  const [page,       setPage]       = useState(0)
  const [popupIndex, setPopupIndex] = useState<number | null>(null)
  const [numCols,    setNumCols]    = useState(4)

  const [offset,     setOffset]     = useState(0)
  const [slideDir,   setSlideDir]   = useState<'left' | 'right' | null>(null)
  const [animKey,    setAnimKey]    = useState(0)

  const title       = "Testimonial"
  const description = "Hear what our customers have to say about their experience with us."

  const totalItems = entries.length
  const maxOffset  = Math.max(0, totalItems - PAGE_SIZE)
  const maxStep    = Math.floor(maxOffset / 2)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setNumCols(1)
      else if (window.innerWidth < 1024) setNumCols(2)
      else if (window.innerWidth < 1250) setNumCols(3)
      else setNumCols(4)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const pageEntries = useMemo(() => {
    return entries.slice(offset, offset + PAGE_SIZE)
  }, [entries, offset])

  const columns = useMemo(() => {
    const cols: { entry: GridEntry; globalIdx: number; height: string }[][] =
      Array.from({ length: numCols }, () => [])
    pageEntries.forEach((entry, idx) => {
      const globalIdx = offset + idx
      const height    = ITEM_HEIGHTS[idx % ITEM_HEIGHTS.length]
      cols[idx % numCols].push({ entry, globalIdx, height })
    })
    return cols
  }, [pageEntries, offset, numCols])

  const handleNext = () => {
    if (offset + 2 > maxOffset) return
    setSlideDir('left')
    setAnimKey(k => k + 1)
    setOffset(o => Math.min(maxOffset, o + 2))
  }

  const handlePrev = () => {
    if (offset === 0) return
    setSlideDir('right')
    setAnimKey(k => k + 1)
    setOffset(o => Math.max(0, o - 2))
  }

  const canNext = offset + 2 <= maxOffset
  const canPrev = offset > 0

  return (
    <section className="s22_master4">
      {/* ── CHANGED: full panel slide keyframes for all columns together ── */}
      <style>{`
        @keyframes panelInFromRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes panelInFromLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to   { transform: translateX(0);     opacity: 1; }
        }
        .panel-in-right {
          animation: panelInFromRight 0.45s cubic-bezier(.22,.9,.35,1) both;
        }
        .panel-in-left {
          animation: panelInFromLeft 0.45s cubic-bezier(.22,.9,.35,1) both;
        }
        /* stagger each column slightly for a wave effect */
        .panel-col-0 { animation-delay: 0ms; }
        .panel-col-1 { animation-delay: 40ms; }
        .panel-col-2 { animation-delay: 80ms; }
        .panel-col-3 { animation-delay: 120ms; }
      `}</style>

      <div className="sec_title w-full">
        <h1 className="text-4xl font-extrabold pb-4 border-b-2 border-border inline-block w-full text-left">
          {title}
        </h1>
        <p className="text-lg text-left pt-5 max-w-2xl">
          {description}
        </p>
      </div>

      {/* ── CHANGED: overflow-hidden on wrapper so slide doesn't bleed out ── */}
      <div className="overflow-hidden w-full">
        <div
          className="flex gap-x-8 items-start w-full"
          style={{ flexDirection: numCols === 1 ? 'column' : 'row' }}
        >
          {columns.map((column, colIdx) => {
            // ── CHANGED: whole column gets the slide class + stagger ──
            const panelClass = slideDir && animKey > 0
              ? `${slideDir === 'left' ? 'panel-in-right' : 'panel-in-left'} panel-col-${colIdx}`
              : ''

            return (
              <div
                key={`${animKey}-${numCols}-${colIdx}`}  
                className={`flex-1 flex flex-col gap-y-1 w-full ${panelClass}`}
              >
                {column.map(({ entry, globalIdx, height }, itemIdx) => (
                  <div
                    key={`${entry.id ?? globalIdx}`}
                    className="s22_col group w-full mb-2"
                    onClick={() => setPopupIndex(globalIdx)}
                  >
                    <div className="s22_image overflow-hidden" style={{ height }}>
                      <WPVideoCard
                        entry={entry}
                        index={globalIdx}
                        className="w-full h-full"
                        onClick={() => setPopupIndex(globalIdx)}
                      />
                    </div>
                    <div className="s22_info pt-2">
                      <span className="name text-xl font-bold block">{entry.name || 'Name Here'}</span>
                      <span className="profession text-sm text-muted-foreground">{entry.profession || 'Company, Designation'}</span>
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-end gap-4">
        <button
          className={`w-12 h-12 border border-input rounded-md flex items-center justify-center 
          bg-transparent hover:bg-accent hover:text-accent-foreground transition 
          ${!canPrev ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={handlePrev}
          disabled={!canPrev}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <button
          className={`w-12 h-12 border border-input rounded-md flex items-center justify-center 
          bg-transparent hover:bg-accent hover:text-accent-foreground transition 
          ${!canNext ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={handleNext}
          disabled={!canNext}
        >
          <ArrowRight className="w-5 h-5" />
        </button>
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