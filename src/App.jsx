import { useLayoutEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import Home from './pages/Home.jsx'
import Styles from './pages/Styles.jsx'

function Page({ title, children }) {
  useLayoutEffect(() => {
    document.title = title
  }, [title])

  return children
}

function StylesRoute() {
  const { pathname, search, hash } = useLocation()

  if (pathname !== '/styles') {
    return <Navigate to={{ pathname: '/styles', search, hash }} replace />
  }

  return (
    <Page title="POPULAR DESIGN TRENDS OF 2026 | Anthony Alexander">
      <Styles />
    </Page>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Page title="Anthony Alexander"><Home /></Page>} />
      <Route path="/styles" element={<StylesRoute />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
