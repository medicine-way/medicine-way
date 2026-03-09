import { useState } from 'react'
import { COURSES } from '../data/data'

const PLATFORMS = ['الكل', 'Udemy', 'Coursera', 'YouTube']

export default function Courses() {
  const [active, setActive] = useState('الكل')

  const filtered = active === 'الكل' ? COURSES : COURSES.filter(c => c.platform === active)

  return (
    <div className="page-shell">
      {/* Banner */}
      <div className="page-banner">
        <div className="page-banner-mesh" />
        <div className="page-banner-grid" />
        <div className="container page-banner-inner">
          <div className="page-banner-pill">
            <span className="page-banner-dot" />
            تعلّم من الأفضل
          </div>
          <h1>
            الكورسات <span>الطبية</span>
          </h1>
          <p>كورسات مختارة بعناية في مختلف المواد الطبية — مع روابط مباشرة للمنصات التعليمية الموثوقة.</p>
        </div>
      </div>

      <section className="courses-sec">
        <div className="container">
          {/* Filters */}
          <div className="blogs-filters">
            {PLATFORMS.map(p => (
              <button
                key={p}
                className={`filter-btn${active === p ? ' on' : ''}`}
                onClick={() => setActive(p)}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="courses-grid">
            {filtered.map(course => (
              <div className="course-card" key={course.id}>
                <div className="course-thumb" style={{ background: course.bg }}>
                  <span>{course.emoji}</span>
                  <span className="course-pill">{course.badge}</span>
                </div>
                <div className="course-body">
                  <div className="course-level">{course.level}</div>
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-desc">{course.desc}</p>
                  <div className="course-meta">
                    <span className="cm-item">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 10l-4 4 4 4"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
                      {course.lessons}
                    </span>
                    <span className="cm-item">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                      {course.hours}
                    </span>
                    <span className="cm-item" style={{ marginRight:'auto' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                      {course.platform}
                    </span>
                  </div>
                </div>
                <div className="course-footer">
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noreferrer"
                    className="course-cta"
                  >
                    اشترك في الكورس
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign:'center', padding:'80px 0', color:'var(--muted)' }}>
              <div style={{ fontSize:52, marginBottom:16 }}>📚</div>
              <p style={{ fontSize:16 }}>لا توجد كورسات في هذا التصنيف حالياً.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
