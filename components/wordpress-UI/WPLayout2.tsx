'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { GridEntry } from './types'
import WPVideoCard from './WPVideoCard'
import WPPopup from './WPPopup'

interface Props { entries: GridEntry[] }

export default function WPLayout2({ entries }: Props) {
  const [cardOrder, setCardOrder] = useState(() => entries.map((_, i) => i))
  const [popupIndex, setPopupIndex] = useState<number | null>(null)
  
  // Clean split-layout header text
  const titleLine1 = "Share."
  const titleLine2 = "Inspire."
  const titleLine3 = "Trust."
  const description = "Hear what our customers have to say about their experience with us."

  const handlePrev = () => {
    setCardOrder(prev => {
      const next = [...prev]
      const last = next.pop()!
      next.unshift(last)
      return next
    })
  }

  const handleNext = () => {
    setCardOrder(prev => {
      const next = [...prev]
      const first = next.shift()!
      next.push(first)
      return next
    })
  }

  // Slice the current order to show 4 items at a time
  const visibleIndices = cardOrder.slice(0, 4)

  return (
    <section className="s22_master2">
      {/* Dynamic Serialized Header */}
      <div className="sec_title">
        <h1>
          {titleLine1}<br />
          {titleLine2}<br />
          {titleLine3}
        </h1>
        <p>{description}</p>
      </div>

      <div className="s22_master2_slider">
        <div className="s22_row">
          {visibleIndices.map((entryIdx, pos) => {
            const entry    = entries[entryIdx]
            const isActive = pos === 0
            
            return (
              <div
                key={`${entry.id}-${pos}`}
                className="s22_col"
                data-active={isActive ? "true" : undefined}
                onClick={() => setPopupIndex(entryIdx)}
              >
                  <WPVideoCard
                    entry={entry}
                    index={entryIdx}
                    className="w-full h-full"
                    onClick={() => setPopupIndex(entryIdx)}
                  />
                
                {isActive && (
                  <div className="nav2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handlePrev(); }} 
                      aria-label="Previous"
                      className="transition-all active:scale-95"
                    >
                      <ArrowLeft strokeWidth={2} className="text-white w-8 h-8" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleNext(); }} 
                      aria-label="Next"
                      className="transition-all active:scale-95"
                    >
                      <ArrowRight strokeWidth={2} className="text-white w-8 h-8" />
                    </button>
                  </div>
                )}
              </div>
            )
          })}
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
