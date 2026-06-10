import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--footer-bg)', padding: '28px 24px' }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 12,
      }}>
        <p style={{ fontSize: 12, color: '#50504a' }}>
          © {new Date().getFullYear()} დამკრძალავი ბიურო იალქანი
        </p>
        <div style={{ display: 'flex', gap: 20 }}>
          {[
            { href: '/', label: 'მთავარი' },
            { href: '/menu', label: 'მენიუ' },
            { href: '/contact', label: 'კონტაქტი' },
          ].map(l => (
            <Link key={l.href} href={l.href} style={{ fontSize: 12, color: '#50504a' }}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
