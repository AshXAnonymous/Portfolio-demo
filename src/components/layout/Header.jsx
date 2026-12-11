import { useEffect, useRef, useState } from 'react'
import { Menu } from 'lucide-react'
import { navigation } from '../../data/studio.js'
import BrandMark from '../ui/BrandMark.jsx'
import Dialog from '../ui/Dialog.jsx'
import Wordmark from '../ui/Wordmark.jsx'

export default function Header({ onContact }) {
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const progressRef = useRef(null)

  useEffect(() => {
    const indicator = progressRef.current
    const sections = navigation.map(({ href }) => document.querySelector(href)).filter(Boolean)
    const desktop = matchMedia('(min-width: 769px)')
    const closeAtDesktop = (event) => { if (event.matches) setMenuOpen(false) }
    let frame = 0

    function update() {
      frame = 0
      const readingLine = Math.min(170, window.innerHeight * 0.27)
      const activeSection = sections.find((section) => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= readingLine && bottom > readingLine
      })
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0

      indicator.style.setProperty('--page-progress', progress)
      setScrolled(window.scrollY > 18)
      setCurrent(activeSection ? `#${activeSection.id}` : null)
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    desktop.addEventListener('change', closeAtDesktop)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      desktop.removeEventListener('change', closeAtDesktop)
    }
  }, [])

  const dismiss = () => setMenuOpen(false)

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="shell header-inner">
          <Wordmark data-intro-label />
          <nav className="desktop-nav" aria-label="Primary" data-intro-label>
            {navigation.map(({ label, href }) => <a className="text-link" key={href} href={href} aria-current={current === href ? 'location' : undefined}>{label}</a>)}
          </nav>
          <button type="button" className="header-contact text-link" onClick={onContact} data-intro-label>
            Let&apos;s talk <BrandMark kind="arrow" size={15} className="link-direction" />
          </button>
          <button type="button" className="menu-trigger" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen} aria-haspopup="dialog" data-intro-label>
            Menu <Menu size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <div className="scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>
      </header>
      {menuOpen && (
        <Dialog titleId="menu-title" className="menu-dialog" closeLabel="Close menu" onDismiss={dismiss}>
          <Wordmark onClick={dismiss} />
          <h2 id="menu-title" className="eyebrow mobile-menu-title">Menu</h2>
          <nav className="menu-links" aria-label="Mobile primary">
            {[...navigation, { label: 'Contact', href: '#contact' }].map(({ label, href }) => (
              <a key={href} href={href} aria-current={current === href ? 'location' : undefined} onClick={dismiss}>{label}<BrandMark kind="arrow" size={28} /></a>
            ))}
          </nav>
          <p className="eyebrow menu-signature">Independent creative studio</p>
        </Dialog>
      )}
    </>
  )
}
