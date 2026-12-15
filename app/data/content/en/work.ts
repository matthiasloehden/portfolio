import { APP_ROUTES } from '@/config/routes';
import { createCaseStudyListItems } from '@/data/caseStudies';
import { site } from '@/data/site';
import type {
  WorkCaseStudyContent,
  WorkClientPanelContent,
  WorkClosingContent,
  WorkContextContent,
  WorkHeroContent,
  WorkLearningPanelContent,
  WorkOverviewContent,
  WorkRetailPanelContent,
  WorkSignagePanelContent,
} from '@/types/content';

export const learningCase: WorkCaseStudyContent = {
  id: 'learning-platform',
  number: '01',
  listTitle: 'Learning platform',
  listCategory: 'Content & authorization',
  category: 'Enterprise client',
  type: 'Learning & content',
  title: ['Enterprise', ['learning', ' platform']],
  accent: [false, true],
  summary:
    'Enterprise learning platform with an extensible block-based CMS, interactive learning features and fine-grained access control.',
  paragraphs: [
    'The platform combined events, videos, podcasts and articles with interactive quizzes, certificates and badges.',
    'I developed and maintained the platform’s frontend and backend over several years. My work included building custom content blocks for the CMS and implementing permissions that controlled access to individual sections and content items.',
  ],
  facts: [
    {
      label: 'Content model',
      value: 'Extensible block-based CMS',
    },
    {
      label: 'Learning',
      value: 'Quizzes, certificates, badges',
    },
    {
      label: 'Authorization',
      value: 'Fine-grained access control',
    },
  ],
};

export const retailCase: WorkCaseStudyContent = {
  id: 'retail-operations',
  number: '02',
  listTitle: 'Retail operations',
  listCategory: 'Business workflows & data integration',
  category: 'Enterprise client',
  type: 'Retail operations',
  title: [['Retail', ' operations'], 'platform'],
  accent: [true, false],
  summary: 'Enterprise platform for managing shops, operational tasks and business workflows.',
  paragraphs: [
    'Each shop had a central profile with location data, floor plans and opening hours. The platform also handled administrative workflows such as changes to shop addresses and postal codes.',
    'From initial development through years of production use, my work covered the entire application. Technical highlights included bidirectional Excel synchronization and photo management for individual tasks, with built-in cropping, rotation, galleries and slideshows.',
  ],
  facts: [
    {
      label: 'Business logic',
      value: 'Shop management and workflows',
    },
    {
      label: 'Data integration',
      value: 'Bidirectional Excel synchronization',
    },
    {
      label: 'Media',
      value: 'Image editing, galleries and slideshows',
    },
  ],
};

export const signageCase: WorkCaseStudyContent = {
  id: 'signage-control',
  number: '03',
  listTitle: 'Signage control',
  listCategory: 'Digital signage',
  category: 'Enterprise client',
  type: 'Digital signage',
  title: [['Digital ', 'signage'], 'control system'],
  accent: [false, false],
  summary: 'Python service and Electron UI for remote display control and operational monitoring.',
  paragraphs: [
    'I was responsible for a Python service with an Electron frontend that ran on digital-signage players and controlled connected displays during advertisement playback.',
    'The service communicated with displays over RS-232, reported player status to the central platform and could be managed remotely through the Electron interface.',
  ],
  facts: [
    { label: 'My responsibility', value: 'Python service and Electron UI' },
    { label: 'Hardware link', value: 'RS-232 display control' },
    { label: 'Operations', value: 'Status reporting and remote control' },
  ],
};

export const clientCase: WorkCaseStudyContent = {
  id: 'client-platform',
  number: '04',
  listTitle: 'Client platform',
  listCategory: 'CMS & communication',
  category: 'TopRed Media',
  type: 'Company product',
  title: ['Configurable', 'client platform'],
  accent: [true, false],
  summary:
    'Reusable application packages combined into client-specific platforms for content, communication and access control.',
  paragraphs: [
    'Across our projects, recurring functionality was developed as reusable packages instead of being rebuilt for each application.',
    'These packages became the foundation of a configurable platform that TopRed Media could adapt for individual clients.',
    'Features such as CMS content, live chat, events, teams, roles and permissions could be combined and configured per client, supporting different use cases from personal training to kindergarten communication.',
  ],
  facts: [
    { label: 'Architecture', value: 'Modular application foundation' },
    { label: 'Modules', value: 'Content, chat, events, teams, access' },
    { label: 'Model', value: 'Features enabled per client' },
  ],
};

export const workCases = [learningCase, retailCase, signageCase, clientCase];

