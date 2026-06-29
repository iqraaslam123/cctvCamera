import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import logoImg from '../assets/logo.jpeg'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'AI Features', href: '#ai-chatbot' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const brandRef = useRef(null)
  const linksRef = useRef([])
  const menuRef = useRef(null)
  const overlayRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from(navRef.current, { y: -80, opacity: 0, duration: 0.8 })
        .from(brandRef.current, { x: -30, opacity: 0, duration: 0.5 }, '-=0.4')
        .from(linksRef.current, { y: -20, opacity: 0, stagger: 0.07, duration: 0.4 }, '-=0.3')
    }, navRef)

    const onScroll = () => setScrolled(window.scrollY > 40)

    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean)
    const onActive = () => {
      let current = ''
      sections.forEach((sec) => {
        if (!sec) return
        const top = sec.getBoundingClientRect().top
        if (top < 200) current = '#' + sec.id
      })
      setActiveSection(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scroll', onActive, { passive: true })
    return () => { ctx.revert(); window.removeEventListener('scroll', onScroll); window.removeEventListener('scroll', onActive) }
  }, [])

  // Animate mobile menu
  useEffect(() => {
    if (!menuRef.current || !overlayRef.current) return
    if (menuOpen) {
      gsap.to(menuRef.current, { x: '0%', duration: 0.4, ease: 'power4.out' })
      gsap.to(overlayRef.current, { opacity: 1, display: 'block', duration: 0.3 })
      document.body.style.overflow = 'hidden'
    } else {
      gsap.to(menuRef.current, { x: '100%', duration: 0.3, ease: 'power4.in' })
      gsap.to(overlayRef.current, { opacity: 0, display: 'none', duration: 0.3 })
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} ref={navRef}>
      <div className="nav-inner container">
        <a href="#hero" className="nav-brand" ref={brandRef}>
          <div className="nav-logo-wrap">
            <img src={logoImg} alt="Secure Eye CCTV" className="nav-logo" />
            <div className="nav-logo-glow" />
          </div>
          <span className="nav-title">
            <span className="nav-brand-secure">Secure</span>
            <span className="nav-accent">Eye</span>
          </span>
        </a>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map((link, i) => (
            <li key={i} ref={(el) => (linksRef.current[i] = el)}>
              <a
                href={link.href}
                className={activeSection === link.href ? 'active' : ''}
                onClick={closeMenu}
              >
                {link.label}
                {activeSection === link.href && <span className="link-dot" />}
              </a>
            </li>
          ))}
        </ul>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>

        {/* Mobile menu overlay */}
        <div className="mobile-overlay" ref={overlayRef} onClick={closeMenu} />

        {/* Mobile menu panel */}
        <div className="mobile-menu" ref={menuRef}>
          <div className="mobile-header">
            <div className="nav-logo-wrap">
              <img src={logoImg} alt="" className="nav-logo" />
            </div>
            <span className="nav-title">
              <span className="nav-brand-secure">Secure</span>
              <span className="nav-accent">Eye</span>
            </span>
          </div>
          <ul className="mobile-links">
            {links.map((link, i) => (
              <li key={i}>
                <a
                  href={link.href}
                  className={activeSection === link.href ? 'active' : ''}
                  onClick={closeMenu}
                >
                  <span className="mobile-link-index">0{i + 1}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-cta">
            <a href="#contact" className="btn btn-primary" onClick={closeMenu}>
              📞 Contact Us
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
