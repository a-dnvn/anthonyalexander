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
  const gestureRef = useRef({ x: 0, y: 0, moved: false })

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
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const positionDownload = () => {
      download.style.right = `max(14px, env(safe-area-inset-right), ${(dialog.clientWidth - preview.offsetWidth) / 2}px)`
      download.style.top = `${(dialog.clientHeight + preview.offsetHeight) / 2 + 12}px`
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
        if (!disposed && !closing) download.style.visibility = 'visible'
      }).catch(() => {})
    }

    closeAction.current = () => {
      if (closing || disposed) return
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

    const onResize = () => {
      if (closing) return
      entrance?.cancel()
      if (preview.naturalWidth) {
        positionDownload()
        download.style.visibility = 'visible'
      }
    }
    window.addEventListener('resize', onResize)

    return () => {
      disposed = true
      entrance?.cancel()
      exit?.cancel()
      fade?.cancel()
      preview.removeEventListener('load', enter)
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
        onPointerDown={event => {
          if (event.isPrimary) {
            gestureRef.current = { x: event.clientX, y: event.clientY, moved: false }
          } else {
            gestureRef.current.moved = true
          }
        }}
        onPointerMove={event => {
          const gesture = gestureRef.current
          if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 5) {
            gesture.moved = true
          }
        }}
        onPointerCancel={() => { gestureRef.current.moved = true }}
        onClick={event => {
          if (event.detail === 0 || !gestureRef.current.moved) closeAction.current()
        }}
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
