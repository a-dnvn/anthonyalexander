import { useEffect, useRef } from 'react'

export default function useScrollYaw() {
  const ref = useRef(null)

  useEffect(() => {
    const row = ref.current
    const images = [...row.querySelectorAll('img')]
    const visible = new Set()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktopGallery = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)')
    let frame = 0
    let angle = 0
    let speed = 0
    let previousFrame = 0
    let previousScroll = row.scrollLeft
    let lastScrollTime = 0

    const clearImage = image => {
      image.style.removeProperty('transform')
      image.style.removeProperty('will-change')
    }

    const reset = () => {
      cancelAnimationFrame(frame)
      frame = 0
      angle = 0
      speed = 0
      previousFrame = 0
      previousScroll = row.scrollLeft
      lastScrollTime = 0
      images.forEach(clearImage)
    }

    // Only visible images need transforms or temporary compositor layers.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target)
        else {
          visible.delete(target)
          clearImage(target)
        }
      })
    }, { root: row })
    images.forEach(image => observer.observe(image))

    const animate = time => {
      const elapsed = previousFrame ? Math.min(time - previousFrame, 64) : 16.67
      previousFrame = time
      const remainingSpeed = speed * Math.exp(-Math.max(0, time - lastScrollTime) / 70)
      const target = -6 * Math.tanh(remainingSpeed / 1000)
      angle += (target - angle) * (1 - Math.exp(-elapsed / 55))

      if (Math.abs(angle) < 0.02 && Math.abs(target) < 0.02) {
        reset()
        return
      }

      visible.forEach(image => {
        image.style.willChange = 'transform'
        image.style.transform = `perspective(1000px) rotateY(${angle.toFixed(3)}deg)`
      })
      frame = requestAnimationFrame(animate)
    }

    const onScroll = () => {
      if (reducedMotion.matches || desktopGallery.matches || document.hidden) return reset()
      const now = performance.now()
      const elapsed = lastScrollTime ? Math.max(8, now - lastScrollTime) : 16.67
      speed = (row.scrollLeft - previousScroll) * 1000 / elapsed
      previousScroll = row.scrollLeft
      lastScrollTime = now
      if (!frame) frame = requestAnimationFrame(animate)
    }

    const onVisibilityChange = () => {
      if (document.hidden) reset()
    }

    row.addEventListener('scroll', onScroll, { passive: true })
    reducedMotion.addEventListener('change', reset)
    desktopGallery.addEventListener('change', reset)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      reset()
      observer.disconnect()
      row.removeEventListener('scroll', onScroll)
      reducedMotion.removeEventListener('change', reset)
      desktopGallery.removeEventListener('change', reset)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  return ref
}
