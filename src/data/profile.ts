/**
 * profile.ts — single source of truth for identity + contact.
 * Edit these values to update them everywhere on the site.
 *
 * ⚠️ TWO THINGS TO CONFIRM BEFORE PUBLISHING:
 *   1. email — confirm the exact address (the source was partially cut off).
 *   2. phone — replace the placeholder with the real number, or set to null to hide.
 */

export const profile = {
  name: 'Thoshith A',
  // Headline emphasises the founder role per request.
  role: 'Founder & Head of Technology',
  company: 'AgroScope Global',
  eyebrow: 'PRODUCT ENGINEER · BUILDER · FOUNDER',

  // The one-line positioning statement used in the hero.
  positioning:
    'I turn raw systems into refined value from agriculture waste to revenue, from payments to product.',

  // Short experience tag used in the hero sub-line and about section.
  experienceTag: 'Experience across HealthEdge · PayU · AWS',

  location: 'India · Chittoor · Chennai · Bengaluru',
  locationShort: 'Based in India',

  // --- Contact (editable) ---
  email: 'athoshith1@gmail.com', // confirmed
  phone: '+91 7799802646', // confirmed

  linkedin: 'https://www.linkedin.com/in/thoshith-a-31923128b/', // confirmed

  // --- Headshot ---
  // Photo lives at public/thoshith-a.jpg (name-bearing filename = image-SEO
  // signal; also referenced by index.html og:image + JSON-LD + preload).
  // Until it exists, an elegant "TA" monogram is shown instead.
  headshot: '/thoshith-a.jpg',
  initials: 'TA',
} as const

export type Profile = typeof profile
