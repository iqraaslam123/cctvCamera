import { useState, useRef, useEffect, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const propertyTypes = ['Home', 'Business', 'Warehouse', 'Office', 'Apartment']

export default function SecurityReport() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardRef = useRef(null)
  const [step, setStep] = useState('form')
  const [generating, setGenerating] = useState(false)
  const [form, setForm] = useState({ name: '', property: '', cameras: '4', area: '1000', nightVision: true })
  const [report, setReport] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, { y: 60, opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } })
      gsap.from(cardRef.current, { y: 80, opacity: 0, duration: 1, delay: 0.2, ease: 'power4.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const generate = useCallback(() => {
    setGenerating(true)
    setTimeout(() => {
      const nc = parseInt(form.cameras), a = parseInt(form.area)
      const risk = a > 2000 ? 'High' : a > 1000 ? 'Medium' : 'Low'
      const cov = Math.min(99, 70 + nc * 5), st = Math.ceil((nc * 7) / 2), dv = Math.ceil(nc / 4) * 4 + 4
      setReport({
        client: form.name || 'Client', type: form.property || 'Property', risk,
        cameras: nc, coverage: `${cov}%`, night: form.nightVision ? 'Yes' : 'Optional',
        dvr: dv, storage: `${st}TB`,
        summary: `Based on your ${form.property.toLowerCase() || 'property'} assessment (${form.area} sq ft), we recommend a ${nc}-camera setup${form.nightVision ? ' with night vision' : ''}, connected to a ${dv}-channel DVR with ${st}TB storage for 7-day recording. Estimated coverage: ${cov}%. Risk level: ${risk}.`,
      })
      setGenerating(false)
      setStep('report')
    }, 2000)
  }, [form])

  return (
    <section className="section-ai" ref={sectionRef}>
      <div className="container">
        <div className="sec-head" ref={titleRef}>
          <span className="pill">AI Analysis</span>
          <h2 className="sec-title">Security Report</h2>
          <p className="sec-sub">Get an AI-powered security assessment tailored to your property</p>
        </div>

        <div className="report-box" ref={cardRef}>
          {step === 'form' ? (
            <div className="r-form">
              <div className="r-icon">📋</div>
              <h3>Property Assessment</h3>
              <p>Fill in the details for a personalized report</p>

              <div className="fg">
                <label>Your Name</label>
                <input type="text" placeholder="Enter name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>

              <div className="fg">
                <label>Property Type</label>
                <div className="p-opts">
                  {propertyTypes.map((p) => (
                    <button key={p} className={`p-opt ${form.property === p ? 'active' : ''}`} onClick={() => setForm({ ...form, property: p })}>{p}</button>
                  ))}
                </div>
              </div>

              <div className="f-row">
                <div className="fg">
                  <label>Cameras: {form.cameras}</label>
                  <input type="range" min="2" max="16" value={form.cameras} onChange={(e) => setForm({ ...form, cameras: e.target.value })} />
                </div>
                <div className="fg">
                  <label>Area: {form.area} sq ft</label>
                  <input type="range" min="500" max="5000" step="100" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
                </div>
              </div>

              <div className="fg cb">
                <label className="cbl">
                  <input type="checkbox" checked={form.nightVision} onChange={(e) => setForm({ ...form, nightVision: e.target.checked })} />
                  <span className="cb-c" />
                  <span>Night Vision Required</span>
                </label>
              </div>

              <button className="btn btn-primary btns" onClick={generate} disabled={generating} style={{ width: '100%', justifyContent: 'center' }}>
                {generating ? <><span className="spinner" /> Analyzing...</> : 'Generate AI Report'}
              </button>
            </div>
          ) : (
            <div className="r-result">
              <div className="r-head">
                <div><span style={{ fontSize: 28 }}>📊</span><h3>Security Assessment</h3></div>
                <span className="r-badge">AI Generated</span>
              </div>
              <div className="r-client"><span>{report.client}</span><span style={{ color: 'var(--accent)', fontWeight: 600 }}>{report.type}</span></div>
              <div className="r-metrics">
                {[
                  { l: 'Risk Level', v: report.risk, c: `risk-${report.risk.toLowerCase()}` },
                  { l: 'Cameras', v: report.cameras },
                  { l: 'Coverage', v: report.coverage },
                  { l: 'Night Vision', v: report.night },
                  { l: 'DVR Channels', v: report.dvr },
                  { l: 'Storage', v: report.storage },
                ].map((m, i) => (
                  <div key={i} className="r-m"><span className="rm-l">{m.l}</span><span className={`rm-v ${m.c || ''}`}>{m.v}</span></div>
                ))}
              </div>
              <div className="r-sum"><strong>AI Summary:</strong> {report.summary}</div>
              <div className="r-acts">
                <button className="btn btn-primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Get This Setup</button>
                <button className="btn btn-outline" onClick={() => { setStep('form'); setReport(null); setForm({ name: '', property: '', cameras: '4', area: '1000', nightVision: true }) }}>New Assessment</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
