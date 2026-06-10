import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'კონტაქტი',
  description: 'დაგვიკავშირდით: დათო — 599 40 13 73, ტარიელი — 558 62 32 81. 24/7 ხელმისაწვდომი.',
  alternates: { canonical: 'https://ialqani.ge/contact' },
}

const contacts = [
  { name: 'დათო', num: '599 40 13 73', tel: '+995599401373' },
  { name: 'ტარიელი', num: '558 62 32 81', tel: '+995558623281' },
]

export default function ContactPage() {
  return (
    <>
      {/* PAGE HERO */}
      <section style={{ background: 'var(--navy)', padding: '56px 24px 48px', textAlign: 'center' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>
          ჩვენ ვართ გვერდით
        </p>
        <h1 style={{ fontSize: 32, fontWeight: 400, color: 'var(--text-light)', marginBottom: 8 }}>
          დაგვიკავშირდით
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>24 საათი, კვირის 7 დღე — ნებისმიერ დროს.</p>
      </section>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '52px 24px' }}>

        {/* CONTACT CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 40 }}>
          {contacts.map(c => (
            <a key={c.tel} href={`tel:${c.tel}`} style={{ textDecoration: 'none' }}>
              <div style={{
                background: '#fff', border: '0.5px solid #e5e0d8',
                borderRadius: 12, padding: 28, textAlign: 'center',
                transition: 'border-color 0.15s',
              }}>
                <div style={{
                  width: 52, height: 52, background: 'var(--navy)',
                  borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', margin: '0 auto 16px', fontSize: 22,
                }}>
                  👤
                </div>
                <p style={{ fontSize: 17, fontWeight: 500, marginBottom: 4 }}>{c.name}</p>
                <p style={{ fontSize: 12, color: 'var(--text-dark)', marginBottom: 16 }}>ძირითადი საკონტაქტო</p>
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 8, background: 'var(--navy)', borderRadius: 6, padding: '10px 16px',
                }}>
                  <span style={{ fontSize: 16 }}>📞</span>
                  <span style={{ fontSize: 17, fontWeight: 500, color: 'var(--gold)', letterSpacing: '0.03em' }}>
                    {c.num}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* HOURS */}
        <div style={{
          background: 'var(--navy-mid)', borderRadius: 12,
          padding: '24px 28px', marginBottom: 40,
        }}>
          <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-light)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            🕐 სამუშაო საათები
          </p>
          {[
            { day: 'ორშაბათი — პარასკევი', time: '24/7' },
            { day: 'შაბათი', time: '24/7' },
            { day: 'კვირა', time: '24/7' },
          ].map(r => (
            <div key={r.day} style={{
              display: 'flex', justifyContent: 'space-between',
              padding: '8px 0', borderBottom: '0.5px solid rgba(255,255,255,0.06)',
              fontSize: 13,
            }}>
              <span style={{ color: '#a09898' }}>{r.day}</span>
              <span style={{ color: 'var(--gold)', fontWeight: 500 }}>{r.time}</span>
            </div>
          ))}
        </div>

        {/* MAP */}
        <p style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>
          მდებარეობა
        </p>
        <h2 style={{ fontSize: 22, fontWeight: 400, marginBottom: 20 }}>სად ვართ</h2>
        <div style={{ borderRadius: 12, overflow: 'hidden', border: '0.5px solid #e5e0d8', height: 320 }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2968.2914669881898!2d44.7316444!3d41.9295879!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4044670014be4439%3A0x7bebaaef2d41da91!2sDamkrdzalavi%20biuro!5e0!3m2!1sen!2sge!4v1781086604473!5m2!1sen!2sge"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="დამკრძალავი ბიურო იალქანი — მდებარეობა"
          />
        </div>
      </div>
    </>
  )
}
