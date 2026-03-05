import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isDark, setIsDark] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const links = ['Services', 'Portfolio', 'Contact']

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="nav-logo">
          <span className="nav-logo-box">F</span>
          <span className="nav-logo-text">FORMA</span>
        </a>

        {/* Desktop links */}
        <div className="nav-links">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
          ))}
          <button
            onClick={() => setIsDark(!isDark)}
            className={`dark-toggle ${isDark ? 'on' : ''}`}
            aria-label="Toggle dark mode"
          >
            <span className="dark-toggle-thumb" />
          </button>
          <a href="#contact" className="nav-cta">Let's Talk</a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu open" style={{ position: 'fixed', top: '64px', left: 0, right: 0, zIndex: 49 }}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="mobile-menu-link" onClick={() => setMenuOpen(false)}>
              {l}
            </a>
          ))}
          <a href="#contact" className="mobile-menu-link" onClick={() => setMenuOpen(false)} style={{ color: '#C4673A', fontWeight: 600 }}>
            Let's Talk
          </a>
          <div style={{ padding: '1rem 1.5rem' }}>
            <button onClick={() => setIsDark(!isDark)} className={`dark-toggle ${isDark ? 'on' : ''}`} aria-label="Toggle dark mode">
              <span className="dark-toggle-thumb" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
