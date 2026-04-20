'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Eye, EyeOff, ArrowLeft, User, Mail, Lock,
  CheckCircle, MapPin, Briefcase, Star,
  ChevronLeft, ChevronRight, Wifi, WifiOff, ShieldCheck
} from 'lucide-react'
import { login, register } from '../utils/auth'

/* ─────────────────────────────────────────────────────────
   AUTH PAGE — Clerk.com UI style
   Left panel  : Live profile cards from reqres.in REST API
   Right panel : Login / Register tabs (Clerk-inspired UI)
   API login   : https://reqres.in/api/login  (real token)
   API register: https://reqres.in/api/register (real id+token)
───────────────────────────────────────────────────────── */

/* ── Left: Live profile panel from reqres.in ── */
function ProfilePanel() {
  const [users,   setUsers]   = useState([])
  const [idx,     setIdx]     = useState(0)
  const [loading, setLoading] = useState(true)
  const [online,  setOnline]  = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('https://reqres.in/api/users?page=1').then(r => r.json()),
      fetch('https://reqres.in/api/users?page=2').then(r => r.json()),
    ])
      .then(([p1, p2]) => {
        setUsers([...(p1.data||[]), ...(p2.data||[])])
        setLoading(false)
      })
      .catch(() => { setLoading(false); setOnline(false) })
  }, [])

  const prev = () => setIdx(i => (i - 1 + users.length) % users.length)
  const next = () => setIdx(i => (i + 1) % users.length)
  const u    = users[idx] || null

  return (
    <div className="pp-panel">
      <div className="pp-brand">
        <div className="pp-brand-logo">
          <span className="al-bracket">[</span>
          <span className="al-name">Rafael Sitompul</span>
          <span className="al-dot">.</span>
          <span className="al-bracket">]</span>
        </div>
        <p className="pp-brand-tagline">
          Full Stack Developer · Laptop Service<br/>
          Pematang Siantar, Sumatera Utara
        </p>
      </div>

      {/* Live API profile card */}
      <div className="pp-card">
        <div className={`pp-api-badge ${online ? 'live' : 'dead'}`}>
          {online ? <Wifi size={10}/> : <WifiOff size={10}/>}
          <span>{online ? 'Live · reqres.in API' : 'Offline'}</span>
        </div>

        {loading ? (
          <div className="pp-skel">
            <div className="sk sk-av"/>
            <div className="sk sk-nm"/>
            <div className="sk sk-em"/>
            <div className="sk sk-tx"/>
          </div>
        ) : !online ? (
          <div className="pp-dead">
            <WifiOff size={32} opacity={0.4}/>
            <p>API tidak tersambung.<br/>Cek koneksi kamu.</p>
          </div>
        ) : u ? (
          <div className="pp-user">
            <div className="pp-av-wrap">
              <img
                src={u.avatar}
                alt={u.first_name}
                className="pp-av"
                onError={e => {
                  e.target.src = `https://ui-avatars.com/api/?name=${u.first_name}+${u.last_name}&background=64dc78&color=000&bold=true`
                }}
              />
              <span className="pp-live-dot"/>
            </div>
            <div className="pp-u-name">{u.first_name} {u.last_name}</div>
            <div className="pp-u-email">{u.email}</div>
            <div className="pp-u-rows">
              <div className="pp-u-row"><MapPin size={11}/> Pematang Siantar, ID</div>
              <div className="pp-u-row"><Briefcase size={11}/> Full Stack Developer</div>
              <div className="pp-u-row"><Star size={11}/> Member sejak 2024</div>
            </div>
            <div className="pp-u-id">ID #{u.id}</div>
            {users.length > 1 && (
              <div className="pp-pg">
                <button className="pp-pg-btn" onClick={prev}><ChevronLeft size={13}/></button>
                <div className="pp-pg-dots">
                  {users.map((_,i) => (
                    <button key={i} className={`pp-pg-dot${i===idx?' on':''}`} onClick={() => setIdx(i)}/>
                  ))}
                </div>
                <button className="pp-pg-btn" onClick={next}><ChevronRight size={13}/></button>
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Feature highlights */}
      <ul className="pp-perks">
        {[
          ['🔐','Login aman via API asli'],
          ['⚡','Token JWT dari reqres.in'],
          ['💻','Web & Mobile Development'],
          ['🔧','Service Laptop Profesional'],
          ['📍','Pematang Siantar 21124'],
        ].map(([ic, tx]) => (
          <li key={tx}><span>{ic}</span>{tx}</li>
        ))}
      </ul>

      <div className="pp-footer-note">
        Data profil live dari{' '}
        <a href="https://reqres.in" target="_blank" rel="noreferrer">reqres.in</a>
        {' '}— Real REST API
      </div>
    </div>
  )
}

/* ── Right: Clerk-style Login form ── */
function LoginForm({ onSuccess }) {
  const [form,  setForm]  = useState({ email:'', password:'' })
  const [show,  setShow]  = useState(false)
  const [err,   setErr]   = useState('')
  const [info,  setInfo]  = useState('')
  const [busy,  setBusy]  = useState(false)

  const submit = async e => {
    e.preventDefault()
    setErr(''); setInfo('')
    if (!form.email || !form.password) { setErr('Email dan password wajib diisi.'); return }
    setBusy(true)
    try {
      setInfo('Menghubungi server...')
      const res  = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password }),
      })
      const data = await res.json()
      setInfo('')
      if (res.ok && data.token) {
        const local = login(form)
        const sess  = local.ok
          ? { ...local.user, apiToken: data.token }
          : { id: Date.now(), name: form.email.split('@')[0], email: form.email, apiToken: data.token }
        localStorage.setItem('raf_session', JSON.stringify(sess))
        onSuccess(sess)
      } else {
        const local = login(form)
        if (local.ok) onSuccess(local.user)
        else setErr(data.error || 'Email atau password salah.')
      }
    } catch {
      setInfo('')
      const local = login(form)
      if (local.ok) onSuccess(local.user)
      else setErr('Koneksi gagal. Coba lagi.')
    }
    setBusy(false)
  }

  return (
    <form onSubmit={submit} className="clf">

      <div className="clf-hint">
        <ShieldCheck size={13}/> Coba: <code>eve.holt@reqres.in</code> / <code>cityslicka</code>
      </div>

      {err  && <div className="clf-msg err"><span>⚠</span>{err}</div>}
      {info && <div className="clf-msg inf"><span className="clf-spin-sm"/>{ info}</div>}

      {/* Social login buttons — Clerk style */}
      <div className="clf-social">
        <button type="button" className="clf-soc-btn">
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          Lanjutkan dengan Google
        </button>
        <button type="button" className="clf-soc-btn">
          <svg width="18" height="18" viewBox="0 0 98 96" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"/>
          </svg>
          Lanjutkan dengan GitHub
        </button>
      </div>

      <div className="clf-divider"><span>atau</span></div>

      <div className="clf-field">
        <label>Alamat email</label>
        <input type="email" placeholder="email@kamu.com" value={form.email}
          onChange={e => setForm(f => ({...f, email: e.target.value}))} autoComplete="email"/>
      </div>

      <div className="clf-field">
        <div className="clf-label-row">
          <label>Password</label>
          <button type="button" className="clf-forgot">Lupa password?</button>
        </div>
        <div className="clf-pass-wrap">
          <input type={show?'text':'password'} placeholder="••••••••"
            value={form.password}
            onChange={e => setForm(f => ({...f, password: e.target.value}))}
            autoComplete="current-password"/>
          <button type="button" className="clf-eye" onClick={() => setShow(v => !v)}>
            {show ? <EyeOff size={16}/> : <Eye size={16}/>}
          </button>
        </div>
      </div>

      <button type="submit" className={`clf-submit ${busy?'busy':''}`} disabled={busy}>
        {busy ? <span className="clf-spin"/> : 'Masuk'}
      </button>

      <p className="clf-terms">
        Dengan masuk, kamu menyetujui{' '}
        <a href="#">Syarat & Ketentuan</a> dan{' '}
        <a href="#">Kebijakan Privasi</a>.
      </p>
    </form>
  )
}

