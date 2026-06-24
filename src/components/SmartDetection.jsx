import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmartDetection() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const demoRef = useRef(null)
  const canvasRef = useRef(null)
  const [scanning, setScanning] = useState(true)
  const [logs, setLogs] = useState([
    { time: '--:--:--', event: 'System initialized', type: 'info' },
  ])

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w, h, raf
    const objs = Array.from({ length: 8 }, () => ({
      x: Math.random() * 300, y: Math.random() * 220,
      vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6,
      s: 16 + Math.random() * 20, t: Math.random() > 0.5 ? '🧑' : '🚗',
      d: Math.random() > 0.4,
    }))
    let scanY = 0, scanDir = 1

    const resize = () => { w = canvas.width = canvas.clientWidth; h = canvas.height = canvas.clientHeight }
    resize(); window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = 'rgba(212,168,67,0.03)'; ctx.fillRect(0, 0, w, h)

      objs.forEach((o) => {
        if (scanning) { o.x += o.vx; o.y += o.vy; if (o.x < 0 || o.x > w) o.vx *= -1; if (o.y < 0 || o.y > h) o.vy *= -1 }
        ctx.strokeStyle = o.d && scanning ? '#22c55e' : 'rgba(255,255,255,0.1)'
        ctx.lineWidth = o.d && scanning ? 2 : 1
        ctx.shadowColor = o.d && scanning ? '#22c55e' : 'transparent'
        ctx.shadowBlur = o.d && scanning ? 12 : 0
        ctx.strokeRect(o.x - o.s / 2, o.y - o.s / 2, o.s, o.s)
        ctx.shadowBlur = 0
        ctx.font = `${o.s * 0.5}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
        ctx.fillText(o.t, o.x, o.y)
        if (o.d && scanning) { ctx.fillStyle = '#22c55e'; ctx.font = '9px Inter,sans-serif'; ctx.fillText(`${o.t === '🧑' ? 'Human' : 'Vehicle'} 97%`, o.x, o.y - o.s / 2 - 10) }
      })

      if (scanning) {
        scanY += scanDir * 1.2; if (scanY > h || scanY < 0) scanDir *= -1
        const g = ctx.createLinearGradient(0, scanY - 15, 0, scanY + 15)
        g.addColorStop(0, 'transparent'); g.addColorStop(0.5, 'rgba(212,168,67,0.2)'); g.addColorStop(1, 'transparent')
        ctx.fillStyle = g; ctx.fillRect(0, scanY - 15, w, 30)
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(raf) }
  }, [scanning])

  // Logs
  useEffect(() => {
    if (!scanning) return
    const events = ['Human detected', 'Vehicle detected', 'Motion detected', 'Face recognized', 'Object tracked']
    const int = setInterval(() => {
      setLogs((p) => [{ time: new Date().toLocaleTimeString(), event: events[Math.floor(Math.random() * events.length)], type: Math.random() > 0.5 ? 'alert' : 'info' }, ...p].slice(0, 15))
    }, 2000)
    return () => clearInterval(int)
  }, [scanning])

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, { y: 60, opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } })
      gsap.from(demoRef.current, { y: 80, opacity: 0, duration: 1, delay: 0.2, ease: 'power4.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section-ai alt" ref={sectionRef}>
      <div className="container">
        <div className="sec-head" ref={titleRef}>
          <span className="pill">AI Vision</span>
          <h2 className="sec-title">Smart Detection</h2>
          <p className="sec-sub">Real-time AI-powered object recognition and motion detection</p>
        </div>

        <div className="detect-grid" ref={demoRef}>
          <div className="detect-canvas-wrap">
            <canvas ref={canvasRef} className="detect-canvas" />
            <div className="detect-badge">
              <span className={`detect-dot ${scanning ? 'on' : ''}`} />
              {scanning ? 'AI Scanning' : 'Paused'}
            </div>
          </div>

          <div className="detect-side">
            <div className="detect-ctrl">
              <h4>Detection Controls</h4>
              <button className={`ctrl ${scanning ? 'on' : ''}`} onClick={() => setScanning(!scanning)}>
                {scanning ? '⏸ Pause' : '▶ Resume'}
              </button>
            </div>

            <div className="detect-stats">
              {[{ v: '98%', l: 'Accuracy' }, { v: '12', l: 'Objects' }, { v: '0.3s', l: 'Response' }].map((s, i) => (
                <div key={i} className="ds"><span className="ds-v">{s.v}</span><span className="ds-l">{s.l}</span></div>
              ))}
            </div>

            <div className="detect-log">
              <h4>Live Feed</h4>
              {logs.map((l, i) => (
                <div key={i} className={`log ${l.type}`}><span className="log-t">{l.time}</span><span>{l.event}</span></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
