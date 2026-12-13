import { SITE } from '../content.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      made by {SITE.name}
    </footer>
  )
}
