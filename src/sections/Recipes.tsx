import { useEffect, useRef, useState } from 'react'
import { gsap, reduced, scrollToId } from '../lib/motion'
import Reveal from '../components/Reveal'
import Pack, { RECIPES } from '../components/Pack'
import Button from '../components/Button'
import './Recipes.css'

/** Stacked diner menu board: wipe on hover, floating pack on fine pointers, click to expand. */
export default function Recipes() {
  const [open, setOpen] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const board = useRef<HTMLDivElement>(null)
  const floatEl = useRef<HTMLDivElement>(null)
  const xTo = useRef<((v: number) => void) | null>(null)
  const yTo = useRef<((v: number) => void) | null>(null)
  const fine = useRef(false)

  useEffect(() => {
    fine.current = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const node = floatEl.current
    if (!node || !fine.current) return
    if (reduced()) {
      xTo.current = (v: number) => { gsap.set(node, { x: v }) }
      yTo.current = (v: number) => { gsap.set(node, { y: v }) }
    } else {
      xTo.current = gsap.quickTo(node, 'x', { duration: 0.35, ease: 'power3.out' })
      yTo.current = gsap.quickTo(node, 'y', { duration: 0.35, ease: 'power3.out' })
    }
    return () => { gsap.killTweensOf(node) }
  }, [])

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!fine.current || e.pointerType !== 'mouse') return
    xTo.current?.(e.clientX + 24)
    yTo.current?.(e.clientY - 120)
  }

  return (
    <section className="rec section frame" data-block="boop-recipes" id="recipes">
      <div className="panel rec__panel">
        <header className="rec__head wrap">
          <div>
            <p className="label">The menu</p>
            <Reveal className="display rec__title" text={'Tonight’s\nmenu'} />
          </div>
          <div className="rec__side">
            <p>Gently cooked in small batches. Real meat, real veg, nothing your dog can’t pronounce. Hover a row to meet the pack, tap to see what’s inside.</p>
            <Button variant="primary" size="m" onClick={() => scrollToId('quiz')}>Choose my two</Button>
          </div>
        </header>

        <div
          className="menu-board wrap"
          ref={board}
          onPointerMove={onMove}
          onPointerLeave={() => setHovered(null)}
        >
          {RECIPES.map((r, i) => {
            const isOpen = open === i
            return (
              <div
                key={r.id}
                className={`menu-row ${isOpen ? 'is-open' : ''}`}
                style={{ '--bg': r.color }}
                onPointerEnter={(e) => {
                  if (fine.current && e.pointerType === 'mouse') {
                    setHovered(i)
                    xTo.current?.(e.clientX + 24)
                    yTo.current?.(e.clientY - 120)
                  }
                }}
              >
                <div className="menu-row__wipe" aria-hidden="true" />
                <button
                  className="menu-row__btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="display menu-row__idx">0{i + 1}</span>
                  <span className="menu-row__main">
                    <span className="display menu-row__name">{r.name.replace('\n', ' ')}</span>
                    <span className="menu-row__bits">{r.bits}</span>
                  </span>
                  <span className="menu-row__price">from {r.price} / day</span>
                </button>
                <div className="menu-row__body">
                  <div>
                    <div className="menu-row__inner">
                      <div className="menu-row__detail">
                        <span className="display menu-row__bigbits">{r.bits.split(' · ').join('\n')}</span>
                        <span className="menu-row__note">Vet-written · gently cooked · 0 fillers</span>
                      </div>
                      <div className="menu-row__pack">
                        <Pack recipe={r} width="100%" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className={`rec__float ${hovered !== null ? 'is-on' : ''}`} ref={floatEl} aria-hidden="true">
          <Pack recipe={RECIPES[hovered ?? 0]} width="100%" />
        </div>
      </div>
    </section>
  )
}
