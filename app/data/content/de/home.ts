import { APP_ROUTES } from '@/config/routes';
import { site } from '@/data/site';
import type { HomeAboutContent, HomeCapabilitiesContent, HomeHeroContent } from '@/types/content';

export const homeHero = {
  kicker: 'Matthias Löhden · Deutschland',
  title: ['Senior', 'Softwareentwickler.'],
  accent: [false, true],
  introduction: [
    'Ich bin Matthias, Softwareentwickler mit Erfahrung in der Entwicklung von Unternehmenssoftware, Systemintegration und DevOps.',
    'Ich entwickle Webanwendungen, Desktopsoftware und Hardwareanbindungen – vom ersten Entwurf bis zum langfristigen Betrieb.',
  ],
  actions: [
    { label: 'Kontakt aufnehmen', href: `mailto:${site.email}` },
    { label: 'Erfahrung ansehen', symbol: '↓', to: { ...APP_ROUTES.home, hash: '#about' }, variant: 'text' },
  ],
  profile: {
    filename: 'profil.ts',
    name: 'Matthias',
    role: 'Senior Softwareentwickler',
    focus: ['Softwarearchitektur', 'Systemintegration', 'Softwarequalität'],
    status: 'Systeme betriebsbereit',
    location: 'DE / MEZ',
  },
  highlights: [
    { number: '01', title: '6 Jahre', description: 'Professionelle Softwareentwicklung' },
    { number: '02', title: 'Gesamter Softwarelebenszyklus', description: 'Von den Anforderungen bis zum Betrieb' },
    { number: '03', title: 'B.Sc. Informatik', description: 'Derzeit im Studium an der IU' },
  ],
} satisfies HomeHeroContent;

export const homeAbout = {
  number: '01',
  label: 'Über mich',
  title: [['Praktische ', 'Erfahrung,'], 'gestützt durch', ['starke ', 'Grundlagen.']],
  accent: [false, false, false],
  paragraphs: [
    'Ich war sechs Jahre bei TopRed Media tätig. Dort schloss ich 2022 meine Ausbildung zum Fachinformatiker für Anwendungsentwicklung ab und arbeitete anschließend bis 2025 als Full-Stack-Entwickler.',
    'Meine Aufgaben umfassten den gesamten Softwareentwicklungsprozess: von der Anforderungsanalyse und technischen Konzeption über Implementierung und Tests bis zum produktiven Betrieb.',
    'Seit 2022 studiere ich Informatik an der IU mit dem Ziel Bachelor of Science.',
  ],
  principles: ['Modularität', 'Zuverlässigkeit', 'Testbarkeit', 'Wartbarkeit'],
} satisfies HomeAboutContent;

export const homeCapabilities = {
  number: '02',
  label: 'Kompetenzen',
  title: ['Erfahrung,', 'im Kontext.'],
  accent: [false, true],
  introduction:
    'Technologien, geordnet nach ihrem Einsatz: in der Produktion, im Studium und in Projekten, die ich selbstständig verfolge.',
  items: [
    {
      number: '01',
      layer: 'Produktionserfahrung',
      title: 'Beruflich',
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
      layer: 'Studieninhalte',
      title: 'Akademisch',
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
      layer: 'Eigenständige Praxis',
      title: 'Persönlich',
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
        'Lokale LLMs',
        'Codex',
        'Claude',
        'Gemini',
      ],
    },
  ],
} satisfies HomeCapabilitiesContent;

export const homeMeta = {
  title: 'Matthias Löhden | Senior Softwareentwickler',
  description:
    'Senior Softwareentwickler mit Erfahrung in Unternehmensanwendungen, Softwarearchitektur, Systemintegration, DevOps und produktivem Betrieb.',
};
