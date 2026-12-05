import { useState, useEffect, useRef } from 'react'
import { CDN } from '../config'

// Photos live in S3 under images/carousel/ (originals: public/images/carousel/)
const slides = [1, 2, 3, 4, 5, 6, 7].map((n) => ({ src: `${CDN}/images/carousel/${n}.jpg` }))

const INTERVAL = 8000
const FADE_DURATION = 2000
// Quicker fade when the visitor swipes, so the photo follows the finger without lag
const SWIPE_FADE_DURATION = 700
// Minimum horizontal finger travel (px) that counts as a swipe
const SWIPE_THRESHOLD = 50

export default function PhotoCarousel() {
  const [current, setCurrent] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const imgRefs = useRef<(HTMLImageElement | null)[]>([])
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const [fadeMs, setFadeMs] = useState(FADE_DURATION)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  // Preload all slides up front so cross-fade transitions are smooth from slide 1.
  useEffect(() => {
    slides.forEach((slide) => {
      const link = document.createElement('link')
      link.rel = 'preload'
      link.as = 'image'
      link.href = slide.src
      document.head.appendChild(link)
    })
  }, [])

  // Restart zoom animation on the newly active slide via DOM manipulation —
  // avoids remounting the <img> which caused the black flash.
  useEffect(() => {
    const el = imgRefs.current[current]
    if (el) {
      el.style.animation = 'none'
      void el.offsetHeight // force reflow so animation restarts
      el.style.animation = `slowZoom ${INTERVAL + FADE_DURATION}ms ease-in-out forwards`
    }
  }, [current])

  const startTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setFadeMs(FADE_DURATION)
      setCurrent((prev) => {
        setPrevious(prev)
        return (prev + 1) % slides.length
      })
    }, INTERVAL)
  }

  useEffect(() => {
    startTimer()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const goTo = (i: number, fade = FADE_DURATION) => {
    if (i === current) return
    setFadeMs(fade)
    setPrevious(current)
    setCurrent(i)
    startTimer()
  }

  const handleDotClick = (i: number) => goTo(i)

  // Swipe left → next photo, swipe right → previous photo (touch screens)
  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const t = e.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    // Ignore short touches and mostly-vertical movement (page scrolling)
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return
    const step = dx < 0 ? 1 : -1
    goTo((current + step + slides.length) % slides.length, SWIPE_FADE_DURATION)
  }

  return (
    <div
      className="m-hero"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{
        // Browser keeps vertical scrolling; horizontal swipes are ours
        touchAction: 'pan-y',
        position: 'relative',
        width: '100%',
        height: 'calc(100vh - 73px)',
        overflow: 'hidden',
        // Neutral background — if a gap ever appeared it won't flash black
        backgroundColor: '#c7c0b8',
      }}
    >
      {slides.map((slide, i) => {
        const isActive = i === current
        const isPrev = i === previous

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              // Active: fades in. Previous: stays fully visible underneath (no transition).
              // Others: invisible.
              opacity: isActive || isPrev ? 1 : 0,
              zIndex: isActive ? 2 : isPrev ? 1 : 0,
              transition: isActive ? `opacity ${fadeMs}ms ease-in-out` : 'none',
            }}
          >
            <img
              ref={(el) => { imgRefs.current[i] = el }}
              src={slide.src}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transformOrigin: 'center center',
              }}
            />
          </div>
        )
      })}

      {/* Dot indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '0.5rem',
          zIndex: 10,
        }}
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => handleDotClick(i)}
            aria-label={`Snímek ${i + 1}`}
            style={{
              width: i === current ? '2rem' : '0.5rem',
              height: '2px',
              backgroundColor: i === current ? '#fafaf9' : 'rgba(250,250,249,0.35)',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              transition: 'all 0.4s ease',
            }}
          />
        ))}
      </div>
    </div>
  )
}
