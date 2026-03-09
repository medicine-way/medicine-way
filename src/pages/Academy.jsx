import { useState } from 'react'
import { ACADEMY } from '../data/data'

const CATS = ['الكل', 'تشريح', 'فسيولوجي', 'فارماكولوجي', 'باثولوجي', 'ميكروبيولوجي', 'سريري']

export default function Academy() {
  const [active, setActive] = useState('الكل')

  const filtered = active === 'الكل' ? ACADEMY : ACADEMY.filter(a => a.category === active)

  return (
    <div className="page-shell">
      {/* Banner */}
      <div className="page-banner">
        <div className="page-banner-mesh" />
        <div className="page-banner-grid" />
        <div className="container page-banner-inner">
          <div className="page-banner-pill">
            <span className="page-banner-dot" />
            مواد أكاديمية
          </div>
          <h1>
            الأكاديمية <span>الطبية</span>
          </h1>
          <p>ملخصات وبنوك أسئلة ومراجع أكاديمية مختارة — كلها مرتبطة بمصادر خارجية موثوقة للتحميل المباشر.</p>
        </div>
      </div>

      <section className="academy-sec">
        <div className="container">
          {/* Filters */}
          <div className="blogs-filters">
            {CATS.map(cat => (
              <button
                key={cat}
                className={`filter-btn${active === cat ? ' on' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Info bar */}
          <div style={{
            background:'var(--light)', border:'1px solid var(--border)',
            borderRadius:12, padding:'14px 20px',
            display:'flex', alignItems:'center', gap:12,
            marginBottom:36, fontSize:14, color:'var(--muted)'
          }}>
            <span style={{ fontSize:20 }}>ℹ️</span>
            جميع الملفات الأكاديمية مرفوعة على Google Drive وتفتح في تبويب جديد عند الضغط على الرابط.
          </div>

          {/* Grid */}
          <div className="academy-grid">
            {filtered.map(item => (
              <div className="aca-card" key={item.id}>
                <div className="aca-ico" style={{ background: item.bg }}>{item.emoji}</div>
                <div>
                  <span className="aca-cat">{item.category}</span>
                  <h3 className="aca-title">{item.title}</h3>
                  <p className="aca-desc">{item.desc}</p>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="aca-link"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    تحميل {item.type}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign:'center', padding:'80px 0', color:'var(--muted)' }}>
              <div style={{ fontSize:52, marginBottom:16 }}>🎓</div>
              <p style={{ fontSize:16 }}>لا توجد مواد في هذا التصنيف حالياً.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
