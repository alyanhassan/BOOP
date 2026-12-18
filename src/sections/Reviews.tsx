import { useCallback, useEffect, useRef } from 'react'
import { gsap, reduced } from '../lib/motion'
import Reveal from '../components/Reveal'
import Face from '../components/Face'
import type { Mood } from '../components/Face'
import Button from '../components/Button'
import './Reviews.css'

const NOTES: { q: string; who: string; dog: string; mood: Mood; c: string }[] = [
  { q: 'Zoomies at the front door every second Tuesday.', who: 'Maya & Pretzel', dog: 'Corgi, 4', mood: 'wow', c: 'var(--mustard)' },
  { q: 'He used to sniff the kibble and walk off. Now the bowl is spotless.', who: 'Tom & Waffle', dog: 'Terrier mix, 7', mood: 'happy', c: 'var(--sage)' },
  { q: 'Fussy eater? Not any more. She waits by the fridge.', who: 'Ana & Noodle', dog: 'Lab, 3', mood: 'hungry', c: 'var(--chili)' },
  { q: 'Portions are spot on. The vet is happy, the dog is happier.', who: 'Sam & Olive', dog: 'Beagle, 9', mood: 'curious', c: 'var(--forest)' },
  { q: 'Our rescue finally cleaned a bowl in week one.', who: 'Rui & Maple', dog: 'Greyhound, 6', mood: 'happy', c: 'var(--peach)' },
]

// Base relative offsets (fraction of free space inside the fridge) + initial rotation
const SLOTS = [
  { fx: 0.04, fy: 0.06, r: -5 },
  { fx: 0.56, fy: 0.04, r: 4 },
  { fx: 0.28, fy: 0.34, r: -3 },
  { fx: 0.06, fy: 0.62, r: 6 },
  { fx: 0.58, fy: 0.58, r: -4 },
]

/** Fridge door: five paper notes scattered around. Drag freely or shuffle. */
export default function Reviews() {
  const fridge = useRef<HTMLDivElement>(null)
  const noteRefs = useRef<(HTMLElement | null)[]>([])
  const topZ = useRef(10)

  const scatter = useCallback((fresh: boolean, instant = false) => {
    const box = fridge.current
    if (!box) return
    const bw = box.clientWidth
    const bh = box.clientHeight
    noteRefs.current.forEach((el, i) => {
      if (!el || getComputedStyle(el).display === 'none') return
      const nw = el.offsetWidth || 220
      const nh = el.offsetHeight || 220
      const maxX = Math.max(12, bw - nw - 12)
      const maxY = Math.max(12, bh - nh - 12)
      const s = SLOTS[i % SLOTS.length]
      const x = fresh
        ? 12 + Math.random() * (maxX - 12)
        : 12 + s.fx * (maxX - 12)
      const y = fresh
        ? 12 + Math.random() * (maxY - 12)
        : 12 + s.fy * (maxY - 12)
      const r = fresh ? gsap.utils.random(-9, 9) : s.r
      if (instant || reduced()) {
        gsap.set(el, { x, y, rotate: r, scale: 1 })
      } else {
        gsap.to(el, {
          x,
          y,
          rotate: r,
          scale: 1,
          duration: 0.85,
          delay: i * 0.05,
          ease: 'elastic.out(1, 0.65)',
          overwrite: 'auto',
        })
      }
    })
  }, [])

  useEffect(() => {
    scatter(false, true)
    const onResize = () => scatter(false, true)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [scatter])

  useEffect(() => {
    const box = fridge.current
    if (!box) return
    let active: HTMLElement | null = null
    let sx = 0, sy = 0, ox = 0, oy = 0, maxX = 0, maxY = 0

    const pd = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target.closest<HTMLElement>('.note') : null
      if (!target) return
      active = target
      target.setPointerCapture(e.pointerId)
      target.style.zIndex = String(++topZ.current)
      sx = e.clientX
      sy = e.clientY
      ox = Number(gsap.getProperty(target, 'x')) || 0
      oy = Number(gsap.getProperty(target, 'y')) || 0
      maxX = Math.max(8, box.clientWidth - target.offsetWidth - 8)
      maxY = Math.max(8, box.clientHeight - target.offsetHeight - 8)
      if (!reduced()) {
        gsap.to(target, { scale: 1.04, duration: 0.2, ease: 'power2.out', overwrite: 'auto' })
      }
    }

    const pm = (e: PointerEvent) => {
      if (!active) return
      const nx = Math.max(8, Math.min(maxX, ox + (e.clientX - sx)))
      const ny = Math.max(8, Math.min(maxY, oy + (e.clientY - sy)))
      gsap.set(active, { x: nx, y: ny })
    }

    const pu = () => {
      if (!active) return
      const target = active
      active = null
      if (!reduced()) {
        gsap.to(target, { scale: 1, duration: 0.35, ease: 'back.out(2)', overwrite: 'auto' })
      }
    }

    box.addEventListener('pointerdown', pd)
    box.addEventListener('pointermove', pm)
    box.addEventListener('pointerup', pu)
    box.addEventListener('pointercancel', pu)
    return () => {
      box.removeEventListener('pointerdown', pd)
      box.removeEventListener('pointermove', pm)
      box.removeEventListener('pointerup', pu)
      box.removeEventListener('pointercancel', pu)
    }
  }, [])

  return (
    <section className="rvs section frame" data-block="boop-reviews" id="reviews">
      <div className="rvs__panel">
        <div className="rvs__text">
          <p className="label">Reviews</p>
          <Reveal className="display rvs__title" text={'Stuck to\nthe fridge'} />
          <p className="rvs__lead">Notes from owners, pinned where the dogs can see them. Drag them around, or shuffle the lot.</p>
          <div className="rvs__btns">
            <Button variant="primary" size="m" onClick={() => scatter(true)}>Shuffle notes</Button>
          </div>
        </div>
        <div className="fridge" ref={fridge}>
          {NOTES.map((n, i) => (
            <article
              key={n.who}
              className="note"
              ref={(el) => { noteRefs.current[i] = el }}
              style={{ zIndex: i + 1 }}
            >
              <span className="note__tape" aria-hidden="true" />
              <div className="note__badge" style={{ background: n.c }}>
                <Face width="76%" mood={n.mood} />
              </div>
              <p className="display note__q">“{n.q}”</p>
              <p className="note__who"><b>{n.who}</b> · {n.dog}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
