import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    id: 'install',
    icon: '📹',
    title: 'CCTV Installation',
    desc: 'Professional installation of all camera types with complete wiring and configuration.',
    details: ['IP Camera / Wi-Fi Setup', 'DVR / NVR Installation', 'Hard Drive Configuration', 'Cable Wiring & Connectors', 'Mobile App Setup'],
    color: '#d4a843',
  },
  {
    id: 'repair',
    icon: '🔧',
    title: 'Repair & Maintenance',
    desc: 'Expert repair services for all CCTV issues with fast turnaround times.',
    details: ['Blur / Low-Quality Fix', 'Camera Repair', 'Power Supply Fixes', 'Signal Restoration', 'Preventive Maintenance'],
    color: '#e0bc5a',
  },
  {
    id: 'remote',
    icon: '📱',
    title: 'Remote Access',
    desc: 'Full remote monitoring setup so you can watch your property from anywhere.',
    details: ['Mobile App Configuration', 'Remote Viewing Setup', 'Cloud Storage', 'Real-Time Alerts', 'Multi-Device Sync'],
    color: '#d4a843',
  },
  {
    id: 'security',
    icon: '🛡️',
    title: 'Security Solutions',
    desc: 'Complete security assessments and customized surveillance planning.',
    details: ['Security Assessment', 'Night Vision Setup', 'Motion Detection', 'System Integration', '24/7 Monitoring'],
    color: '#e0bc5a',
  },
]

export default function Services() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef([])
  const [activeService, setActiveService] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
      })
      cardsRef.current.forEach((card, i) => {
        gsap.from(card, {
          y: 60, opacity: 0, duration: 0.6, delay: i * 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%' },
        })
        // 3D tilt on hover
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width - 0.5
          const y = (e.clientY - rect.top) / rect.height - 0.5
          gsap.to(card, {
            rotationY: x * 12,
            rotationX: -y * 12,
            transformPerspective: 800,
            duration: 0.4,
            ease: 'power2.out',
          })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            rotationY: 0, rotationX: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)',
          })
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" className="services-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header" ref={titleRef}>
          <span className="pill">What We Offer</span>
          <h2 className="sec-title sub-heading">Our Services</h2>
          <p className="sec-sub">
            Professional security solutions tailored for your home or business
          </p>
        </div>

        <div className="services-showcase">
          <div className="services-tabs">
            {services.map((s, i) => (
              <button
                key={s.id}
                className={`service-tab ${i === activeService ? 'active' : ''}`}
                onClick={() => setActiveService(i)}
              >
                <span className="tab-icon">{s.icon}</span>
                <span className="tab-label">{s.title}</span>
              </button>
            ))}
          </div>

          <div className="services-detail">
            <div className="detail-icon">{services[activeService].icon}</div>
            <h3 className="detail-title">{services[activeService].title}</h3>
            <p className="detail-desc">{services[activeService].desc}</p>
            <ul className="detail-list">
              {services[activeService].details.map((d, i) => (
                <li key={i}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke={services[activeService].color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div
              className={`service-card ${i === activeService ? 'active' : ''}`}
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              onClick={() => setActiveService(i)}
            >
              <div className="card-icon-wrap" style={{ background: `linear-gradient(135deg, ${s.color}15, transparent)` }}>
                <span>{s.icon}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
