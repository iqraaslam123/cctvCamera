import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useTypeHeading(ref, { delay = 0, speed = 35 } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const html = el.innerHTML
    if (!html) return

    el.dataset.typeHtml = html
    el.textContent = ''
    let pos = 0
    let interval = null

    const tagOpen = (s) => {
      let depth = 0
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '<') depth++
        else if (s[i] === '>') depth = Math.max(0, depth - 1)
      }
      return depth > 0
    }

    const fallback = setTimeout(() => { el.innerHTML = html }, 1500)

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        clearTimeout(fallback)
        setTimeout(() => {
          interval = setInterval(() => {
            if (pos < html.length) {
              pos++
              const sliced = html.slice(0, pos)
              if (!tagOpen(sliced)) el.innerHTML = sliced
            } else {
              clearInterval(interval)
              interval = null
              el.innerHTML = html
            }
          }, speed)
        }, delay * 1000)
      },
    })

    return () => {
      clearTimeout(fallback)
      if (interval) clearInterval(interval)
      st.kill()
    }
  }, [ref, delay, speed])
}

export function useGlobalTypeHeadings({ speed = 35, subSelector = '' } = {}) {
  useEffect(() => {
    const sel = '.sec-title, .hero-heading' + (subSelector ? ', ' + subSelector : '')
    const headings = document.querySelectorAll(sel)
    if (!headings.length) return

    const intervals = []
    const triggers = []
    const fallbacks = []

    headings.forEach((el) => {
      const html = el.innerHTML
      if (!html) return

      el.dataset.typeHtml = html
      el.textContent = ''
      let pos = 0

      const tagOpen = (s) => {
        let depth = 0
        for (let i = 0; i < s.length; i++) {
          if (s[i] === '<') depth++
          else if (s[i] === '>') depth = Math.max(0, depth - 1)
        }
        return depth > 0
      }

      const fallback = setTimeout(() => { el.innerHTML = html }, 1500)
      fallbacks.push(fallback)

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          clearTimeout(fallback)
          const interval = setInterval(() => {
            if (pos < html.length) {
              pos++
              const sliced = html.slice(0, pos)
              if (!tagOpen(sliced)) el.innerHTML = sliced
            } else {
              clearInterval(interval)
            }
          }, speed)
          intervals.push(interval)
        },
      })
      triggers.push(st)
    })

    return () => {
      fallbacks.forEach((f) => clearTimeout(f))
      intervals.forEach((i) => clearInterval(i))
      triggers.forEach((t) => t.kill())
    }
  }, [speed, subSelector])
}
