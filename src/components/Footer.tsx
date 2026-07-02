import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <span>{profile.name}</span>
      <span>{profile.locationShort}</span>
      <span>© 2026 {profile.name} · www.athoshith.in</span>
    </footer>
  )
}
