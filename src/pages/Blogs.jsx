import { useState } from 'react'
import { BLOGS } from '../data/data'

const TAGS = ['الكل', 'أكاديمي', 'مهني', 'سريري']

export default function Blogs() {
  const [active, setActive] = useState('الكل')

  const filtered = active === 'الكل' ? BLOGS : BLOGS.filter(b => b.tag === active)

  return (
    <div className="page-shell">
      {/* Banner */}
      <div className="page-banner">
        <div className="page-banner-mesh" />
        <div className="page-banner-grid" />
        <div className="container page-banner-inner">
          <div className="page-banner-pill">
            <span className="page-banner-dot" />
            أحدث المقالات
          </div>
          <h1>
            <span>المدونة الطبية</span>
          </h1>
          <p>مقالات متخصصة تغطي التعليم الطبي، التطوير المهني، والمهارات السريرية — من أقلام نخبة الأطباء.</p>
        </div>
      </div>

      {/* Content */}
      <section className="blogs-sec">
        <div className="container">
          {/* Filters */}
          <div className="blogs-filters">
            {TAGS.map(tag => (
              <button
                key={tag}
                className={`filter-btn${active === tag ? ' on' : ''}`}
                onClick={() => setActive(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="blogs-grid">
            {filtered.map(blog => (
              <article className="blog-card" key={blog.id}>
                <div className="blog-thumb" style={{ background: blog.bg }}>
                  <span style={{ fontSize: 52 }}>{blog.emoji}</span>
                </div>
                <div className="blog-body">
                  <div className="blog-meta">
                    <span className="blog-tag">{blog.tag}</span>
                    <span className="blog-date">{blog.date}</span>
                  </div>
                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-excerpt">{blog.excerpt}</p>
                  <div className="blog-footer">
                    <div className="blog-author">
                      <div className="blog-av">{blog.authorEmoji}</div>
                      <span className="blog-author-name">{blog.author}</span>
                    </div>
                    <span className="blog-read-time">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                      {blog.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign:'center', padding:'80px 0', color:'var(--muted)' }}>
              <div style={{ fontSize:52, marginBottom:16 }}>📭</div>
              <p style={{ fontSize:16 }}>لا توجد مقالات في هذا التصنيف حالياً.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
