import { APP_ROUTES } from '@/config/routes';
import { site } from '@/data/site';
import type { HomeAboutContent, HomeCapabilitiesContent, HomeHeroContent } from '@/types/content';

export const homeHero = {
  kicker: 'Matthias Löhden · Germany',
  title: ['Senior Software', 'Engineer.'],
  accent: [false, true],
  introduction: [
    "I'm Matthias, a software engineer with a background in enterprise software development, system integration and DevOps.",
    'My work spans web applications, desktop software and hardware integration, from initial design through long-term operation.',
  ],
  actions: [
    { label: 'Start a conversation', href: `mailto:${site.email}` },
    { label: 'View experience', symbol: '↓', to: { ...APP_ROUTES.home, hash: '#about' }, variant: 'text' },
  ],
  profile: {
    filename: 'profile.ts',
    name: 'Matthias',
    role: 'senior software engineer',
    focus: ['software architecture', 'system integration', 'software quality'],
    status: 'Systems operational',
    location: 'DE / CET',
  },
  highlights: [
    {
      number: '01',
      title: '6 years',
      description: 'Professional software development',
    },
    {
      number: '02',
      title: 'Full software lifecycle',
      description: 'From requirements to operations',
    },
    {
      number: '03',
      title: 'B.Sc. Computer Science',
      description: 'Currently studying at IU',
    },
  ],
} satisfies HomeHeroContent;

export const homeAbout = {
  number: '01',
  label: 'About',
  title: [['Practical ', 'experience,'], 'backed by', ['strong ', 'fundamentals.']],
  accent: [false, false, false],
  paragraphs: [
    'I spent six years at TopRed Media, completing my apprenticeship in application development in 2022 and continuing as a full-stack developer until 2025.',
    'My responsibilities covered the full software development lifecycle, from requirements analysis and technical design to implementation, testing and production operations.',
    'Since 2022, I have been pursuing a B.Sc. in Computer Science at IU.',
  ],
  principles: ['Modularity', 'Reliability', 'Testability', 'Maintainability'],
} satisfies HomeAboutContent;

export const homeCapabilities = {
  number: '02',
  label: 'Capabilities',
  title: ['Experience,', 'in context.'],
  accent: [false, true],
  introduction:
    'Technologies grouped by where I have used them: in production, through academic work and in projects I pursue independently.',
  items: [
    {
      number: '01',
      layer: 'Production experience',
      title: 'Professional',
      to: APP_ROUTES.work,
      skills: [
        'PHP',
        'Laravel',
        'JavaScript',
        'Vue',
        'Inertia.js',
        'Tailwind CSS',
        'MySQL',
        'Redis',
        'Meilisearch',
        'Python',
      ],
    },
    {
      number: '02',
      layer: 'Coursework',
      title: 'Academic',
      to: APP_ROUTES.academic,
      skills: [
        'Java',
        'Python',
        'TypeScript',
        'R',
        'Prolog',
        'Apache Kafka',
        'Apache Flink',
        'ClickHouse',
        'Grafana',
        'FIDO2',
      ],
    },
    {
      number: '03',
      layer: 'Independent practice',
      title: 'Personal',
      to: APP_ROUTES.personal,
      skills: [
        'Open Source',
        'TypeScript',
        'Nuxt',
        'Docker',
        'C#',
        'Unity',
        'C',
        'Assembly',
        'Local LLMs',
        'Codex',
        'Claude',
        'Gemini',
      ],
    },
  ],
} satisfies HomeCapabilitiesContent;

export const homeMeta = {
  title: 'Matthias Löhden | Senior Software Engineer',
  description:
    'Senior Software Engineer with experience in enterprise applications, software architecture, system integration, DevOps and production operations.',
};