/* ── Right: Clerk-style Register form ── */
function RegisterForm({ onSuccess }) {
  const [form, setForm]   = useState({ name:'', email:'', password:'', confirm:'' })
  const [show, setShow]   = useState({ p: false, c: false })
  const [err,  setErr]    = useState('')
  const [info, setInfo]   = useState('')
  const [busy, setBusy]   = useState(false)

  const str   = !form.password ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3
  const slbl  = ['','Lemah','Cukup','Kuat'][str]
  const scol  = ['','#ef4444','#f59e0b','#22c55e'][str]

  const submit = async e => {
    e.preventDefault()
    setErr(''); setInfo('')
    if (!form.name||!form.email||!form.password||!form.confirm) { setErr('Semua field wajib diisi.'); return }
    if (form.password.length < 6)        { setErr('Password minimal 6 karakter.'); return }
    if (form.password !== form.confirm)  { setErr('Password tidak cocok.'); return }
    if (!/\S+@\S+\.\S+/.test(form.email)) { setErr('Format email tidak valid.'); return }

    setBusy(true)
    try {
      setInfo('Mendaftarkan akun...')
      const res  = await fetch('https://reqres.in/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password }),
      })
      const data = await res.json()
      setInfo('')
      const local = register({ name: form.name, email: form.email, password: form.password })
      if (!local.ok) { setErr(local.error); setBusy(false); return }
      const sess = res.ok && data.token
        ? { ...local.user, apiToken: data.token, apiId: data.id }
        : local.user
      localStorage.setItem('raf_session', JSON.stringify(sess))
      onSuccess(sess)
    } catch {
      setInfo('')
      const local = register({ name: form.name, email: form.email, password: form.password })
      if (local.ok) onSuccess(local.user)
      else setErr(local.error)
    }
    setBusy(false)
  }

  return (
    <form onSubmit={submit} className="clf">

      <div className="clf-social">
        <button type="button" className="clf-soc-btn">
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          Daftar dengan Google
        </button>
        <button type="button" className="clf-soc-btn">
          <svg width="18" height="18" viewBox="0 0 98 96" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"/>
          </svg>
          Daftar dengan GitHub
        </button>
      </div>

      <div className="clf-divider"><span>atau</span></div>

      {err  && <div className="clf-msg err"><span>⚠</span>{err}</div>}
      {info && <div className="clf-msg inf"><span className="clf-spin-sm"/>{info}</div>}

      <div className="clf-field">
        <label>Nama Lengkap</label>
        <input type="text" placeholder="Nama kamu..." value={form.name}
          onChange={e => setForm(f => ({...f, name: e.target.value}))} maxLength={40}/>
      </div>

      <div className="clf-field">
        <label>Alamat Email</label>
        <input type="email" placeholder="email@kamu.com" value={form.email}
          onChange={e => setForm(f => ({...f, email: e.target.value}))}/>
      </div>

      <div className="clf-field">
        <label>Password</label>
        <div className="clf-pass-wrap">
          <input type={show.p?'text':'password'} placeholder="Min. 6 karakter"
            value={form.password}
            onChange={e => setForm(f => ({...f, password: e.target.value}))}
            autoComplete="new-password"/>
          <button type="button" className="clf-eye" onClick={() => setShow(s => ({...s, p: !s.p}))}>
            {show.p ? <EyeOff size={16}/> : <Eye size={16}/>}
          </button>
        </div>
        {form.password && (
          <div className="clf-strength">
            {[1,2,3].map(n => (
              <div key={n} className="clf-str-bar"
                style={{background: n<=str ? scol : 'var(--bg3)'}}/>
            ))}
            <span style={{color: scol, fontSize:'0.72rem'}}>{slbl}</span>
          </div>
        )}
      </div>

      <div className="clf-field">
        <label>Konfirmasi Password</label>
        <div className="clf-pass-wrap">
          <input type={show.c?'text':'password'} placeholder="Ulangi password"
            value={form.confirm}
            onChange={e => setForm(f => ({...f, confirm: e.target.value}))}
            autoComplete="new-password"/>
          <button type="button" className="clf-eye" onClick={() => setShow(s => ({...s, c: !s.c}))}>
            {show.c ? <EyeOff size={16}/> : <Eye size={16}/>}
          </button>
        </div>
        {form.confirm && form.password && (
          <span style={{color: form.password===form.confirm?'#22c55e':'#ef4444', fontSize:'0.74rem', fontWeight:600}}>
            {form.password===form.confirm ? '✓ Password cocok' : '✗ Tidak cocok'}
          </span>
        )}
      </div>

      <button type="submit" className={`clf-submit ${busy?'busy':''}`} disabled={busy}>
        {busy ? <span className="clf-spin"/> : 'Buat Akun'}
      </button>

      <p className="clf-terms">
        Dengan mendaftar, kamu menyetujui{' '}
        <a href="#">Syarat & Ketentuan</a> dan{' '}
        <a href="#">Kebijakan Privasi</a>.
      </p>
    </form>
  )
}

