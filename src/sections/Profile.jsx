import { PROFILE } from '../content.js'

// 作り手について
export default function Profile() {
  return (
    <section className="sec profile" id="profile" aria-labelledby="profile-title">
      <p className="tiny reveal">{PROFILE.label}</p>
      <h2 id="profile-title" className="big mincho reveal">
        <span className="line">{PROFILE.heading[0]}</span><br /><span className="line">{PROFILE.heading[1]}</span>
      </h2>
      <div className="profile__cols reveal">
        <div className="profile__txt">
          {PROFILE.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ul className="list" aria-label="作品">
          {PROFILE.works.map((w) => (
            <li key={w.no}>
              <span className="list__no">{w.no}</span>
              <span>
                <span className="list__nm">{w.name}</span>
                {w.note && <span className="list__note">{w.note}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
