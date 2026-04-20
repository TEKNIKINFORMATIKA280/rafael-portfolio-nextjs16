'use client'
import { useEffect, useRef, useState } from 'react'

const categories = [
  {
    cat: 'Frontend',
    color: '#22c55e',
    skills: [
      { name: 'ReactJS', level: 85 }, { name: 'Vite', level: 80 },
      { name: 'HTML/CSS', level: 90 }, { name: 'JavaScript', level: 85 },
      { name: 'Tailwind CSS', level: 80 }, { name: 'Bootstrap', level: 75 },
    ]
  },
  {
    cat: 'Backend',
    color: '#22c55e',
    skills: [
      { name: 'PHP', level: 80 }, { name: 'Laravel', level: 75 },
      { name: 'Java', level: 70 }, { name: 'Kotlin', level: 65 },
      { name: 'REST API', level: 80 },
    ]
  },
  {
    cat: 'Mobile',
    color: '#7b2fff',
    skills: [
      { name: 'Flutter', level: 75 }, { name: 'Dart', level: 75 },
      { name: 'Kotlin Android', level: 65 }, { name: 'Java Android', level: 65 },
    ]
  },
  {
    cat: 'Database',
    color: '#ff6b35',
    skills: [
      { name: 'MySQL', level: 80 }, { name: 'phpMyAdmin', level: 80 },
      { name: 'SQL Query', level: 75 }, { name: 'DB Design', level: 70 },
    ]
  },
  {
    cat: 'Tools',
    color: '#22c55e',
    skills: [
      { name: 'Git/GitHub', level: 85 }, { name: 'VS Code', level: 90 },
      { name: 'Android Studio', level: 70 }, { name: 'IntelliJ IDEA', level: 65 },
      { name: 'XAMPP', level: 80 },
    ]
  },
  {
    cat: 'Hardware',
    color: '#f59e0b',
    skills: [
      { name: 'Install Windows', level: 95 }, { name: 'Driver NVIDIA', level: 90 },
      { name: 'BIOS Update', level: 80 }, { name: 'Thermal Paste', level: 90 },
      { name: 'Cleaning Laptop', level: 95 }, { name: 'Troubleshooting', level: 88 },
    ]
  },
]

// All icons from devicons CDN (cdn.jsdelivr.net/gh/devicons/devicon)
const DI = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const techIcons = [
  // Frontend
  { name: 'React',       cat: 'Frontend',  url: `${DI}/react/react-original.svg` },
  { name: 'Vite',        cat: 'Frontend',  url: `${DI}/vitejs/vitejs-original.svg` },
  { name: 'HTML5',       cat: 'Frontend',  url: `${DI}/html5/html5-original.svg` },
  { name: 'CSS3',        cat: 'Frontend',  url: `${DI}/css3/css3-original.svg` },
  { name: 'JavaScript',  cat: 'Frontend',  url: `${DI}/javascript/javascript-original.svg` },
  { name: 'TypeScript',  cat: 'Frontend',  url: `${DI}/typescript/typescript-original.svg` },
  { name: 'Tailwind',    cat: 'Frontend',  url: `${DI}/tailwindcss/tailwindcss-original.svg` },
  { name: 'Bootstrap',   cat: 'Frontend',  url: `${DI}/bootstrap/bootstrap-original.svg` },
  { name: 'Next.js',     cat: 'Frontend',  url: `${DI}/nextjs/nextjs-original.svg` },
  // Backend
  { name: 'PHP',         cat: 'Backend',   url: `${DI}/php/php-original.svg` },
  { name: 'Laravel',     cat: 'Backend',   url: `${DI}/laravel/laravel-original.svg` },
  { name: 'Java',        cat: 'Backend',   url: `${DI}/java/java-original.svg` },
  { name: 'Kotlin',      cat: 'Backend',   url: `${DI}/kotlin/kotlin-original.svg` },
  { name: 'Python',      cat: 'Backend',   url: `${DI}/python/python-original.svg` },
  { name: 'Node.js',     cat: 'Backend',   url: `${DI}/nodejs/nodejs-original.svg` },
  { name: 'Express',     cat: 'Backend',   url: `${DI}/express/express-original.svg` },
  // Mobile
  { name: 'Flutter',     cat: 'Mobile',    url: `${DI}/flutter/flutter-original.svg` },
  { name: 'Dart',        cat: 'Mobile',    url: `${DI}/dart/dart-original.svg` },
  { name: 'Android',     cat: 'Mobile',    url: `${DI}/android/android-original.svg` },
  { name: 'Firebase',    cat: 'Mobile',    url: `${DI}/firebase/firebase-original.svg` },
  // Database
  { name: 'MySQL',       cat: 'Database',  url: `${DI}/mysql/mysql-original.svg` },
  { name: 'PostgreSQL',  cat: 'Database',  url: `${DI}/postgresql/postgresql-original.svg` },
  { name: 'MongoDB',     cat: 'Database',  url: `${DI}/mongodb/mongodb-original.svg` },
  { name: 'Redis',       cat: 'Database',  url: `${DI}/redis/redis-original.svg` },
  { name: 'SQLite',      cat: 'Database',  url: `${DI}/sqlite/sqlite-original.svg` },
  // Tools
  { name: 'Git',         cat: 'Tools',     url: `${DI}/git/git-original.svg` },
  { name: 'GitHub',      cat: 'Tools',     url: `${DI}/github/github-original.svg` },
  { name: 'VS Code',     cat: 'Tools',     url: `${DI}/vscode/vscode-original.svg` },
  { name: 'Android Studio', cat:'Tools',   url: `${DI}/androidstudio/androidstudio-original.svg` },
  { name: 'IntelliJ',    cat: 'Tools',     url: `${DI}/intellij/intellij-original.svg` },
  { name: 'Figma',       cat: 'Tools',     url: `${DI}/figma/figma-original.svg` },
  { name: 'Docker',      cat: 'Tools',     url: `${DI}/docker/docker-original.svg` },
  { name: 'Linux',       cat: 'Tools',     url: `${DI}/linux/linux-original.svg` },
  { name: 'Postman',     cat: 'Tools',     url: `${DI}/postman/postman-original.svg` },
  { name: 'Composer',    cat: 'Tools',     url: `${DI}/composer/composer-original.svg` },
  { name: 'npm',         cat: 'Tools',     url: `${DI}/npm/npm-original-wordmark.svg` },
  // OS / Hardware
  { name: 'Windows',     cat: 'OS',        url: `${DI}/windows11/windows11-original.svg` },
  { name: 'Ubuntu',      cat: 'OS',        url: `${DI}/ubuntu/ubuntu-original.svg` },
  { name: 'Debian',      cat: 'OS',        url: `${DI}/debian/debian-original.svg` },
  { name: 'NVIDIA',      cat: 'Hardware',  url: `https://upload.wikimedia.org/wikipedia/sco/2/21/Nvidia_logo.svg` },
  // Cloud
  { name: 'AWS',         cat: 'Cloud',     url: `${DI}/amazonwebservices/amazonwebservices-original-wordmark.svg` },
  { name: 'Vercel',      cat: 'Cloud',     url: `${DI}/vercel/vercel-original.svg` },
  { name: 'Apache',      cat: 'Cloud',     url: `${DI}/apache/apache-original.svg` },
]

