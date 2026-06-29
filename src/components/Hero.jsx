import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import bannerImg from '../assets/banner.jpeg'

const stats = [
  { label: 'Cameras Installed', value: 2500, suffix: '+' },
  { label: 'Happy Clients', value: 850, suffix: '+' },
  { label: 'Service Years', value: 12, suffix: '+' },
  { label: 'Cities Covered', value: 15, suffix: '' },
]

export default function Hero() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const statsRef = useRef([])
  const taglineRef = useRef(null)
  const imgWrapRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from(taglineRef.current, { y: 30, opacity: 0, duration: 0.6 })
        .from(subtitleRef.current, { y: 40, opacity: 0, duration: 0.6 }, '-=0.2')
        .from(ctaRef.current, { y: 30, opacity: 0, scale: 0.9, duration: 0.5 }, '-=0.3')
        .from(imgWrapRef.current, { scale: 0.8, opacity: 0, duration: 1 }, '-=0.5')

      statsRef.current.forEach((el, i) => {
        const target = stats[i]
        const proxy = { val: 0 }
        gsap.to(proxy, {
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reset' },
          val: target.value,
          duration: 2,
          ease: 'power3.out',
          onUpdate: () => { el.innerText = Math.round(proxy.val) + target.suffix },
        })
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reset' },
          scale: 0.3,
          opacity: 0,
          duration: 1.2,
          ease: 'elastic.out(1, 0.5)',
          delay: i * 0.15,
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero-section" id="hero" ref={sectionRef}>
      <div className="hero-overlay" />
      <div className="hero-bg">
        <img src={bannerImg} alt="" />
      </div>

      <div className="hero-content container">
        <div className="hero-tagline-wrap">
          <span className="hero-tagline" ref={taglineRef}>🔒 Karachi's Trusted Security Partner</span>
        </div>

        <h1 className="hero-heading" ref={titleRef}>
          Smarter Security,<br />
          <span className="text-accent gradient-text">Total Peace of Mind</span>
        </h1>

        <p className="hero-subtitle" ref={subtitleRef}>
          Professional <strong>CCTV installation</strong>, <strong>repair</strong>, <strong>maintenance</strong> & <strong>AI-powered smart detection</strong> — 
          protecting your home and business across Karachi, 24/7.
        </p>

        <div className="hero-cta" ref={ctaRef}>
          <a href="#contact" className="btn btn-primary hero-btn-pulse">
            📞 Get Free Quote
          </a>
          <a href="#services" className="btn btn-outline">
            Our Services →
          </a>
        </div>
      </div>

      <div className="hero-img-wrap" ref={imgWrapRef}>
        <div className="hero-stats container">
          {stats.map((s, i) => (
            <div className="hero-stat" key={i}>
              <span className="stat-number" ref={(el) => (statsRef.current[i] = el)}>0</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
