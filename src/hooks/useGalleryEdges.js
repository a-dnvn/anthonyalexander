import { useLayoutEffect } from 'react'

export default function useGalleryEdges(ref) {
  useLayoutEffect(() => {
    const row = ref.current
    const frameElement = row.parentElement
    const track = row.firstElementChild
    const desktop = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)')
    let frame = 0
    let animateUntil = 0

    const measure = time => {
      frame = 0
      const bounds = row.getBoundingClientRect()
      const first = track.firstElementChild.getBoundingClientRect()
      const last = track.lastElementChild.getBoundingClientRect()
      frameElement.dataset.overflowLeft = String(desktop.matches && first.left < bounds.left - 1)
      frameElement.dataset.overflowRight = String(desktop.matches && last.right > bounds.right + 1)
      if (desktop.matches && time < animateUntil) frame = requestAnimationFrame(measure)
    }

    const update = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    const onTransition = () => {
      animateUntil = performance.now() + 250
      update()
    }

    const observer = new ResizeObserver(update)
    observer.observe(row)
    observer.observe(track)
    row.addEventListener('scroll', update, { passive: true })
    row.addEventListener('transitionrun', onTransition)
    desktop.addEventListener('change', update)
    update()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      row.removeEventListener('scroll', update)
      row.removeEventListener('transitionrun', onTransition)
      desktop.removeEventListener('change', update)
    }
  }, [ref])
}
