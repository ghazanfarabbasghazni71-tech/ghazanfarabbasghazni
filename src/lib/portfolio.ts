// =============================================================================
// Portfolio content. Pages only display what is defined here (see AGENTS.md).
//
// Rules for this file:
//   - Only write things that are true. Do not invent roles, tools or results.
//   - Fields marked TODO(Ghazanfar) are intentionally empty: only you know the
//     answer. Pages hide empty fields, so fill them in and they appear.
// =============================================================================

import type { FileRoutesByTo } from '@/routeTree.gen';

export type SitePath = keyof FileRoutesByTo;

// ---------------------------------------------------------------- navigation
export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Literature', to: '/literature' },
  { label: 'Resume', to: '/resume' },
] as const;

// Shown in the mobile menu and the footer.
export const moreNavigation = [
  { label: 'Philosophy', to: '/philosophy' },
  { label: 'Journey', to: '/journey' },
  { label: 'Poetry', to: '/poetry' },
  { label: 'Prose', to: '/prose' },
  { label: 'Book', to: '/book' },
] as const;

// ------------------------------------------------------------------ profiles
export const profiles = {
  email: 'ghazanfarabbasm111@gmail.com',
  github: 'https://github.com/ghazanfarabbasghazni71-tech/',
  linkedin: 'https://www.linkedin.com/in/ghazanfar-abbas-ghazni-249958441/',
  journal: 'https://ghazanfarabbasghazni.blogspot.com',
} as const;

export const cvFile = {
  href: '/Ghazanfar-Abbas-CV.pdf',
  label: 'Ghazanfar-Abbas-CV.pdf',
} as const;

// ----------------------------------------------------------- career + education
export const careerObjective =
  'I want to build and run my own software house focused on web development and mobile application development, and to grow as a published Urdu poet and author. I see the two paths as one practice: careful writing and careful engineering both depend on attention to detail.';

export const education = {
  degree: 'Bachelor of Science in Software Engineering (BSSE)',
  institution: 'University of Sindh, Jamshoro, Pakistan',
  started: 'January 2024',
  current: 'Currently enrolled: 3rd year, 7th semester',
  highlights: [
    'Current coursework includes Parallel and Distributed Computing',
    'Builds personal software projects alongside the degree (see Projects)',
  ],
} as const;

// -------------------------------------------------------------------- skills
export const skills = {
  technical: ['Flutter', 'Dart', 'Android', 'PHP', 'MySQL', 'Firebase', 'HTML & CSS', 'JavaScript', 'UI/UX'],
  practice: ['Software project management', 'AI-assisted development', 'Prompting', 'Game modifications'],
  creative: ['Storytelling', 'Composing poetry', 'Writing short stories', 'Articles'],
  professionalTools: ['Athenahealth', 'Cerner', 'MS Excel', 'Google Sheets', 'MS Teams', 'MS Outlook'],
  // Be specific and honest: list only what you are actually studying or have used.
  learning: ['Parallel and Distributed Computing (University of Sindh course)'],
} as const;

export const specializations = [
  'Web development',
  'Mobile application development',
  'Multilingual interfaces (Urdu, Sindhi, English)',
  'AI-assisted development and prompting',
] as const;

export const toolsAndProcess = [
  'Version control with Git and GitHub',
  'Content kept in data files, separate from page design',
  'AI-assisted development with human review of the result',
  'Responsive and accessible layouts checked on desktop and mobile',
] as const;

export const languages = [
  { name: 'Urdu', note: 'Primary language for writing' },
  { name: 'Sindhi', note: 'Engages with Sindhi poetry and literature' },
  { name: 'English', note: 'Used for study, work and this portfolio' },
] as const;

export const softSkills = ['Storytelling', 'Writing', 'Attention to detail', 'Adaptability'] as const;

// ------------------------------------------------------------------ projects
export type ProjectStatus = 'Complete' | 'In development' | 'Concept';

