import { useState } from 'react'
import { FaChevronDown, FaEnvelope, FaQuestionCircle } from 'react-icons/fa'

const faqs = [
  {
    question: 'Do students need prior coding experience?',
    answer:
      'No prior coding experience is needed! Our curriculum is designed from the ground up to welcome complete beginners. We start with fundamental concepts using visual programming tools before introducing text-based coding, ensuring every student can follow along at their own pace.',
  },
  {
    question: 'Are sessions recorded for later viewing?',
    answer:
      'Yes, absolutely! All live sessions are recorded and uploaded to the student portal within 24 hours. Students have access to recordings for 6 months after the course ends, so they can revisit any topic they want to review or missed.',
  },
  {
    question: 'Will students receive a certificate upon completion?',
    answer:
      'Yes! Every student who successfully completes the workshop and submits their final project receives a verified digital certificate. The certificate is issued by RoboAI Kids and can be shared on LinkedIn or printed for school portfolios.',
  },
  {
    question: 'What devices and software are required?',
    answer:
      'Students need a laptop or desktop computer (Windows, Mac, or Linux) with a stable internet connection. All software used is free and browser-based — no downloads or installations are required. A tablet may work but a keyboard is strongly recommended.',
  },
  {
    question: 'How many students are in each batch?',
    answer:
      'We keep batches small — a maximum of 20 students per batch — to ensure personalized attention, interactive discussions, and mentorship from our instructors. This also ensures a safe and engaging online environment for young learners.',
  },
  {
    question: 'Is there a money-back guarantee?',
    answer:
      'Yes! We offer a 7-day money-back guarantee. If after the first two classes you feel the workshop is not a good fit, we will issue a full refund — no questions asked. We are confident in the quality of our program.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section
      id="faq"
      style={{
        background: 'linear-gradient(180deg, #0a0118 0%, #150829 100%)',
        padding: '100px 24px',
      }}
    >
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Header */}
        <p
          style={{
            textAlign: 'center',
            color: '#F59E0B',
            fontWeight: 700,
            fontSize: '0.9rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          Got Questions?
        </p>
        <h2 className="section-title" style={{ color: '#fff' }}>
          <span style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}><FaQuestionCircle /> Frequently Asked Questions</span>
        </h2>
        <p className="section-subtitle">
          Everything parents and students want to know
        </p>

        {/* Accordion Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                style={{
                  background: isOpen
                    ? 'rgba(124,58,237,0.1)'
                    : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isOpen ? 'rgba(124,58,237,0.5)' : 'rgba(255,255,255,0.07)'}`,
                  borderRadius: 16,
                  overflow: 'hidden',
                  transition: 'border-color 0.3s, background 0.3s',
                }}
              >
                {/* Question Button */}
                <button
                  id={`faq-btn-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => toggle(i)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '22px 28px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#fff',
                    fontFamily: 'Nunito, sans-serif',
                    fontWeight: 800,
                    fontSize: '1rem',
                    textAlign: 'left',
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                    }}
                  >
                    {/* Number badge */}
                    <span
                      style={{
                        minWidth: 32,
                        height: 32,
                        borderRadius: '50%',
                        background: isOpen
                          ? 'linear-gradient(135deg, #7C3AED, #06B6D4)'
                          : 'rgba(124,58,237,0.2)',
                        color: '#fff',
                        fontSize: '0.8rem',
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background 0.3s',
                        flexShrink: 0,
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {faq.question}
                  </span>

                  {/* Chevron */}
                  <span
                    style={{
                      fontSize: '1.2rem',
                      color: '#7C3AED',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      flexShrink: 0,
                    }}
                  >
                    <FaChevronDown />
                  </span>
                </button>

                {/* Answer Panel */}
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  style={{
                    maxHeight: isOpen ? '500px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.4s ease',
                  }}
                >
                  <p
                    style={{
                      color: '#a5b4fc',
                      lineHeight: 1.8,
                      fontSize: '0.97rem',
                      padding: '0 28px 24px 74px',
                    }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: 60 }}>
          <p style={{ color: '#a78bfa', marginBottom: 20, fontWeight: 600 }}>
            Still have questions? We&apos;d love to hear from you!
          </p>
            <a
            href="mailto:hello@roboaikids.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(124,58,237,0.15)',
              border: '1px solid rgba(124,58,237,0.4)',
              color: '#c4b5fd',
              textDecoration: 'none',
              padding: '14px 32px',
              borderRadius: 50,
              fontWeight: 700,
              fontSize: '0.95rem',
              transition: 'background 0.3s, border-color 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(124,58,237,0.3)'
              e.currentTarget.style.borderColor = 'rgba(124,58,237,0.7)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(124,58,237,0.15)'
              e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)'
            }}
            >
            <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><FaEnvelope /> Contact Us</span>
          </a>
        </div>
      </div>
    </section>
  )
}
