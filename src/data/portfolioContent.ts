export type ProjectStatus = 'Shipped' | 'In Progress' | 'Concept';
export type ProjectVisual = 'ice' | 'madhusala' | 'sarkar';
export type ProjectArtwork =
  | { type: 'poster'; eyebrow: string; headline: [string, string, string]; footer: string }
  | { type: 'website'; domain: string; brand: string; navigation: string[]; eyebrow: string; headline: [string, string]; button: string; footer: string }
  | { type: 'perfume'; brand: string; descriptor: string; mark: string; label: string; footer: string };

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  year: string;
  status: ProjectStatus;
  visual: ProjectVisual;
  artwork: ProjectArtwork;
  imageAlt: string;
  tagline: string;
  summary: string;
  role: string;
  tools: string[];
  timeline: string;
  problem: string;
  process: string[];
  finalDesign: string;
  outcome: string;
  services: string[];
}

export const PORTFOLIO_CONTENT = {
  name: 'Dharmendra',
  role: 'Independent UI/UX & visual designer',
  email: 'dharmendraparaste80@gmail.com',
  portrait: '/assets/dharmendra.jpg',
  resume: '/assets/Dharmendra-CV-2026.pdf',
  location: {
    from: 'India',
    to: 'Anywhere',
    timezone: 'Asia/Kolkata',
    timezoneLabel: 'IST · UTC+05:30',
  },
  rotatingWords: ['clean', 'bold', 'user-first'],
  introduction:
    'I shape thoughtful digital experiences and visual identities that make good ideas easier to understand, use, and remember.',
  about:
    'Curious by nature, detail-oriented by design. I partner with people who want to make useful, distinctive things.',
  tools: [
    { name: 'Figma', mark: 'Fi', color: '#7c5cff' },
    { name: 'Photoshop', mark: 'Ps', color: '#1473e6' },
    { name: 'Illustrator', mark: 'Ai', color: '#e88918' },
    { name: 'After Effects', mark: 'Ae', color: '#8a6cff' },
    { name: 'Framer', mark: 'Fr', color: '#171717' },
    { name: 'Procreate', mark: 'Pr', color: '#e56a78' },
  ],
  aiTools: [
    { name: 'Claude', mark: 'Cl', detail: 'AI assistant', color: '#cc785c' },
    { name: 'Antigravity', mark: 'Ag', detail: 'AI-powered development', color: '#6374f2' },
    { name: 'n8n', mark: 'n8n', detail: 'Workflow automation', color: '#ea4b71' },
  ],
  services: ['Product design', 'Brand identity', 'Art direction', 'Prototyping'],
  socialLinks: [
    { label: 'Instagram', href: 'https://www.instagram.com/dhrmendrparaste.in?dmpr=MjI2NWgyMHdnbXlm' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Behance', href: 'https://behance.net' },
  ],
  projects: [
    {
      id: 'ice-on-fire',
      title: 'Ice on Fire',
      category: 'Restaurant website & campaign',
      year: '2026',
      status: 'Concept',
      visual: 'ice',
      artwork: {
        type: 'poster',
        eyebrow: 'SCOOPS / SIZZLE / SOCIAL',
        headline: ['ICE', 'ON', 'FIRE'],
        footer: 'A LITTLE HEAT. A LOT OF CHILL.',
      },
      imageAlt: 'Ice on Fire restaurant campaign artwork featuring paneer tikka and the Paneer Lover label.',
      tagline: 'Smoky bites. Heavenly delights.',
      summary: 'A bold restaurant experience pairing live-fire food, checkerboard craft, campaign artwork, and a dark editorial website.',
      role: 'Digital experience & visual design',
      tools: ['Figma', 'React', 'Vite', 'Photoshop'],
      timeline: 'Concept & experience design',
      problem:
        'Bring the restaurant’s expressive posters and flame-grilled menu into a responsive digital experience without losing its distinctive red, black, and cream identity.',
      process: [
        'Organized the campaign posters, lifestyle photography, packaging, and menus into a reusable asset system with responsive WebP sources and descriptive alt text.',
        'Built an editorial restaurant experience with a hero film, signature menu, two-slide menu viewer, and interactive craft display.',
        'Added a campaign wall with keyboard-accessible lightbox controls, philosophy collage, and reservation-focused sections.',
      ],
      finalDesign:
        'A dark, responsive restaurant site uses flame red, cream, and checkerboard details to showcase the menu, campaign art, packaging, and dining atmosphere.',
      outcome:
        'A single restaurant experience brings the supplied campaign assets together with accessible galleries, menu browsing, video, and responsive layouts.',
      services: ['Digital experience', 'Campaign integration', 'Responsive design', 'Interaction design'],
    },
    {
      id: 'madhusala',
      title: 'Madhusala',
      category: 'Website & identity',
      year: '2026',
      status: 'Shipped',
      visual: 'madhusala',
      artwork: {
        type: 'website',
        domain: 'madhusala.in',
        brand: 'MADHUSALA',
        navigation: ['STORY', 'MENU', 'VISIT'],
        eyebrow: 'A PLACE TO SLOW DOWN',
        headline: ['Rooted in', 'good company.'],
        button: 'GATHER AROUND →',
        footer: 'A GOOD EVENING STARTS HERE',
      },
      imageAlt: 'Madhusala responsive website mockup with warm editorial typography.',
      tagline: 'A warmer welcome to the web.',
      summary: 'A one-page website and logo refresh designed to make the brand feel clear and considered.',
      role: 'UI/UX designer & visual designer',
      tools: ['Figma', 'Photoshop', 'Framer'],
      timeline: '3 weeks',
      problem:
        'Give Madhusala a more confident digital presence while making its offer easy to explore on a single page.',
      process: [
        'Revisited the logo and visual direction to create a cleaner, more ownable brand expression.',
        'Mapped a focused one-page journey from first impression to key information and contact.',
        'Designed responsive layouts with clear hierarchy, warm color, and practical calls to action.',
      ],
      finalDesign:
        'The refreshed identity and responsive landing page work together as one welcoming, easy-to-navigate experience.',
      outcome:
        'A refreshed logo and responsive one-page website that brings the brand story and key information together.',
      services: ['Logo refresh', 'UX direction', 'Responsive web design', 'Prototype'],
    },
    {
      id: 'sarkar-regal',
      title: 'Sarkar Regal',
      category: 'AI perfume commercial',
      year: '2026',
      status: 'In Progress',
      visual: 'sarkar',
      artwork: {
        type: 'perfume',
        brand: 'SARKAR REGAL',
        descriptor: 'PARFUM',
        mark: 'S',
        label: 'REGAL',
        footer: 'AN AI-ASSISTED FILM STUDY',
      },
      imageAlt: 'Sarkar Regal fragrance campaign mockup with a sculptural amber perfume bottle.',
      tagline: 'A fragrance with a presence.',
      summary: 'An AI-assisted perfume commercial exploring cinematic light, texture, and atmosphere.',
      role: 'Creative direction & visual design',
      tools: ['After Effects', 'Photoshop', 'AI image tools'],
      timeline: 'In progress',
      problem:
        'Build a premium-feeling fragrance story that communicates character and mood in a short commercial format.',
      process: [
        'Developed a visual direction around deep shadow, amber highlights, and sculptural product details.',
        'Story-boarded a concise sequence that moves from atmosphere to bottle and brand.',
        'Refined AI-assisted imagery with art direction, compositing, and motion tests.',
      ],
      finalDesign:
        'The film direction uses restrained movement and warm, directional light to give the bottle a distinctive on-screen presence.',
      outcome:
        'A developing commercial concept and art direction system for a cinematic fragrance launch.',
      services: ['Creative direction', 'AI-assisted imagery', 'Compositing', 'Motion design'],
    },
  ] satisfies PortfolioProject[],
} as const;
