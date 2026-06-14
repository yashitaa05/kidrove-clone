import { useState } from 'react'
import { FaRegSmile, FaRocket, FaGraduationCap, FaUser, FaEnvelope, FaPhoneAlt } from 'react-icons/fa'

const initialForm = { name: '', email: '', phone: '' }
const initialErrors = { name: '', email: '', phone: '' }

export default function RegistrationForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState(initialErrors)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [apiError, setApiError] = useState('')

  function validate() {
    const newErrors = { name: '', email: '', phone: '' }
    let valid = true
 
    if (!form.name.trim()) {
      newErrors.name = 'Full name is required.'
      valid = false
    } else if (form.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.'
      valid = false
    }
 
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required.'
      valid = false
    } else {
      const email = form.email.trim()
      const atIndex = email.indexOf('@')
      const atLastIndex = email.lastIndexOf('@')
      const domain = atIndex >= 0 ? email.slice(atIndex + 1) : ''
      const dotIndex = domain.indexOf('.')
      const invalidEmail =
        atIndex <= 0 ||
        atIndex !== atLastIndex ||
        !domain ||
        dotIndex <= 0 ||
        dotIndex === domain.length - 1 ||
        email.includes(' ')

      if (invalidEmail) {
        newErrors.email = 'Please enter a valid email address.'
        valid = false
      }
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required.'
      valid = false
    } else {
      const digitsOnly = form.phone
        .split('')
        .filter((char) => char >= '0' && char <= '9')
        .join('')
      const invalidPhone =
        digitsOnly.length !== 10 ||
        digitsOnly[0] < '6' ||
        digitsOnly[0] > '9'

      if (invalidPhone) {
        newErrors.phone = 'Enter a valid 10-digit Indian mobile number.'
        valid = false
      }
    }

    setErrors(newErrors)
    return valid
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Clear field error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (apiError) setApiError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setApiError('')

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (data.success) {
        setSuccess(true)
        setForm(initialForm)
      } else {
        setApiError(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setApiError('Unable to connect to the server. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <section id="register" style={sectionStyle}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <div
            className="glass-card animate-bounce-in"
            style={{ padding: '60px 40px' }}
          >
            <div style={{ fontSize: 80, marginBottom: 24, animation: 'float 2s ease-in-out infinite' }}><FaRegSmile /></div>
            <h2
              style={{
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 900,
                fontSize: '2rem',
                color: '#fff',
                marginBottom: 16,
              }}
            >
              You&apos;re Enrolled!
            </h2>
            <p style={{ color: '#a5b4fc', lineHeight: 1.8, marginBottom: 32, fontSize: '1.05rem' }}>
               Welcome to the AI & Robotics Summer Workshop! Our team will
              reach out to you within 24 hours with your onboarding details.
            </p>
            <div
              style={{
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.3)',
                borderRadius: 12,
                padding: '16px 24px',
                marginBottom: 32,
                color: '#6ee7b7',
                fontWeight: 700,
              }}
            >
              Confirmation sent to your email
            </div>
            <button
              onClick={() => setSuccess(false)}
              className="btn-primary"
              style={{ animation: 'none' }}
            >
              <span>Register Another Student</span>
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="register" style={sectionStyle}>
      {/* Blobs */}
      <div style={{ position:'absolute', top:'20%', left:'-10%', width:300, height:300, borderRadius:'50%', background:'#7C3AED', opacity:0.08, filter:'blur(80px)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'10%', right:'-5%', width:250, height:250, borderRadius:'50%', background:'#06B6D4', opacity:0.08, filter:'blur(60px)', pointerEvents:'none' }} />

      <div style={{ maxWidth: 640, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <p style={tagStyle}>Limited Seats Available</p>
        <h2 className="section-title" style={{ color: '#fff' }}>
          Register Now 
        </h2>
        <p className="section-subtitle">
          Secure your child&apos;s spot in the most exciting workshop of the summer
        </p>

        <div
          className="glass-card"
          style={{ padding: '48px 40px' }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))',
              border: '1px solid rgba(124,58,237,0.4)',
              borderRadius: 14,
              padding: '18px 24px',
              marginBottom: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <p style={{ color: '#a78bfa', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Workshop Fee</p>
              <p style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 900, fontFamily: 'Nunito' }}>₹2,999</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: '#6ee7b7', fontSize: '0.85rem', fontWeight: 700 }}><FaRocket /> Starts 15 July 2026</p>
              <p style={{ color: '#a5b4fc', fontSize: '0.8rem' }}>4 Weeks · Online · Ages 8–14</p>
            </div>
          </div>

          {apiError && (
            <div
              style={{
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.35)',
                borderRadius: 10,
                padding: '14px 20px',
                marginBottom: 24,
                color: '#fca5a5',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <Field
              id="reg-name"
              label="Full Name"
              name="name"
              type="text"
              placeholder="enter your name"
              icon={FaUser}
              value={form.name}
              error={errors.name}
              onChange={handleChange}
              autoComplete="name"
            />

            <Field
              id="reg-email"
              label="Email Address"
              name="email"
              type="email"
              placeholder="e.g. parent@example.com"
              icon={FaEnvelope}
              value={form.email}
              error={errors.email}
              onChange={handleChange}
              autoComplete="email"
            />

            <Field
              id="reg-phone"
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="enter your mobile number"
              icon={FaPhoneAlt}
              value={form.phone}
              error={errors.phone}
              onChange={handleChange}
              autoComplete="tel"
            />

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{
                width: '100%',
                marginTop: 8,
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                animation: loading ? 'none' : undefined,
              }}
              aria-busy={loading}
            >
              {loading ? (
                <>
                  <Spinner />
                  <span>Submitting...</span>
                </>
              ) : (
                <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><FaGraduationCap /> Submit Enquiry</span>
              )}
            </button>

            <p style={{ color: '#6b7280', fontSize: '0.8rem', textAlign: 'center', marginTop: 16 }}>
              Your information is safe and will never be shared.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, name, type, placeholder, icon, value, error, onChange, autoComplete }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <label
        htmlFor={id}
        style={{
          display: 'block',
          color: '#c4b5fd',
          fontWeight: 700,
          fontSize: '0.9rem',
          marginBottom: 8,
        }}
      >
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <span
          style={{
            position: 'absolute',
            left: 16,
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '1.1rem',
            pointerEvents: 'none',
          }}
        >
          {(() => {
            const Icon = icon
            return <Icon size={16} color="#a78bfa" />
          })()}
        </span>
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          style={{
            width: '100%',
            padding: '14px 16px 14px 48px',
            background: 'rgba(255,255,255,0.05)',
            border: `1px solid ${error ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: 12,
            color: '#fff',
            fontSize: '0.97rem',
            fontFamily: 'Nunito, sans-serif',
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            boxSizing: 'border-box',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'rgba(124,58,237,0.7)'
            e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.15)'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = error ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.1)'
            e.target.style.boxShadow = 'none'
          }}
        />
      </div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          style={{
            color: '#fca5a5',
            fontSize: '0.82rem',
            marginTop: 6,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {error}
        </p>
      )}
    </div>
  )
}

function Spinner() {
  return (
    <span
      style={{
        width: 20,
        height: 20,
        border: '3px solid rgba(255,255,255,0.3)',
        borderTop: '3px solid #fff',
        borderRadius: '50%',
        display: 'inline-block',
        animation: 'spin-slow 0.8s linear infinite',
      }}
    />
  )
}

const sectionStyle = {
  background: 'linear-gradient(180deg, #150829 0%, #0a0118 100%)',
  padding: '100px 24px',
  position: 'relative',
  overflow: 'hidden',
}

const tagStyle = {
  textAlign: 'center',
  color: '#EC4899',
  fontWeight: 700,
  fontSize: '0.9rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  marginBottom: 12,
}
