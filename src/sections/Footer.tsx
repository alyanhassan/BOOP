import { useEffect, useRef } from 'react'
import type MatterJS from 'matter-js'
import { reduced, scrollToId } from '../lib/motion'
import Wordmark from '../components/Wordmark'
import Button from '../components/Button'
import './Footer.css'

/** A ball: its matter-js body plus how it is drawn (colour, radius, birth time for the grow-in). */
interface Ball { body: MatterJS.Body; color: string; r: number; born: number }

const COLORS = ['#C93A1D', '#1F5B3A', '#FBF7EC', '#FF9D86', '#A8C79B', '#1B1512']

/**
 * Sticky reveal footer: it sits under the page, and the last section slides up off it.
 * Flat balls drop in once it is half revealed, pile up and can be pushed with the cursor.
 * When the footer is taller than the screen (phones), it falls back to a normal block.
 */
export default function Footer() {
  const foot = useRef<HTMLElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ft = foot.current, host = card.current, cv = canvas.current
    const main = document.querySelector<HTMLElement>('.site-main')
    if (!ft || !host || !cv || !main) return
    let alive = true
    let M: typeof MatterJS | null = null, engine: MatterJS.Engine | null = null, walls: MatterJS.Body[] = [], ctx: CanvasRenderingContext2D | null = null
    const balls: Ball[] = []
    let W = 0, H = 0, raf = 0, last = 0, running = false, started = false, loading = false
    let p = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    /* ---------- layout: sticky only when it fits the screen ---------- */
    const layout = () => {
      // natural content height (not scrollHeight: the card's transform would inflate it)
      const top = host.querySelector<HTMLElement>('.ft__top')
      if (!top) return
      const cs = getComputedStyle(host), fs = getComputedStyle(ft)
      const need = top.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(fs.paddingTop) + parseFloat(fs.paddingBottom) + 160
      const fits = need <= window.innerHeight
      ft.classList.toggle('is-static', !fits)
      size()
      progress()
    }

    /* ---------- reveal progress 0..1 ---------- */
    const progress = () => {
      const vh = window.innerHeight
      if (ft.classList.contains('is-static')) {
        const r = host.getBoundingClientRect()
        p = Math.max(0, Math.min(1, (vh - r.top) / Math.min(r.height, vh)))
      } else {
        const b = main.getBoundingClientRect().bottom
        p = Math.max(0, Math.min(1, (vh - b) / ft.offsetHeight))
      }
      ft.style.setProperty('--p', p.toFixed(4))
      if (p > 0 && !M && !loading) load()
      if (p > 0.45) begin()
      if (p > 0 && started) play(); else pause()
    }

    /* ---------- physics (matter-js loaded on demand) ---------- */
    const load = () => {
      loading = true
      import('matter-js').then((mod) => {
        if (!alive) return
        M = mod.default ?? mod
        engine = M.Engine.create({ gravity: { y: 1 } })
        ctx = cv.getContext('2d')
        size(); progress()
      })
    }
    const size = () => {
      W = host.clientWidth; H = host.clientHeight
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = `${W}px`; cv.style.height = `${H}px`
      if (!M || !engine) return
      M.Composite.remove(engine.world, walls)
      walls = [
        M.Bodies.rectangle(W / 2, H + 50, W * 2, 100, { isStatic: true }),
        M.Bodies.rectangle(-50, H / 2, 100, H * 6, { isStatic: true }),
        M.Bodies.rectangle(W + 50, H / 2, 100, H * 6, { isStatic: true }),
      ]
      M.Composite.add(engine.world, walls)
      const m = M
      balls.forEach((b) => { if (b.body.position.x > W) m.Body.setPosition(b.body, { x: W - b.r, y: b.body.position.y }) })
      if (!running) draw(performance.now(), true)
    }
    const begin = () => {
      if (started || !M || !engine) return
      const m = M, world = engine.world
      started = true
      const small = W < 700
      // fill roughly the free strip under the content, not the whole card
      const top = host.querySelector<HTMLElement>('.ft__top')
      if (!top) return
      const free = Math.max(160, H - top.offsetTop - top.offsetHeight)
      const rAvg = small ? 27 : 44
      const n = Math.round(Math.max(10, Math.min(46, (W * free * 0.5) / (Math.PI * rAvg * rAvg))))
      for (let i = 0; i < n; i++) {
        setTimeout(() => {
          if (!alive) return
          const r = (small ? 16 : 24) + Math.random() * (small ? 22 : 40)
          // born inside the card just under the content, growing in, so nothing pops out of a hidden edge
          const y0 = Math.max(r, H - free - 40)
          const body = m.Bodies.circle(r + Math.random() * (W - r * 2), y0 + Math.random() * 60, r, { restitution: 0.5, friction: 0.04, density: 0.002 })
          balls.push({ body, color: COLORS[i % COLORS.length], r, born: performance.now() }); m.Composite.add(world, body)
        }, i * 55)
      }
      play()
    }
    const draw = (t: number, still = false) => {
      if (!ctx) return
      if (!still && M && engine) { M.Engine.update(engine, Math.min(32, t - last)); last = t }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      for (const b of balls) {
        const k = Math.max(0, Math.min(1, (t - b.born) / 380))
        const e = 1 - Math.pow(1 - k, 3)
        ctx.beginPath(); ctx.arc(b.body.position.x, b.body.position.y, b.r * e, 0, Math.PI * 2)
        ctx.fillStyle = b.color; ctx.fill()
      }
    }
    const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop) }
    const play = () => { if (running || !started || reduced() && balls.length > 60) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop) }
    const pause = () => { if (!running) return; running = false; cancelAnimationFrame(raf) }

    /* ---------- cursor pushes balls ---------- */
    let mouse: { x: number; y: number } | null = null
    const move = (e: PointerEvent) => {
      if (!M) return
      const r = host.getBoundingClientRect()
      const mx = e.clientX - r.left, my = e.clientY - r.top
      if (mouse) {
        const vx = mx - mouse.x, vy = my - mouse.y
        for (const { body: b, r: br } of balls) {
          const dx = b.position.x - mx, dy = b.position.y - my, d = Math.hypot(dx, dy) || 1
          if (d < br + 36) M.Body.setVelocity(b, { x: b.velocity.x + vx * 0.22 + (dx / d) * 2, y: b.velocity.y + vy * 0.22 - 3 })
        }
      }
      mouse = { x: mx, y: my }
    }
    const leave = () => { mouse = null }
    host.addEventListener('pointermove', move); host.addEventListener('pointerleave', leave)

    window.addEventListener('scroll', progress, { passive: true })
    const ro = new ResizeObserver(layout); ro.observe(ft); ro.observe(main)
    window.addEventListener('resize', layout)
    layout()

    return () => {
      alive = false; pause()
      window.removeEventListener('scroll', progress); window.removeEventListener('resize', layout); ro.disconnect()
      host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave)
      if (M && engine) { M.Composite.clear(engine.world, false); M.Engine.clear(engine) }
    }
  }, [])

  return (
    <footer className="ft frame" data-block="boop-footer" ref={foot}>
      <div className="ft__card" ref={card}>
        <canvas className="ft__balls" ref={canvas} aria-hidden="true" />
        <div className="ft__top">
          <div className="ft__brand">
            <Wordmark className="ft__wm" />
            <p className="ft__line">Dinner worth a boop.</p>
            <p className="display ft__credit">
              <span>Made by</span>
              <span>Alyan Hassan</span>
            </p>
          </div>
          <div className="ft__cols">
            {(
              [
                ['Look', [['The menu', 'recipes'], ['A day in the bowl', 'how'], ['The fridge', 'reviews']]],
                ['Do', [['Start a plan', 'quiz'], ['The app', 'app'], ['Questions', 'faq']]],
              ] as [string, [string, string][]][]
            ).map(([h, ls]) => (
              <div key={h}>
                <p className="label">{h}</p>
                {ls.map(([label, id]) => (
                  <button key={id} className="ft__link" onClick={() => scrollToId(id)}>{label}</button>
                ))}
              </div>
            ))}
            <Button variant="paper" size="m" arrow={false} onClick={() => scrollToId('top')}>Back to top ↑</Button>
            <p className="ft__legal">© 2026 Boop Foods Ltd. · An invented brand, nothing here is for sale<br />Shove the balls around ↓</p>
          </div>
        </div>
        <div className="ft__pit" />
      </div>
    </footer>
  )
}
