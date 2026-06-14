import {
  FaMagic,
  FaRocket,
  FaGraduationCap,
  FaArrowRight,
  FaUserGraduate,
  FaStar,
  FaTrophy,
  FaRobot,
  FaBrain,
  FaCog,
  FaLightbulb,
  FaGamepad,
  FaChevronDown,
} from 'react-icons/fa'

export default function Hero() {
  const badges = [
    { icon: FaUserGraduate, label: '500+', sub: 'Students Trained' },
    { icon: FaStar, label: '4.9/5', sub: 'Average Rating' },
    { icon: FaTrophy, label: '100%', sub: 'Certificate Rate' },
  ]

  const chips = [
    { icon: FaBrain, text: 'Machine Learning', top: '5%', left: '-15%' },
    { icon: FaCog, text: 'Robotics', top: '75%', left: '-10%' },
    { icon: FaLightbulb, text: 'Problem Solving', top: '10%', right: '-10%' },
    { icon: FaGamepad, text: 'Fun Projects', top: '80%', right: '-5%' },
  ]

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1e0a3c 0%, #2d1b69 40%, #0f4c81 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 80,
      }}
    >
      <div style={blobStyle('#7C3AED', '10%', '15%', 400)} />
      <div style={blobStyle('#06B6D4', '60%', '60%', 300)} />
      <div style={blobStyle('#EC4899', '80%', '10%', 200)} />

      {/* Decorative dots */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: Math.random() * 4 + 1 + 'px',
            height: Math.random() * 4 + 1 + 'px',
            background: '#fff',
            borderRadius: '50%',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            opacity: Math.random() * 0.7 + 0.1,
            animation: `float ${3 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s`,
          }}
        />
      ))}

      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', position: 'relative', zIndex: 1, width: '100%' }} className="hero-grid">
        <div className="animate-slide-up">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)', borderRadius: 50, padding: '8px 20px', marginBottom: 24, fontSize: '0.85rem', fontWeight: 700, color: '#c4b5fd' }}>
            <span style={{ animation: 'float 2s ease-in-out infinite', display: 'inline-flex' }}><FaMagic color="#FDE68A" /></span>
            <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><FaRocket /> Where young minds meet the future of technology!</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.4rem, 6vw, 4rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 20, fontFamily: 'Nunito, sans-serif' }}>
            <span className="shimmer-text">AI & Robotics</span>
            <br />
            <span style={{ color: '#ffffff' }}>Summer Workshop</span>
          </h1>

          <p style={{ fontSize: '1.05rem', color: '#a5b4fc', lineHeight: 1.8, marginBottom: 24 }}>
            Join our 4-week immersive online program designed for curious minds aged 8–14. Explore artificial intelligence, build robots, and unlock your creative potential — all from the comfort of your home.
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="#register" className="btn-primary"><span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><FaGraduationCap /> Enroll Now — ₹2,999</span></a>
            <a href="#outcomes" style={{ color: '#c4b5fd', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }} onMouseEnter={(e) => (e.currentTarget.style.gap = '12px')} onMouseLeave={(e) => (e.currentTarget.style.gap = '8px')}>
              <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>Learn more <FaArrowRight /></span>
            </a>
          </div>

          <div style={{ display: 'flex', gap: 32, marginTop: 32, flexWrap: 'wrap' }}>
            {badges.map((t) => {
              const Icon = t.icon
              return (
                <div key={t.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.4rem' }}><Icon color="#FDE68A" /></div>
                  <div style={{ fontWeight: 900, fontSize: '1.2rem', color: '#fff' }}>{t.label}</div>
                  <div style={{ fontSize: '0.78rem', color: '#a78bfa', fontWeight: 600 }}>{t.sub}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right — Illustration */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }} className="hero-illustration">
          <div style={{ position: 'absolute', width: 380, height: 380, borderRadius: '50%', border: '2px dashed rgba(124,58,237,0.3)' }} className="animate-spin-slow" />
          <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', border: '1px dashed rgba(6,182,212,0.25)' }} className="animate-spin-slow" />

          <div className="animate-float" style={{ width: 260, height: 260, background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))', borderRadius: '40px', border: '2px solid rgba(124,58,237,0.4)', backdropFilter: 'blur(20px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 0 60px rgba(124,58,237,0.4)' }}>
            <div style={{ fontSize: 80 }}><FaRobot /></div>
            <div style={{ fontSize: '0.85rem', color: '#a78bfa', fontWeight: 700, background: 'rgba(124,58,237,0.2)', padding: '4px 16px', borderRadius: 20 }}>AI-Powered Learning</div>
          </div>

          {chips.map((chip, idx) => {
            const Icon = chip.icon
            return (
              <div key={idx} className="animate-float-delayed" style={{ position: 'absolute', top: chip.top, left: chip.left, right: chip.right, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 30, padding: '8px 16px', fontSize: '0.8rem', fontWeight: 700, color: '#e0d7ff', whiteSpace: 'nowrap', backdropFilter: 'blur(10px)', display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                <Icon /> {chip.text}
              </div>
            )
          })}

          <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, color: '#a78bfa', fontSize: '0.8rem', fontWeight: 600, animation: 'float 2s ease-in-out infinite' }}>
            <span>Scroll to explore</span>
            <span style={{ fontSize: '1.2rem' }}><FaChevronDown /></span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center; gap: 40px !important; }
          .hero-illustration { display: none !important; }
        }
      `}</style>
    </section>
  )
}

/** Helper to create decorative blurred gradient blobs */
function blobStyle(color, top, left, size) {
  return {
    position: 'absolute',
    top,
    left,
    width: size,
    height: size,
    borderRadius: '50%',
    background: color,
    opacity: 0.12,
    filter: 'blur(80px)',
    pointerEvents: 'none',
  }
}
