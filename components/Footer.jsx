'use client'
import Link from 'next/link'
import { Mail, MapPin, Heart } from 'lucide-react'

// Official WhatsApp SVG icon
const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

// GitHub icon via devicons CDN (guaranteed to render)
const GitHubIcon = () => (
  <img
    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
    alt="GitHub" width="16" height="16"
    style={{filter: 'var(--github-icon-filter, none)'}}
  />
)

// Instagram SVG
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const navLinks = [
  { href: '#hero', label: 'Home' }, { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' }, { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' }, { href: '#testimonials', label: 'Feedback' },
  { href: '#contact', label: 'Contact' },
]

const services = [
  { label: 'Install Driver NVIDIA',   slug: 'install-driver-nvidia' },
  { label: 'Install Ulang Windows',   slug: 'install-ulang-windows' },
  { label: 'Ganti Thermal Paste',     slug: 'ganti-thermal-paste' },
  { label: 'Cleaning Laptop',         slug: 'cleaning-laptop' },
  { label: 'Troubleshooting Software',slug: 'troubleshooting-software' },
]

const socials = [
  { label: 'WhatsApp', href: 'https://wa.me/6289509789282', icon: <WhatsAppIcon />, color: '#25d366' },
  { label: 'GitHub',   href: 'https://github.com/RAFAELSITOMPUL', icon: <GitHubIcon />, color: '#e6f0e8' },
  { label: 'Instagram', href: 'https://www.instagram.com/razer.rafaelsitompoel/', icon: <InstagramIcon />, color: '#e1306c' },
  { label: 'Email', href: 'mailto:rafaelsitompoel@gmail.com', icon: <Mail size={16} />, color: '#64dc78' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top-line" />
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="fl-bracket">[</span>
            <span className="fl-name">Rafael Sitompul</span>
            <span className="fl-dot">.</span>
            <span className="fl-bracket">]</span>
          </div>
          <p className="footer-tagline">Full Stack Developer · Mobile Developer · PC Technician</p>
          <div className="footer-location"><MapPin size={13} /><span>Pematang Siantar, Sumatera Utara 21124</span></div>
          <div className="footer-socials">
            {socials.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                className="footer-social-btn" style={{'--sc': s.color}} title={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Navigasi</h4>
          <ul className="footer-links">
            {navLinks.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
            <li><Link href="/blog">Blog & Artikel</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Layanan</h4>
          <ul className="footer-links">
            {services.map(s => <li key={s.slug}><Link href={`/service/${s.slug}`}>{s.label}</Link></li>)}
            <li><Link href="/bios-guide">Update BIOS & Driver</Link></li>
            <li><Link href="/driver-guide">Download Driver Laptop</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Kontak Cepat</h4>
          <div className="footer-contact-list">
            <a href="https://wa.me/6289509789282" target="_blank" rel="noreferrer" className="footer-contact-item">
              <WhatsAppIcon /><span>+62 895-0978-9282</span>
            </a>
            <a href="mailto:rafaelsitompoel@gmail.com" className="footer-contact-item">
              <Mail size={14} style={{color:'#64dc78'}} /><span>rafaelsitompoel@gmail.com</span>
            </a>
            <div className="footer-contact-item">
              <MapPin size={14} style={{color:'var(--accent)'}} /><span>Pematang Siantar, 21124</span>
            </div>
          </div>
          <a href="https://wa.me/6289509789282" target="_blank" rel="noreferrer" className="btn btn-primary footer-cta-btn">
            <WhatsAppIcon /> Chat Sekarang
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© 2026 Rafael Paulus Sitompul — All rights reserved.</p>
          <p className="footer-made-with">Made with <Heart size={11} style={{color:'#e1306c',display:'inline',verticalAlign:'middle'}} /> React + Vite</p>
        </div>
      </div>
    </footer>
  )
}
