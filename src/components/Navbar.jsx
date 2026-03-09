import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { label: 'الرئيسية',  path: '/' },
  { label: 'المدونة',   path: '/blogs' },
  { label: 'الكورسات', path: '/courses' },
  { label: 'الأكاديمية', path: '/academy' },
  { label: 'تواصل معنا', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (path) => {
    navigate(path)
    window.scrollTo(0, 0)
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      {/* Brand */}
      <div className="nav-brand" onClick={() => go('/')}>
        <div className="nav-brand-icon">🩺</div>
        <div>
          <div className="nav-brand-name">Medicine Way</div>
          <div className="nav-brand-sub">Medical Network</div>
        </div>
      </div>

      {/* Links */}
      <ul className="nav-links">
        {NAV_ITEMS.map(item => (
          <li key={item.path}>
            <button
              className={pathname === item.path ? 'active' : ''}
              onClick={() => go(item.path)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Right */}
      <div className="nav-right">
        <div className="nav-socials">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" title="Facebook">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
          <a href="https://t.me" target="_blank" rel="noreferrer" title="Telegram">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" title="YouTube">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.4 5 12 5 12 5s-4.4 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5C2 14.4 2.2 16 2.2 16s.2 1.4.8 2c.8.8 1.8.8 2.2.8C6.4 19 12 19 12 19s4.4 0 7-.2c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8zM9.7 14.5V9l5.4 2.8-5.4 2.7z"/>
            </svg>
          </a>
        </div>
        <button className="nav-cta" onClick={() => go('/contact')}>ابدأ الآن</button>
      </div>
    </nav>
  )
}
