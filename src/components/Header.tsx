import { useEffect, useState } from 'react'
import { hero, nav, site } from '../content'

export function Header() {
  const [open, setOpen] = useState(false)

  function close() {
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
    }

    function onPointerDown(event: PointerEvent) {
      const header = document.querySelector('.site-header')
      if (header && !header.contains(event.target as Node)) close()
    }

    function onScroll() {
      close()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <a className="wordmark" href="#top" onClick={close}>
          <span className="wordmark-mark" aria-hidden="true" />
          {site.name}
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          <a href={nav.how.href}>{nav.how.label}</a>
          <a href={nav.diagnostic.href}>{nav.diagnostic.label}</a>
          <a href={nav.audit.href}>{nav.audit.label}</a>
        </nav>

        <a className="btn btn-primary header-cta" href={hero.primaryCta.href}>
          {hero.primaryCta.label}
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      {open ? (
        <nav className="nav-mobile" id="mobile-nav" aria-label="Primary">
          <a href={nav.how.href} onClick={close}>
            {nav.how.label}
          </a>
          <a href={nav.diagnostic.href} onClick={close}>
            {nav.diagnostic.label}
          </a>
          <a href={nav.audit.href} onClick={close}>
            {nav.audit.label}
          </a>
          <a className="btn btn-primary" href="#audit-form" onClick={close}>
            {hero.primaryCta.label}
          </a>
        </nav>
      ) : null}
    </header>
  )
}
