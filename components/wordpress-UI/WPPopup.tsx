'use client'

import { useEffect, useRef, useState } from 'react'
import { GridEntry } from './types'

interface Props {
  entries: GridEntry[]
  currentIndex: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export default function WPPopup({ entries, currentIndex, onClose, onNavigate }: Props) {
  const [visible, setVisible] = useState(false)
  const [contentVisible, setContentVisible] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const entry = entries[currentIndex]
  const total = entries.length
  const prevIndex = (currentIndex - 1 + total) % total
  const nextIndex = (currentIndex + 1) % total
  const prevEntry = entries[prevIndex]
  const nextEntry = entries[nextIndex]
  const styleItems = entry?.style ? entry.style.split('|').filter(Boolean) : []

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 10)
    const t2 = setTimeout(() => setContentVisible(true), 30)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  useEffect(() => {
    setContentVisible(false)
    const t = setTimeout(() => setContentVisible(true), 50)
    return () => clearTimeout(t)
  }, [currentIndex])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load()
      if (entry?.video_url) videoRef.current.play().catch(() => {})
    }
  }, [currentIndex])

  const handleClose = () => {
    setVisible(false)
    setContentVisible(false)
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0 }
    setTimeout(onClose, 400)
  }

  const handleNavigate = (idx: number) => {
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0 }
    if (contentRef.current) {
      const cont = contentRef.current.querySelector('.cont')
      if (cont) cont.scrollTop = 0
    }
    onNavigate(idx)
  }

  if (!entry) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-[9998]"
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.4s ease' }}
        onClick={handleClose}
      />

      <section
        className={`s22_popup${visible ? ' show' : ''}`}
        role="dialog"
        aria-modal="true"
      >
        <button className="colose" onClick={handleClose} aria-label="Close">✕</button>

        <div
          ref={contentRef}
          className="s22_popup_row s22_popup_content"
          style={{
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.4s ease',
          }}
        >
          <div className="s22_popup_col s22_popup_col_img">
            {entry.video_url ? (
              <video
                ref={videoRef}
                className="video"
                src={entry.video_url}
                autoPlay
                muted
                playsInline
                controls
              />
            ) : (
              <img src={entry.image_url} alt={entry.name} />
            )}
          </div>

          <div className="s22_popup_col all_cont">
            <h4>{entry.name}</h4>
            <p className="prof">{entry.profession}</p>
            <p className="cont">{entry.content}</p>
            {styleItems.length > 0 && (
              <div className="styles">
                {styleItems.map((s, i) => (
                  <div key={i}>{s}</div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="s22_popup_row button_row">
          <button className="nav-btn prev" onClick={() => handleNavigate(prevIndex)}>
            ← <span>Meet </span>
            <span className="p_name">{prevEntry?.name?.split(' ')[0]}</span>
          </button>
          <button className="nav-btn next" onClick={() => handleNavigate(nextIndex)}>
            <span>Meet </span>
            <span className="n_name">{nextEntry?.name?.split(' ')[0]}</span> →
          </button>
        </div>
      </section>
    </>
  )
}
