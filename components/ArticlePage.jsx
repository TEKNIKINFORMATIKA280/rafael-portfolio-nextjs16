'use client'
import Link from 'next/link'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Calendar, Clock, Tag, ChevronLeft, ChevronRight, MessageCircle, CheckCircle } from 'lucide-react'
import { posts } from '../data/posts'

/* Render each section type */
function Section({ s, color }) {
  switch (s.type) {
    case 'text':
      return <p className="art-para">{s.body}</p>

    case 'heading':
      return <h3 className="art-heading" style={{borderLeftColor: color}}>{s.text}</h3>

    case 'image':
      return (
        <figure className="art-figure">
          <img
            src={s.src}
            alt={s.alt}
            className="art-img"
            loading="lazy"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=450&fit=crop&auto=format&q=80' }}
          />
          {s.caption && <figcaption className="art-caption">{s.caption}</figcaption>}
        </figure>
      )

    case 'list':
      return (
        <ul className="art-list">
          {s.items.map((item, i) => (
            <li key={i}>
              <span className="art-list-dot" style={{color}}></span>
              {item}
            </li>
          ))}
        </ul>
      )

    case 'steps':
      return (
        <ol className="art-steps">
          {s.items.map((item, i) => (
            <li key={i}>
              <span className="art-step-num" style={{background:`${color}18`, color, border:`1px solid ${color}30`}}>
                {String(i+1).padStart(2,'0')}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      )

    case 'code':
      return (
        <div className="art-code-wrap">
          {s.language && <span className="art-code-lang">{s.language}</span>}
          <pre className="art-code"><code>{s.body}</code></pre>
        </div>
      )

    case 'tip':
      return (
        <div className="art-tip" style={{borderLeftColor: color, background:`${color}08`}}>
          <span className="art-tip-icon">💡</span>
          <p>{s.body}</p>
        </div>
      )

    default:
      return null
  }
}

export default function ArticlePage() {
  const { slug }  = useParams()
  const router = useRouter()
  const post      = posts.find(p => p.slug === slug)

  if (!post) return (
    <div className="art-notfound">
      <h2>Artikel tidak ditemukan</h2>
      <Link href="/blog" className="btn btn-primary">← Kembali ke Blog</Link>
    </div>
  )

  const idx  = posts.findIndex(p => p.slug === slug)
  const prev = posts[idx - 1] || null
  const next = posts[idx + 1] || null

  return (
    <div className="art-page">
      <div className="art-bg"><div className="art-orb1"/><div className="art-orb2"/></div>

      <div className="art-container">
        {/* Breadcrumb */}
        <nav className="art-breadcrumb">
          <Link href="/">Portfolio</Link><span>/</span>
          <Link href="/blog">Blog</Link><span>/</span>
          <span className="art-bc-cur">{post.title}</span>
        </nav>

        <button className="art-back-btn" onClick={() => router.push('/blog')}>
          <ArrowLeft size={15}/> Kembali ke Blog
        </button>

        {/* ── COVER IMAGE — di LUAR artikel, banner penuh ── */}
        {post.coverImg && (
          <div className="art-cover-banner">
            <img
              src={post.coverImg}
              alt={post.title}
              className="art-cover-banner-img"
            />
            <div className="art-cover-banner-overlay">
              <span className="art-cover-tag-pill"
                style={{color:post.tagColor, background:`${post.tagColor}25`, border:`1px solid ${post.tagColor}40`}}>
                {post.tag}
              </span>
            </div>
          </div>
        )}

        {/* Article header */}
        <header className="art-header">
          <div className="art-meta">
            <span className="art-tag"
              style={{color:post.tagColor, background:`${post.tagColor}15`, border:`1px solid ${post.tagColor}30`}}>
              <Tag size={11}/> {post.tag}
            </span>
            <span className="art-date"><Calendar size={12}/> {post.date}</span>
            <span className="art-read"><Clock size={12}/> {post.readTime} baca</span>
          </div>

          <h1 className="art-title">{post.title}</h1>
          <p className="art-excerpt">{post.excerpt}</p>

          {/* Author card */}
          <div className="art-author">
            <img src="/avatar.jpg" alt="Rafael Sitompul" className="art-author-img"/>
            <div>
              <div className="art-author-name">Rafael Sitompul</div>
              <div className="art-author-role">Full Stack Developer · PC Technician — Pematang Siantar</div>
            </div>
          </div>
        </header>

        <div className="art-divider"/>

        {/* Article body — sections with images inside */}
        <article className="art-body">
          {post.sections
            ? post.sections.map((s, i) => <Section key={i} s={s} color={post.tagColor}/>)
            : <p className="art-para">Konten artikel tidak tersedia.</p>
          }
        </article>

        {/* WhatsApp CTA */}
        <div className="art-cta">
          <p>Butuh bantuan langsung? Chat via WhatsApp!</p>
          <a href="https://wa.me/6289509789282" target="_blank" rel="noreferrer" className="btn btn-primary">
            <MessageCircle size={15}/> Chat via WhatsApp
          </a>
        </div>

        {/* Prev / Next */}
        <div className="art-nav">
          {prev ? (
            <Link href={`/blog/${prev.slug}`} className="art-nav-card art-nav-prev">
              <ChevronLeft size={16}/>
              <div>
                <span className="art-nav-label">Sebelumnya</span>
                <span className="art-nav-title">{prev.title}</span>
              </div>
            </Link>
          ) : <div/>}
          {next ? (
            <Link href={`/blog/${next.slug}`} className="art-nav-card art-nav-next">
              <div className="art-nav-r">
                <span className="art-nav-label">Berikutnya</span>
                <span className="art-nav-title">{next.title}</span>
              </div>
              <ChevronRight size={16}/>
            </Link>
          ) : <div/>}
        </div>

        <div style={{textAlign:'center', marginTop:'24px'}}>
          <Link href="/blog" className="btn btn-outline">← Lihat Semua Artikel</Link>
        </div>
      </div>
    </div>
  )
}
