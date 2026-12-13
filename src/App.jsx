import { useEffect } from 'react'
import Nav from './sections/Nav.jsx'
import Hero from './sections/Hero.jsx'
import WorkKyou from './sections/WorkKyou.jsx'
import WorkKiroku from './sections/WorkKiroku.jsx'
import Profile from './sections/Profile.jsx'
import Dekiru from './sections/Dekiru.jsx'
import Soudan from './sections/Soudan.jsx'
import Footer from './sections/Footer.jsx'

// 画面に入った .reveal に .on を付けて、静かに表示する
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) }
      }),
      { threshold: 0.16 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WorkKyou />
        <WorkKiroku />
        <Profile />
        <Dekiru />
        <Soudan />
      </main>
      <Footer />
    </>
  )
}
