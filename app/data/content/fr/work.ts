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
  listTitle: "Plateforme d'apprentissage",
  listCategory: 'Contenus et autorisations',
  category: "Client d'entreprise",
  type: 'Apprentissage et contenu',
  title: ['Entreprise', ['apprentissage', ' plate-forme']],
  accent: [false, true],
  summary:
    'Plateforme de formation en entreprise avec un CMS extensible à base de blocs, des fonctionnalités pédagogiques interactives et un contrôle fin des accès.',
  paragraphs: [
    'La plateforme associait événements, vidéos, podcasts et articles à des quiz interactifs, des certificats et des badges.',
    'J’ai développé et maintenu le frontend et le backend de la plateforme pendant plusieurs années. Mon travail comprenait la création de blocs de contenu sur mesure pour le CMS et la mise en place d’autorisations contrôlant l’accès à chaque section et contenu.',
  ],
  facts: [
    { label: 'Modèle de contenu', value: 'CMS extensible à base de blocs' },
    { label: 'Apprentissage', value: 'Quiz, certificats, badges' },
    { label: 'Autorisations', value: 'Contrôle fin des accès' },
  ],
};

export const retailCase: WorkCaseStudyContent = {
  id: 'retail-operations',
  number: '02',
  listTitle: 'Opérations de vente au détail',
  listCategory: 'Processus métier et intégration de données',
  category: "Client d'entreprise",
  type: 'Opérations de vente au détail',
  title: [['Vente au détail', ' opérations'], 'plate-forme'],
  accent: [true, false],
  summary: 'Plateforme d’entreprise pour la gestion des magasins, des tâches opérationnelles et des processus métier.',
  paragraphs: [
    'Chaque magasin disposait d’une fiche centrale regroupant sa localisation, ses plans et ses horaires d’ouverture. La plateforme gérait aussi des procédures administratives comme les changements d’adresse et de code postal.',
    'Du développement initial à plusieurs années d’utilisation en production, je suis intervenu sur l’ensemble de l’application. Parmi les fonctionnalités techniques clés figuraient la synchronisation bidirectionnelle avec Excel et la gestion des photos par tâche, avec recadrage, rotation, galeries et diaporamas intégrés.',
  ],
  facts: [
    { label: 'Logique métier', value: 'Gestion des magasins et des processus' },
    { label: 'Intégration de données', value: 'Synchronisation bidirectionnelle avec Excel' },
    { label: 'Médias', value: 'Retouche d’images, galeries et diaporamas' },
  ],
};

export const signageCase: WorkCaseStudyContent = {
  id: 'signage-control',
  number: '03',
  listTitle: 'Contrôle de la signalétique',
  listCategory: 'Affichage numérique',
  category: "Client d'entreprise",
  type: 'Affichage numérique',
  title: [['Affichage ', 'numérique'], 'système de contrôle'],
  accent: [false, false],
  summary:
    "Service Python et interface utilisateur Electron pour le contrôle de l'affichage à distance et la surveillance opérationnelle.",
  paragraphs: [
    "J'étais responsable d'un service Python avec une interface Electron qui fonctionnait sur des lecteurs d'affichage numérique et contrôlait les écrans connectés pendant la diffusion des publicités.",
    "Le service communiquait avec les écrans via RS-232, transmettait l'état du lecteur à la plateforme centrale et pouvait être administré à distance depuis l'interface Electron.",
  ],
  facts: [
    { label: 'Ma responsabilité', value: 'Service Python et interface utilisateur Electron' },
    { label: 'Lien matériel', value: "Contrôle d'affichage RS-232" },
    { label: 'Opérations', value: "Rapports d'état et contrôle à distance" },
  ],
};

export const clientCase: WorkCaseStudyContent = {
  id: 'client-platform',
  number: '04',
  listTitle: 'Plateforme client',
  listCategory: 'CMS et communication',
  category: 'TopRed Media',
  type: "Produit de l'entreprise",
  title: ['Configurable', 'plateforme client'],
  accent: [true, false],
  summary:
    "Des packages applicatifs réutilisables combinés en plateformes propres à chaque client pour le contenu, la communication et le contrôle d'accès.",
  paragraphs: [
    "Dans l'ensemble de nos projets, les fonctionnalités récurrentes étaient développées sous forme de packages réutilisables plutôt que recréées pour chaque application.",
    'Ces packages sont devenus la base d’une plateforme configurable que TopRed Media pouvait adapter à chaque client.',
    'Des fonctionnalités telles que le contenu CMS, le chat en direct, les événements, les équipes, les rôles et les autorisations pouvaient être combinées et configurées pour chaque client, afin de répondre à différents usages allant du coaching personnel à la communication en maternelle.',
  ],
  facts: [
    { label: 'Architecture', value: 'Base applicative modulaire' },
    { label: 'Modules', value: 'Contenu, chat, événements, équipes, accès' },
    { label: 'Modèle', value: 'Fonctionnalités activées par client' },
  ],
};

export const workCases = [learningCase, retailCase, signageCase, clientCase];

