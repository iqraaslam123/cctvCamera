import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import aboutImg from '../assets/about.jpeg'
import visitingImg from '../assets/visitingcard.jpeg'

gsap.registerPlugin(ScrollTrigger)

const skills = [
  { label: 'CCTV Installation', pct: 98 },
  { label: 'IP / Wi-Fi Cameras', pct: 95 },
  { label: 'DVR / NVR Setup', pct: 92 },
  { label: 'Repair & Maintenance', pct: 96 },
]

const highlights = [
  { icon: '🛡️', text: 'Professional Installation', count: '850+' },
  { icon: '💰', text: 'Affordable Pricing', count: '40%' },
  { icon: '⚡', text: 'Quick Response', count: '30min' },
  { icon: '✅', text: 'Quality Guaranteed', count: '100%' },
]

const contactInfo = [
  { icon: '📞', label: 'Phone', value: '0318 2752842' },
  { icon: '📍', label: 'Location', value: 'Karachi, Pakistan' },
  { icon: '⏳', label: 'Experience', value: '5+ Years' },
]

export default function About() {
  const sectionRef = useRef(null)
  const profileRef = useRef(null)
  const vcardImgRef = useRef(null)
  const contentRef = useRef(null)
  const skillRefs = useRef([])
  const barRefs = useRef([])
  const highlightRef = useRef([])
  const infoCardRef = useRef(null)
  const titleRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(profileRef.current, {
        scale: 0.6, opacity: 0, duration: 1, ease: 'back.out(2)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      })

      gsap.from(vcardImgRef.current, {
        x: -100, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      })

      gsap.from(infoCardRef.current, {
        y: 60, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      })

      const ct = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        defaults: { ease: 'power4.out' },
      })
      ct.from(contentRef.current, { x: 120, opacity: 0, duration: 0.8 })
        .from(titleRef.current, { y: 40, opacity: 0, duration: 0.6 }, '-=0.4')
        .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.4 }, '-=0.2')

      skillRefs.current.forEach((el, i) => {
        gsap.from(el, {
          y: 30, opacity: 0, duration: 0.5, delay: i * 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })

      barRefs.current.forEach((el) => {
        gsap.from(el, {
          width: '0%', duration: 1.4, ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })

      gsap.from(highlightRef.current, {
        scale: 0, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(2)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-image-col">
            <div className="about-img-wrap" ref={vcardImgRef}>
              <img src={visitingImg} alt="Secure Eye CCTV - Visiting Card" />
              <div className="about-img-border" />
            </div>

            <div className="about-highlights" ref={highlightRef}>
              {highlights.map((h, i) => (
                <div className="about-highlight" key={i}>
                  <span className="about-hl-icon">{h.icon}</span>
                  <div className="about-hl-content">
                    <span className="about-hl-count">{h.count}</span>
                    <span className="about-hl-text">{h.text}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-info-card" ref={infoCardRef}>
              <div className="about-info-header">
                <span className="about-info-icon">👤</span>
                <span className="about-info-name">M. Muzzammil</span>
              </div>
              <div className="about-info-details">
                {contactInfo.map((item, i) => (
                  <div className="about-info-row" key={i}>
                    <span className="about-info-row-icon">{item.icon}</span>
                    <div>
                      <span className="about-info-row-label">{item.label}</span>
                      <span className="about-info-row-value">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="about-content" ref={contentRef}>
            <span className="pill sub-heading">About Me</span>
            <div className="about-title-row" ref={titleRef}>
              <div className="about-profile-wrap" ref={profileRef}>
                <img src={aboutImg} alt="Muhammad Muzzammil - CCTV Technician" className="about-profile-img" />
                <div className="about-profile-border" />
                <span className="about-profile-badge">Pro</span>
              </div>
              <h2 className="sec-title">
                Muhammad <span className="text-accent">Muzzammil</span>
              </h2>
            </div>
            <p className="about-desc">
              I am a professional CCTV technician with over 5 years of experience in 
              installation, configuration, and repair of all types of surveillance systems. 
              From IP cameras and Wi-Fi cameras to DVR/NVR setups, I provide end-to-end 
              security solutions for homes and businesses across Karachi.
            </p>

            <div className="about-skills">
              {skills.map((s, i) => (
                <div className="skill" key={i} ref={(el) => (skillRefs.current[i] = el)}>
                  <div className="skill-h">
                    <span className="skill-lbl">{s.label}</span>
                    <span className="skill-pct">{s.pct}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-fill"
                      ref={(el) => (barRefs.current[i] = el)}
                      style={{ width: '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="about-cta" ref={ctaRef}>
              <a
                href="https://api.whatsapp.com/send?phone=923182752842"
                target="_blank"
                rel="noopener noreferrer"
                className="btn about-wa-btn"
              >
                <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Contact Me on WhatsApp
              </a>
              <a href="#services" className="btn about-outline-btn">
                View My Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
