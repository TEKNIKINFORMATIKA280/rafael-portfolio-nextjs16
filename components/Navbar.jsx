'use client'
import { useState, useEffect } from 'react'
import { Home } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

/* Blogger icon SVG */
const BloggerIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.976 12.82c0-.88-.696-1.58-1.576-1.58h-.468c-.352 0-.636-.284-.636-.636V9.38C19.296 6.404 16.888 4 13.912 4H7.38C4.404 4 2 6.404 2 9.38v5.24C2 17.596 4.404 20 7.38 20h9.24c2.976 0 5.38-2.404 5.38-5.38v-1.424c-.024-.124-.024-.248-.024-.376zm-12.1-5.204h3.248c.484 0 .876.392.876.876s-.392.876-.876.876H9.876C9.392 9.368 9 8.976 9 8.492s.392-.876.876-.876zm5.52 8.468H9.876C9.392 16.084 9 15.692 9 15.208s.392-.876.876-.876h5.52c.484 0 .876.392.876.876s-.392.876-.876.876z"/>
  </svg>
)

/* Animated hamburger → X using inline SVG — guaranteed to render */
function BurgerIcon({ isOpen }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0 }}
    >
      {/* Top bar → rotates to top arm of X */}
      <line
        x1="3" y1="7" x2="19" y2="7"
        stroke={isOpen ? 'var(--accent)' : 'var(--text)'}
        strokeWidth="2"
        strokeLinecap="round"
        style={{
          transformOrigin: '11px 11px',
          transform: isOpen ? 'translateY(4px) rotate(45deg)' : 'none',
          transition: 'transform 0.3s cubic-bezier(0.23,1,0.32,1), stroke 0.2s, opacity 0.2s',
        }}
      />
      {/* Mid bar → fades out */}
      <line
        x1="3" y1="11" x2="19" y2="11"
        stroke={isOpen ? 'var(--accent)' : 'var(--text)'}
        strokeWidth="2"
        strokeLinecap="round"
        style={{
          opacity: isOpen ? 0 : 1,
          transform: isOpen ? 'scaleX(0)' : 'none',
          transformOrigin: '11px 11px',
          transition: 'opacity 0.2s ease, transform 0.2s ease, stroke 0.2s',
        }}
      />
      {/* Bot bar → rotates to bottom arm of X */}
      <line
        x1="3" y1="15" x2="19" y2="15"
        stroke={isOpen ? 'var(--accent)' : 'var(--text)'}
        strokeWidth="2"
        strokeLinecap="round"
        style={{
          transformOrigin: '11px 11px',
          transform: isOpen ? 'translateY(-4px) rotate(-45deg)' : 'none',
          transition: 'transform 0.3s cubic-bezier(0.23,1,0.32,1), stroke 0.2s, opacity 0.2s',
        }}
      />
    </svg>
  )
}

const links = [
  { href: '#hero',         label: 'Home' },
  { href: '#about',        label: 'About' },
  { href: '#skills',       label: 'Skills' },
  { href: '#services',     label: 'Services' },
  { href: '#projects',     label: 'Projects' },
  { href: '#testimonials', label: 'Feedback' },
  { href: '#contact',      label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isBlog     = pathname.startsWith('/blog')
  const isService  = pathname.startsWith('/service')
  const isBios     = pathname === '/bios-guide'
  const isInternal = isBlog || isService || isBios

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const fn = e => { if (!e.target.closest('.navbar')) setMenuOpen(false) }
    document.addEventListener('click', fn)
    return () => document.removeEventListener('click', fn)
  }, [menuOpen])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">

        <Link href="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-bracket">[</span>
          <span className="logo-name">Rafael Sitompul</span>
          <span className="logo-accent">.</span>
          <span className="logo-bracket">]</span>
        </Link>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {!isInternal && links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>
                {l.label === 'Home' && <Home size={12} className="nav-home-icon" />}
                {l.label}
              </a>
            </li>
          ))}
          {isInternal && (
            <li><Link href="/" onClick={() => setMenuOpen(false)}>← Portfolio</Link></li>
          )}
          <li className="nav-blog-item">
            <Link href="/blog"
              className={`nav-blog-link ${isBlog ? 'active-blog' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <BloggerIcon /> Blog
            </Link>
          </li>
        </ul>

        <div className="nav-actions">
          <button
            className={`menu-btn ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            <BurgerIcon isOpen={menuOpen} />
          </button>
        </div>
      </div>

      <div
        className={`nav-backdrop ${menuOpen ? 'visible' : ''}`}
        onClick={() => setMenuOpen(false)}
      />
    </nav>
  )
}
