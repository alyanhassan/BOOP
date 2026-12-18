import { useState } from 'react'
import Reveal from '../components/Reveal'
import './Faq.css'

const QA: [q: string, a: string][] = [
  ['Is fresh really better than kibble?', 'Fresh food keeps its smell, texture and moisture. Dogs eat with their nose first, so it simply gets eaten, and you can see what goes in.'],
  ['How are portions worked out?', 'From weight, age, breed and activity. Our vets wrote the formula, and you can nudge it in the app whenever you like.'],
  ['How does delivery work?', 'Frozen packs in a recyclable cool box every two weeks. Packs keep 4 days in the fridge and months in the freezer.'],
  ['Can I pause or cancel?', 'Yes. Skip a box, move the date or cancel in two taps. No calls, no guilt trip.'],
  ['What if my dog turns its nose up?', 'Tell us within 30 days and we’ll swap the recipe or refund the box.'],
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq section frame" data-block="boop-faq" id="faq">
      <div className="panel faq__panel">
        <ul className="faq__list">
          {QA.map(([q, a], i) => (
            <li key={q} className={`faq__item ${open === i ? 'is-open' : ''}`}>
              <button className="faq__q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{q}</span><span className="faq__plus" aria-hidden="true" />
              </button>
              <div className="faq__a"><div><p>{a}</p></div></div>
            </li>
          ))}
        </ul>
        <div className="faq__head">
          <p className="label">FAQ</p>
          <Reveal className="display faq__title" text={'Questions,\nanswered'} />
        </div>
      </div>
    </section>
  )
}
