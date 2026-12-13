import { DEKIRU } from '../content.js'

// できること
export default function Dekiru() {
  return (
    <section className="sec dekiru" id="dekiru" aria-labelledby="dekiru-title">
      <p className="tiny reveal">{DEKIRU.label}</p>
      <h2 id="dekiru-title" className="big mincho reveal">
        <span className="line">{DEKIRU.heading[0]}</span><br /><span className="line">{DEKIRU.heading[1]}</span>
      </h2>
      <ul className="dekiru__list reveal">
        {DEKIRU.items.map((it) => (
          <li key={it.no}>
            <span className="dekiru__no">{it.no}</span>
            <span>
              <span className="dekiru__t">{it.title}</span>
              <span className="dekiru__d">{it.desc}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="dekiru__honest reveal">{DEKIRU.honest}</p>
    </section>
  )
}
