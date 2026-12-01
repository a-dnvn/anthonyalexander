import { useCallback, useLayoutEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import homeSound from './assets/audio/sublime-sound-2.mp3'
import Home from './pages/Home.jsx'
import Styles from './pages/Styles.jsx'

function Page({ title, children }) {
  useLayoutEffect(() => {
    document.title = title
  }, [title])

  return children
}

function StylesRoute({ onHomeClick }) {
  const { pathname, search, hash } = useLocation()

  if (pathname !== '/styles') {
    return <Navigate to={{ pathname: '/styles', search, hash }} replace />
  }

  return (
    <Page title="POPULAR DESIGN TRENDS OF 2026 | Anthony Alexander">
      <Styles onHomeClick={onHomeClick} />
    </Page>
  )
}

export default function App() {
  const audioRef = useRef(null)
  const playHomeSound = useCallback(event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    // Playback starts in the tap handler without holding up router navigation.
    audio.play().catch(() => {})
  }, [])

  return (
    <>
      <audio ref={audioRef} src={homeSound} preload="auto" hidden />
      <Routes>
        <Route path="/" element={<Page title="Anthony Alexander"><Home /></Page>} />
        <Route path="/styles" element={<StylesRoute onHomeClick={playHomeSound} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
