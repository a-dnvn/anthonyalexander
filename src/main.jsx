import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import hero from './assets/hero.png'
import Styles from './pages/Styles.jsx'

const isStylesPage = window.location.pathname.toLowerCase().replace(/\/+$/, '') === '/styles'

if (isStylesPage) {
  if (window.location.pathname !== '/styles') {
    window.history.replaceState(
      window.history.state,
      '',
      `/styles${window.location.search}${window.location.hash}`,
    )
  }
  document.title = 'POPULAR DESIGN TRENDS OF 2026 | Anthony Alexander'
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isStylesPage ? <Styles /> : (
    <main className="relative h-dvh">
      <img
        src={hero}
        alt="A taped paper note reading Working On Something"
        className="absolute left-1/2 top-1/3 block max-h-[70dvh] w-[90vw] -translate-x-1/2 -translate-y-1/2 object-contain md:top-[40%] md:w-[min(70vw,600px)]"
      />
      <a
        href="https://www.instagram.com/anthonyalxnder/"
        className="fixed bottom-[max(24px,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 font-sans text-white no-underline"
      >
        @ANTHONYALXNDER
      </a>
    </main>
    )}
  </React.StrictMode>,
)
