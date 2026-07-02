import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <span>{profile.name}</span>
      <span>{profile.locationShort}</span>
      <span>Designed &amp; engineered with care · © 2026</span>
    </footer>
  )
}
