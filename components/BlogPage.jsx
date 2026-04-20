'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Tag, ChevronRight, Search } from 'lucide-react'
import { posts } from '../data/posts'

const allTags = ['Semua', ...new Set(posts.map(p => p.tag))]

function CardCover({ coverImg, tag, tagColor }) {
  if (!coverImg) return null
  return (
    <div className="card-cover-wrap">
      <img
        src={coverImg}
        alt={tag}
        className="card-cover-img"
        loading="lazy"
        onError={e => { e.target.parentElement.style.display='none' }}
      />
      <span className="card-cover-tag" style={{ color: tagColor, background: `${tagColor}22`, borderColor: `${tagColor}44` }}>{tag}</span>
    </div>
  )
}

export default function BlogPage() {
  const [activeTag,   setActiveTag]   = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = posts.filter(p => {
    const matchTag    = activeTag === 'Semua' || p.tag === activeTag
    const matchSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchTag && matchSearch
  })

  return (
    <div className="blog-page">
      <div className="blog-bg"><div className="blog-orb1"/><div className="blog-orb2"/></div>
      <div className="blog-container">
        <Link href="/" className="blog-back-btn"><ArrowLeft size={15}/><span>Kembali ke Portfolio</span></Link>

        <div className="blog-header">
          <div className="blog-tag-label">
            <span className="label-line-b"/><span>Blog & Artikel</span><span className="label-line-b"/>
          </div>
          <h1 className="blog-title">Tulisan & Tutorial</h1>
          <p className="blog-subtitle">Sharing tentang development, hardware service, dan tips teknologi dari Pematang Siantar.</p>
        </div>

        <div className="blog-controls">
          <div className="blog-search-wrap">
            <Search size={15} className="search-icon"/>
            <input type="text" placeholder="Cari artikel..." value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)} className="blog-search-input"/>
          </div>
          <div className="blog-tags-filter">
            {allTags.map(tag => (
              <button key={tag} className={`filter-tag ${activeTag===tag?'active':''}`} onClick={() => setActiveTag(tag)}>{tag}</button>
            ))}
          </div>
        </div>

        <p className="blog-count">{filtered.length} artikel ditemukan</p>

        <div className="blog-grid">
          {filtered.length === 0 ? (
            <div className="blog-empty">Tidak ada artikel yang cocok.</div>
          ) : filtered.map((post, i) => (
            <article key={post.id} className="blog-card card" style={{ animationDelay:`${i*0.06}s` }}>
              {/* Mini cover */}
              <CardCover coverImg={post.coverImg} tag={post.tag} tagColor={post.tagColor}/>
              <div className="blog-card-body">
                <div className="blog-card-meta">
                  <span className="blog-card-tag" style={{ color:post.tagColor, background:`${post.tagColor}15`, border:`1px solid ${post.tagColor}30` }}>
                    <Tag size={10}/> {post.tag}
                  </span>
                  <span className="blog-card-date"><Calendar size={11}/> {post.date}</span>
                  <span className="blog-card-read"><Clock size={11}/> {post.readTime}</span>
                </div>
                <h2 className="blog-card-title">{post.title}</h2>
                <p className="blog-card-excerpt">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="blog-read-btn">
                  <ChevronRight size={14}/> Baca Selengkapnya
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-footer-note">
          <p>Follow <a href="https://www.instagram.com/razer.rafaelsitompoel/" target="_blank" rel="noreferrer">@razer.rafaelsitompoel</a> untuk update terbaru.</p>
        </div>
      </div>
    </div>
  )
}
