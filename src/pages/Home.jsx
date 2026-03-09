import { useNavigate } from 'react-router-dom'

const FEATURES = [
  { icon: '📚', color: 'ico-blue',   title: 'موارد مجانية',       desc: 'ملخصات وبنوك أسئلة ومراجع طبية محدّثة متاحة لجميع الطلاب بدون أي تكلفة.',  page: '/academy' },
  { icon: '🎓', color: 'ico-cyan',   title: 'كورسات أكاديمية',    desc: 'دورات متخصصة في مختلف التخصصات الطبية مع شهادات معتمدة وإشراف أكاديمي.',  page: '/courses' },
  { icon: '🏥', color: 'ico-gold',   title: 'أكاديمية طبية',      desc: 'برامج تعليمية متكاملة تجمع بين المحتوى النظري والتطبيق السريري الفعلي.',    page: '/academy' },
  { icon: '🤝', color: 'ico-green',  title: 'استشارة أكاديمية',   desc: 'جلسات توجيه فردية مع متخصصين لمساعدتك في رسم مسيرتك المهنية.',            page: '/contact' },
  { icon: '🎁', color: 'ico-purple', title: 'عروض وخصومات',       desc: 'عروض حصرية على الكورسات والموارد للطلاب المسجّلين مع شراكاتنا الاستراتيجية.', page: '/courses' },
  { icon: '📝', color: 'ico-rose',   title: 'مدونة طبية',          desc: 'مقالات وتقارير من متخصصين تغطي أحدث المستجدات الأكاديمية والسريرية.',       page: '/blogs' },
]

