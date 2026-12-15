import { APP_ROUTES } from '@/config/routes';
import { site } from '@/data/site';
import type { HomeAboutContent, HomeCapabilitiesContent, HomeHeroContent } from '@/types/content';

export const homeHero = {
  kicker: 'Matthias Löhden · Niemcy',
  title: ['Starszy inżynier', 'oprogramowania.'],
  accent: [false, true],
  introduction: [
    'Mam na imię Matthias. Jestem inżynierem oprogramowania z doświadczeniem w tworzeniu oprogramowania dla przedsiębiorstw, integracji systemów i DevOps.',
    'Zajmuję się aplikacjami internetowymi, oprogramowaniem desktopowym i integracją sprzętu — od wstępnego projektu po wieloletnie utrzymanie.',
  ],
  actions: [
    { label: 'Rozpocznij rozmowę', href: `mailto:${site.email}` },
    { label: 'Zobacz doświadczenie', symbol: '↓', to: { ...APP_ROUTES.home, hash: '#about' }, variant: 'text' },
  ],
  profile: {
    filename: 'profile.ts',
    name: 'Matthias',
    role: 'starszy inżynier oprogramowania',
    focus: ['architektura oprogramowania', 'integracja systemów', 'jakość oprogramowania'],
    status: 'Systemy działają',
    location: 'DE/CET',
  },
  highlights: [
    { number: '01', title: '6 lat', description: 'Zawodowego tworzenia oprogramowania' },
    { number: '02', title: 'Pełny cykl życia oprogramowania', description: 'Od wymagań po eksploatację' },
    { number: '03', title: 'B.Sc. z informatyki', description: 'Studia w toku na IU' },
  ],
} satisfies HomeHeroContent;

export const homeAbout = {
  number: '01',
  label: 'O mnie',
  title: [['Praktyczne ', 'doświadczenie,'], 'oparte na', ['solidnych ', 'podstawach.']],
  accent: [false, false, false],
  paragraphs: [
    'Spędziłem sześć lat w TopRed Media. W 2022 roku ukończyłem tam kształcenie zawodowe w zakresie tworzenia aplikacji, a następnie pracowałem jako programista full-stack do 2025 roku.',
    'Moje obowiązki obejmowały cały cykl tworzenia oprogramowania: od analizy wymagań i projektu technicznego po implementację, testy i utrzymanie w środowisku produkcyjnym.',
    'Od 2022 roku studiuję informatykę na IU, dążąc do uzyskania stopnia Bachelor of Science.',
  ],
  principles: ['Modułowość', 'Niezawodność', 'Testowalność', 'Łatwość utrzymania'],
} satisfies HomeAboutContent;

export const homeCapabilities = {
  number: '02',
  label: 'Możliwości',
  title: ['Doświadczenie,', 'w kontekście.'],
  accent: [false, true],
  introduction:
    'Technologie pogrupowane według miejsca ich wykorzystania: w produkcji, w pracy akademickiej oraz w projektach, które realizuję samodzielnie.',
  items: [
    {
      number: '01',
      layer: 'Doświadczenie produkcyjne',
      title: 'Profesjonalny',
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
      layer: 'Zajęcia',
      title: 'Akademicki',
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
      layer: 'Niezależna praktyka',
      title: 'Osobisty',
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
  title: 'Matthias Löhden | Starszy inżynier oprogramowania',
  description:
    'Starszy inżynier oprogramowania z doświadczeniem w aplikacjach biznesowych, architekturze oprogramowania, integracji systemów, DevOps i utrzymaniu systemów produkcyjnych.',
};
