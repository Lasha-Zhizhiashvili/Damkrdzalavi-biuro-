import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'მენიუ',
  description: 'საბანკეტო დარბაზების მენიუ — გადმოწერეთ და აირჩიეთ სასურველი სუფრა. დამკრძალავი ბიურო იალქანი.',
  alternates: { canonical: 'https://ialqani.ge/menu' },
}

// როდესაც PDF ფაილები გექნებათ, შეცვალეთ ეს მასივი
const menus = [
  {
    id: 1,
    title: 'მენიუ №1',
    desc: 'სრული სუფრა — პირველი და მეორე კერძები, სალათები, დესერტი.',
    file: '/menus/menu-1.pdf',
  },
  {
    id: 2,
    title: 'მენიუ №2',
    desc: 'სრული სუფრა — პირველი და მეორე კერძები, სალათები, დესერტი.',
    file: '/menus/menu-2.pdf',
  },
  {
    id: 3,
    title: 'მენიუ №3',
    desc: 'სრული სუფრა — პირველი და მეორე კერძები, სალათები, დესერტი.',
    file: '/menus/menu-3.pdf',
  },
]

export default function MenuPage() {
  return (
    <>
      {/* PAGE HERO */}
      <section style={{ background: 'var(--navy)', padding: '56px 24px 48px', textAlign: 'center' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>
          საბანკეტო დარბაზები
        </p>
        <h1 style={{ fontSize: 32, fontWeight: 400, color: 'var(--text-light)', marginBottom: 8 }}>
          ჩვენი მენიუ
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto' }}>
          გადმოწერეთ მენიუ და აირჩიეთ თქვენი სასურველი სუფრა.
        </p>
      </section>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '52px 24px' }}>

        {/* MENU CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 40 }}>
          {menus.map(m => (
            <div key={m.id} style={{
              background: '#fff', border: '0.5px solid #e5e0d8',
              borderRadius: 12, padding: 28, textAlign: 'center',
            }}>
              <div style={{
                width: 52, height: 52, background: 'var(--navy)',
                borderRadius: '50%', display: 'flex', alignItems: 'center',
                justifyContent: 'center', margin: '0 auto 16px', fontSize: 24,
              }}>
                🍽️
              </div>
              <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 8 }}>{m.title}</h2>
              <p style={{ fontSize: 13, color: 'var(--text-dark)', lineHeight: 1.6, marginBottom: 20 }}>{m.desc}</p>
              <a
                href={m.file}
                download
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  background: 'var(--gold)', color: 'var(--navy)',
                  fontSize: 13, fontWeight: 500, padding: '10px 20px',
                  borderRadius: 4, textDecoration: 'none',
                }}
              >
                ⬇️ გადმოწერა
              </a>
            </div>
          ))}
        </div>

        {/* NOTE */}
        <div style={{
          background: 'var(--cream)', border: '0.5px solid var(--cream-border)',
          borderRadius: 12, padding: '18px 22px',
          display: 'flex', alignItems: 'flex-start', gap: 12,
        }}>
          <span style={{ fontSize: 18, flexShrink: 0 }}>ℹ️</span>
          <p style={{ fontSize: 13, color: 'var(--text-dark)', lineHeight: 1.7 }}>
            კითხვების შემთხვევაში ან ინდივიდუალური სუფრის შეთანხმებისთვის დაგვიკავშირდით:{' '}
            <a href="tel:+995599401373" style={{ color: 'var(--navy)', fontWeight: 500 }}>599 40 13 73</a>{' '}
            (დათო) ან{' '}
            <a href="tel:+995558623281" style={{ color: 'var(--navy)', fontWeight: 500 }}>558 62 32 81</a>{' '}
            (ტარიელი).
          </p>
        </div>
      </div>
    </>
  )
}
