'use client'

import { useRef, useState } from 'react'
import { GridEntry } from './types'

interface Props {
  entry: GridEntry
  index: number
  className?: string
  dataActive?: boolean
  onClick?: () => void
  fadeEffect?: 'none' | 'top' | 'bottom'
}

export default function WPVideoCard({
  entry,
  index,
  className = '',
  dataActive,
  onClick,
  fadeEffect = 'none',
}: Props) {
  const videoRef                  = useRef<HTMLVideoElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseEnter = () => {
    if (!entry.video_url) return
    setIsHovered(true)
    if (videoRef.current) {
      videoRef.current.style.display = 'block'
      videoRef.current.play().catch(() => {})
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
      videoRef.current.style.display = 'none'
    }
  }

  // Define the mask based on the fadeEffect prop
  // This affects only the media container (image/video), not the card UI/shadows
  const maskStyle = fadeEffect === 'top' 
    ? 'linear-gradient(to bottom, transparent 0%, black 15%)' 
    : fadeEffect === 'bottom'
    ? 'linear-gradient(to top, transparent 0%, black 15%)'
    : 'none'

  return (
    <div
      className={className}
      data-index={index}
      data-active={dataActive ? 'true' : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <div 
        className="w-full h-full"
        style={{ 
          WebkitMaskImage: maskStyle,
          maskImage: maskStyle,
          transition: 'mask-image 0.3s ease'
        }}
      >
        <img
          src={entry.image_url || '/wordpress-ui/images/placeholder.jpg'}
          alt={entry.name}
          className="w-full h-full object-cover"
          style={{
            display: 'block',
            opacity: isHovered && entry.video_url ? 0 : 1,
            transition: 'opacity 0.3s ease',
          }}
        />

        {entry.video_url && (
          <video
            ref={videoRef}
            src={entry.video_url}
            muted
            loop
            playsInline
            preload="auto"
            className="absolute top-0 left-0 w-full h-full object-cover"
            style={{
              display: 'none',
              opacity: isHovered ? 1 : 0,
              transition: 'opacity 0.3s ease',
            }}
          />
        )}
      </div>
    </div>
  )
}