export const workHero: WorkHeroContent = {
  kickerPrefix: '[ 2019-2025 ]',
  kicker: 'Développement de logiciels professionnels',
  title: ['Production', 'logiciel.'],
  accent: [false, true],
  introduction: [
    'Chez TopRed Media GmbH, j’étais responsable du développement, de la maintenance et de l’exploitation de logiciels d’entreprise sur plusieurs projets. Certaines applications que j’ai développées de zéro sont aujourd’hui en production depuis plus de six ans.',
  ],
  facts: [
    { label: 'Entreprise', value: 'TopRed Media GmbH' },
    { label: 'Rôle', value: 'Développeur full-stack' },
    { label: 'Systèmes', value: 'Quatre systèmes en production' },
  ],
  scrollLabel: 'Explorer les œuvres sélectionnées',
  scrollHref: '#work-list',
};

export const workOverview: WorkOverviewContent = {
  id: 'work-list',
  titleId: 'work-list-title',
  label: 'Travail professionnel sélectionné',
  title: ['Quatre sélectionnés', 'production', 'systèmes.'],
  accent: [false, true, false],
  items: createCaseStudyListItems(workCases),
};

export const workContext: WorkContextContent = {
  kicker: 'Aperçu de la technologie',
  title: ['Cœur', 'technologies', 'à travers ces', 'projets.'],
  accent: [false, true, false, false],
  stack: {
    languages: ['PHP', 'SQL', 'JavaScript'],
    backend: ['Laravel', 'MySQL', 'Redis', 'Meilisearch'],
    frontend: ['Vue', 'Inertia.js', 'Tailwind CSS'],
  },
  highlightsLabel: 'Expertise technique',
  highlights: [
    'Architecture logicielle modulaire et packages Laravel réutilisables',
    'Développement full-stack d’applications d’entreprise',
    'Logique d’autorisation complexe et mise en cache des permissions avec Redis',
    'Recherche et filtrage de grands volumes de données avec Meilisearch',
    'CI/CD, déploiement et gestion de l’infrastructure de production',
    'Intégration de services externes et de matériel physique',
  ],
};

export const workClosing: WorkClosingContent = {
  kickerPrefix: '/',
  kicker: 'Portée professionnelle',
  title: ['À propos de ceux-ci', 'projets.'],
  accent: [false, true],
  description:
    "Ensemble, ces projets illustrent la diversité des systèmes sur lesquels j'ai travaillé au cours de six années de développement logiciel professionnel, des applications web d'entreprise aux logiciels interagissant avec du matériel physique.",
  actions: [
    { label: 'Démarrer une conversation', href: `mailto:${site.email}` },
    { label: 'Voir les travaux universitaires', symbol: '→', to: APP_ROUTES.academic, variant: 'text' },
  ],
};

export const learningPanel: WorkLearningPanelContent = {
  frame: { title: 'contenu.bibliothèque', meta: 'publication avec accès' },
  navigation: ['Aperçu', 'Événements', 'Médias', 'Articles'],
  featured: { title: "Événement d'apprentissage", description: 'Inscription · badges · feedback' },
  formats: [
    { symbol: '▶', title: 'Vidéo', description: 'Sur demande' },
    { symbol: '◉', title: 'Podcast', description: 'Série audio' },
    { symbol: '¶', title: 'Article', description: 'Éditorial' },
  ],
  status: 'Diffusion de contenu sensible aux rôles',
};

export const retailPanel: WorkRetailPanelContent = {
  frame: { title: 'boutique.record', meta: 'source opérationnelle de vérité' },
  code: 'SHOP / 042',
  title: 'Profil de localisation',
  status: 'Enregistrement actif',
  fields: [
    { label: "Horaires d'ouverture", value: 'Configuré' },
    { label: 'Disposition du sol', value: 'Disponible' },
    { label: 'Données postales', value: 'Géré' },
    { label: 'Tâches', value: 'Attribué' },
  ],
  sync: {
    label: 'Les feuilles Excel pourraient exporter des données et synchroniser les modifications téléchargées',
    source: 'Base de données',
    target: '.XLSX',
  },
};

export const signagePanel: WorkSignagePanelContent = {
  frame: { title: 'affichage.contrôle', meta: 'joueur en ligne' },
  remote: { label: 'TÉLÉCOMMANDE', title: 'Administration' },
  player: [
    { label: "CONTRÔLE DE L'INTERFACE UTILISATEUR", title: 'Électron' },
    { label: 'SERVICE', title: 'Python' },
  ],
  outputs: [
    { connection: 'RS-232 →', title: 'Afficher', description: 'Contrôle de lecture' },
    { connection: 'Statut →', title: 'Opérations', description: 'Analytique' },
  ],
};

export const clientPanel: WorkClientPanelContent = {
  frame: { title: 'plateforme.modules', meta: 'configuré par client' },
  modules: [
    { number: '01', title: 'CMS', description: 'Publier du contenu' },
    { number: '02', title: 'Chat en direct', description: 'Restez connecté' },
    { number: '03', title: 'Événements', description: "Coordonner l'activité" },
    { number: '04', title: 'Équipes', description: 'Gérer les groupes' },
  ],
  audiences: ['Entraînement personnel', "Jardin d'enfants"],
};

export const workMeta = {
  title: 'Expérience professionnelle | Matthias Löhden',
  description:
    'Six ans d’expérience en développement logiciel : applications d’entreprise, architecture logicielle, intégration de systèmes, tests et infrastructure de production.',
};
