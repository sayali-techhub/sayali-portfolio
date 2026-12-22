import { useEffect, useState } from 'react'
import { startDirector, lenis } from './engine/director'
import Stage from './components/Stage'
import { Preloader, Cursor, Hud } from './components/Chrome'
import Hero, { HeroBack } from './scenes/Hero'
import About, { AboutBack } from './scenes/About'
import Work, { WorkBack } from './scenes/Work'
import Journey, { JourneyBack } from './scenes/Journey'
import Skills, { SkillsBack, SkillsFront } from './scenes/Skills'
import Contact, { ContactBack } from './scenes/Contact'

export default function App() {
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    startDirector()
    let p = 0
    const iv = setInterval(() => {
      p = Math.min(1, p + 0.08)
      setProgress(p)
      if (p >= 1) {
        clearInterval(iv)
        setTimeout(() => setReady(true), 250)
      }
    }, 60)

    const onIntro = () => lenis?.start()
    window.addEventListener('intro', onIntro)
    return () => {
      clearInterval(iv)
      window.removeEventListener('intro', onIntro)
    }
  }, [])

  return (
    <>
      {/* z0 — paper + things that live BEHIND your photo */}
      <div className="layer-back" aria-hidden>
        <AboutBack />
        <WorkBack />
        <JourneyBack />
        <ContactBack />
        <SkillsBack />
        <HeroBack />
      </div>

      {/* z1 — your static photo, scroll-guided */}
      <Stage />

      {/* z2 — things that float IN FRONT */}
      <div className="layer-front" aria-hidden>
        <SkillsFront />
      </div>

      {/* z3 — content */}
      <main>
        <Hero />
        <About />
        <Work />
        <Journey />
        <Skills />
        <Contact />
      </main>

      <Hud />
      <Cursor />
      <Preloader progress={progress} done={ready} />
    </>
  )
}
