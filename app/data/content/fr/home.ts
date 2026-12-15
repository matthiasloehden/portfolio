import { APP_ROUTES } from '@/config/routes';
import { site } from '@/data/site';
import type { HomeAboutContent, HomeCapabilitiesContent, HomeHeroContent } from '@/types/content';

export const homeHero = {
  kicker: 'Matthias Löhden · Allemagne',
  title: ['Ingénieur logiciel', 'senior.'],
  accent: [false, true],
  introduction: [
    'Je m’appelle Matthias. Je suis ingénieur logiciel, avec une expérience en développement de logiciels d’entreprise, en intégration de systèmes et en DevOps.',
    'Mon travail couvre les applications web, les logiciels de bureau et l’intégration matérielle, de la conception initiale à l’exploitation sur le long terme.',
  ],
  actions: [
    { label: 'Démarrer une conversation', href: `mailto:${site.email}` },
    { label: "Voir l'expérience", symbol: '↓', to: { ...APP_ROUTES.home, hash: '#about' }, variant: 'text' },
  ],
  profile: {
    filename: 'profile.ts',
    name: 'Matthias',
    role: 'ingénieur logiciel senior',
    focus: ['architecture logicielle', 'intégration de systèmes', 'qualité logicielle'],
    status: 'Systèmes opérationnels',
    location: 'DE / CET',
  },
  highlights: [
    { number: '01', title: '6 ans', description: 'Développement logiciel professionnel' },
    { number: '02', title: 'Cycle de vie logiciel complet', description: 'Des besoins à l’exploitation' },
    { number: '03', title: 'B.Sc. en informatique', description: 'Études en cours à l’IU' },
  ],
} satisfies HomeHeroContent;

export const homeAbout = {
  number: '01',
  label: 'À propos',
  title: [['Une expérience ', 'concrète,'], 'appuyée par', ['de solides ', 'fondamentaux.']],
  accent: [false, false, false],
  paragraphs: [
    'J’ai passé six ans chez TopRed Media. J’y ai terminé mon apprentissage en développement d’applications en 2022, puis travaillé comme développeur full-stack jusqu’en 2025.',
    'Mes responsabilités couvraient tout le cycle de développement logiciel, de l’analyse des besoins et de la conception technique à l’implémentation, aux tests et à l’exploitation en production.',
    'Depuis 2022, je prépare un Bachelor of Science en informatique à l’IU.',
  ],
  principles: ['Modularité', 'Fiabilité', 'Testabilité', 'Maintenabilité'],
} satisfies HomeAboutContent;

export const homeCapabilities = {
  number: '02',
  label: 'Capacités',
  title: ['Expérience,', 'dans le contexte.'],
  accent: [false, true],
  introduction:
    "Technologies regroupées selon l'endroit où je les ai utilisées : en production, dans le cadre de travaux académiques et dans des projets que je poursuis de manière indépendante.",
  items: [
    {
      number: '01',
      layer: 'Expérience en production',
      title: 'Professionnel',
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
      layer: 'Cours',
      title: 'Académique',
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
      layer: 'Pratique indépendante',
      title: 'Personnel',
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
  title: 'Matthias Löhden | Ingénieur logiciel senior',
  description:
    'Ingénieur logiciel senior avec une expérience en applications d’entreprise, architecture logicielle, intégration de systèmes, DevOps et exploitation en production.',
};
