import { useEffect } from 'react'
import { DiagnosticPreview } from './components/DiagnosticPreview'
import { Footer } from './components/Footer'
import { FounderContact } from './components/FounderContact'
import { Handles } from './components/Handles'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'

export default function App() {
  useEffect(() => {
    function scrollToHash() {
      const id = window.location.hash.replace('#', '')
      if (!id) return
      const target = document.getElementById(id)
      if (!target) return
      const header = document.querySelector('.site-header')
      const offset = (header?.getBoundingClientRect().height ?? 64) + 20
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'auto' })
    }

    const frame = window.requestAnimationFrame(scrollToHash)
    void document.fonts?.ready.then(scrollToHash)
    window.addEventListener('hashchange', scrollToHash)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', scrollToHash)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Handles />
        <HowItWorks />
        <DiagnosticPreview />
        <FounderContact />
      </main>
      <Footer />
    </>
  )
}
