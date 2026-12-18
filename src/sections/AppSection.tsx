import { useEffect, useRef } from 'react'
import { gsap, reduced, scrollToId } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import Symbol from '../components/Symbol'
import Bowl from '../components/Bowl'
import Button from '../components/Button'
import './AppSection.css'

/** The app: phone tilts with the cursor, notifications pop in on scroll. */
export default function AppSection() {
  const root = useRef<HTMLElement>(null)
  const phone = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || reduced()) return
    const rx = gsap.quickTo(phone.current, 'rotationX', { duration: 0.8, ease: 'power3.out' })
    const ry = gsap.quickTo(phone.current, 'rotationY', { duration: 0.8, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      ry(((e.clientX - r.left) / r.width - 0.5) * 22)
      rx(-((e.clientY - r.top) / r.height - 0.5) * 16)
    }
    const leave = () => { rx(0); ry(0) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    const tw = gsap.from(el.querySelectorAll('.app__chip'), { scale: 0, rotate: -20, duration: 0.9, ease: 'back.out(2.2)', stagger: 0.18,
      scrollTrigger: { trigger: el, start: 'top 60%', once: true } })
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); if (tw.scrollTrigger) tw.scrollTrigger.kill(); tw.kill() }
  }, [])

  return (
    <section className="app section frame" data-block="boop-app" id="app" ref={root}>
      <div className="app__panel">
        <div className="app__stage">
          <div className="app__phone" ref={phone}>
            <div className="app__screen">
              <div className="app__bar"><Symbol size={34} /><span>Hi, Waffle</span></div>
              <p className="label">Dinner in</p>
              <p className="display app__big">2H 14M</p>
              <div className="app__bowl"><Bowl size="100%" /></div>
              <div className="app__streak"><span className="label">Bowl streak</span><b className="display">12 days</b></div>
              <button className="app__btn">Mark as eaten</button>
            </div>
          </div>
          <div className="app__chip app__chip--a"><span className="app__face"><Face width="100%" mood="hungry" /></span>Dinner in 10 min!</div>
          <div className="app__chip app__chip--b">Box lands Tuesday · 6–9 pm</div>
          <div className="app__chip app__chip--c">12-day bowl streak</div>
        </div>
        <div className="app__text">
          <p className="label">The app</p>
          <Reveal className="display app__title" text={'Dinner\non time'} />
          <p className="app__lead">Portions, deliveries and a bowl streak in one place. Skip, swap or pause in two taps.</p>
          <Button variant="primary" onClick={() => scrollToId('quiz')}>Start a plan</Button>
        </div>
      </div>
    </section>
  )
}