function SkillBar({ name, level, color, delay }) {
  const [filled, setFilled] = useState(0)
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setFilled(level), delay)
        obs.disconnect()
      }
    }, { threshold: 0.3 })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [level, delay])

  return (
    <div className="skill-item" ref={ref}>
      <div className="skill-row">
        <span className="skill-name">{name}</span>
        <span className="skill-pct" style={{ color }}>{filled}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{ width: `${filled}%`, background: `linear-gradient(90deg, ${color}88, ${color})`, transition: 'width 1s ease' }}
        />
      </div>
    </div>
  )
}


const catColors = {
  Frontend: '#64dc78', Backend: '#3b82f6', Mobile: '#a855f7',
  Database: '#f59e0b', Tools: '#06b6d4', OS: '#0078d4', Cloud: '#ff6b35',
}
const cats = ['Semua', ...Object.keys(catColors)]

function TechIcons() {
  const [activeCat, setActiveCat] = useState('Semua')
  const filtered = activeCat === 'Semua'
    ? techIcons
    : techIcons.filter(t => t.cat === activeCat)

  return (
    <div className="tech-icons-section">
      <div className="ti-header">
        <p className="tech-icons-title">Tech Icons</p>
        <div className="ti-cats">
          {cats.map(c => (
            <button
              key={c}
              className={`ti-cat-btn${activeCat===c?' active':''}`}
              onClick={() => setActiveCat(c)}
              style={activeCat===c && c!=='Semua' ? {borderColor: catColors[c], color: catColors[c]} : {}}
            >{c}</button>
          ))}
        </div>
      </div>
      <div className="tech-icons-grid">
        {filtered.map(t => (
          <div key={t.name} className="tech-icon-chip card">
            <img
              src={t.url}
              alt={t.name}
              className="tech-svg-icon"
              loading="lazy"
              onError={e => { e.target.style.opacity='0.3' }}
            />
            <span className="tech-iname">{t.name}</span>
            {t.cat && (
              <span className="tech-cat-dot"
                style={{background: catColors[t.cat] || 'var(--accent)'}}/>
            )}
          </div>
        ))}
      </div>
      <p className="ti-count">{filtered.length} technologies</p>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState('Frontend')

  const current = categories.find(c => c.cat === active)

  return (
    <section id="skills">
      <div className="container">
        <div className="section-label reveal">
          <span className="label-line" />
          <span className="label-text">02. Skills</span>
        </div>
        <h2 className="section-title reveal" data-delay="100">Tech Stack</h2>
        <p className="section-subtitle reveal" data-delay="150">Tools & Technologies I work with</p>

        <div className="skills-tabs reveal" data-delay="200">
          {categories.map(c => (
            <button
              key={c.cat}
              className={`tab-btn ${active === c.cat ? 'active' : ''}`}
              onClick={() => setActive(c.cat)}
              style={active === c.cat ? { borderColor: c.color, color: c.color } : {}}
            >
              {c.cat}
            </button>
          ))}
        </div>

        <div className="skills-panel card reveal" data-delay="250">
          <div className="panel-header" style={{ borderColor: current.color + '44' }}>
            <span className="panel-cat" style={{ color: current.color }}>{current.cat}</span>
            <span className="panel-count">{current.skills.length} skills</span>
          </div>
          <div className="skills-grid">
            {current.skills.map((s, i) => (
              <SkillBar key={s.name} {...s} color={current.color} delay={i * 80} />
            ))}
          </div>
        </div>

        <TechIcons/>
      </div>
    </section>
  )
}
