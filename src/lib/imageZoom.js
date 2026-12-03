export default function enableImageZoom(surface, image, { onStart, onScaleChange }) {
  const pointers = new Map()
  let scale = 1
  let x = 0
  let y = 0
  let start
  let frame = 0
  let moved = false
  let active = false

  const measure = () => {
    const points = [...pointers.values()]
    const first = points[0]
    const second = points[1] || first
    const bounds = surface.getBoundingClientRect()
    return {
      x: (first.x + second.x) / 2 - bounds.left - bounds.width / 2,
      y: (first.y + second.y) / 2 - bounds.top - bounds.height / 2,
      distance: Math.max(1, Math.hypot(second.x - first.x, second.y - first.y)),
    }
  }

  const rebase = () => {
    start = pointers.size ? { ...measure(), scale, offsetX: x, offsetY: y } : null
  }

  const render = () => {
    frame = 0
    image.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`
    image.dataset.zoomed = String(scale > 1)
    onScaleChange(scale)
  }

  const flush = () => {
    cancelAnimationFrame(frame)
    if (frame) render()
  }

  const down = event => {
    if (event.button !== 0 || !image.naturalWidth) return
    if (!pointers.size) moved = false
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    surface.setPointerCapture(event.pointerId)
    if (pointers.size > 1) moved = true
    rebase()
  }

  const move = event => {
    if (!pointers.has(event.pointerId)) return
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    const current = measure()
    if (Math.hypot(current.x - start.x, current.y - start.y) > 5) moved = true
    if (pointers.size < 2 && scale === 1) return
    if (!active) {
      onStart()
      image.style.willChange = 'transform'
      active = true
    }
    const nextScale = pointers.size > 1
      ? Math.min(4, Math.max(1, start.scale * current.distance / start.distance))
      : scale
    const ratio = nextScale / start.scale
    x = current.x - (start.x - start.offsetX) * ratio
    y = current.y - (start.y - start.offsetY) * ratio
    scale = nextScale
    const maxX = Math.max(0, (image.offsetWidth * scale - surface.clientWidth) / 2)
    const maxY = Math.max(0, (image.offsetHeight * scale - surface.clientHeight) / 2)
    x = Math.min(maxX, Math.max(-maxX, x))
    y = Math.min(maxY, Math.max(-maxY, y))
    if (!frame) frame = requestAnimationFrame(render)
  }

  const end = event => {
    if (!pointers.delete(event.pointerId)) return
    if (event.type !== 'pointerup') moved = true
    if (surface.hasPointerCapture(event.pointerId)) surface.releasePointerCapture(event.pointerId)
    flush()
    rebase()
    if (!pointers.size) {
      image.style.removeProperty('will-change')
      active = false
    }
  }

  const reset = () => {
    cancelAnimationFrame(frame)
    frame = 0
    const ids = [...pointers.keys()]
    pointers.clear()
    ids.forEach(id => {
      if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id)
    })
    scale = 1
    x = 0
    y = 0
    start = null
    active = false
    moved = true
    image.style.removeProperty('will-change')
    render()
  }

  surface.addEventListener('pointerdown', down)
  surface.addEventListener('pointermove', move)
  surface.addEventListener('pointerup', end)
  surface.addEventListener('pointercancel', end)
  surface.addEventListener('lostpointercapture', end)

  return {
    get moved() { return moved },
    flush,
    reset,
    destroy() {
      flush()
      surface.removeEventListener('pointerdown', down)
      surface.removeEventListener('pointermove', move)
      surface.removeEventListener('pointerup', end)
      surface.removeEventListener('pointercancel', end)
      surface.removeEventListener('lostpointercapture', end)
      const ids = [...pointers.keys()]
      pointers.clear()
      ids.forEach(id => {
        if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id)
      })
      image.style.removeProperty('will-change')
    },
  }
}
