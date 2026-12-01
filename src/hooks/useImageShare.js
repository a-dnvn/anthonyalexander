import { useEffect, useRef } from 'react'

const supportsImageSharing = () => (
  window.matchMedia('(pointer: coarse)').matches &&
  typeof navigator.share === 'function' &&
  typeof navigator.canShare === 'function'
)

export default function useImageShare(src) {
  const preparedFile = useRef(null)

  useEffect(() => {
    preparedFile.current = null
    if (!supportsImageSharing()) return

    const controller = new AbortController()
    // Prepare while the modal opens, so sharing can start directly from the
    // tap. Awaiting a network request inside the tap can lose iOS activation.
    const prepare = async () => {
      try {
        const response = await fetch(src, { signal: controller.signal })
        if (!response.ok) return
        const blob = await response.blob()
        const filename = src.split('/').pop()?.split('?')[0] || 'design-reference.jpeg'
        const file = new File([blob], filename, { type: blob.type || 'image/jpeg' })
        if (!controller.signal.aborted && navigator.canShare({ files: [file] })) {
          preparedFile.current = file
        }
      } catch {
        // The existing download remains available if preparation fails.
      }
    }
    prepare()

    return () => {
      controller.abort()
      preparedFile.current = null
    }
  }, [src])

  return async event => {
    const file = preparedFile.current
    if (!file || !supportsImageSharing()) return

    event.preventDefault()
    const { href, download } = event.currentTarget
    try {
      await navigator.share({ files: [file] })
    } catch (error) {
      // Cancelling the sheet must not unexpectedly download the image.
      if (error.name === 'AbortError' || error.name === 'InvalidStateError') return

      const fallback = document.createElement('a')
      fallback.href = href
      fallback.download = download
      document.body.appendChild(fallback)
      fallback.click()
      fallback.remove()
    }
  }
}
