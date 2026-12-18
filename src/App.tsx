import { useSmoothScroll } from './lib/motion'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import BlockTicker from './sections/BlockTicker'
import HowItWorks from './sections/HowItWorks'
import Recipes from './sections/Recipes'
import Nose from './sections/Nose'
import Reviews from './sections/Reviews'
import Quiz from './sections/Quiz'
import AppSection from './sections/AppSection'
import Faq from './sections/Faq'
import Footer from './sections/Footer'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Nav />
      <main className="site-main">
        <Hero />
        <BlockTicker />
        <HowItWorks />
        <Recipes />
        <Nose />
        <Reviews />
        <Quiz />
        <AppSection />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
