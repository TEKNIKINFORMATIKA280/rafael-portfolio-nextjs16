'use client'
import { useState } from 'react'
import { Send, ThumbsUp, MessageSquare, Pencil, Trash2, Check, X } from 'lucide-react'

const initialTestimonials = [
  { id:1, name:'Budi Santoso',  role:'Mahasiswa',       text:'Laptop saya jadi jauh lebih dingin setelah ganti thermal paste. Sebelumnya 95°C, sekarang stabil di 65°C. Recommended banget!', service:'Ganti Thermal Paste',   color:'#ff6b35', initial:'B', likes:12 },
  { id:2, name:'Sari Dewi',     role:'Karyawan Swasta', text:'Driver NVIDIA berhasil terpasang tanpa error setelah lama struggle sendiri. Prosesnya cepat dan hasilnya bersih.',          service:'Install Driver NVIDIA', color:'#76b900', initial:'S', likes:8  },
  { id:3, name:'Rizky Harahap', role:'Gamer',           text:'Install ulang Windows 11 beres kurang dari 2 jam. Semua driver lengkap, Office sudah ada, laptop terasa seperti baru lagi.', service:'Install Ulang Windows', color:'#64dc78', initial:'R', likes:15 },
  { id:4, name:'Novi Lubis',    role:'Pelajar',         text:'Cleaning laptop murah dan hasilnya memuaskan. Bunyi kipas yang berisik langsung hilang setelah dibersihkan.',                service:'Cleaning Laptop',       color:'#f59e0b', initial:'N', likes:9  },
]

const serviceOptions = [
  'Ganti Thermal Paste','Install Driver NVIDIA','Install Ulang Windows',
  'Cleaning Laptop','Troubleshooting Software','Update BIOS / Driver','Lainnya',
]
const colorPool = ['#64dc78','#64dc78','#7b2fff','#ff6b35','#f59e0b','#22c55e','#e1306c','#76b900']

