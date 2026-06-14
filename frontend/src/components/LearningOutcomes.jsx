
import { FaBrain, FaCog, FaLightbulb, FaSearch, FaTools, FaUsers, FaBullseye } from 'react-icons/fa'

const outcomes = [
  {
    icon: FaBrain,
    title: 'Introduction to AI Concepts',
    desc: 'Understand how artificial intelligence works — from basic rules to real-world neural network principles in a fun, interactive way.',
    color: '#7C3AED',
    glow: 'rgba(124,58,237,0.35)',
  },
  {
    icon: FaCog,
    title: 'Robotics Fundamentals',
    desc: 'Learn how robots sense their environment, make decisions, and execute actions through hands-on simulation projects.',
    color: '#06B6D4',
    glow: 'rgba(6,182,212,0.35)',
  },
  {
    icon: FaSearch,
    title: 'Problem-Solving Skills',
    desc: 'Develop a systematic approach to breaking down complex challenges into manageable steps using computational thinking.',
    color: '#F59E0B',
    glow: 'rgba(245,158,11,0.35)',
  },
  {
    icon: FaTools,
    title: 'Building Simple AI Projects',
    desc: 'Bring ideas to life! Students will build mini-projects like chatbots, image classifiers, and simple autonomous bots.',
    color: '#EC4899',
    glow: 'rgba(236,72,153,0.35)',
  },
  {
    icon: FaLightbulb,
    title: 'Logical Thinking & Creativity',
    desc: 'Sharpen analytical reasoning while nurturing creativity — the two superpowers every future tech leader needs.',
    color: '#10B981',
    glow: 'rgba(16,185,129,0.35)',
  },
  {
    icon: FaUsers,
    title: 'Team Collaboration',
    desc: 'Work in virtual teams, communicate ideas clearly, and learn the power of collaborative problem-solving just like real engineers.',
    color: '#F97316',
    glow: 'rgba(249,115,22,0.35)',
  },
]

export default function LearningOutcomes() {
  return (
    <section
      id="outcomes"
      style={{
        background: '#0a0118',
        padding: '100px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        {/* Section Header */}
        <p
          style={{
            textAlign: 'center',
            color: '#10B981',
            fontWeight: 700,
            fontSize: '0.9rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          What You'll Learn
        </p>
        <h2 className="section-title shimmer-text">
          <span style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}><FaBullseye /> Learning Outcomes</span>
        </h2>
        <p className="section-subtitle">
          Six powerful skills that set our graduates apart
        </p>

        {/* Outcomes Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 28,
          }}
        >
          {outcomes.map((o, i) => (
            <OutcomeCard key={o.title} outcome={o} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** Individual outcome card with hover glow effect */
function OutcomeCard({ outcome, index }) {
  return (
    <div
      className="glass-card"
      style={{
        padding: '32px 28px',
        display: 'flex',
        gap: 20,
        alignItems: 'flex-start',
        animationDelay: `${index * 0.1}s`,
      }}
    >
      {/* Number Badge */}
      <div
        style={{
          minWidth: 64,
          height: 64,
          borderRadius: 16,
          background: `linear-gradient(135deg, ${outcome.color}33, ${outcome.color}11)`,
          border: `2px solid ${outcome.color}55`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
          boxShadow: `0 0 20px ${outcome.glow}`,
        }}
      >
        {(() => {
          const Icon = outcome.icon
          return <Icon size={28} color={outcome.color} />
        })()}
      </div>

      <div>
        {/* Outcome Number */}
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            color: outcome.color,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Skill #{String(index + 1).padStart(2, '0')}
        </span>
        {/* Title */}
        <h3
          style={{
            color: '#fff',
            fontWeight: 800,
            fontSize: '1.1rem',
            marginTop: 4,
            marginBottom: 10,
            fontFamily: 'Nunito, sans-serif',
          }}
        >
          {outcome.title}
        </h3>
        {/* Description */}
        <p
          style={{
            color: '#a5b4fc',
            fontSize: '0.92rem',
            lineHeight: 1.7,
          }}
        >
          {outcome.desc}
        </p>
      </div>
    </div>
  )
}
