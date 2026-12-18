import { useEffect, useRef, useState } from 'react'
import { gsap, scrollToId, scrollState } from '../lib/motion'
import Symbol from '../components/Symbol'
import Face from '../components/Face'
import './Nav.css'

const LINKS = [
  { id: 'how', label: 'How it goes', color: 'var(--mustard)' },
  { id: 'recipes', label: 'The menu', color: 'var(--chili)' },
  { id: 'nose', label: 'The nose', color: 'var(--sage)' },
  { id: 'reviews', label: 'The fridge', color: 'var(--peach)' },
  { id: 'quiz', label: 'Start a plan', color: 'var(--paper)' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // the notch scrolls away with the hero; the pill drops in the moment the notch is gone
    const notch = document.querySelector<HTMLElement>('.nav-notch')
    const check = () => {
      const r = notch ? notch.getBoundingClientRect() : null
      setScrolled(r ? r.bottom < 8 : window.scrollY > 160)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  useEffect(() => {
    const root = menu.current
    if (!root) return
    const pills = root.querySelectorAll('.menu__pill')
    if (open) {
      scrollState.lenis && scrollState.lenis.stop()
      gsap.set(root, { autoAlpha: 1 })
      gsap.fromTo(root, { clipPath: 'circle(0% at 50% 0%)' }, { clipPath: 'circle(150% at 50% 0%)', duration: 0.7, ease: 'power3.inOut' })
      gsap.fromTo(pills, { y: () => -window.innerHeight, rotate: () => gsap.utils.random(-35, 35) },
        { y: 0, rotate: -4, duration: 1.1, ease: 'elastic.out(1, 0.55)', stagger: 0.07, delay: 0.25 })
      gsap.fromTo(root.querySelector('.menu__face'), { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(2)', delay: 0.6 })
    } else {
      scrollState.lenis && scrollState.lenis.start()
      gsap.to(root, { clipPath: 'circle(0% at 50% 0%)', duration: 0.5, ease: 'power3.in', onComplete: () => gsap.set(root, { autoAlpha: 0 }) })
    }
  }, [open])

  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToId(id), 350) }

  return (
    <>
      <header className="nav-notch">
        <button className="nav__home" onClick={() => scrollToId('top')} aria-label="BOOP home"><Symbol size={46} round /></button>
        <nav className="nav__links">
          {LINKS.slice(0, 3).map((l) => (
            <button key={l.id} className="nav__link" onClick={() => scrollToId(l.id)}>
              <span data-text={l.label}>{l.label}</span>
            </button>
          ))}
        </nav>
        <button className="nav__cta" onClick={() => scrollToId('quiz')}>Start a plan</button>
      </header>

      <div className={`nav-pill ${scrolled ? 'is-shown' : ''}`}>
        <button className="nav__home" onClick={() => scrollToId('top')} aria-label="BOOP home"><Symbol size={42} round /></button>
        <button className="nav-pill__menu" onClick={() => setOpen(true)}>
          <span className="burger" /> Menu
        </button>
        <button className="nav__cta nav__cta--mustard" onClick={() => scrollToId('quiz')}>Start a plan</button>
      </div>

      <div className="menu" ref={menu} style={{ visibility: 'hidden' }} aria-hidden={!open}>
        <button className="menu__close" onClick={() => setOpen(false)}>Close ✕</button>
        <ul className="menu__list">
          {LINKS.map((l) => (
            <li key={l.id} className="menu__pill" style={{ '--c': l.color }}>
              <button className="menu__pill-in" onClick={() => go(l.id)}>{l.label}</button>
            </li>
          ))}
        </ul>
        <div className="menu__face"><Face width="100%" mood="wow" /></div>
      </div>
    </>
  )
}
