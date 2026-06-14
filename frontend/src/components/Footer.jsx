
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaRobot,
  FaHeart,
  FaArrowRight,
} from 'react-icons/fa'

const socialLinks = [
  { icon: FaFacebookF, label: 'Facebook',  href: 'https://facebook.com',  color: '#3b82f6' },
  { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com', color: '#EC4899' },
  { icon: FaTwitter, label: 'Twitter/X', href: 'https://twitter.com',   color: '#38bdf8' },
  { icon: FaLinkedinIn, label: 'LinkedIn',  href: 'https://linkedin.com',  color: '#06B6D4' },
  { icon: FaYoutube, label: 'YouTube',   href: 'https://youtube.com',   color: '#ef4444' },
]

const quickLinks = [
  { label: 'About Workshop', href: '#details' },
  { label: 'Learning Outcomes', href: '#outcomes' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Register Now', href: '#register' },
]

const contactItems = [
  { icon: FaEnvelope, label: 'Email', value: 'hello@roboaikids.com', href: 'mailto:hello@roboaikids.com' },
  { icon: FaPhoneAlt, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: FaMapMarkerAlt, label: 'Address', value: 'Bengaluru, Karnataka, India', href: null },
  { icon: FaClock, label: 'Support', value: 'Mon–Sat, 9 AM – 6 PM IST', href: null },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #0a0118 0%, #050010 100%)',
        borderTop: '1px solid rgba(124,58,237,0.2)',
        padding: '80px 24px 32px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Top Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 48,
            marginBottom: 60,
          }}
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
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
            </div>
            <p style={{ color: '#a5b4fc', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: 28, maxWidth: 300 }}>
              Empowering young minds with AI & Robotics skills for the future. 
              Making technology education fun, accessible, and inspiring for children aged 8–14.
            </p>
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {socialLinks.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textDecoration: 'none',
                      transition: 'background 0.2s, border-color 0.2s, transform 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `${s.color}22`
                      e.currentTarget.style.borderColor = `${s.color}66`
                      e.currentTarget.style.transform = 'translateY(-3px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    <Icon color={s.color} size={18} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              style={{
                color: '#fff',
                fontWeight: 800,
                fontSize: '1rem',
                marginBottom: 24,
                fontFamily: 'Nunito, sans-serif',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Quick Links
            </h3>
            <ul style={{ listStyle: 'none' }}>
              {quickLinks.map((l) => (
                <li key={l.label} style={{ marginBottom: 14 }}>
                  <a
                    href={l.href}
                    style={{
                      color: '#a5b4fc',
                      textDecoration: 'none',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      transition: 'color 0.2s, gap 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#c4b5fd'
                      e.currentTarget.style.gap = '14px'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#a5b4fc'
                      e.currentTarget.style.gap = '8px'
                    }}
                  >
                    <FaArrowRight style={{ color: '#7C3AED' }} /> {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              style={{
                color: '#fff',
                fontWeight: 800,
                fontSize: '1rem',
                marginBottom: 24,
                fontFamily: 'Nunito, sans-serif',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Contact Us
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {contactItems.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: 'rgba(124,58,237,0.15)',
                        border: '1px solid rgba(124,58,237,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={16} color="#a78bfa" />
                    </span>
                    <div>
                      <p style={{ color: '#6b7280', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          style={{ color: '#c4b5fd', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none' }}
                          onMouseEnter={(e) => (e.target.style.color = '#a78bfa')}
                          onMouseLeave={(e) => (e.target.style.color = '#c4b5fd')}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p style={{ color: '#a5b4fc', fontWeight: 600, fontSize: '0.9rem' }}>{item.value}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 32 }} />

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <p style={{ color: '#6b7280', fontSize: '0.85rem' }}>
            © {year} RoboAI Kids. All rights reserved. Made with <FaHeart color="#EC4899" /> in India.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((t) => (
              <a
                key={t}
                href="#"
                style={{ color: '#6b7280', fontSize: '0.82rem', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.target.style.color = '#a78bfa')}
                onMouseLeave={(e) => (e.target.style.color = '#6b7280')}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
