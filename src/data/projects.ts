export interface Project {
  index: string
  name: string
  tagline: string
  meta: string
  description: string
  stack: string[]
  /** optional live URL — makes the project title + CTA clickable */
  link?: string
  /** drives the artifact morph + accent treatment for this chapter */
  morph: { distort: number; speed: number; hue: string }
}

export const projects: Project[] = [
  {
    index: '01',
    name: 'Resonant',
    tagline: 'Campaigns that resonate.',
    meta: 'AI-Native CRM for D2C · May 2026 – Jun 2026 · SRMIST',
    description:
      'An AI-native CRM that helps D2C brands predict churn, personalize campaigns, intelligently route messages across channels, and turn customer engagement into measurable revenue growth. End-to-end product development.',
    stack: ['AI / ML', 'Churn Prediction', 'Omnichannel', 'Product'],
    link: 'https://resonate-crm-crm.vercel.app/',
    morph: { distort: 0.42, speed: 1.4, hue: '#6E7CFF' },
  },
  {
    index: '02',
    name: 'AgroScope',
    tagline: 'Turning waste streams into opportunity.',
    meta: 'Agri-Waste Intelligence Platform · Founder & Head of Technology',
    description:
      'A platform that identifies, categorizes, and connects farm waste to the right industries — at zero cost to farmers. Turning waste streams into economic opportunity for farmers, startups, and industry alike.',
    stack: ['AI / Agritech', 'B2B Marketplace', 'Sustainability', 'Founder'],
    link: 'https://www.agro-scope.online',
    morph: { distort: 0.6, speed: 0.9, hue: '#C9A24B' },
  },
]
