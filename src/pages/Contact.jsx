import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1200)
  }

  return (
    <div className="page-shell">
      {/* Banner */}
      <div className="page-banner">
        <div className="page-banner-mesh" />
        <div className="page-banner-grid" />
        <div className="container page-banner-inner">
          <div className="page-banner-pill">
            <span className="page-banner-dot" />
            نحن هنا لمساعدتك
          </div>
          <h1>
            تواصل <span>معنا</span>
          </h1>
          <p>هل لديك سؤال أو اقتراح أو تحتاج استشارة أكاديمية؟ فريقنا جاهز للرد في أسرع وقت.</p>
        </div>
      </div>

      <section className="contact-sec">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div>
              <span className="eyebrow">معلومات التواصل</span>
              <h2 className="section-title" style={{ fontSize:'clamp(24px,3vw,34px)' }}>
                نسعد بسماع<br />رأيك دائماً
              </h2>
              <p className="section-sub">
                سواء كنت طالباً يبحث عن موارد، أو طبيباً يريد التعاون — نحن هنا.
              </p>

              <div className="contact-info-cards">
                {[
                  { icon:'📧', label:'البريد الإلكتروني', value:'info@medicineway.com' },
                  { icon:'💬', label:'تيليجرام',          value:'@MedicineWayOfficial' },
                  { icon:'📱', label:'فيسبوك',             value:'Medicine Way' },
                ].map(item => (
                  <div className="cic-card" key={item.label}>
                    <div className="cic-icon">{item.icon}</div>
                    <div>
                      <div className="cic-label">{item.label}</div>
                      <div className="cic-value">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop:28 }}>
                <p style={{ fontSize:13, color:'var(--muted)', marginBottom:14 }}>تابعنا على منصات التواصل</p>
                <div className="contact-social-row">
                  {[
                    { href:'https://facebook.com',  e:'📘' },
                    { href:'https://t.me',          e:'✈️' },
                    { href:'https://youtube.com',   e:'▶️' },
                    { href:'https://twitter.com',   e:'🐦' },
                    { href:'https://instagram.com', e:'📸' },
                  ].map(s => (
                    <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="csr-link">{s.e}</a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form">
              <h3 className="cf-title">أرسل رسالتك</h3>
              <p className="cf-sub">سيصلك الرد خلال ٢٤ ساعة على أقصى تقدير.</p>

              {!sent ? (
                <form onSubmit={submit}>
                  <div className="cf-row">
                    <div className="cf-group">
                      <label>الاسم الكامل *</label>
                      <input name="name" value={form.name} onChange={handle} placeholder="اسمك هنا..." required />
                    </div>
                    <div className="cf-group">
                      <label>البريد الإلكتروني *</label>
                      <input name="email" type="email" value={form.email} onChange={handle} placeholder="example@email.com" required />
                    </div>
                  </div>
                  <div className="cf-group">
                    <label>موضوع الرسالة</label>
                    <select name="subject" value={form.subject} onChange={handle}>
                      <option value="">اختر الموضوع...</option>
                      <option>استفسار عن كورس</option>
                      <option>طلب استشارة أكاديمية</option>
                      <option>تعاون أو شراكة</option>
                      <option>إبلاغ عن مشكلة</option>
                      <option>اقتراح</option>
                      <option>أخرى</option>
                    </select>
                  </div>
                  <div className="cf-group">
                    <label>رسالتك *</label>
                    <textarea name="message" value={form.message} onChange={handle} placeholder="اكتب رسالتك هنا..." required />
                  </div>
                  <button type="submit" className="cf-submit" disabled={loading}>
                    {loading ? 'جاري الإرسال...' : 'إرسال الرسالة ✉️'}
                  </button>
                </form>
              ) : (
                <div className="cf-success">
                  <div style={{ fontSize:44, marginBottom:12 }}>✅</div>
                  <div style={{ fontSize:18, fontWeight:700, marginBottom:8 }}>تم إرسال رسالتك بنجاح!</div>
                  <div style={{ fontSize:14, opacity:.75 }}>سيصلك الرد على بريدك الإلكتروني في أقرب وقت.</div>
                  <button
                    style={{ marginTop:18, background:'none', border:'1px solid #059669', color:'#059669', padding:'8px 20px', borderRadius:8, cursor:'pointer', fontSize:13, fontWeight:600 }}
                    onClick={() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'' }) }}
                  >
                    إرسال رسالة جديدة
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