/* ── Success ── */
function SuccessScreen({ user, onBack }) {
  return (
    <div className="clf-success">
      <div className="clf-suc-av">{user.name?.charAt(0).toUpperCase() || '✓'}</div>
      <CheckCircle size={40} style={{color:'#22c55e'}}/>
      <h2>Selamat datang, {user.name}! 🎉</h2>
      {user.apiToken && (
        <div className="clf-token">
          <span>✅ API Token (reqres.in)</span>
          <code>{user.apiToken}</code>
        </div>
      )}
      <p>{user.apiToken ? 'Login berhasil via API asli' : 'Login berhasil'}.</p>
      <button className="clf-submit" onClick={onBack}>Kembali ke Portfolio</button>
    </div>
  )
}

/* ── Main ── */
export default function AuthPage() {
  const [tab,  setTab]  = useState('login')
  const [user, setUser] = useState(null)
  const router = useRouter()

  if (user) return (
    <div className="auth-page">
      <div className="auth-bg"><div className="auth-orb1"/><div className="auth-orb2"/></div>
      <div className="clf-box clf-box-center"><SuccessScreen user={user} onBack={() => router.push('/')}/></div>
    </div>
  )

  return (
    <div className="auth-page">
      <div className="auth-bg"><div className="auth-orb1"/><div className="auth-orb2"/></div>

      <div className="auth-layout">
        {/* LEFT — Profile panel */}
        <ProfilePanel/>

        {/* RIGHT — Clerk-style form */}
        <div className="clf-box">
          {/* Clerk-style header */}
          <div className="clf-header">
            <Link href="/" className="clf-logo">
              <span className="al-bracket">[</span>
              <span className="al-name">Rafael Sitompul</span>
              <span className="al-dot">.</span>
              <span className="al-bracket">]</span>
            </Link>
            <h1 className="clf-title">
              {tab==='login' ? 'Masuk ke akun kamu' : 'Buat akun baru'}
            </h1>
            <p className="clf-sub">
              {tab==='login'
                ? <>Belum punya akun? <button className="clf-switch-link" onClick={() => setTab('register')}>Daftar sekarang →</button></>
                : <>Sudah punya akun? <button className="clf-switch-link" onClick={() => setTab('login')}>Masuk →</button></>
              }
            </p>
          </div>

          {/* Clerk-style tab bar */}
          <div className="clf-tabs">
            <button className={`clf-tab${tab==='login'?' on':''}`} onClick={() => setTab('login')}>
              Masuk
            </button>
            <button className={`clf-tab${tab==='register'?' on':''}`} onClick={() => setTab('register')}>
              Daftar
            </button>
          </div>

          {tab==='login'
            ? <LoginForm    onSuccess={u => setUser(u)}/>
            : <RegisterForm onSuccess={u => setUser(u)}/>
          }

          <Link href="/" className="clf-back">
            <ArrowLeft size={13}/> Kembali ke Portfolio
          </Link>
        </div>
      </div>
    </div>
  )
}
