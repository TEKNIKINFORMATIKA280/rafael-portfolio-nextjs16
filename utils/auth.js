const USERS_KEY   = 'raf_users'
const SESSION_KEY = 'raf_session'

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || [] }
  catch { return [] }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function register({ name, email, password, phone, bio, role }) {
  const users = getUsers()
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: 'Email sudah terdaftar. Silakan login.' }
  }
  const joinedAt = new Date().toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' })
  const newUser = {
    id: Date.now(),
    name:     name.trim(),
    email:    email.toLowerCase().trim(),
    password,
    phone:    phone?.trim() || '',
    bio:      bio?.trim()   || '',
    role:     role?.trim()  || 'Pengguna',
    avatar:   name.trim().charAt(0).toUpperCase(),
    joinedAt,
  }
  saveUsers([...users, newUser])
  const session = buildSession(newUser)
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return { ok: true, user: session }
}

export function login({ email, password }) {
  const users = getUsers()
  const user  = users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  )
  if (!user) return { ok: false, error: 'Email atau password salah.' }
  const session = buildSession(user)
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return { ok: true, user: session }
}

// Update profile fields for logged-in user
export function updateProfile({ name, phone, bio, role }) {
  const session = getSession()
  if (!session) return { ok: false, error: 'Belum login.' }
  const users = getUsers()
  const idx   = users.findIndex(u => u.id === session.id)
  if (idx === -1) return { ok: false, error: 'User tidak ditemukan.' }
  users[idx] = {
    ...users[idx],
    name:   name?.trim()  || users[idx].name,
    phone:  phone?.trim() || users[idx].phone,
    bio:    bio?.trim()   || users[idx].bio,
    role:   role?.trim()  || users[idx].role,
    avatar: (name?.trim() || users[idx].name).charAt(0).toUpperCase(),
  }
  saveUsers(users)
  const newSession = buildSession(users[idx])
  localStorage.setItem(SESSION_KEY, JSON.stringify(newSession))
  return { ok: true, user: newSession }
}

function buildSession(u) {
  return {
    id:       u.id,
    name:     u.name,
    email:    u.email,
    phone:    u.phone    || '',
    bio:      u.bio      || '',
    role:     u.role     || 'Pengguna',
    avatar:   u.avatar   || u.name.charAt(0).toUpperCase(),
    joinedAt: u.joinedAt || '',
  }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)) || null }
  catch { return null }
}