export const workHero: WorkHeroContent = {
  kickerPrefix: '[ 2019–2025 ]',
  kicker: 'Professional software development',
  title: ['Production', 'software.'],
  accent: [false, true],
  introduction: [
    'At TopRed Media GmbH, I was responsible for developing, maintaining and operating enterprise software across multiple projects. Some of the applications I built from the ground up have now been in production for over six years.',
  ],
  facts: [
    {
      label: 'Company',
      value: 'TopRed Media GmbH',
    },
    {
      label: 'Role',
      value: 'Full-Stack Developer',
    },
    {
      label: 'Systems',
      value: 'Four production systems',
    },
  ],
  scrollLabel: 'Explore selected work',
  scrollHref: '#work-list',
};

export const workOverview: WorkOverviewContent = {
  id: 'work-list',
  titleId: 'work-list-title',
  label: 'Selected professional work',
  title: ['Four selected', 'production', 'systems.'],
  accent: [false, true, false],
  items: createCaseStudyListItems(workCases),
};

export const workContext: WorkContextContent = {
  kicker: 'Technology overview',
  title: ['Core', 'technologies', 'across these', 'projects.'],
  accent: [false, true, false, false],
  stack: {
    languages: ['PHP', 'SQL', 'JavaScript', 'Python'],
    backend: ['Laravel', 'MySQL', 'Redis', 'Meilisearch'],
    frontend: ['Vue', 'Inertia.js', 'Tailwind CSS', 'Electron'],
  },
  highlightsLabel: 'Engineering expertise',
  highlights: [
    'Modular software architecture and reusable Laravel packages',
    'Full-stack development of enterprise applications',
    'Complex authorization logic and permission caching with Redis',
    'Search and filtering of large datasets with Meilisearch',
    'CI/CD, deployment and production infrastructure management',
    'Integration of external services and physical hardware',
  ],
};

export const workClosing: WorkClosingContent = {
  kickerPrefix: '/',
  kicker: 'Professional scope',
  title: ['About these', 'projects.'],
  accent: [false, true],
  description:
    'Together, these projects show the range of systems I worked on across six years of professional software development, from enterprise web applications to software interacting with physical hardware.',
  actions: [
    { label: 'Start a conversation', href: `mailto:${site.email}` },
    { label: 'View university work', symbol: '→', to: APP_ROUTES.academic, variant: 'text' },
  ],
};

export const learningPanel: WorkLearningPanelContent = {
  frame: { title: 'content.library', meta: 'access-aware publishing' },
  navigation: ['Overview', 'Events', 'Media', 'Articles'],
  featured: { title: 'Learning event', description: 'Registration · badges · feedback' },
  formats: [
    { symbol: '▶', title: 'Video', description: 'On demand' },
    { symbol: '◉', title: 'Podcast', description: 'Audio series' },
    { symbol: '¶', title: 'Article', description: 'Editorial' },
  ],
  status: 'Role-aware content delivery',
};

export const retailPanel: WorkRetailPanelContent = {
  frame: { title: 'shop.record', meta: 'operational source of truth' },
  code: 'SHOP / 042',
  title: 'Location profile',
  status: 'Record active',
  fields: [
    { label: 'Opening hours', value: 'Configured' },
    { label: 'Floor layout', value: 'Available' },
    { label: 'Postal data', value: 'Managed' },
    { label: 'Tasks', value: 'Assigned' },
  ],
  sync: {
    label: 'Excel sheets could export data and synchronize uploaded changes',
    source: 'Database',
    target: '.XLSX',
  },
};

export const signagePanel: WorkSignagePanelContent = {
  frame: { title: 'display.control', meta: 'player online' },
  remote: { label: 'REMOTE', title: 'Administration' },
  player: [
    { label: 'CONTROL UI', title: 'Electron' },
    { label: 'SERVICE', title: 'Python' },
  ],
  outputs: [
    { connection: 'RS-232 →', title: 'Display', description: 'Playback control' },
    { connection: 'Status →', title: 'Operations', description: 'Analytics' },
  ],
};

export const clientPanel: WorkClientPanelContent = {
  frame: { title: 'platform.modules', meta: 'configured per client' },
  modules: [
    { number: '01', title: 'CMS', description: 'Publish content' },
    { number: '02', title: 'Live chat', description: 'Stay connected' },
    { number: '03', title: 'Events', description: 'Coordinate activity' },
    { number: '04', title: 'Teams', description: 'Manage groups' },
  ],
  audiences: ['Personal training', 'Kindergarten'],
};

export const workMeta = {
  title: 'Professional Experience | Matthias Löhden',
  description:
    'Six years of software development experience spanning enterprise applications, software architecture, system integration, testing and production infrastructure.',
};
