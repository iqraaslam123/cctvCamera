import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function MiniChart({ data, color }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current; if (!c) return
    const ctx = c.getContext('2d')
    const w = c.width = c.clientWidth, h = c.height = 80
    ctx.clearRect(0, 0, w, h)
    if (data.length < 2) return
    const max = Math.max(...data), min = Math.min(...data), r = max - min || 1, sx = w / (data.length - 1)
    ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.shadowColor = color; ctx.shadowBlur = 8
    data.forEach((v, i) => { const x = i * sx, y = h - ((v - min) / r) * (h - 10) - 5; i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y) })
    ctx.stroke(); ctx.shadowBlur = 0
  }, [data, color])
  return <canvas ref={ref} className="mini-c" />
}

export default function AnalyticsDashboard() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const dashRef = useRef(null)
  const [stats, setStats] = useState({ cameras: 12, alerts: 3, uptime: 99.8, recording: 7, storage: 68 })
  const [chartData, setChartData] = useState(Array.from({ length: 20 }, () => Math.floor(Math.random() * 50) + 30))

  useEffect(() => {
    const int = setInterval(() => {
      setStats({ cameras: 12 + Math.floor(Math.random() * 4), alerts: Math.floor(Math.random() * 8), uptime: 99 + Math.random() * 0.9, recording: 5 + Math.floor(Math.random() * 5), storage: Math.floor(Math.random() * 30) + 45 })
      setChartData((p) => [...p.slice(1), Math.floor(Math.random() * 50) + 30])
    }, 3000)
    return () => clearInterval(int)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, { y: 60, opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } })
      gsap.from(dashRef.current, { y: 80, opacity: 0, duration: 1, delay: 0.2, ease: 'power4.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const widgets = [
    { label: 'Active Cameras', value: stats.cameras, unit: 'online', icon: '📹', color: '#d4a843' },
    { label: 'Alerts Today', value: stats.alerts, unit: 'notifications', icon: '🔔', color: '#ef4444' },
    { label: 'System Uptime', value: stats.uptime.toFixed(1), unit: '%', icon: '⚡', color: '#22c55e' },
    { label: 'Recording Days', value: stats.recording, unit: 'days', icon: '💾', color: '#3b82f6' },
    { label: 'Storage Used', value: stats.storage, unit: '%', icon: '📀', color: '#d4a843' },
  ]

  return (
    <section className="section-ai alt" ref={sectionRef}>
      <div className="container">
        <div className="sec-head" ref={titleRef}>
          <span className="pill">Live Data</span>
          <h2 className="sec-title">Analytics Dashboard</h2>
          <p className="sec-sub">Real-time monitoring with live-updating data every 3 seconds</p>
        </div>

        <div className="dash-wrap" ref={dashRef}>
          <div className="dash-chart-card">
            <div className="dash-chart-h">
              <h4>AI Detection Activity</h4>
              <span className="live"><span className="live-dot" /> Live</span>
            </div>
            <MiniChart data={chartData} color="#d4a843" />
            <div className="dash-chart-f"><span>Last 20 events</span><span className="updating">Updating live...</span></div>
          </div>

          <div className="dash-ws">
            {widgets.map((w, i) => (
              <div key={i} className="dash-w" style={{ '--c': w.color }}>
                <div className="dash-w-icon" style={{ background: `${w.color}15` }}>{w.icon}</div>
                <div className="dash-w-val" style={{ color: w.color }}>{w.value}</div>
                <div className="dash-w-lbl">{w.label}</div>
                <div className="dash-w-unit">{w.unit}</div>
                <div className="dash-w-bar" style={{ background: w.color, width: `${Math.min(100, (w.value / 20) * 100)}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
