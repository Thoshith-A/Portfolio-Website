export interface Stat {
  /** numeric target the counter animates to */
  value: number
  /** prefix/suffix wrapped around the animated number */
  prefix?: string
  suffix?: string
  /** how many decimals to show */
  decimals?: number
  label: string
}

export const stats: Stat[] = [
  { value: 1, prefix: 'Top ', suffix: '%', label: 'Programming in Java, India · NPTEL' },
  { value: 2, prefix: 'Top ', suffix: '%', label: 'Machine Learning, India · NPTEL' },
  { value: 11, label: "Trophies swept at COMMEX '26" },
  { value: 7, suffix: '+', label: 'Professional certifications · SAP, IBM, Guidewire, NPTEL' },
  { value: 1, suffix: 'st', label: "HackMind National Hackathon · BrainByte Bash '26" },
  { value: 2, suffix: 'nd', label: 'IMPACT4SDG 2026 — UN-SDG National Prize · SRMIST' },
]
