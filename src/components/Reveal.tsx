import { createElement, useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { gsap, ScrollTrigger, reduced } from '../lib/motion'

/**
 * Splits a string into lines (\n) and words, then lets each word jump up into place
 * when it scrolls into view. Props: as, text, className, delay, start, immediate
 */
interface RevealProps {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  text: string
  className?: string
  delay?: number
  start?: string
  immediate?: boolean
  style?: CSSProperties
}

export default function Reveal({ as = 'h2', text, className = '', delay = 0, start = 'top 86%', immediate = false, style }: RevealProps) {
  const el = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = el.current
    if (!node || reduced()) return
    const words = node.querySelectorAll('.rv-word')
    gsap.set(words, { yPercent: 115, rotate: 7 })
    const anim = () => gsap.to(words, { yPercent: 0, rotate: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.05, delay })
    let st: ScrollTrigger | undefined
    if (immediate) anim()
    else st = ScrollTrigger.create({ trigger: node, start, once: true, onEnter: anim })
    return () => { if (st) st.kill(); gsap.killTweensOf(words) }
  }, [text, delay, start, immediate])

  const lines = String(text).split('\n')
  return createElement(
    as,
    { ref: el, className, style },
    lines.map((line, i) => (
      <span className="rv-line" key={i}>
        {line.split(' ').map((w, j) => (
          <span className="rv-word" key={j}>{w}{j < line.split(' ').length - 1 ? '\u00a0' : ''}</span>
        ))}
      </span>
    )),
  )
}
