import { useEffect, useRef } from 'react'

export default function RipplePreview() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      video.src = '/references/spotify/05-purple-ripples.mp4'
      video.load()
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        video.play().catch(() => {})
      }
      observer.disconnect()
    }, { rootMargin: '200px' })
    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [])

  return (
    <div className="mb-6 max-w-[560px]">
      <video
        ref={videoRef}
        width={800}
        height={500}
        muted
        loop
        playsInline
        preload="none"
        poster="/references/spotify/05-purple-ripples-poster.webp"
        aria-label="Purple ripples moving outward in a continuous loop"
        className="block h-auto w-full"
      />
    </div>
  )
}
