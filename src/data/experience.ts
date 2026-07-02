export interface Role {
  id: string
  index: string
  title: string
  company: string
  dates: string
  location?: string
  mode?: string
  impact: string
  tags?: string[]
  /** path to a logo in /public/logos (optional; falls back to a clean wordmark) */
  logo?: string
  /** set true for dark/coloured logos that need a light plate to read on the
   *  obsidian background (e.g. logos with dark text) */
  logoPlate?: boolean
  /** set true for logos that already have a solid background (a brand "tile",
   *  e.g. AgroScope / IIT / PayU) so the corners get rounded */
  logoTile?: boolean
}

/**
 * Roles, most-recent first. The `id` is the scroll anchor used by the
 * hero "Experience across" links.
 *
 * ⚠️ AWS ROLE dates: add exact start/end months in `dates` if you have them.
 */
export const experience: Role[] = [
  {
    id: 'exp-healthedge',
    logo: '/logos/healthedge.png',
    index: '01',
    title: 'Product Development Intern',
    company: 'HealthEdge (UST HealthProof)',
    dates: 'Jun 2026 – Present',
    location: 'Bengaluru, India',
    mode: 'On-site',
    impact:
      "Building healthcare product after HealthProof's landmark merger with HealthEdge.",
    tags: ['Healthcare', 'Product'],
  },
  {
    id: 'exp-agroscope',
    logo: '/logos/agroscope.png',
    logoTile: true,
    index: '02',
    title: 'Founder & Head of Technology',
    company: 'AgroScope Global',
    dates: 'Feb 2026 – Present',
    impact:
      'Founded and led an AI-powered agritech platform connecting farmers, startups, and industries — transforming agricultural waste into sustainable economic value. End-to-end product development.',
    tags: ['Founder', 'AI / Agritech', 'Leadership'],
  },
  {
    id: 'exp-aws',
    logo: '/logos/aws.png',
    index: '03',
    title: 'AWS Cloud Virtual Intern',
    company: 'AWS Academy',
    dates: 'Jan 2024 – Mar 2024',
    impact:
      'AWS Academy Cloud Foundations virtual internship — hands-on with core AWS cloud services and architecture fundamentals (EC2, S3, IAM, VPC).',
    tags: ['AWS', 'Cloud', 'EC2 · S3 · IAM'],
  },
  {
    id: 'exp-payu',
    logo: '/logos/payu.jpg',
    logoTile: true,
    index: '04',
    title: 'Software Engineer I, Payment Systems (SDE 1)',
    company: 'PayU',
    dates: 'Jan 2026 – Apr 2026',
    location: 'Chennai, India',
    mode: 'Internship',
    impact:
      'Engineered a scalable Payment Gateway Simulator with Java 17, Spring Boot, and microservices — enabling realistic transaction testing and integration.',
    tags: ['Java 17', 'Spring Boot', 'Microservices', 'JDBC'],
  },
  {
    id: 'exp-iitropar',
    logo: '/logos/iitropar.png',
    logoTile: true,
    index: '05',
    title: 'Research Intern',
    company: 'Indian Institute of Technology, Ropar (IIT Ropar)',
    dates: 'Mar 2025 – May 2025',
    mode: 'Internship',
    impact:
      'Selected as a Research Intern at IIT Ropar after securing Top 1% in Programming (Java, India) via NPTEL. Worked on B2B platform development and commission-based monetization models.',
    tags: ['Research', 'B2B Platforms'],
  },
  {
    id: 'exp-placfvs',
    logo: '/logos/placfvs.jpg',
    logoTile: true,
    index: '06',
    title: 'R&D Analyst',
    company: "Placfv's (SRM Placement Student Team)",
    dates: 'Oct 2023 – Oct 2025',
    impact:
      'Led strategic research and talent-intelligence initiatives — building and maintaining recruiter/HR databases across Fortune 500 companies and leading global organizations.',
    tags: ['Research', 'Talent Intelligence'],
  },
]
