import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, reduced } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import type { Mood } from '../components/Face'
import './Nose.css'

/** Big Forest block: 300M counter + the Boop dog sniffing. Hover the face and it perks up. */
export default function Nose() {
  const root = useRef<HTMLElement>(null)
  const num = useRef<HTMLSpanElement>(null)
  const [mood, setMood] = useState<Mood>('sniff')

  useEffect(() => {
    const el = root.current
    if (!el) return
    const o = { v: 0 }
    const render = () => { if (num.current) num.current.textContent = `${Math.round(o.v)}M` }
    if (reduced()) { o.v = 300; render(); return }
    const tw = gsap.to(o, { v: 300, duration: 2.2, ease: 'power3.out', onUpdate: render, paused: true })
    const st = ScrollTrigger.create({ trigger: el, start: 'top 65%', once: true, onEnter: () => tw.play() })
    const lines = el.querySelectorAll('.nose__scent path')
    const sc = gsap.fromTo(lines, { strokeDashoffset: 120 }, { strokeDashoffset: -120, duration: 2.4, ease: 'sine.inOut', repeat: -1, stagger: 0.3, paused: true })
    const vis = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? sc.play() : sc.pause()) })
    return () => { st.kill(); tw.kill(); sc.kill(); vis.kill() }
  }, [])

  return (
    <section className="nose section frame" data-block="boop-nose" id="nose" ref={root}>
      <div className="nose__panel">
        <div className="nose__art" onPointerEnter={() => setMood('wow')} onPointerLeave={() => setMood('sniff')}>
          <div className="nose__disc">
            <svg className="nose__scent" viewBox="0 0 300 300" aria-hidden="true">
              <path d="M60 230 C40 190 90 170 70 130 C50 90 100 70 80 30" />
              <path d="M150 250 C130 200 180 180 160 130 C140 80 190 60 170 10" />
              <path d="M240 230 C220 190 270 170 250 130 C230 90 280 70 260 30" />
            </svg>
            <Face width="72%" mood={mood} className="nose__face" />
          </div>
        </div>
        <div className="nose__text">
          <p className="label">The nose</p>
          <p className="display nose__num"><span ref={num}>0M</span></p>
          <Reveal as="p" className="lead nose__lead" text="scent receptors packed into one dog nose. You get about six million. So every recipe is cooked for the nose first: real meat, real smell, zero dust." />
        </div>
      </div>
    </section>
  )
}
