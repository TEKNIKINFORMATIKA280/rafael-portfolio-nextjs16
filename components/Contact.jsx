'use client'
import { useState } from 'react'
import { Mail, MessageCircle, GitBranch, Heart, Send } from 'lucide-react'

const socials = [
  { icon: <MessageCircle size={20} />, label: 'WhatsApp', value: '+62 895-0978-9282', href: 'https://wa.me/6289509789282', color: '#22c55e' },
  { icon: <Mail size={20} />, label: 'Email', value: 'rafaelsitompoel@gmail.com', href: 'mailto:rafaelsitompoel@gmail.com', color: '#64dc78' },
  { icon: <GitBranch size={20} />, label: 'GitHub', value: 'RAFAELSITOMPUL', href: 'https://github.com/RAFAELSITOMPUL', color: '#e8f4ff' },
  { icon: <Heart size={20} />, label: 'Instagram', value: '@razer.rafaelsitompoel', href: 'https://www.instagram.com/razer.rafaelsitompoel/', color: '#e1306c' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = encodeURIComponent(`Halo Rafael!\n\nNama: ${form.name}\n\nPesan:\n${form.message}`)
    window.open(`https://wa.me/6289509789282?text=${text}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact">
      <div className="container">
        <div className="section-label reveal">
          <span className="label-line" />
          <span className="label-text">07. Contact</span>
        </div>
        <h2 className="section-title reveal" data-delay="100">Hubungi Saya</h2>
        <p className="section-subtitle reveal" data-delay="150">Ada proyek atau butuh jasa? Let's connect!</p>

        <div className="contact-grid">
          <div className="contact-form-wrap reveal-left" data-delay="200">
            <form className="contact-form card" onSubmit={handleSubmit}>
              <h3 className="form-title">Kirim Pesan</h3>
              <div className="form-group">
                <label>Nama</label>
                <input type="text" placeholder="Nama kamu..." value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
              </div>
              <div className="form-group">
                <label>Pesan</label>
                <textarea placeholder="Apa yang bisa saya bantu?" rows={5} value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required />
              </div>
              <button type="submit" className={`btn btn-primary send-btn ${sent ? 'sent' : ''}`}>
                {sent ? '✓ Dikirim!' : <><Send size={15} /> Kirim via WhatsApp</>}
              </button>
            </form>
          </div>

          <div className="contact-socials reveal-right" data-delay="200">
            <p className="socials-label">Atau hubungi langsung:</p>
            {socials.map((s, i) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social-link card reveal" data-delay={250 + i * 80}>
                <div className="social-icon" style={{ color: s.color, background: `${s.color}15` }}>{s.icon}</div>
                <div>
                  <div className="social-label">{s.label}</div>
                  <div className="social-value">{s.value}</div>
                </div>
                <div className="social-arrow">→</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
