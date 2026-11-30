export interface CaseFileProject {
  id: string;
  caseNumber: string;
  title: string;
  category: string;
  year: string;
  stamp: 'CONFIDENTIAL' | 'SOLVED';
  evidenceTag: string;
  summary: string;
  deliverables: string[];
  coverImage: string;
  charge: string;
}

export interface EvidenceSkill {
  id: string;
  name: string;
  tag: string;
  note: string;
  xPercent: number;
  yPercent: number;
  rotate: number;
  pinColor: string;
}

export interface ProcessStep {
  step: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
}

export const CASE_FILES: CaseFileProject[] = [
  {
    id: 'crime-and-type',
    caseNumber: 'CASE #001',
    title: 'Crime & Type Monograph',
    category: 'Editorial & Typography',
    year: '2026',
    stamp: 'CONFIDENTIAL',
    evidenceTag: 'EXHIBIT A-01',
    charge: 'Illegally sharp serif contrast in public print.',
    summary:
      'A 140-page visual crime dossier dissecting brutalist grid systems, fat-face display serifs, and red-on-black ink density.',
    deliverables: ['Art Direction', 'Editorial Grid', 'Custom Display Type'],
    coverImage: '/assets/case-01.png',
  },
  {
    id: 'nazar-studio',
    caseNumber: 'CASE #002',
    title: 'Nazar Visual Identity',
    category: 'Branding & Packaging',
    year: '2025',
    stamp: 'SOLVED',
    evidenceTag: 'EXHIBIT B-04',
    charge: 'Unlicensed levels of cultural wit on shelf.',
    summary:
      'Identity system inspired by roadside nazar charms—lemons, bold red tags, and kinetic packaging that wards off dull branding.',
    deliverables: ['Brand Identity', 'Tag & Charm System', 'Packaging'],
    coverImage: '/assets/case-02.png',
  },
  {
    id: 'precinct-ui',
    caseNumber: 'CASE #003',
    title: 'Precinct OS Interface',
    category: 'UI/UX Design',
    year: '2025',
    stamp: 'CONFIDENTIAL',
    evidenceTag: 'EXHIBIT C-09',
    charge: 'Suspect clarity in complex dashboard workflows.',
    summary:
      'High-contrast dispatch & evidence-tracking web application built around tactile tabs, rapid keyboard triage, and zero clutter.',
    deliverables: ['Design System', 'Interactive Prototype', 'Iconography'],
    coverImage: '/assets/case-03.png',
  },
  {
    id: 'alibi-brew',
    caseNumber: 'CASE #004',
    title: 'Alibi Cold Brew Co.',
    category: 'Packaging & Illustration',
    year: '2025',
    stamp: 'SOLVED',
    evidenceTag: 'EXHIBIT D-12',
    charge: 'Aiding and abetting 3 AM creative sprints.',
    summary:
      'Can series, mugshot-inspired bottle labels, and bold stencil typography for an independent late-night craft coffee roaster.',
    deliverables: ['Can Packaging', 'Illustration', 'Merchandise'],
    coverImage: '/assets/case-04.png',
  },
  {
    id: 'mugshot-zine',
    caseNumber: 'CASE #005',
    title: 'Mugshot Illustration Zine',
    category: 'Poster & Illustration',
    year: '2024',
    stamp: 'SOLVED',
    evidenceTag: 'EXHIBIT E-17',
    charge: 'Serial storytelling through halftone portraits.',
    summary:
      'Risograph-printed zine profiling fictional creative outlaws with textured brushes, height-chart backdrops, and dry humor.',
    deliverables: ['Illustration', 'Risograph Print', 'Poster Series'],
    coverImage: '/assets/case-05.png',
  },
  {
    id: 'verdict-fest',
    caseNumber: 'CASE #006',
    title: 'Verdict Design Festival',
    category: 'Campaign & Motion Key Art',
    year: '2024',
    stamp: 'CONFIDENTIAL',
    evidenceTag: 'EXHIBIT F-23',
    charge: 'Hijacking city billboards with red tape.',
    summary:
      'Full visual campaign, outdoor hoardings, stage graphics, and VIP pass badges styled as official court summons.',
    deliverables: ['Campaign Identity', 'Key Visuals', 'Stage Graphics'],
    coverImage: '/assets/case-06.png',
  },
];

