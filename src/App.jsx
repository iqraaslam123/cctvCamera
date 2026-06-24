import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Swal from 'sweetalert2'

const phoneInternational = '923182752842'
const phoneLocal = '0318 2752842'
const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneInternational}`
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'

import Services from './components/Services'
import AIChatbot from './components/AIChatbot'
import SmartDetection from './components/SmartDetection'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import SecurityReport from './components/SecurityReport'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const cvs = canvasRef.current
    if (!cvs) return
    const ctx = cvs.getContext('2d')
    let w, h, raf
    const pts = Array.from({ length: 50 }, () => ({
      x: Math.random() * 9999, y: Math.random() * 9999,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5, o: Math.random() * 0.4 + 0.1,
    }))

    const resize = () => { w = cvs.width = window.innerWidth; h = cvs.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x % w, p.y % h, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212, 168, 67, ${p.o})`
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(raf) }
  }, [])

  return <canvas ref={canvasRef} className="particles-canvas" />
}

function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      if (barRef.current) barRef.current.style.width = scrolled + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="scroll-progress-track">
      <div className="scroll-progress-bar" ref={barRef} />
    </div>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)
  const btnRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      className={`back-to-top ${show ? 'visible' : ''}`}
      ref={btnRef}
      onClick={scrollTop}
      aria-label="Back to top"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 19V5M12 5l-7 7m7-7l7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

function ToastNotification() {
  const [toasts, setToasts] = useState([])
  const toastIdRef = useRef(0)

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, removing: true } : t)))
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 400)
  }, [])

  const addToast = useCallback((toast) => {
    const id = ++toastIdRef.current
    setToasts((prev) => [...prev, { ...toast, id }])
    setTimeout(() => removeToast(id), toast.duration || 6000)
  }, [removeToast])

  useEffect(() => {
    const t1 = setTimeout(() => {
      addToast({
        icon: '📞',
        title: 'Contact Me on WhatsApp!',
        text: `Feel free to reach out at <strong>${phoneLocal}</strong> for free consultation.`,
        type: 'whatsapp',
        duration: 10000,
      })
    }, 4000)

    const t2 = setTimeout(() => {
      addToast({
        icon: '🛡️',
        title: 'Secure Your Property',
        text: 'Professional CCTV solutions for homes & businesses in Karachi.',
        type: 'info',
        duration: 8000,
      })
    }, 8000)

    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [addToast])

  if (toasts.length === 0) return null

  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`toast-item ${t.removing ? 'removing' : ''} toast-${t.type}`}
        >
          <span className="toast-icon">{t.icon}</span>
          <div className="toast-content">
            <span className="toast-title">{t.title}</span>
            <span className="toast-text" dangerouslySetInnerHTML={{ __html: t.text }} />
          </div>
          <button className="toast-close" onClick={() => removeToast(t.id)}>✕</button>
        </div>
      ))}
    </div>
  )
}

function SectionDivider({ flip }) {
  return (
    <div className={`section-divider ${flip ? 'flip' : ''}`}>
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path d="M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z" fill="rgba(212,168,67,0.03)" />
      </svg>
    </div>
  )
}

function App() {
  useEffect(() => {
    window.scrollTo(0, 0)

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault()
        const t = document.querySelector(a.getAttribute('href'))
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    })



    const timer = setTimeout(() => {
      Swal.fire({
        title: 'Secure Your Property Today!',
        text: 'Professional CCTV installation, repair & maintenance in Karachi.',
        icon: 'success',
        confirmButtonText: '👋 Get Free Quote',
        confirmButtonColor: '#d4a843',
        background: '#111422',
        color: '#d0d5e8',
        showConfirmButton: true,
        allowOutsideClick: true,
        customClass: { popup: 'swal-dark' },
      })
    }, 2500)

    return () => {
      clearTimeout(timer)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div className="app">
      <ScrollProgress />
      <Particles />
      <div className="bg-mesh" />
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />
      <div className="bg-glow bg-glow-3" />
      <Navbar />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider flip />
      <Services />
      <SectionDivider />
      <AIChatbot />
      <SectionDivider flip />
      <SmartDetection />
      <SectionDivider />
      <AnalyticsDashboard />
      <SectionDivider flip />
      <SecurityReport />
      <SectionDivider />
       <Contact />
      <ToastNotification />
      <BackToTop />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        title="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="28" height="28"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
      <Footer />
    </div>
  )
}

export default App
