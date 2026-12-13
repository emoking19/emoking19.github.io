import { SOUDAN, SITE } from '../content.js'
import Seal from './Seal.jsx'

// ご相談
export default function Soudan() {
  const ready = Boolean(SITE.coconalaUrl)

  return (
    <section className="sec soudan" id="soudan" aria-labelledby="soudan-title">
      <h2 id="soudan-title" className="soudan__big mincho reveal">{SOUDAN.heading}</h2>
      <div className="rule reveal" />
      <p className="soudan__text reveal">{SOUDAN.text}</p>
      {/* ココナラのURLは content.js の SITE.coconalaUrl。空のあいだは押せない「公開準備中」表示 */}
      {ready ? (
        <a className="coconala reveal" href={SITE.coconalaUrl}>{SOUDAN.button}</a>
      ) : (
        <div className="reveal">
          <span className="coconala is-disabled" aria-disabled="true">{SOUDAN.button}</span>
          <p className="soudan__preparing">{SOUDAN.preparing}</p>
        </div>
      )}
      <Seal className="reveal" />
    </section>
  )
}
