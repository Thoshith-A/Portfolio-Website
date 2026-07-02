export interface Cert {
  title: string
  issuer: string
  date: string
  note?: string
}

export const certs: Cert[] = [
  {
    title: 'Back-End Developer — ABAP Cloud',
    issuer: 'SAP',
    date: 'Apr 2026',
    note: 'DB Management · API Integration',
  },
  {
    title: 'Guidewire Technology Labs Program',
    issuer: 'Guidewire',
    date: 'Apr 2026',
    note: 'First-ever in India · insurance-focused enterprise cloud engineering',
  },
  {
    title: 'Generative AI Developer',
    issuer: 'SAP',
    date: 'Mar 2026',
    note: 'Prompt Engineering',
  },
  {
    title: 'Machine Learning — Top 2% in India',
    issuer: 'NPTEL',
    date: 'Sep 2025',
  },
  {
    title: 'Introduction to Data Engineering',
    issuer: 'IBM',
    date: 'May 2025',
    note: 'SQL',
  },
  {
    title: 'IoT with Python Programming',
    issuer: 'Udemy',
    date: 'May 2025',
  },
  {
    title: 'Programming in Java — Top 1% in India',
    issuer: 'NPTEL',
    date: 'Nov 2024',
  },
]

/** Core skills surfaced as orbiting tags in the constellation. */
export const skills: string[] = [
  'Java 17',
  'Spring Boot',
  'Microservices',
  'JDBC',
  'Python',
  'Machine Learning',
  'SQL',
  'IoT',
  'SAP ABAP',
  'Generative AI',
  'Prompt Engineering',
  'AWS / Cloud',
  'Product Development',
  'B2B Platforms',
]