export default function Testimonials() {
  const [items,     setItems]     = useState(initialTestimonials)
  const [liked,     setLiked]     = useState({})
  const [form,      setForm]      = useState({ name:'', role:'', text:'', service:'' })
  const [submitted, setSubmitted] = useState(false)
  const [error,     setError]     = useState('')
  // edit state
  const [editId,    setEditId]    = useState(null)
  const [editText,  setEditText]  = useState('')
  // delete confirm
  const [confirmId, setConfirmId] = useState(null)

  const handleLike = (id) => {
    if (liked[id]) return
    setLiked(p => ({ ...p, [id]: true }))
    setItems(p => p.map(t => t.id === id ? { ...t, likes: t.likes + 1 } : t))
  }

  const handleDelete = (id) => {
    setItems(p => p.filter(t => t.id !== id))
    setConfirmId(null)
  }

  const startEdit = (t) => { setEditId(t.id); setEditText(t.text) }
  const saveEdit  = (id) => {
    if (!editText.trim()) return
    setItems(p => p.map(t => t.id === id ? { ...t, text: editText.trim() } : t))
    setEditId(null); setEditText('')
  }
  const cancelEdit = () => { setEditId(null); setEditText('') }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.text.trim() || !form.service) {
      setError('Nama, komentar, dan layanan wajib diisi.'); return
    }
    if (form.text.trim().length < 10) {
      setError('Komentar minimal 10 karakter.'); return
    }
    setError('')
    const newT = {
      id: Date.now(),
      name: form.name.trim(),
      role: form.role.trim() || 'Pengguna',
      text: form.text.trim(),
      service: form.service,
      color: colorPool[Math.floor(Math.random() * colorPool.length)],
      initial: form.name.trim().charAt(0).toUpperCase(),
      likes: 0,
    }
    setItems(p => [newT, ...p])
    setForm({ name:'', role:'', text:'', service:'' })
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <section id="testimonials">
      <div className="container">
        <div className="section-label reveal">
          <span className="label-line" /><span className="label-text">06. Testimonials</span>
        </div>
        <h2 className="section-title reveal" data-delay="100">Client Feedback</h2>
        <p className="section-subtitle reveal" data-delay="150">Apa kata mereka yang sudah menggunakan jasa</p>

        <div className="testi-grid">
          {items.map((t, i) => (
            <div key={t.id} className="testi-card card testi-animate" style={{animationDelay: `${i * 0.08}s`}}>
              <div className="testi-quote">"</div>

              {/* Edit / Delete icons */}
              <div className="testi-actions">
                {editId !== t.id && (
                  <>
                    <button className="tact-btn edit-btn" onClick={() => startEdit(t)} title="Edit komentar">
                      <Pencil size={13} />
                    </button>
                    {confirmId === t.id ? (
                      <div className="confirm-row">
                        <span className="confirm-label">Hapus?</span>
                        <button className="tact-btn confirm-yes" onClick={() => handleDelete(t.id)} title="Ya, hapus">
                          <Check size={13} />
                        </button>
                        <button className="tact-btn confirm-no" onClick={() => setConfirmId(null)} title="Batal">
                          <X size={13} />
                        </button>
                      </div>
                    ) : (
                      <button className="tact-btn delete-btn" onClick={() => setConfirmId(t.id)} title="Hapus komentar">
                        <Trash2 size={13} />
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Text — editable or static */}
              {editId === t.id ? (
                <div className="edit-area">
                  <textarea
                    className="edit-textarea"
                    value={editText}
                    onChange={e => setEditText(e.target.value)}
                    maxLength={300}
                    rows={3}
                  />
                  <div className="edit-btns">
                    <button className="btn btn-primary edit-save-btn" onClick={() => saveEdit(t.id)}>
                      <Check size={13} /> Simpan
                    </button>
                    <button className="btn btn-outline edit-save-btn" onClick={cancelEdit}>
                      Batal
                    </button>
                  </div>
                </div>
              ) : (
                <p className="testi-text">{t.text}</p>
              )}

              <div className="testi-footer">
                <div className="testi-avatar" style={{ background:`${t.color}22`, color:t.color, border:`1px solid ${t.color}40` }}>
                  {t.initial}
                </div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
                <span className="testi-badge" style={{ color:t.color, background:`${t.color}12`, border:`1px solid ${t.color}25` }}>
                  {t.service}
                </span>
              </div>

              <button
                className={`testi-like-btn ${liked[t.id] ? 'liked' : ''}`}
                onClick={() => handleLike(t.id)}
                title={liked[t.id] ? 'Sudah disukai' : 'Suka'}
              >
                <ThumbsUp size={12} /> <span>{t.likes}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Comment form */}
        <div className="comment-form-wrap card reveal" data-delay="200">
          <div className="comment-form-header">
            <MessageSquare size={19} style={{ color:'var(--accent)' }} />
            <h3>Tulis Komentar / Testimoni</h3>
          </div>
          {submitted && <div className="comment-success">✓ Terima kasih! Komentar kamu berhasil ditambahkan.</div>}
          {error     && <div className="comment-error">{error}</div>}
          <form onSubmit={handleSubmit} className="comment-form">
            <div className="comment-form-row">
              <div className="form-group">
                <label>Nama <span className="req">*</span></label>
                <input type="text" placeholder="Nama kamu..." value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))} maxLength={40} />
              </div>
              <div className="form-group">
                <label>Profesi / Role</label>
                <input type="text" placeholder="Mahasiswa, Karyawan, dll..." value={form.role}
                  onChange={e => setForm(f => ({ ...f, role: e.target.value }))} maxLength={30} />
              </div>
            </div>
            <div className="form-group">
              <label>Layanan yang Digunakan <span className="req">*</span></label>
              <select value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}>
                <option value="">-- Pilih Layanan --</option>
                {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Komentar <span className="req">*</span></label>
              <textarea placeholder="Ceritakan pengalamanmu..." rows={4} value={form.text}
                onChange={e => setForm(f => ({ ...f, text: e.target.value }))} maxLength={300} />
              <span className="char-count">{form.text.length}/300</span>
            </div>
            <button type="submit" className="btn btn-primary comment-submit-btn">
              <Send size={14} /> Kirim Komentar
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