export interface Project {
  slug: string;
  name: string;
  kind: string;
  status: ProjectStatus;
  summary: string;
  problem: string; // TODO(Ghazanfar): the problem it solves, in your words
  solution: string; // TODO(Ghazanfar): what you built
  role: string; // TODO(Ghazanfar): your part in it
  tech: readonly string[]; // TODO(Ghazanfar): the real stack
  tags: readonly string[];
  repoUrl: string | null; // set after you push the project to GitHub
  liveUrl: string | null;
  screenshot: string | null; // e.g. '/images/projects/lms-fet.jpg' (file in public/)
  screenshotAlt: string;
}

export const projects: readonly Project[] = [
  {
    slug: 'lms-fet',
    name: 'LMS-FET',
    kind: 'University project',
    status: 'Complete',
    summary: 'A university learning management system website with a separate public website, built as a university assignment.',
    problem: '',
    solution: '',
    role: '',
    tech: [],
    tags: ['Web', 'University assignment'],
    repoUrl: null,
    liveUrl: null,
    screenshot: null,
    screenshotAlt: '',
  },
  {
    slug: 'qr-scanner',
    name: 'QR Scanner',
    kind: 'Application',
    status: 'Complete',
    summary: 'A completed QR code scanner application.',
    problem: '',
    solution: '',
    role: '',
    tech: [],
    tags: ['Application'],
    repoUrl: null,
    liveUrl: null,
    screenshot: null,
    screenshotAlt: '',
  },
  {
    slug: 'sukhan',
    name: 'Sukhan',
    kind: 'Literary software',
    status: 'In development',
    summary: 'A literary workspace for poets and writers: poetry notes, prose, character planning, qafiya assistance, and Urdu and Sindhi writing.',
    problem: '',
    solution: '',
    role: '',
    tech: [],
    tags: ['Literary tools', 'Urdu & Sindhi'],
    repoUrl: null,
    liveUrl: null,
    screenshot: null,
    screenshotAlt: '',
  },
  {
    slug: 'bethak',
    name: 'Bethak',
    kind: 'Literary platform',
    status: 'In development',
    summary: 'A home for the literary collection of the poet Ghazanfar Abbas Ghazni.',
    problem: '',
    solution: '',
    role: '',
    tech: [],
    tags: ['Literature', 'Urdu typography'],
    repoUrl: null,
    liveUrl: null,
    screenshot: null,
    screenshotAlt: '',
  },
  {
    slug: 'afiya',
    name: 'Afiya',
    kind: 'Healthcare-related app',
    status: 'In development',
    summary: 'A healthcare-related application. It is a software project, not a medical service or a replacement for doctors.',
    problem: '',
    solution: '',
    role: '',
    tech: [],
    tags: ['Healthcare technology'],
    repoUrl: null,
    liveUrl: null,
    screenshot: null,
    screenshotAlt: '',
  },
  {
    slug: 'formcraft',
    name: 'FormCraft',
    kind: 'Application',
    status: 'In development',
    summary: 'An app for creating multilingual forms for surveys, events and professional use, with Urdu, English and Sindhi support.',
    problem: '',
    solution: '',
    role: '',
    tech: [],
    tags: ['Forms', 'Multilingual design'],
    repoUrl: null,
    liveUrl: null,
    screenshot: null,
    screenshotAlt: '',
  },
];

// Earlier ideas that were already on the site. TODO(Ghazanfar): keep, merge into
// the projects above (for example Bethak), or delete whichever is not accurate.
export const otherExplorations = [
  {
    name: 'Dynamic Poetry Website',
    status: 'Literary project',
    description: 'A database-driven home for poetry, prose, categories and audio cards, built around Ghazni’s literary work.',
    tech: 'PHP · MySQL · Urdu typography',
  },
  {
    name: 'Writer’s World',
    status: 'Platform concept',
    description: 'A shared literary platform for poetry, prose and writers across Urdu and Sindhi.',
    tech: 'Literature · Community',
  },
  {
    name: 'Medical Assistance Platform',
    status: 'Academic project',
    description: 'A Pakistan-focused academic exploration of clearer health information and access to care. Not a medical service or a replacement for doctors.',
    tech: 'Healthcare technology · Academic research',
  },
] as const;

