/* One shared pointer for every eye, drift and magnet on the page. */
export interface PointerState { x: number; y: number; active: boolean }
type PointerListener = (p: PointerState) => void

const state: PointerState = { x: -1, y: -1, active: false }
const subs = new Set<PointerListener>()
let started = false
let frame = 0

function start() {
  if (started || typeof window === 'undefined') return
  started = true
  state.x = window.innerWidth / 2
  state.y = window.innerHeight / 3
  const move = (e: PointerEvent) => {
    state.x = e.clientX
    state.y = e.clientY
    state.active = true
    if (!frame) frame = requestAnimationFrame(flush)
  }
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(flush) }, { passive: true })
}
function flush() {
  frame = 0
  subs.forEach((fn) => fn(state))
}

export function onPointer(fn: PointerListener): () => void {
  start()
  subs.add(fn)
  fn(state)
  return () => { subs.delete(fn) }
}
export const pointer = state
