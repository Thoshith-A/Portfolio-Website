import { useState } from 'react'
import { profile } from '../data/profile'

interface Props {
  className?: string
}

/**
 * The headshot, treated as an editorial cover portrait (4:5) with a gold
 * hairline frame, soft wealth-glow, and a small monogram seal. Photo lives at
 * public/thoshith-a.jpg (see profile.ts); until then a monogram stands in.
 */
export default function ProfilePhoto({ className = '' }: Props) {
  const [ok, setOk] = useState(true)

  return (
    <figure className={`portrait ${className}`}>
      <span className="portrait-glow" aria-hidden />
      <div className="portrait-frame">
        {ok ? (
          <img
            src={profile.headshot}
            alt={`Portrait of ${profile.name}, ${profile.role} of ${profile.company}`}
            onError={() => setOk(false)}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            width={932}
            height={872}
          />
        ) : (
          <div className="portrait-monogram" aria-label={profile.name}>
            {profile.initials}
          </div>
        )}
      </div>
      <span className="portrait-seal" aria-hidden>
        {profile.initials}
      </span>
    </figure>
  )
}
