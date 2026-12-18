import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger, gsap, reduced, scrollToId } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import type { Mood } from '../components/Face'
import Button from '../components/Button'
import './HowItWorks.css'

const STEPS: { n: string; t: string; d: string; mood: Mood; c: string }[] = [
  {
    n: '01',
    t: 'Describe\nthe appetite',
    d: 'Name, weight, age, how fast they hoover a bowl. Two minutes of questions, zero forms that feel like forms.',
    mood: 'curious',
    c: 'var(--mustard)',
  },
  {
    n: '02',
    t: 'We cook\none dog at a time',
    d: 'Real meat and veg, gently cooked in small batches and weighed to the gram for a single dog. Yours.',
    mood: 'hungry',
    c: 'var(--peach)',
  },
  {
    n: '03',
    t: 'A box\nturns up',
    d: 'Frozen packs every two weeks in a cool box that goes in the recycling. Move the date, skip a week or pause from the app.',
    mood: 'wow',
    c: 'var(--sage)',
  },
  {
    n: '04',
    t: 'Dinner,\nthen silence',
    d: 'Thaw a pack, tip it in a bowl, step back. The next sound is a clean bowl being nudged across the floor.',
    mood: 'happy',
    c: 'var(--chili)',
  },
]

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null)
  const disc = useRef<HTMLDivElement>(null)
  const mounted = useRef(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const items = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('.how__step'))
    const triggers = items.map((item, i) =>
      ScrollTrigger.create({
        trigger: item,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
        onToggle: (self) => { if (self.isActive) setActive(i) },
      }),
    )
    return () => { triggers.forEach((t) => t.kill()) }
  }, [])

  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return }
    if (reduced() || !disc.current) return
    gsap.fromTo(disc.current, { scale: 0.86, rotate: -6 }, { scale: 1, rotate: 0, duration: 0.65, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' })
  }, [active])

  const current = STEPS[active] ?? STEPS[0]

  return (
    <section className="how section frame" data-block="boop-how" id="how" ref={root}>
      <div className="panel how__panel">
        <header className="how__head wrap">
          <p className="label">How it goes</p>
          <Reveal className="display how__title" text={'A day\nin the bowl'} />
        </header>
        <div className="how__grid wrap">
          <div className="how__sticky">
            <div className="how__disc" ref={disc} style={{ '--c': current.c }}>
              <Face width="72%" mood={current.mood} />
            </div>
            <p className="display how__num">{current.n}</p>
          </div>
          <div className="how__steps">
            {STEPS.map((s, i) => (
              <article key={s.n} className="how__step">
                <div className="how__mobile-disc" style={{ '--c': s.c }}>
                  <Face width="74%" mood={s.mood} />
                </div>
                <p className="label">Step {s.n}</p>
                <h3 className="display how__t">{s.t}</h3>
                <p className="how__d">{s.d}</p>
                {i === 0 && <Button variant="primary" size="m" onClick={() => scrollToId('quiz')}>Start a plan</Button>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
