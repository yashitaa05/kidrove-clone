 import {
  FaChild,
  FaCalendarAlt,
  FaLaptop,
  FaMoneyBillWave,
  FaRocket,
} from 'react-icons/fa'

const details = [
  {
    icon: FaChild,
    label: 'Age Group',
    value: '8 – 14 Years',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.05))',
    border: 'rgba(245,158,11,0.3)',
  },
  {
    icon: FaCalendarAlt,
    label: 'Duration',
    value: '4 Weeks',
    color: '#06B6D4',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(6,182,212,0.05))',
    border: 'rgba(6,182,212,0.3)',
  },
  {
    icon: FaLaptop,
    label: 'Mode',
    value: 'Online (Live)',
    color: '#10B981',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))',
    border: 'rgba(16,185,129,0.3)',
  },
  {
    icon: FaMoneyBillWave,
    label: 'Workshop Fee',
    value: '₹2,999',
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(236,72,153,0.05))',
    border: 'rgba(236,72,153,0.3)',
  },
  {
    icon: FaRocket,
    label: 'Start Date',
    value: '15 July 2026',
    color: '#7C3AED',
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.05))',
    border: 'rgba(124,58,237,0.3)',
  },
]

export default function WorkshopDetails() {
  return (
    <section
      id="details"
      style={{
        background: 'linear-gradient(180deg, #0f4c81 0%, #0a0118 100%)',
        padding: '100px 24px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section Header */}
        <p
          style={{
            textAlign: 'center',
            color: '#06B6D4',
            fontWeight: 700,
            fontSize: '0.9rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          Workshop Overview
        </p>
        <h2 className="section-title" style={{ color: '#fff' }}>
          Everything You Need to Know 📋
        </h2>
        <p className="section-subtitle">
          A carefully crafted 4-week journey designed for young innovators
        </p>

        {/* Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 24,
          }}
        >
          {details.map((d) => {
            const Icon = d.icon
            return (
              <div
                key={d.label}
                className="glass-card"
                style={{
                  padding: '36px 24px',
                  textAlign: 'center',
                  background: d.gradient,
                  borderColor: d.border,
                }}
              >
                {/* Icon Circle */}
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: `rgba(0,0,0,0.3)`,
                    border: `2px solid ${d.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 32,
                    margin: '0 auto 20px',
                  }}
                >
                  <Icon size={28} color={d.color} />
                </div>

                {/* Label */}
                <p
                  style={{
                    color: d.color,
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: 8,
                  }}
                >
                  {d.label}
                </p>

                {/* Value */}
                <p
                  style={{
                    color: '#fff',
                    fontWeight: 900,
                    fontSize: '1.4rem',
                    fontFamily: 'Nunito, sans-serif',
                  }}
                >
                  {d.value}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
