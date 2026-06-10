import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'დამკრძალავი ბიურო იალქანი | გამოსვენების სერვისი',
  description:
    'დამკრძალავი ბიურო იალქანი — საბანკეტო დარბაზები, ქვაზე ხატვა, კუბოების გაყიდვა. 24/7 ხელმისაწვდომი სერვისი.',
  alternates: { canonical: 'https://ialqani.ge' },
}

const services = [
  {
    icon: '🏛️',
    title: 'საბანკეტო დარბაზები',
    desc: 'სტუმრების მისაღებად გამართული სივრცეები — ღირსეული გარემო.',
  },
  {
    icon: '🪨',
    title: 'ქვაზე ხატვა',
    desc: 'პროფესიონალური გამოსახულებები და წარწერები ქვაზე.',
  },
  {
    icon: '📦',
    title: 'კუბოების გაყიდვა',
    desc: 'სხვადასხვა სახის კუბოები — ხარისხიანი და ღირსეული.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section style={{ background: 'var(--navy)', padding: '80px 24px 72px', textAlign: 'center' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 14 }}>
            სიყვარულით და პატივისცემით
          </p>
          <h1 style={{ fontSize: 'clamp(26px, 5vw, 40px)', fontWeight: 400, color: 'var(--text-light)', lineHeight: 1.3, marginBottom: 16 }}>
            ღირსეული{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>გამოსვენება</em>
            <br />თქვენი საყვარელი ადამიანისთვის
          </h1>
          <p style={{ fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: 36 }}>
            ჩვენ ვართ გვერდით ყველაზე რთულ დღეებში — კომპეტენტურად, სიყვარულით და სრული ზრუნვით.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+995599401373" style={{
              background: 'var(--gold)', color: 'var(--navy)',
              borderRadius: 8, padding: '16px 32px', fontSize: 20, fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 10, letterSpacing: '0.02em',
            }}>
              📞 599 40 13 73
            </a>
            <a href="tel:+995558623281" style={{
              background: 'var(--gold)', color: 'var(--navy)',
              borderRadius: 8, padding: '16px 32px', fontSize: 20, fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 10, letterSpacing: '0.02em',
            }}>
              📞 558 62 32 81
            </a>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div style={{
        background: 'var(--cream)', borderTop: '0.5px solid var(--cream-border)',
        borderBottom: '0.5px solid var(--cream-border)', padding: '18px 24px',
      }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 16,
        }}>
          {[
            { icon: '📞', text: '24/7 ხელმისაწვდომი' },
            { icon: '🤝', text: 'გულისხმიერი მომსახურება' },
            { icon: '✅', text: 'სანდო და გამოცდილი' },
          ].map(item => (
            <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span style={{ fontSize: 13, color: 'var(--text-dark)' }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section id="services" style={{ padding: '64px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 6 }}>
            მომსახურება
          </p>
          <h2 style={{ fontSize: 26, fontWeight: 400, marginBottom: 8 }}>რას გთავაზობთ</h2>
          <p style={{ fontSize: 14, color: 'var(--text-dark)', lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
            ჩვენ ვთავაზობთ სრულ სერვისს — დასაფლავებიდან დაწყებული სტუმართმოყვარეობამდე.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {services.map(s => (
              <div key={s.title} style={{
                background: '#fff', border: '0.5px solid #e5e0d8',
                borderRadius: 12, padding: 24,
              }}>
                <div style={{
                  width: 44, height: 44, background: 'var(--gold-light)',
                  borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 20, marginBottom: 14,
                }}>
                  {s.icon}
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 6 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-dark)', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <div style={{ background: 'var(--navy-mid)', padding: '52px 24px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'flex', gap: 40, flexWrap: 'wrap', alignItems: 'center',
        }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <p style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 6 }}>
              ჩვენ შესახებ
            </p>
            <h2 style={{ fontSize: 24, fontWeight: 400, color: 'var(--text-light)', marginBottom: 12 }}>
              ოჯახური ბიზნესი, ნდობაზე დაფუძნებული
            </h2>
            <p style={{ fontSize: 14, color: '#a09898', lineHeight: 1.8 }}>
              დამკრძალავი ბიურო იალქანი ემსახურება ოჯახებს ყველაზე რთულ მომენტებში.
              ჩვენი გუნდი ზრუნავს თითოეული დეტალზე, რათა გამოსვენება ღირსეული და
              დასამახსოვრებელი იყოს.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 32, flexShrink: 0 }}>
            {[
              { num: '24/7', label: 'ხელმისაწვდომი' },
              { num: '3', label: 'სერვისი' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 30, fontWeight: 400, color: 'var(--gold)' }}>{s.num}</p>
                <p style={{ fontSize: 11, color: '#7a7474', marginTop: 4 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAP */}
      <section style={{ padding: '64px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 6 }}>
            მდებარეობა
          </p>
          <h2 style={{ fontSize: 24, fontWeight: 400, marginBottom: 20 }}>სად ვართ</h2>
          <div style={{ borderRadius: 12, overflow: 'hidden', border: '0.5px solid #e5e0d8', height: 360 }}>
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
      </section>

      {/* CONTACT CTA */}
      <section style={{ background: 'var(--navy)', padding: '60px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 24, fontWeight: 400, color: 'var(--text-light)', marginBottom: 8 }}>
          დაგვიკავშირდით
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 32 }}>
          ჩვენ ვართ გვერდით — დღე და ღამე.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { num: '599 40 13 73', name: 'დათო', tel: '+995599401373' },
            { num: '558 62 32 81', name: 'ტარიელი', tel: '+995558623281' },
          ].map(p => (
            <a key={p.tel} href={`tel:${p.tel}`} style={{
              background: 'rgba(201,169,110,0.08)',
              border: '1px solid rgba(201,169,110,0.25)',
              borderRadius: 12, padding: '20px 28px',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <span style={{ fontSize: 22 }}>📞</span>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: 18, fontWeight: 500, color: 'var(--gold)', letterSpacing: '0.03em' }}>{p.num}</p>
                <p style={{ fontSize: 12, color: '#7a7474', marginTop: 3 }}>{p.name}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
