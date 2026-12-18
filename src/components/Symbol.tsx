import Eye from './Eye'

/** BOOP symbol: the two eyes in a soft tile. */
export default function Symbol({ size = 48, bg = 'var(--mustard)', follow = true, round = false }: { size?: number; bg?: string; follow?: boolean; round?: boolean }) {
  return (
    <span style={{ width: size, height: size, borderRadius: round ? '50%' : size * 0.31, background: bg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: size * 0.01, flex: 'none' }}>
      <Eye size={size * 0.4} follow={follow} />
      <Eye size={size * 0.4} follow={follow} />
    </span>
  )
}
