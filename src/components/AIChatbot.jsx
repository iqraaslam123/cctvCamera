import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const responses = {
  'hello': 'Assalamualaikum! 👋 Welcome to Secure Eye CCTV. How can I assist you with your security needs today?',
  'hi': 'Assalamualaikum! 👋 I\'m your AI assistant. Ask me about installation, repairs, or pricing!',
  'price': 'Our prices are very affordable! 💰 For a free quote tailored to your property, contact us at 0318-2752842 or click the WhatsApp button below.',
  'cost': 'Our prices are very affordable! 💰 For a free quote tailored to your property, contact us at 0318-2752842 or click the WhatsApp button below.',
  'camera': 'We install all types of cameras 📹 — IP cameras, Wi-Fi cameras, bullet, dome, and PTZ. Each comes with professional configuration and testing!',
  'install': 'Yes! We provide end-to-end installation 🔧 — wiring, mounting, DVR/NVR setup, hard drive configuration, and mobile app access. Usually done within a few hours!',
  'repair': 'We repair all CCTV cameras 🛠️ — blur issues, no-signal, power failures, physical damage, and more. Most repairs completed within 24 hours!',
  'contact': '📞 Call or WhatsApp: 0318-2752842\n📍 Location: Karachi\n💬 Click the WhatsApp icon on the bottom right to chat instantly!',
  'service': 'We offer:\n📹 CCTV Installation\n🔧 Repair & Maintenance\n📱 Remote Access Setup\n🛡️ Complete Security Solutions\nAll at affordable prices!',
  'wifi': 'Yes! We specialize in Wi-Fi camera setup 📶 — easy installation, no messy cables, and full remote access via mobile app!',
  'app': 'We configure mobile apps for remote viewing on both Android 📱 and iOS 📱. Watch your cameras live from anywhere!',
  'night': 'Absolutely! We optimize night vision settings 🌙 for crystal-clear footage even in complete darkness.',
  'thank': 'You\'re welcome! 😊 If you need anything else, just ask. Stay safe with Secure Eye CCTV!',
  'bye': 'Take care! 🛡️ Remember, your safety is our priority. Call us anytime at 0318-2752842. Allah Hafiz!',
}

const quickReplies = ['Prices?', 'Installation?', 'Repair?', 'Contact']

export default function AIChatbot() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const chatRef = useRef(null)
  const messagesEndRef = useRef(null)
  const [messages, setMessages] = useState([
    { role: 'bot', text: '👋 Assalamualaikum! I\'m your AI security assistant. Ask me anything about our CCTV services!' },
  ])
  const [input, setInput] = useState('')

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, { y: 60, opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } })
      gsap.from(chatRef.current, { y: 80, opacity: 0, duration: 1, delay: 0.2, ease: 'power4.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } })
      gsap.from(chatRef.current.querySelector('.chat-header'), { scaleY: 0, transformOrigin: 'top', duration: 0.5, delay: 0.4, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const addMessage = (text, role = 'user') => setMessages((prev) => [...prev, { role, text }])

  const getReply = (msg) => {
    const lower = msg.toLowerCase()
    const matched = Object.keys(responses).find((k) => lower.includes(k))
    return matched ? responses[matched] : responses['hello']
  }

  const handleSend = (text) => {
    const msg = text || input
    if (!msg.trim()) return
    addMessage(msg.trim())
    setInput('')
    setTimeout(() => addMessage(getReply(msg), 'bot'), 600 + Math.random() * 400)
  }

  return (
    <section id="ai-chatbot" className="section-ai" ref={sectionRef}>
      <div className="container">
        <div className="sec-head" ref={titleRef}>
          <span className="pill">AI Powered</span>
          <h2 className="sec-title">AI Smart Assistant</h2>
          <p className="sec-sub">Get instant answers about our services — powered by artificial intelligence</p>
        </div>

        <div className="chat-box" ref={chatRef}>
          <div className="chat-header">
            <div className="chat-h-left">
              <div className="chat-av"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></div>
              <div><div className="chat-name">AI Assistant</div><div className="chat-st"><span className="dot" /> Online</div></div>
            </div>
          </div>

          <div className="chat-msgs">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.role}`}>
                {msg.role === 'bot' && <div className="m-av">AI</div>}
                <div className="m-bub">{msg.text}</div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-qr">
            {quickReplies.map((qr, i) => (
              <button className="btns" key={i} className="qr-btn" onClick={() => handleSend(qr)}>{qr}</button>
            ))}
          </div>

          <div className="chat-in">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Ask about CCTV..." />
            <button className="chat-snd " onClick={() => handleSend()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