export const EVIDENCE_SKILLS: EvidenceSkill[] = [
  {
    id: 'photoshop',
    name: 'Photoshop',
    tag: 'EVIDENCE #01',
    note: 'Photo manipulation, lighting composites, halftone & tactile grain.',
    xPercent: 16,
    yPercent: 22,
    rotate: -4,
    pinColor: '#A81010',
  },
  {
    id: 'illustrator',
    name: 'Illustrator',
    tag: 'EVIDENCE #02',
    note: 'Precision vector marks, custom lettering, badges & icon systems.',
    xPercent: 50,
    yPercent: 16,
    rotate: 3,
    pinColor: '#D92626',
  },
  {
    id: 'figma',
    name: 'Figma',
    tag: 'EVIDENCE #03',
    note: 'Component libraries, editorial web layouts & interactive prototypes.',
    xPercent: 82,
    yPercent: 26,
    rotate: -2.5,
    pinColor: '#A81010',
  },
  {
    id: 'branding',
    name: 'Branding',
    tag: 'EVIDENCE #04',
    note: 'Distinctive visual voices, story-first identities & art direction.',
    xPercent: 24,
    yPercent: 72,
    rotate: 3.5,
    pinColor: '#E11D48',
  },
  {
    id: 'ui-ux',
    name: 'UI/UX',
    tag: 'EVIDENCE #05',
    note: 'Scroll-driven narratives, crisp hierarchy & frictionless flows.',
    xPercent: 56,
    yPercent: 68,
    rotate: -3,
    pinColor: '#A81010',
  },
  {
    id: 'poster-design',
    name: 'Poster Design',
    tag: 'EVIDENCE #06',
    note: 'High-impact typography, bold scale contrasts & print craft.',
    xPercent: 84,
    yPercent: 74,
    rotate: 2.5,
    pinColor: '#DC2626',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    code: 'ARREST / INTAKE',
    title: 'Brief',
    subtitle: 'Reading you your creative rights',
    description:
      'We open the dossier: goals, audience, constraints, and the core visual crime your brand wants to commit—memorably.',
  },
  {
    step: '02',
    code: 'INTERROGATION',
    title: 'Research',
    subtitle: 'Gathering fingerprints & alibis',
    description:
      'Moodboards, cultural references, competitive audits, and typographic experiments until every angle is backed by evidence.',
  },
  {
    step: '03',
    code: 'RECONSTRUCTION',
    title: 'Design',
    subtitle: 'Building the visual exhibit',
    description:
      'Concepting bold directions, refining composition, illustration, hierarchy, and motion with surgical attention to detail.',
  },
  {
    step: '04',
    code: 'THE VERDICT',
    title: 'Final delivery',
    subtitle: 'Case closed, print & launch ready',
    description:
      'Production-ready files, brand guidelines, source assets, and handoff specs—delivered cleanly with zero loose ends.',
  },
];

export const CONTACT_LINKS = [
  {
    label: 'Email',
    handle: 'dharmendraparaste80@gmail.com',
    href: 'mailto:dharmendraparaste80@gmail.com',
  },
  {
    label: 'Instagram',
    handle: '@dharmendra.station',
    href: 'https://www.instagram.com/dhrmendrparaste.in?dmpr=MjI2NWgyMHdnbXlm',
  },
  {
    label: 'Behance',
    handle: 'behance.net/dharmendra',
    href: 'https://behance.net',
  },
  {
    label: 'LinkedIn',
    handle: 'in/dharmendra-design',
    href: 'https://linkedin.com',
  },
];
