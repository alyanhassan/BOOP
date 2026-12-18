import { useEffect, useRef } from 'react'
import { gsap, reduced, scrollToId, markIntroDone } from '../lib/motion'
import { onPointer } from '../lib/pointer'
import Wordmark from '../components/Wordmark'
import Button from '../components/Button'
import Ticker from '../components/Ticker'
import Pack, { RECIPES } from '../components/Pack'
import Bowl from '../components/Bowl'
import Reveal from '../components/Reveal'
import './Hero.css'

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const pack = useRef<HTMLDivElement>(null)
  const bowl = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || reduced()) { markIntroDone(); return }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15, onComplete: markIntroDone })
      tl.from('.hero__panel', { scale: 0.92, borderRadius: 120, duration: 1, ease: 'expo.out' })
        .from('.hero .wm__l', { yPercent: -160, rotate: (i) => (i ? 14 : -14), duration: 1.1, ease: 'bounce.out', stagger: 0.12 }, 0.25)
        .from('.hero .wm__eye', { scale: 0, rotate: -120, duration: 0.9, ease: 'back.out(2.4)', stagger: 0.1 }, 0.7)
        .from('.hero__pack', { x: -400, rotate: -60, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, 0.8)
        .from('.hero__bowl', { x: 400, rotate: 90, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, 0.9)
        .from('.hero__cta > *', { y: 40, autoAlpha: 0, duration: 0.7, ease: 'back.out(2)', stagger: 0.08 }, 1.1)
        .from('.hero__note', { autoAlpha: 0, duration: 0.6 }, 1.4)
    }, el)

    // objects drift with the cursor, each at its own depth
    const items: [node: HTMLDivElement | null, depth: number, side: number][] = [[pack.current, 14, -1], [bowl.current, 10, 1]]
    const tos = items.map(([n]) => [gsap.quickTo(n, 'x', { duration: 1, ease: 'power3.out' }), gsap.quickTo(n, 'y', { duration: 1, ease: 'power3.out' })])
    const off = onPointer((p) => {
      if (!p.active) return
      const nx = p.x / window.innerWidth - 0.5, ny = p.y / window.innerHeight - 0.5
      items.forEach(([, d, s], i) => { tos[i][0](nx * d * 2 * s); tos[i][1](ny * d * 2) })
    })
    return () => { ctx.revert(); off() }
  }, [])

  return (
    <section className="hero frame" id="top" data-block="boop-hero" ref={root}>
      <div className="hero__panel panel">
        <Ticker items={['Half off box one', 'Cooked fresh, never dried', 'Written with vets', 'Delivery on us', 'Skip whenever']} speed={50} />
        <div className="hero__stage">
          <div className="hero__sticker display" aria-hidden="true">Half off<br />box one</div>
          <div className="hero__copy">
            <p className="label hero__label">Fresh dog food, by subscription</p>
            <Reveal as="p" className="lead hero__line" text="Dinner worth a boop." immediate delay={1.05} />
            <div className="hero__cta">
              <Button onClick={() => scrollToId('quiz')}>Start a plan</Button>
              <Button variant="ghost" arrow={false} onClick={() => scrollToId('recipes')}>See the menu</Button>
            </div>
            <p className="hero__note">Gently cooked · weighed for one dog · every two weeks</p>
          </div>
          <h1 className="hero__wm"><Wordmark /></h1>
          <div className="hero__pack" ref={pack}><Pack recipe={RECIPES[0]} width="100%" /></div>
          <div className="hero__bowl" ref={bowl}><Bowl size="100%" /></div>
        </div>
      </div>
    </section>
  )
}
