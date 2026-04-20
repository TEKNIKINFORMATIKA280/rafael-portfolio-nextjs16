'use client'
import { useEffect, useRef, useState } from 'react'
import { GitFork, MessageCircle, MapPin, CheckCircle } from 'lucide-react'

const roles = ['Full Stack Developer', 'Mobile App Developer', 'PC Technician']

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)
  const heroRef = useRef(null)
  const parallaxRef = useRef(null)

  // Typewriter
  useEffect(() => {
    const target = roles[roleIdx]
    let i = displayed.length
    if (typing) {
      if (i < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, i + 1)), 60)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 1800)
        return () => clearTimeout(t)
      }
    } else {
      if (i > 0) {
        const t = setTimeout(() => setDisplayed(target.slice(0, i - 1)), 35)
        return () => clearTimeout(t)
      } else {
        setRoleIdx(r => (r + 1) % roles.length)
        setTyping(true)
      }
    }
  }, [displayed, typing, roleIdx])

  // Parallax
  useEffect(() => {
    const fn = () => {
      if (!parallaxRef.current) return
      const y = window.scrollY
      parallaxRef.current.style.transform = `translateY(${y * 0.35}px)`
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" ref={parallaxRef}>
        <div className="hero-orb hero-orb1" />
        <div className="hero-orb hero-orb2" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-content">
        <div className="hero-text fade-up">
          <div className="hero-tag">
            <CheckCircle size={13} />
            <span>Available for work</span>
          </div>
          <h1 className="hero-name">Rafael<br /><span>Sitompul</span></h1>
          <div className="hero-role">
            <span className="role-prefix">&gt;</span>
            <span className="role-typed">{displayed}</span>
            <span className="cursor">|</span>
          </div>
          <div className="hero-location">
            <MapPin size={14} />
            <span>Pematang Siantar, Sumatera Utara</span>
          </div>
          <p className="hero-desc">
           Pengembang full stack dan spesialis layanan laptop yang berfokus pada aplikasi web, mobile, 
           instal ulang Windows, pemasangan driver NVIDIA, dan penggantian thermal paste.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn btn-primary">
              <MessageCircle size={16} /> Hubungi Saya
            </a>
            <a href="https://github.com/RAFAELSITOMPUL" target="_blank" rel="noreferrer" className="btn btn-outline">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
              GitHub
            </a>
          </div>
        </div>

        <div className="hero-avatar-wrap fade-up" style={{animationDelay:'0.2s'}}>
          <div className="avatar-ring" />
          <div className="avatar-ring2" />
          <img src="/avatar.jpg" alt="Rafael Sitompul" className="hero-avatar" />
          <div className="avatar-glow" />
          <div className="avatar-badge">
            <span className="badge-dot" />
            <span>Active</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  )
}
