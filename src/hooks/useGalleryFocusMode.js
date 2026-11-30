import { useEffect } from 'react'

export default function useGalleryFocusMode() {
  useEffect(() => {
    const root = document.documentElement
    const previous = root.getAttribute('data-gallery-input')
    const onPointer = () => { root.dataset.galleryInput = 'pointer' }
    const onKeyboard = event => {
      if (!['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) {
        root.dataset.galleryInput = 'keyboard'
      }
    }

    onPointer()
    document.addEventListener('pointerdown', onPointer, true)
    document.addEventListener('keydown', onKeyboard, true)
    return () => {
      document.removeEventListener('pointerdown', onPointer, true)
      document.removeEventListener('keydown', onKeyboard, true)
      if (previous === null) root.removeAttribute('data-gallery-input')
      else root.setAttribute('data-gallery-input', previous)
    }
  }, [])
}
