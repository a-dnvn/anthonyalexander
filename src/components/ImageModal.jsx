import { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import useImageShare from '../hooks/useImageShare'

const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

export default function ImageModal({ image, onDismiss }) {
  const shareOrDownload = useImageShare(image.src)
  const dialogRef = useRef(null)
  const previewRef = useRef(null)
  const backdropRef = useRef(null)
  const dismissRef = useRef(null)
  const downloadRef = useRef(null)
  const closeAction = useRef(() => {})

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const preview = previewRef.current
    const backdrop = backdropRef.current
    const download = downloadRef.current
    const source = image.source
    const sourceVisibility = source.style.visibility
    const root = document.documentElement
    const body = document.body
    const previous = {
      rootOverflow: root.style.overflow,
      bodyOverflow: body.style.overflow,
      paddingRight: root.style.paddingRight,
    }
    const scrollbarWidth = window.innerWidth - root.clientWidth
    const rootPadding = parseFloat(getComputedStyle(root).paddingRight) || 0
    root.style.paddingRight = `${rootPadding + scrollbarWidth}px`
    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    dialog.showModal()
    dismissRef.current.focus({ preventScroll: true })

    let entrance
    let fade
    let exit
    let disposed = false
    let closing = false
    let drag = null
    let dragFrame = 0
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const positionDownload = () => {
      download.style.right = `max(14px, env(safe-area-inset-right), ${(dialog.clientWidth - preview.offsetWidth) / 2}px)`
      download.style.top = `${(dialog.clientHeight + preview.offsetHeight) / 2 + 12}px`
    }

    const renderDrag = () => {
      dragFrame = 0
      if (!drag?.moved) return
      const distance = Math.hypot(drag.dx, drag.dy)
      preview.style.transform = `translate(${drag.dx}px, ${drag.dy}px) ${drag.baseTransform}`
      backdrop.style.opacity = String(drag.baseOpacity * (1 - Math.min(distance / drag.fadeDistance, 0.75)))
    }

    const releaseDrag = () => {
      const pointerId = drag?.id
      drag = null
      delete preview.dataset.dragging
      if (pointerId !== undefined && preview.hasPointerCapture(pointerId)) {
        preview.releasePointerCapture(pointerId)
      }
    }

    const transformFrom = rect => {
      const width = preview.offsetWidth
      const height = preview.offsetHeight
      const dx = rect.left + rect.width / 2 - dialog.clientWidth / 2
      const dy = rect.top + rect.height / 2 - dialog.clientHeight / 2
      return `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${rect.width / width}, ${rect.height / height})`
    }

    const enter = () => {
      if (disposed || closing) return
      source.style.visibility = 'hidden'
      const duration = reducedMotion.matches ? 0 : 340
      entrance = preview.animate([
        { transform: transformFrom(image.rect) },
        { transform: 'translate(-50%, -50%)' },
      ], { duration, easing: ease })
      fade = backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reducedMotion.matches ? 0 : 220 })
      positionDownload()
      entrance.finished.then(() => {
        if (!disposed && !closing && !drag?.moved) download.style.visibility = 'visible'
      }).catch(() => {})
    }

    closeAction.current = () => {
      if (closing || disposed) return
      cancelAnimationFrame(dragFrame)
      renderDrag()
      releaseDrag()
      closing = true
      download.style.visibility = 'hidden'
      const currentTransform = getComputedStyle(preview).transform
      const currentOpacity = getComputedStyle(backdrop).opacity
      entrance?.cancel()
      fade?.cancel()
      const duration = reducedMotion.matches ? 0 : 260
      const target = source.getBoundingClientRect()
      exit = preview.animate([
        { transform: currentTransform },
        { transform: transformFrom(target) },
      ], { duration, easing: ease, fill: 'forwards' })
      fade = backdrop.animate([
        { opacity: currentOpacity }, { opacity: 0 },
      ], { duration, fill: 'forwards' })
      exit.finished.then(() => {
        if (!disposed) onDismiss()
      }).catch(() => {})
    }

    // The same asset is already loaded in the row; handle a delayed decode too.
    if (preview.complete && preview.naturalWidth) enter()
    else preview.addEventListener('load', enter, { once: true })

    const onPointerDown = event => {
      if (closing || drag || !event.isPrimary || event.button !== 0 || !preview.naturalWidth) return
      drag = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        dx: 0,
        dy: 0,
        moved: false,
        fadeDistance: Math.max(1, Math.min(dialog.clientWidth, dialog.clientHeight) * 0.75),
      }
      preview.setPointerCapture(event.pointerId)
    }

    const onPointerMove = event => {
      if (drag?.id !== event.pointerId || closing) return
      drag.dx = event.clientX - drag.x
      drag.dy = event.clientY - drag.y
      if (!drag.moved) {
        if (Math.hypot(drag.dx, drag.dy) < 5) return
        // Take over from an unfinished opening animation without jumping.
        drag.baseTransform = getComputedStyle(preview).transform
        drag.baseOpacity = Number(getComputedStyle(backdrop).opacity)
        entrance?.cancel()
        fade?.cancel()
        preview.style.transform = drag.baseTransform
        backdrop.style.opacity = String(drag.baseOpacity)
        preview.style.willChange = 'transform'
        backdrop.style.willChange = 'opacity'
        preview.dataset.dragging = 'true'
        download.style.visibility = 'hidden'
        drag.moved = true
      }
      if (!dragFrame) dragFrame = requestAnimationFrame(renderDrag)
    }

    const onPointerEnd = event => {
      if (drag?.id !== event.pointerId) return
      if (drag.moved) closeAction.current()
      else releaseDrag()
    }

    const onBlur = () => {
      if (drag?.moved) closeAction.current()
      else releaseDrag()
    }

    const onResize = () => {
      if (drag?.moved) closeAction.current()
      else if (!closing) {
        entrance?.cancel()
        if (preview.naturalWidth) {
          positionDownload()
          download.style.visibility = 'visible'
        }
      }
    }
    preview.addEventListener('pointerdown', onPointerDown)
    preview.addEventListener('pointermove', onPointerMove)
    preview.addEventListener('pointerup', onPointerEnd)
    preview.addEventListener('pointercancel', onPointerEnd)
    preview.addEventListener('lostpointercapture', onPointerEnd)
    window.addEventListener('blur', onBlur)
    window.addEventListener('resize', onResize)

    return () => {
      disposed = true
      entrance?.cancel()
      exit?.cancel()
      fade?.cancel()
      cancelAnimationFrame(dragFrame)
      releaseDrag()
      preview.removeEventListener('pointerdown', onPointerDown)
      preview.removeEventListener('pointermove', onPointerMove)
      preview.removeEventListener('pointerup', onPointerEnd)
      preview.removeEventListener('pointercancel', onPointerEnd)
      preview.removeEventListener('lostpointercapture', onPointerEnd)
      preview.removeEventListener('load', enter)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('resize', onResize)
      source.style.visibility = sourceVisibility
      root.style.overflow = previous.rootOverflow
      root.style.paddingRight = previous.paddingRight
      body.style.overflow = previous.bodyOverflow
      dialog.close()
      image.trigger.focus({ preventScroll: true })
    }
  }, [image, onDismiss])

  return createPortal(
    <dialog
      ref={dialogRef}
      className="image-modal"
      aria-label="Image preview"
      tabIndex={-1}
      onCancel={event => {
        event.preventDefault()
        closeAction.current()
      }}
    >
      <div
        ref={backdropRef}
        className="image-modal-backdrop"
        aria-hidden="true"
      />
      <button
        ref={dismissRef}
        type="button"
        className="image-modal-dismiss"
        aria-label="Close image preview"
        onClick={() => closeAction.current()}
      >
        <img ref={previewRef} className="image-modal-preview" src={image.src} alt={image.alt} draggable={false} />
      </button>
      <a
        ref={downloadRef}
        href={image.src}
        download={image.src.split('/').pop()?.split('?')[0]}
        onClick={shareOrDownload}
        className="image-modal-download font-sans text-base leading-none text-white underline underline-offset-4 hover:italic"
      >
        download
      </a>
    </dialog>,
    document.body,
  )
}
