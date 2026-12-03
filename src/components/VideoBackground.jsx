import { useEffect, useRef } from 'react'

export default function VideoBackground({ src, poster }) {
  const videoRef = useRef(null)

  // Jeda video saat tidak terlihat (sudah di-scroll lewat atau tab disembunyikan)
  // supaya GPU tidak terus men-decode video yang tidak kelihatan.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let onScreen = true
    const sync = () => {
      if (onScreen && !document.hidden) {
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }

    const onScroll = () => {
      const next = window.scrollY < window.innerHeight * 1.2
      if (next !== onScreen) {
        onScreen = next
        sync()
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        src={src}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />
      {/* Dark gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(10,9,8,0.28) 0%, rgba(10,9,8,0.12) 40%, rgba(10,9,8,0.55) 100%)',
        }}
      />
      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 48%, rgba(10,9,8,0.65) 100%)',
        }}
      />
    </div>
  )
}
