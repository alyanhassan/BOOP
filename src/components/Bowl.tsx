import type { CSSProperties } from 'react'

type Bit = [x: number, y: number, color: string, rx: number, ry: number]

/** Top-down bowl of fresh food, drawn in the brand's outline style. */
export default function Bowl({ size = 260, className = '', style }: { size?: number | string; className?: string; style?: CSSProperties }) {
  const bits: Bit[] = [
    [118, 128, 'var(--chili)', 14, 10], [166, 112, '#4F7F3A', 9, 9], [200, 140, 'var(--mustard)', 12, 9], [140, 168, '#4F7F3A', 9, 9],
    [184, 186, 'var(--chili)', 15, 10], [224, 170, '#4F7F3A', 9, 9], [100, 176, 'var(--mustard)', 11, 8], [158, 210, 'var(--chili)', 12, 9],
    [212, 112, 'var(--chili)', 11, 8], [130, 98, 'var(--mustard)', 10, 8], [232, 214, 'var(--mustard)', 10, 8], [112, 214, '#4F7F3A', 8, 8],
    [176, 150, '#4F7F3A', 8, 8], [246, 136, 'var(--chili)', 10, 8], [196, 230, '#4F7F3A', 8, 8],
  ]
  return (
    <svg className={className} style={{ width: size, height: size, ...style }} viewBox="0 0 340 340" aria-hidden="true">
      <circle cx="180" cy="184" r="150" fill="var(--ink)" />
      <circle cx="170" cy="170" r="150" fill="var(--paper)" stroke="var(--ink)" strokeWidth="8" />
      <circle cx="170" cy="170" r="106" fill="#7A4128" stroke="var(--ink)" strokeWidth="6" />
      {bits.map(([x, y, c, rx, ry], i) => (
        <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={c} stroke="var(--ink)" strokeWidth="3" transform={`rotate(${(i * 37) % 90} ${x} ${y})`} />
      ))}
      <path d="M78 102 A110 110 0 0 1 122 64" fill="none" stroke="var(--paper)" strokeWidth="10" strokeLinecap="round" opacity=".9" />
    </svg>
  )
}
