import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Swal from 'sweetalert2'
import qrImg from '../assets/QRcode.jpeg'

gsap.registerPlugin(ScrollTrigger)

const phoneNum = '03182752842'
const phoneInternational = '923182752842'
const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneInternational}`
const facebookUrl = 'https://www.facebook.com/share/17Pqk3Cg3C/'
const tiktokUrl = 'https://www.tiktok.com/@secure_eye_cctv_camera?_r=1&_t=ZS-95lEygOM99p'
const twitterUrl = 'https://twitter.com/'
const instagramUrl = 'https://instagram.com/'

const typingTexts = [
  '📱 Visit our Facebook page',
  '🎵 Follow us on TikTok',
  '📸 Check us on Instagram',
  '🐦 Connect on Twitter',
]

export default function Contact() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const contentRef = useRef(null)
  const typingRef = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sending, setSending] = useState(false)
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
      })
      gsap.from(contentRef.current, {
        y: 60, opacity: 0, duration: 0.8, delay: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Typing animation for social links
  useEffect(() => {
    const currentText = typingTexts[textIndex]
    let timeout

    if (!isDeleting && charIndex < currentText.length) {
      timeout = setTimeout(() => setCharIndex((i) => i + 1), 80)
    } else if (!isDeleting && charIndex === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((i) => i - 1), 40)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setTextIndex((i) => (i + 1) % typingTexts.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, textIndex])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      Swal.fire({ icon: 'error', title: 'Please fill required fields', background: '#0d1a2e', color: '#ccd6f0', confirmButtonColor: '#d4a843' })
      return
    }
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setForm({ name: '', phone: '', message: '' })
      Swal.fire({
        icon: 'success',
        title: 'Message Sent!',
        text: 'We will contact you shortly. Call us at 0318-2752842 for urgent inquiries.',
        background: '#0d1a2e',
        color: '#ccd6f0',
        confirmButtonColor: '#d4a843',
      })
    }, 1500)
  }

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header" ref={titleRef}>
          <span className="pill">Get In Touch</span>
          <h2 className="sec-title">Contact Us</h2>
          <p className="sec-sub">
            Ready to secure your property? Reach out for a free consultation
          </p>
        </div>

        <div className="contact-grid" ref={contentRef}>
          <div className="contact-info-col">
            <div className="contact-info-card">
              <div className="contact-info-header">
                <div className="contact-qr-wrap">
                  <img src={qrImg} alt="QR Code" className="contact-qr-img" />
                </div>
                <div>
                  <h3>Secure Eye CCTV</h3>
                  <p>Muhammad Muzzammil</p>
                </div>
              </div>

              <div className="contact-details">
                <div className="contact-detail">
                  <div className="detail-icon">📞</div>
                  <div>
                    <span className="detail-label">Phone</span>
                    <a href={`tel:${phoneNum}`}>0318-2752842</a>
                  </div>
                </div>
                <div className="contact-detail whatsapp-detail">
                  <div className="detail-icon">💬</div>
                  <div>
                    <span className="detail-label">WhatsApp</span>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      +92 318 2752842
                    </a>
                  </div>
                </div>
                <div className="contact-detail">
                  <div className="detail-icon">📍</div>
                  <div>
                    <span className="detail-label">Location</span>
                    <p>Karachi, Pakistan</p>
                  </div>
                </div>
              </div>

              <div className="contact-social">
                <div className="contact-social-typing" ref={typingRef}>
                  <span className="typing-text">
                    {typingTexts[textIndex].slice(0, charIndex)}
                    <span className="typing-cursor">|</span>
                  </span>
                </div>
                <div className="social-links">
                  <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="social-link" title="Facebook">
                    <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    <span>Facebook</span>
                  </a>
                  <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="social-link" title="TikTok">
                    <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                    <span>TikTok</span>
                  </a>
                  <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="social-link" title="Instagram">
                    <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    <span>Instagram</span>
                  </a>
                  <a href={twitterUrl} target="_blank" rel="noopener noreferrer" className="social-link" title="Twitter">
                    <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    <span>Twitter</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-col">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-header">
                <div className="form-header-icon">✉️</div>
                <h3>Send a Message</h3>
                <p>We'll get back to you within 24 hours</p>
              </div>
              <div className="form-body">
                <div className="form-group">
                  <label>Your Name <span className="required">*</span></label>
                  <div className="input-wrap">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      placeholder="Muhammad Muzzammil"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Phone Number <span className="required">*</span></label>
                  <div className="input-wrap">
                    <span className="input-icon">📞</span>
                    <input
                      type="tel"
                      placeholder="03XX-XXXXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <div className="input-wrap textarea-wrap">
                    <span className="input-icon input-icon-top">💬</span>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your security needs..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary form-submit-btn btns" disabled={sending}>
                  {sending ? (
                    <><span className="spinner" /> Sending...</>
                  ) : (
                    '📨 Send Message'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
