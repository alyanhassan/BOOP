import { useEffect, useRef, useState } from 'react'
import type { SyntheticEvent } from 'react'
import { gsap, reduced } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import Button from '../components/Button'
import { RECIPES } from '../components/Pack'
import './Quiz.css'

const SIZES = [
  { id: 'S', name: 'Pocket', kg: 'under 10 kg', base: 1.3, c: 'var(--mustard)' },
  { id: 'M', name: 'Sofa', kg: '10–25 kg', base: 1.9, c: 'var(--peach)' },
  { id: 'L', name: 'Park', kg: '25–45 kg', base: 2.6, c: 'var(--sage)' },
  { id: 'XL', name: 'Beast', kg: '45 kg +', base: 3.4, c: 'var(--chili)' },
]

/** Plan builder: pick a size and recipes; price rolls, the Boop dog looks at what you pick. */
export default function Quiz() {
  const [size, setSize] = useState(1)
  const [name, setName] = useState('Waffle')
  const [picked, setPicked] = useState<string[]>(['beef', 'chicken'])
  const focus = useRef<HTMLElement | null>(null)
  const priceEl = useRef<HTMLSpanElement>(null)
  const shown = useRef({ v: 0 })

  const price = SIZES[size].base + picked.length * 0.1 + (picked.includes('salmon') ? 0.3 : 0)

  useEffect(() => {
    const render = () => { if (priceEl.current) priceEl.current.textContent = `£${shown.current.v.toFixed(2)}` }
    if (reduced()) { shown.current.v = price; render(); return }
    const tw = gsap.to(shown.current, { v: price, duration: 0.8, ease: 'power3.out', onUpdate: render })
    if (priceEl.current) gsap.fromTo(priceEl.current, { scale: 1.12, rotate: -3 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
    return () => { tw.kill() }
  }, [price])

  const look = (e: SyntheticEvent<HTMLElement>) => { focus.current = e.currentTarget }
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? (p.length > 1 ? p.filter((x) => x !== id) : p) : [...p, id].slice(-2)))

  return (
    <section className="quiz section frame" data-block="boop-quiz" id="quiz">
      <div className="panel quiz__panel">
        <div className="quiz__form">
          <p className="label">Start a plan · 2 minutes</p>
          <Reveal className="display quiz__title" text={`Dinner for\n${name || 'your dog'}`} />
          <label className="quiz__name">
            <span className="label">Who’s eating?</span>
            <input value={name} onChange={(e) => setName(e.target.value.slice(0, 14))} onFocus={look} />
          </label>
          <div className="quiz__sizes">
            {SIZES.map((s, i) => (
              <button key={s.id} className={`qs ${size === i ? 'is-on' : ''}`} style={{ '--c': s.c }}
                onClick={(e) => { setSize(i); look(e) }} onPointerEnter={look}>
                <span className="display qs__id">{s.id}</span>
                <span className="qs__name">{s.name}</span>
                <span className="qs__kg">{s.kg}</span>
              </button>
            ))}
          </div>
          <p className="label quiz__sub">Pick two bowls</p>
          <div className="quiz__recipes">
            {RECIPES.map((r) => (
              <button key={r.id} className={`qr ${picked.includes(r.id) ? 'is-on' : ''}`} style={{ '--c': r.color }}
                onClick={(e) => { toggle(r.id); look(e) }} onPointerEnter={look}>
                {r.name.replace('\n', ' ')}
              </button>
            ))}
          </div>
        </div>

        <aside className="plan">
          <div className="plan__face"><Face width="100%" mood={picked.length === 2 ? 'happy' : 'curious'} target={focus} /></div>
          <p className="label">{(name || 'Your dog')}’s plan</p>
          <p className="display plan__price"><span ref={priceEl}>£0.00</span><small>/ day</small></p>
          <ul className="plan__list">
            {picked.map((id) => {
              const r = RECIPES.find((x) => x.id === id) ?? RECIPES[0]
              return <li key={id} style={{ '--c': r.color }}>{r.name.replace('\n', ' ')}<span>{SIZES[size].name} portion</span></li>
            })}
          </ul>
          <p className="plan__fine">Billed every 2 weeks · free delivery · pause any time</p>
          <Button variant="accent" className="plan__cta">Start {name || 'my'}’s plan</Button>
          <span className="plan__badge display">Half off<br />box one</span>
        </aside>
      </div>
    </section>
  )
}
