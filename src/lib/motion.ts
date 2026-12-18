import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const reduced = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* scroll velocity shared with tickers */
export const scrollState: { velocity: number; direction: number; lenis: Lenis | null } = { velocity: 0, direction: 1, lenis: null }

/* capture hook: window.__snoot once the smooth scroll runs, window.__ready once fonts and the hero intro are done */
export interface SnootHook {
  lenis: Lenis | null
  ScrollTrigger: typeof ScrollTrigger
  gsap: typeof gsap
  goTo: (sectionIdOrSelector: string, smooth?: boolean) => void
}
declare global {
  interface Window { __snoot?: SnootHook; __ready?: boolean }
}

function goTo(sectionIdOrSelector: string, smooth = false) {
  const el = document.getElementById(sectionIdOrSelector) ?? document.querySelector<HTMLElement>(sectionIdOrSelector)
  if (!el) return
  const lenis = scrollState.lenis
  if (lenis) lenis.scrollTo(el, smooth ? { duration: 1.2 } : { immediate: true, force: true })
  else el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
  ScrollTrigger.update()
}

let introDone = false
/** The hero calls this when its intro timeline has finished (or right away when there is none). */
export function markIntroDone() {
  if (introDone) return
  introDone = true
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve()
  void fonts.then(() => { window.__ready = true })
}

export function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) {
      window.__snoot = { lenis: null, ScrollTrigger, gsap, goTo }
      return
    }
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 })
    scrollState.lenis = lenis
    lenis.on('scroll', (e: Lenis) => {
      scrollState.velocity = e.velocity
      if (e.direction) scrollState.direction = e.direction
      ScrollTrigger.update()
    })
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.__snoot = { lenis, ScrollTrigger, gsap, goTo }
    if (document.fonts) void document.fonts.ready.then(() => ScrollTrigger.refresh())
    window.addEventListener('load', () => ScrollTrigger.refresh())
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      scrollState.lenis = null
      if (window.__snoot && window.__snoot.lenis === lenis) window.__snoot.lenis = null
    }
  }, [])
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (scrollState.lenis) scrollState.lenis.scrollTo(el, { offset: -24, duration: 1.2 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
