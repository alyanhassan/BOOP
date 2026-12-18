import type { CSSProperties } from 'react'
import Eye from './Eye'
import './Wordmark.css'

/** BOOP wordmark: B + two live eyes + P. Size follows font-size. */
export default function Wordmark({ className = '', color = 'var(--ink)', follow = true, style }: { className?: string; color?: string; follow?: boolean; style?: CSSProperties }) {
  return (
    <span className={`wm ${className}`} style={{ color, ...style }} aria-label="BOOP" role="img">
      <span className="wm__l" data-wm="l">B</span>
      <span className="wm__eyes">
        <Eye size="0.8em" follow={follow} className="wm__eye" />
        <Eye size="0.8em" follow={follow} className="wm__eye" />
      </span>
      <span className="wm__l" data-wm="l">P</span>
    </span>
  )
}
