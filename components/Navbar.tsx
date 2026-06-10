'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { href: '/', label: 'მთავარი' },
  { href: '/#services', label: 'მომსახურება' },
  { href: '/menu', label: 'მენიუ' },
  { href: '/contact', label: 'კონტაქტი' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header style={{ background: 'var(--navy)', position: 'sticky', top: 0, zIndex: 100 }}>
      <nav style={{
        maxWidth: 1100, margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64,
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 20 }}>⚓</span>
          <span style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-light)', letterSpacing: '0.04em' }}>
            დამკრძალავი ბიურო იალქანი
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{
              fontSize: 13, color: pathname === l.href ? 'var(--gold)' : '#b0aaa0',
              transition: 'color 0.15s',
            }}>
              {l.label}
            </Link>
          ))}
          <a href="tel:+995599401373" style={{
            background: 'var(--gold)', color: 'var(--navy)',
            fontSize: 13, fontWeight: 500, padding: '8px 18px', borderRadius: 4,
          }}>
            📞 599 40 13 73
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="მენიუ"
          style={{ display: 'none', background: 'none', border: 'none', color: 'var(--text-light)', fontSize: 24, cursor: 'pointer' }}
          className="mobile-menu-btn"
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div style={{
          background: 'var(--navy)', borderTop: '0.5px solid rgba(255,255,255,0.1)',
          padding: '16px 24px 20px', display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              fontSize: 14, color: pathname === l.href ? 'var(--gold)' : '#b0aaa0',
            }}>
              {l.label}
            </Link>
          ))}
          <a href="tel:+995599401373" style={{
            background: 'var(--gold)', color: 'var(--navy)',
            fontSize: 14, fontWeight: 500, padding: '10px 18px', borderRadius: 4,
            textAlign: 'center', marginTop: 4,
          }}>
            📞 599 40 13 73
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  )
}
