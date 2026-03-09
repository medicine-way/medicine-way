import { useNavigate } from 'react-router-dom'

export default function Footer() {
  const navigate = useNavigate()
  const go = (p) => { navigate(p); window.scrollTo(0,0) }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="nav-brand" style={{ gap: 11 }}>
              <div className="nav-brand-icon" style={{ width:38, height:38, fontSize:17 }}>🩺</div>
              <div>
                <div className="nav-brand-name">Medicine Way</div>
                <div className="nav-brand-sub">Medical Network</div>
              </div>
            </div>
            <p>شبكة طبية هيكلية تدعم الطلاب وحديثي التخرج في كل مرحلة من رحلتهم الأكاديمية والمهنية.</p>
            <div className="footer-tagline">رفيقك في الرحلة الطبية</div>
            <div className="footer-socials">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://t.me" target="_blank" rel="noreferrer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.4 5 12 5 12 5s-4.4 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5C2 14.4 2.2 16 2.2 16s.2 1.4.8 2c.8.8 1.8.8 2.2.8C6.4 19 12 19 12 19s4.4 0 7-.2c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8zM9.7 14.5V9l5.4 2.8-5.4 2.7z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Pages */}
          <div className="footer-col">
            <h4>الصفحات</h4>
            <ul>
              <li><button onClick={() => go('/')}>الرئيسية</button></li>
              <li><button onClick={() => go('/blogs')}>المدونة</button></li>
              <li><button onClick={() => go('/courses')}>الكورسات</button></li>
              <li><button onClick={() => go('/academy')}>الأكاديمية</button></li>
              <li><button onClick={() => go('/contact')}>تواصل معنا</button></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="footer-col">
            <h4>الموارد</h4>
            <ul>
              <li><a href="https://drive.google.com" target="_blank" rel="noreferrer">ملخصات PDF</a></li>
              <li><a href="https://drive.google.com" target="_blank" rel="noreferrer">بنوك الأسئلة</a></li>
              <li><a href="https://drive.google.com" target="_blank" rel="noreferrer">مراجع علمية</a></li>
              <li><a href="https://drive.google.com" target="_blank" rel="noreferrer">فيديوهات تعليمية</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>تواصل</h4>
            <ul>
              <li><a href="mailto:info@medicineway.com">info@medicineway.com</a></li>
              <li><a href="https://t.me/medicineway" target="_blank" rel="noreferrer">Telegram</a></li>
              <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© ٢٠٢٥ Medicine Way. جميع الحقوق محفوظة.</span>
          <span>صُنع بـ ❤️ لمجتمع الطب العربي</span>
        </div>
      </div>
    </footer>
  )
}
