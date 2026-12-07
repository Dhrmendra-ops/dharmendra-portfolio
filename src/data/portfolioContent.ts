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
} as const;
