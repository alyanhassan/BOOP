import Ticker from '../components/Ticker'
import Eye from '../components/Eye'
import './BlockTicker.css'

/** Big colour blocks band, tilted, reacts to scroll speed and direction. */
export default function BlockTicker() {
  const words = ['Boop it', 'Cooked fresh', 'Get Boop', 'Never kibble', 'Clean bowls', 'Tail up']
  const items = words.map((w, i) => (
    <>
      {w}
      {i % 2 === 0 && <span className="bt__eyes"><Eye size=".62em" /><Eye size=".62em" /></span>}
    </>
  ))
  return (
    <section className="bt section" data-block="boop-ticker" aria-hidden="true">
      <Ticker items={items} variant="blocks" speed={70} tilt={-3} />
    </section>
  )
}