export default function Home() {
  const navigate = useNavigate()
  const go = (p) => { navigate(p); window.scrollTo(0,0) }

  return (
    <div className="page-shell">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-mesh" />
        <div className="hero-grid" />
        <div className="hero-inner">
          {/* Left */}
          <div>
            <div className="hero-badge a1">
              <span className="hero-badge-dot" />
              شبكة طبية متكاملة
            </div>

            <h1 className="hero-title a2">
              رفيقك في<br />
              <span className="grad">الرحلة الطبية</span><br />
              كاملةً
            </h1>

            <p className="hero-desc a3">
              Medicine Way منصة طبية متكاملة تدعم الطلاب وحديثي التخرج في كل مرحلة — من أدوات التعلم والكورسات إلى الشراكات الطبية الاستراتيجية.
            </p>

            <div className="hero-actions a4">
              <button className="btn btn-blue" onClick={() => go('/courses')}>
                استكشف الكورسات
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <button className="btn btn-ghost-white" onClick={() => go('/academy')}>
                الموارد المجانية
              </button>
            </div>

            <div className="hero-stats a5">
              <div>
                <div className="hs-num">+<em>500</em></div>
                <div className="hs-lbl">مورد تعليمي</div>
              </div>
              <div>
                <div className="hs-num"><em>12K</em></div>
                <div className="hs-lbl">طالب مسجّل</div>
              </div>
              <div>
                <div className="hs-num">+<em>80</em></div>
                <div className="hs-lbl">شريك طبي</div>
              </div>
            </div>
          </div>

          {/* Right card */}
          <div className="hero-visual a3">
            <div className="hero-card">
              <div className="hc-header">
                <div className="hc-icon">🏥</div>
                <div>
                  <div className="hc-title">ما الذي نقدمه؟</div>
                  <div className="hc-sub">منصة شاملة لمسيرتك الطبية</div>
                </div>
              </div>
              <div className="hc-body">
                {[
                  { icon:'📚', color:'hci-blue',  title:'موارد تعليمية مجانية', sub:'ملخصات، بنوك أسئلة، مراجع' },
                  { icon:'🎓', color:'hci-cyan',  title:'كورسات أكاديمية',      sub:'دورات متخصصة معتمدة' },
                  { icon:'🤝', color:'hci-gold',  title:'استشارة أكاديمية',     sub:'توجيه شخصي لمسيرتك' },
                  { icon:'🧠', color:'hci-green', title:'مدونة طبية',            sub:'مقالات من متخصصين' },
                ].map(item => (
                  <div className="hc-item" key={item.title}>
                    <div className={`hci-icon ${item.color}`}>{item.icon}</div>
                    <div>
                      <div className="hci-title">{item.title}</div>
                      <div className="hci-sub">{item.sub}</div>
                    </div>
                    <div className="hci-arrow">›</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-sec">
        <div className="container">
          <div className="features-header">
            <span className="eyebrow">خدماتنا</span>
            <h2 className="section-title">كل ما تحتاجه في <span className="c">مكان واحد</span></h2>
            <p className="section-sub" style={{ maxWidth: 520, margin: '12px auto 0' }}>
              من الموارد المجانية إلى الكورسات المتخصصة والاستشارات الأكاديمية — Medicine Way بجانبك في كل خطوة.
            </p>
          </div>
          <div className="features-grid">
            {FEATURES.map(f => (
              <div className="feat-card" key={f.title}>
                <div className={`fc-ico ${f.color}`}>{f.icon}</div>
                <div className="fc-title">{f.title}</div>
                <p className="fc-desc">{f.desc}</p>
                <button className="fc-btn" onClick={() => go(f.page)}>
                  اعرف أكثر
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="about-sec">
        <div className="container">
          <div className="about-grid">
            <div>
              <span className="eyebrow">من نحن</span>
              <h2 className="section-title">شبكة طبية هيكلية<br />تدعم كل خطوة</h2>
              <p className="section-sub">
                Medicine Way ليست مجرد منصة تعليمية — بل نظام بيئي رقمي متكامل يربط طلاب الطب وحديثي التخرج بالموارد والشراكات والتوجيه.
              </p>
              {[
                { t: 'موارد عالية التأثير', d: 'محتوى تعليمي محدّث بانتظام من أفضل المراجع الطبية العالمية.' },
                { t: 'تدريب سريري',        d: 'دعم في التدريب وبناء المهارات السريرية بشكل منهجي.' },
                { t: 'شراكات استراتيجية', d: 'شبكة واسعة من المستشفيات والمراكز الطبية الإقليمية.' },
              ].map(p => (
                <div className="about-point" key={p.t}>
                  <div className="ap-dot" />
                  <div className="ap-text"><strong>{p.t} — </strong>{p.d}</div>
                </div>
              ))}
              <button className="btn btn-dark" style={{ marginTop: 32 }} onClick={() => go('/contact')}>
                تواصل معنا
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>

            <div className="about-cards">
              <div className="ac-card dark">
                <div className="ac-ico">📖</div>
                <div className="ac-num">500+</div>
                <div className="ac-lbl">مورد تعليمي</div>
              </div>
              <div className="ac-card">
                <div className="ac-ico">🎓</div>
                <div className="ac-num">12K+</div>
                <div className="ac-lbl">طالب نشط</div>
              </div>
              <div className="ac-card">
                <div className="ac-ico">🤝</div>
                <div className="ac-num">80+</div>
                <div className="ac-lbl">شريك طبي</div>
              </div>
              <div className="ac-card dark">
                <div className="ac-ico">⭐</div>
                <div className="ac-num">4.9</div>
                <div className="ac-lbl">تقييم المستخدمين</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <div className="cta-banner-mesh" />
        <div className="container">
          <div className="cta-banner-inner">
            <h2>جاهز تبدأ رحلتك الطبية؟</h2>
            <p>انضم لآلاف الطلاب الذين يستخدمون Medicine Way لتحقيق أهدافهم الأكاديمية والمهنية.</p>
            <div className="cta-banner-btns">
              <button className="btn btn-blue" onClick={() => go('/courses')}>
                استعرض الكورسات
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <button className="btn btn-ghost-white" onClick={() => go('/contact')}>
                تواصل معنا
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
