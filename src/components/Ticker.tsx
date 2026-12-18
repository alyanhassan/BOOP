import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap, scrollState, reduced } from '../lib/motion'
import './Ticker.css'

/**
 * Infinite ticker. Speeds up with scroll velocity and flips with scroll direction.
 * Props: items (array of strings or nodes), speed (px/s), variant ('band' | 'blocks'), reverse, tilt
 */
interface TickerProps {
  items: ReactNode[]
  speed?: number
  variant?: 'band' | 'blocks'
  reverse?: boolean
  tilt?: number
  className?: string
}

export default function Ticker({ items, speed = 60, variant = 'band', reverse = false, tilt = 0, className = '' }: TickerProps) {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = track.current
    if (!node || reduced()) return
    let half = node.scrollWidth / 2
    const measure = () => { half = node.scrollWidth / 2 }
    const ro = new ResizeObserver(measure); ro.observe(node)
    let x = reverse ? -half : 0
    let boost = 0
    const base = reverse ? 1 : -1
    const tick = (_time: number, delta: number) => {
      const v = Math.min(Math.abs(scrollState.velocity), 60)
      boost += (v * 0.6 - boost) * 0.08
      const dir = base * (scrollState.direction === -1 ? -1 : 1)
      x += dir * (speed + boost * 20) * (Math.min(delta, 50) / 1000)
      if (x <= -half) x += half
      if (x > 0) x -= half
      node.style.transform = `translate3d(${x}px,0,0)`
    }
    // only spend frames while the band is on screen
    let on = false
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; gsap.ticker.add(tick) }
      else if (!e.isIntersecting && on) { on = false; gsap.ticker.remove(tick) }
    }, { rootMargin: '100px 0px' })
    if (node.parentElement) io.observe(node.parentElement)
    return () => { io.disconnect(); ro.disconnect(); gsap.ticker.remove(tick) }
  }, [speed, reverse])

  const row = (k: string) => items.map((it, i) => (
    <span className="tk__item" key={`${k}-${i}`}>{it}</span>
  ))
  return (
    <div className={`tk tk--${variant} ${className}`} style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined }}>
      <div className="tk__track" ref={track}>
        {row('a')}{row('b')}
      </div>
    </div>
  )
}
