import { HERO } from '../content.js'
import Seal from './Seal.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="sec hero" id="top">
      <p className="hero__side hero__side--r mincho reveal">{HERO.sideRight}</p>
      <p className="hero__side hero__side--l reveal">{HERO.sideLeft}</p>

      <p className="hero__brand reveal">{HERO.brand}</p>
      <h1 className="hero__title mincho reveal">{HERO.title}</h1>
      <div className="rule reveal" />
      <p className="hero__copy mincho reveal">{HERO.copy}</p>
      <p className="hero__sub reveal">{HERO.sub}</p>
      <Seal className="reveal" />
    </section>
  )
}
