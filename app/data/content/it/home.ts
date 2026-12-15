import { APP_ROUTES } from '@/config/routes';
import { site } from '@/data/site';
import type { HomeAboutContent, HomeCapabilitiesContent, HomeHeroContent } from '@/types/content';

export const homeHero = {
  kicker: 'Matthias Löhden · Germania',
  title: ['Ingegnere del software', 'senior.'],
  accent: [false, true],
  introduction: [
    'Sono Matthias, ingegnere del software con esperienza nello sviluppo di software aziendale, nell’integrazione di sistemi e in DevOps.',
    'Il mio lavoro comprende applicazioni web, software desktop e integrazione hardware, dalla progettazione iniziale alla gestione operativa nel lungo periodo.',
  ],
  actions: [
    { label: 'Inizia una conversazione', href: `mailto:${site.email}` },
    { label: "Visualizza l'esperienza", symbol: '↓', to: { ...APP_ROUTES.home, hash: '#about' }, variant: 'text' },
  ],
  profile: {
    filename: 'profile.ts',
    name: 'Matthias',
    role: 'ingegnere del software senior',
    focus: ['architettura software', 'integrazione di sistemi', 'qualità del software'],
    status: 'Sistemi in funzione',
    location: 'DE/CET',
  },
  highlights: [
    { number: '01', title: '6 anni', description: 'Sviluppo software professionale' },
    { number: '02', title: 'Intero ciclo di vita del software', description: 'Dai requisiti alla gestione operativa' },
    { number: '03', title: 'B.Sc. in Informatica', description: 'Studi in corso presso IU' },
  ],
} satisfies HomeHeroContent;

export const homeAbout = {
  number: '01',
  label: 'Di',
  title: [['Esperienza ', 'pratica,'], 'fondata su', ['solide ', 'competenze.']],
  accent: [false, false, false],
  paragraphs: [
    'Ho lavorato per sei anni presso TopRed Media, dove ho completato il mio apprendistato nello sviluppo di applicazioni nel 2022 e ho poi proseguito come sviluppatore full-stack fino al 2025.',
    'Le mie responsabilità coprivano l’intero ciclo di sviluppo del software, dall’analisi dei requisiti e dalla progettazione tecnica all’implementazione, ai test e alla gestione in produzione.',
    'Dal 2022 studio Informatica presso IU per conseguire un Bachelor of Science.',
  ],
  principles: ['Modularità', 'Affidabilità', 'Testabilità', 'Manutenibilità'],
} satisfies HomeAboutContent;

export const homeCapabilities = {
  number: '02',
  label: 'Capacità',
  title: ['Esperienza,', 'nel contesto.'],
  accent: [false, true],
  introduction:
    'Tecnologie raggruppate in base a dove le ho utilizzate: nella produzione, attraverso il lavoro accademico e nei progetti che perseguo in modo indipendente.',
  items: [
    {
      number: '01',
      layer: 'Esperienza di produzione',
      title: 'Professionale',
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
      layer: 'Corsi',
      title: 'Accademico',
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
      layer: 'Pratica indipendente',
      title: 'Personale',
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
  title: 'Matthias Löhden | Ingegnere del software senior',
  description:
    'Ingegnere del software senior con esperienza in applicazioni aziendali, architettura software, integrazione di sistemi, DevOps e gestione in produzione.',
};