// --------------------------------------------------------------- case study
export interface CaseStudy {
  projectSlug: string;
  title: string;
  overview: string;
  role: string;
  process: readonly string[];
  decisions: readonly string[];
  challenges: readonly string[];
  outcome: string;
}

export const caseStudy: CaseStudy = {
  projectSlug: 'lms-fet',
  title: 'LMS-FET: a university learning management system',
  overview:
    'LMS-FET is a university learning management system website with a separate public website, built as a university assignment. It is one of the two projects I have completed.',
  // TODO(Ghazanfar): fill each field below. Empty fields are hidden on the page.
  role: '', // one or two sentences: what you personally did
  process: [], // the steps you followed, in order
  decisions: [], // implementation choices and why you made them
  challenges: [], // real problems you hit and how you handled them
  outcome: '', // what was delivered, and what you learned
};

// ---------------------------------------------------------------- experience
export const experience = [
  {
    role: 'Junior Claim Consultant',
    org: 'Everest AR Management',
    field: 'Medical Billing & Revenue Cycle Management',
    period: 'September 2026 – Present',
    summary: 'Facility claim processing and accounts receivable work for healthcare billing.',
    highlights: [
      'Charge entry and charge replacement for facility claims using UB-04 workflows',
      'Behavioral Health Telehealth charge entry and related billing activities',
      'Accounts Receivable tasks and claim follow-ups',
      'Work with Athenahealth and several payer and provider portals',
      'Practical exposure to Medicare Part B claims and professional claim (CMS-1500) workflows',
    ],
  },
  {
    role: 'Medical Billing Intern',
    org: 'Everest AR Management',
    field: 'Medical Billing & Revenue Cycle Management',
    period: 'June 2026 – August 2026',
    summary: 'Practical training in medical billing and revenue cycle management.',
    highlights: [
      'Hands-on familiarity with facility claims and UB-04 workflows',
      'Learned charge entry, claim management and billing documentation',
      'Exposure to AR operations, claim follow-ups and healthcare billing terminology',
    ],
  },
] as const;

// ------------------------------------------------------------ certifications
export const certifications = [
  // TODO(Ghazanfar): add the real credential URL ("Show credential" on LinkedIn).
  { name: 'Google AI', issuer: 'Google', issued: 'July 2026', url: null as string | null },
  { name: 'Google AI Essentials', issuer: 'Google', issued: 'August 2025', url: null as string | null },
  { name: 'Google Prompting Essentials', issuer: 'Google', issued: 'August 2025', url: null as string | null },
];

// -------------------------------------------------------------- achievements
export const achievements = [
  {
    year: '2026',
    title: 'Pakistan Youth Laureate — Finalist',
    text: 'Selected as a finalist after submitting original Urdu nazms with English translations. This is finalist status, not the laureate title.',
  },
] as const;

// ------------------------------------------------------------- journey / misc
export const milestones = [
  ['2021', 'The first words', 'Began seriously writing poetry, exploring feeling, solitude and a personal voice.'],
  ['2022', 'A first complete ghazal', 'Completed a first full ghazal and continued developing an individual poetic voice.'],
  ['2023', 'Learning the discipline of verse', 'Began a deeper study of Ilm-e-Arooz, classical meter, qafiya and radeef, revisiting earlier poetry.'],
  ['2026', 'Between ink and code', 'Expanded literary, philosophical and software projects while studying software engineering.'],
  ['2026', 'Pakistan Youth Laureate — Finalist', 'Selected as a finalist after submitting original Urdu nazms with English translations, including “سبز کچھوا”.'],
] as const;

export const topics = ['Existence', 'Mortality', 'Dreams', 'Consciousness', 'Solitude', 'Free will', 'Divine longing', 'Human contradiction'];

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Ghazanfar Abbas | Ghazniؔ` },
      { name: 'description', content: description },
      { property: 'og:title', content: `${title} — Ghazanfar Abbas | Ghazniؔ` },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  };
}
