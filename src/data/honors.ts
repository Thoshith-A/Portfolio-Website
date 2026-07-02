export interface Honor {
  medal: string
  title: string
  detail: string
  date: string
}

export const honors: Honor[] = [
  {
    medal: '🥇',
    title: '1st Place — HackMind Hackathon (National)',
    detail: "BrainByte Bash '26 · St. Peter's College",
    date: 'Mar 2026',
  },
  {
    medal: '🏆',
    title: "COMMEX '26 (Inter-University) — Triple 1st Place",
    detail:
      'Business Plan Pitch · AdZap · Product Launch — part of a historic clean sweep of 11 trophies for SRM',
    date: 'Feb 2026',
  },
  {
    medal: '🥈',
    title: "Luminex '26 National Symposium",
    detail: '2nd Identity Quest · 3rd Startup Spark · 3rd AdZap',
    date: 'Mar 2026',
  },
  {
    medal: '🥈',
    title: 'IMPACT4SDG 2026 — Second Prize',
    detail: 'UN-SDG-aligned solutions · SRMIST',
    date: 'Jan 2026',
  },
  {
    medal: '⭐',
    title: 'Hackathrone 2025 — Finalist / Special Mention',
    detail: 'Microsoft Innovation Club · VIT Chennai × HCLTech',
    date: 'Oct 2025',
  },
]

export interface Leadership {
  role: string
  org: string
  dates: string
  logo?: string
}

export const leadership: Leadership[] = [
  {
    role: 'Executive Committee Member',
    org: 'IEEE Student Branch',
    dates: '2024 – Present',
    logo: '/logos/ieee.webp',
  },
  {
    role: 'Executive Board Member',
    org: 'Aaruush, SRM University',
    dates: '2023 – 2025',
    logo: '/logos/aaruush.jpg',
  },
]
