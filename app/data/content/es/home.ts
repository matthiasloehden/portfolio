import { APP_ROUTES } from '@/config/routes';
import { site } from '@/data/site';
import type { HomeAboutContent, HomeCapabilitiesContent, HomeHeroContent } from '@/types/content';

export const homeHero = {
  kicker: 'Matthias Löhden · Alemania',
  title: ['Ingeniero de software', 'sénior.'],
  accent: [false, true],
  introduction: [
    'Soy Matthias, ingeniero de software con experiencia en desarrollo de software empresarial, integración de sistemas y DevOps.',
    'Mi trabajo abarca aplicaciones web, software de escritorio e integración de hardware, desde el diseño inicial hasta la operación a largo plazo.',
  ],
  actions: [
    { label: 'Iniciar una conversación', href: `mailto:${site.email}` },
    { label: 'Ver experiencia', symbol: '↓', to: { ...APP_ROUTES.home, hash: '#about' }, variant: 'text' },
  ],
  profile: {
    filename: 'profile.ts',
    name: 'Matthias',
    role: 'ingeniero de software sénior',
    focus: ['arquitectura de software', 'integración de sistemas', 'calidad del software'],
    status: 'Sistemas en funcionamiento',
    location: 'DE/CET',
  },
  highlights: [
    { number: '01', title: '6 años', description: 'Desarrollo profesional de software' },
    {
      number: '02',
      title: 'Ciclo de vida completo del software',
      description: 'Desde los requisitos hasta la operación',
    },
    { number: '03', title: 'B.Sc. en Informática', description: 'Actualmente cursando estudios en IU' },
  ],
} satisfies HomeHeroContent;

export const homeAbout = {
  number: '01',
  label: 'Acerca de',
  title: [['Experiencia ', 'práctica,'], 'respaldada por', ['fundamentos ', 'sólidos.']],
  accent: [false, false, false],
  paragraphs: [
    'Trabajé seis años en TopRed Media. Allí completé mi formación profesional en desarrollo de aplicaciones en 2022 y continué como desarrollador full-stack hasta 2025.',
    'Mis responsabilidades abarcaban todo el ciclo de desarrollo de software, desde el análisis de requisitos y el diseño técnico hasta la implementación, las pruebas y la operación en producción.',
    'Desde 2022 curso un Bachelor of Science en Informática en IU.',
  ],
  principles: ['Modularidad', 'Fiabilidad', 'Facilidad de prueba', 'Mantenibilidad'],
} satisfies HomeAboutContent;

export const homeCapabilities = {
  number: '02',
  label: 'Capacidades',
  title: ['Experiencia,', 'en contexto.'],
  accent: [false, true],
  introduction:
    'Tecnologías agrupadas según dónde las he utilizado: en producción, a través del trabajo académico y en proyectos que realizo de forma independiente.',
  items: [
    {
      number: '01',
      layer: 'experiencia de producción',
      title: 'Profesional',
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
      layer: 'Trabajo de curso',
      title: 'Académico',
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
      layer: 'Práctica independiente',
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
  title: 'Matthias Löhden | Ingeniero de software sénior',
  description:
    'Ingeniero de software sénior con experiencia en aplicaciones empresariales, arquitectura de software, integración de sistemas, DevOps y operación en producción.',
};
