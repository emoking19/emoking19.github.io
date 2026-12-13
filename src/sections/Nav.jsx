import { NAV } from '../content.js'

export default function Nav() {
  return (
    <nav className="nav" aria-label="ページ内リンク">
      {NAV.map((n) => (
        <a key={n.href} href={n.href}>{n.label}</a>
      ))}
    </nav>
  )
}
