import { useState, useEffect } from 'react'

import React from 'react'
import { FaRobot, FaRocket } from 'react-icons/fa'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'About',    href: '#details' },
    { label: 'Outcomes', href: '#outcomes' },
    { label: 'FAQs',     href: '#faq' },
    { label: 'Register', href: '#register' },
  ]

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(10,1,24,0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(124,58,237,0.2)' : 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
            }}
          >
            <FaRobot color="#fff" />
          </div>
          <span
            style={{
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 900,
              fontSize: '1.3rem',
              background: 'linear-gradient(90deg, #a78bfa, #38bdf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            RoboAI Kids
          </span>
        </a>

        {/* Desktop Links */}
        <ul
          style={{
            display: 'flex',
            gap: 32,
            listStyle: 'none',
            alignItems: 'center',
          }}
          className="desktop-nav"
        >
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                style={{
                  color: '#c4b5fd',
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  transition: 'color 0.2s',
                  fontFamily: 'Nunito, sans-serif',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#a78bfa')}
                onMouseLeave={(e) => (e.target.style.color = '#c4b5fd')}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#register"
              className="btn-primary"
              style={{
                padding: '10px 28px',
                fontSize: '0.9rem',
                textDecoration: 'none',
                display: 'inline-block',
                animation: 'none',
              }}
            >
              <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>Enroll Now <FaRocket /></span>
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'none',
            flexDirection: 'column',
            gap: 5,
          }}
          className="hamburger"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: 'block',
                width: 26,
                height: 3,
                background: '#a78bfa',
                borderRadius: 2,
                transition: 'all 0.3s',
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: 'rgba(10,1,24,0.97)',
            borderTop: '1px solid rgba(124,58,237,0.2)',
            padding: '20px 24px',
          }}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                color: '#c4b5fd',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1.1rem',
                padding: '12px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                fontFamily: 'Nunito, sans-serif',
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger   { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
