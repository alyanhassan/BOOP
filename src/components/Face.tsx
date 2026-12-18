import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactElement, RefObject } from 'react'
import { onPointer } from '../lib/pointer'

/**
 * The Boop dog, the mascot: just the face. Eyes, Paper muzzle, Ink nose, ω-mouth.
 * One line weight everywhere (= the eye rim). Sits on colour fields only.
 * Props: width, mood ('happy'|'curious'|'sniff'|'wow'|'hungry'|'sleepy'), follow, target (ref)
 */
export type Mood = 'happy' | 'curious' | 'sniff' | 'wow' | 'hungry' | 'sleepy'
type Point = [x: number, y: number]
const EYES: Point[] = [[128, 92], [272, 92]]
const W = 14

interface FaceProps {
  width?: number | string
  mood?: Mood
  follow?: boolean
  target?: RefObject<Element | null>
  className?: string
  style?: CSSProperties
}

export default function Face({ width = 240, mood = 'happy', follow = true, target, className = '', style }: FaceProps) {
  const svg = useRef<SVGSVGElement>(null)
  const pupils = useRef<(SVGGElement | null)[]>([])

  useEffect(() => {
    if (mood === 'sniff') return
    const MAX = 20
    const place = (fx: number, fy: number) => pupils.current.forEach((g) => g && g.setAttribute('transform', `translate(${fx} ${fy})`))
    if (!follow && !target) { place(MAX * 0.55, -MAX * 0.55); return }
    return onPointer((p) => {
      const el = svg.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2, cy = r.top + r.height * 0.28
      let tx = p.x, ty = p.y
      if (target && target.current) {
        const t = target.current.getBoundingClientRect()
        tx = t.left + t.width / 2; ty = t.top + t.height / 2
      }
      const dx = tx - cx, dy = ty - cy, d = Math.hypot(dx, dy) || 1
      const k = Math.min(1, d / 260)
      place((dx / d) * MAX * k, (dy / d) * MAX * k)
    })
  }, [mood, follow, target])

  const eyeOpen = (i: number, [x, y]: Point, big = false) => (
    <g key={i}>
      <circle cx={x} cy={y} r={big ? 78 : 70} fill="var(--ink)" />
      <circle cx={x} cy={y} r={big ? 63 : 56} fill="var(--paper)" />
      <g ref={(el) => { pupils.current[i] = el }} style={{ transition: 'transform .08s linear' }}>
        <circle cx={x} cy={y} r={big ? 38 : 33} fill="var(--ink)" />
        <circle cx={x + 11} cy={y - 11} r={10} fill="var(--paper)" />
      </g>
      {mood === 'sleepy' && (
        <path d={`M${x - 57} ${y - 4} A57 57 0 0 1 ${x + 57} ${y - 4} Z`} fill="var(--ink)" />
      )}
    </g>
  )
  const eyeHappy = (i: number, [x, y]: Point) => (
    <path key={i} d={`M${x - 50} ${y + 18} C${x - 34} ${y - 34} ${x + 34} ${y - 34} ${x + 50} ${y + 18}`} fill="none" stroke="var(--ink)" strokeWidth={W + 4} strokeLinecap="round" />
  )

  const brows = ({
    curious: [<rect key="b1" x="84" y="2" width="84" height={W} rx={W / 2} fill="var(--ink)" />, <rect key="b2" x="232" y="-6" width="84" height={W} rx={W / 2} fill="var(--ink)" transform="rotate(-10 274 0)" />],
    hungry: [<rect key="b1" x="86" y="6" width="84" height={W} rx={W / 2} fill="var(--ink)" transform="rotate(12 128 12)" />, <rect key="b2" x="230" y="6" width="84" height={W} rx={W / 2} fill="var(--ink)" transform="rotate(-12 272 12)" />],
  } as Partial<Record<Mood, ReactElement[]>>)[mood]

  const mouth = ({
    wow: <rect x="180" y="250" width="40" height="50" rx="20" fill="var(--ink)" />,
    sleepy: <path d="M176 262 H224" stroke="var(--ink)" strokeWidth={W} strokeLinecap="round" />,
    curious: <path d="M178 258 C186 274 200 274 200 252 C200 274 214 274 222 258" fill="none" stroke="var(--ink)" strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />,
  } as Partial<Record<Mood, ReactElement>>)[mood] || <path d="M160 256 C170 282 198 282 200 252 C202 282 230 282 240 256" fill="none" stroke="var(--ink)" strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />

  const tongue = mood === 'happy' || mood === 'hungry'

  return (
    <svg ref={svg} className={`face ${className}`} viewBox="0 -20 400 350" style={{ width, height: 'auto', overflow: 'visible', ...style }} aria-hidden="true">
      {brows}
      {EYES.map((e, i) => (mood === 'sniff' ? eyeHappy(i, e) : eyeOpen(i, e, mood === 'wow')))}
      <ellipse cx="200" cy="232" rx="118" ry="82" fill="var(--paper)" />
      {tongue && <rect x="181" y="262" width="38" height="48" rx="19" fill="var(--peach)" />}
      <path d="M200 236 C176 236 150 216 150 198 C150 184 168 178 200 178 C232 178 250 184 250 198 C250 216 224 236 200 236Z" fill="var(--ink)" />
      {mood !== 'wow' && mood !== 'sleepy' && <path d="M200 234 V252" stroke="var(--ink)" strokeWidth={W} strokeLinecap="round" />}
      {mood === 'sleepy' && <path d="M200 234 V258" stroke="var(--ink)" strokeWidth={W} strokeLinecap="round" />}
      {mouth}
    </svg>
  )
}
