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
  listTitle: 'Platforma edukacyjna',
  listCategory: 'Treści i uprawnienia',
  category: 'Klient korporacyjny',
  type: 'Nauka i treść',
  title: ['Przedsiębiorstwo', ['nauka', ' platforma']],
  accent: [false, true],
  summary:
    'Platforma szkoleniowa dla przedsiębiorstw z rozszerzalnym systemem CMS opartym na blokach, interaktywnymi funkcjami edukacyjnymi i szczegółową kontrolą dostępu.',
  paragraphs: [
    'Platforma łączyła wydarzenia, filmy, podcasty i artykuły z interaktywnymi quizami, certyfikatami i odznakami.',
    'Przez kilka lat rozwijałem i utrzymywałem frontend oraz backend platformy. Tworzyłem własne bloki treści dla systemu CMS i wdrażałem uprawnienia regulujące dostęp do poszczególnych sekcji i treści.',
  ],
  facts: [
    { label: 'Model treści', value: 'Rozszerzalny CMS oparty na blokach' },
    { label: 'Nauka', value: 'Quizy, certyfikaty, odznaki' },
    { label: 'Uprawnienia', value: 'Szczegółowa kontrola dostępu' },
  ],
};

export const retailCase: WorkCaseStudyContent = {
  id: 'retail-operations',
  number: '02',
  listTitle: 'Działalność detaliczna',
  listCategory: 'Procesy biznesowe i integracja danych',
  category: 'Klient korporacyjny',
  type: 'Działalność detaliczna',
  title: [['Sprzedaż detaliczna', ' operacje'], 'platforma'],
  accent: [true, false],
  summary: 'Platforma biznesowa do zarządzania sklepami, zadaniami operacyjnymi i procesami biznesowymi.',
  paragraphs: [
    'Każdy sklep miał centralny profil z danymi lokalizacyjnymi, planami pomieszczeń i godzinami otwarcia. Platforma obsługiwała również procesy administracyjne, takie jak zmiany adresów sklepów i kodów pocztowych.',
    'Od początkowej fazy rozwoju po lata użytkowania w środowisku produkcyjnym pracowałem nad całą aplikacją. Do najważniejszych funkcji technicznych należały dwukierunkowa synchronizacja z Excelem oraz zarządzanie zdjęciami dla poszczególnych zadań, z wbudowanym kadrowaniem, obracaniem, galeriami i pokazami slajdów.',
  ],
  facts: [
    { label: 'Logika biznesowa', value: 'Zarządzanie sklepami i procesami' },
    { label: 'Integracja danych', value: 'Dwukierunkowa synchronizacja z Excelem' },
    { label: 'Multimedia', value: 'Edycja zdjęć, galerie i pokazy slajdów' },
  ],
};

export const signageCase: WorkCaseStudyContent = {
  id: 'signage-control',
  number: '03',
  listTitle: 'Kontrola oznakowania',
  listCategory: 'Oznakowanie cyfrowe',
  category: 'Klient korporacyjny',
  type: 'Oznakowanie cyfrowe',
  title: [['Oznakowanie ', 'cyfrowe'], 'system sterowania'],
  accent: [false, false],
  summary:
    'Usługa Python i interfejs użytkownika Electron do zdalnego sterowania wyświetlaczem i monitorowania operacyjnego.',
  paragraphs: [
    'Byłem odpowiedzialny za usługę w języku Python z interfejsem Electron, która działała na odtwarzaczach Digital Signage i sterowała podłączonymi wyświetlaczami podczas odtwarzania reklam.',
    'Usługa komunikowała się z wyświetlaczami przez RS-232, przesyłała status odtwarzacza do centralnej platformy i mogła być zarządzana zdalnie za pomocą interfejsu Electron.',
  ],
  facts: [
    { label: 'Moja odpowiedzialność', value: 'Usługa Python i interfejs użytkownika Electron' },
    { label: 'Łącze sprzętowe', value: 'Sterowanie wyświetlaczem RS-232' },
    { label: 'Operacje', value: 'Raportowanie stanu i zdalne sterowanie' },
  ],
};

export const clientCase: WorkCaseStudyContent = {
  id: 'client-platform',
  number: '04',
  listTitle: 'Platforma klienta',
  listCategory: 'CMS i komunikacja',
  category: 'TopRed Media',
  type: 'Produkt firmowy',
  title: ['Konfigurowalne', 'platforma klienta'],
  accent: [true, false],
  summary:
    'Pakiety aplikacyjne wielokrotnego użytku łączone w platformy dostosowane do poszczególnych klientów w zakresie treści, komunikacji i kontroli dostępu.',
  paragraphs: [
    'W naszych projektach powtarzające się funkcje były tworzone jako pakiety wielokrotnego użytku zamiast wdrażane od nowa w każdej aplikacji.',
    'Pakiety te stały się podstawą konfigurowalnej platformy, którą TopRed Media mogło dostosowywać do indywidualnych klientów.',
    'Funkcje takie jak treści CMS, czat na żywo, wydarzenia, zespoły, role i uprawnienia można było łączyć i konfigurować dla każdego klienta, wspierając różne zastosowania, od treningu personalnego po komunikację w przedszkolu.',
  ],
  facts: [
    { label: 'Architektura', value: 'Modularna podstawa aplikacji' },
    { label: 'Moduły', value: 'Treść, czat, wydarzenia, zespoły, dostęp' },
    { label: 'Model', value: 'Funkcje włączone dla każdego klienta' },
  ],
};

export const workCases = [learningCase, retailCase, signageCase, clientCase];

export const workHero: WorkHeroContent = {
  kickerPrefix: '[ 2019–2025 ]',
  kicker: 'Profesjonalne tworzenie oprogramowania',
  title: ['Produkcja', 'oprogramowanie.'],
  accent: [false, true],
  introduction: [
    'W TopRed Media GmbH odpowiadałem za rozwój, utrzymanie i eksploatację oprogramowania dla przedsiębiorstw w wielu projektach. Niektóre aplikacje, które stworzyłem od podstaw, działają już w środowisku produkcyjnym od ponad sześciu lat.',
  ],
  facts: [
    { label: 'Firma', value: 'TopRed Media GmbH' },
    { label: 'Rola', value: 'Programista full-stack' },
    { label: 'Systemy', value: 'Cztery systemy produkcyjne' },
  ],
  scrollLabel: 'Zapoznaj się z wybraną pracą',
  scrollHref: '#work-list',
};

export const workOverview: WorkOverviewContent = {
  id: 'work-list',
  titleId: 'work-list-title',
  label: 'Wybrana praca zawodowa',
  title: ['Cztery wybrane', 'produkcja', 'systemy.'],
  accent: [false, true, false],
  items: createCaseStudyListItems(workCases),
};

export const workContext: WorkContextContent = {
  kicker: 'Przegląd technologii',
  title: ['Rdzeń', 'technologie', 'przez te', 'projektowanie.'],
  accent: [false, true, false, false],
  stack: {
    languages: ['PHP', 'SQL', 'JavaScript'],
    backend: ['Laravel', 'MySQL', 'Redis', 'Meilisearch'],
    frontend: ['Vue', 'Inertia.js', 'Tailwind CSS'],
  },
  highlightsLabel: 'Kompetencje techniczne',
  highlights: [
    'Modułowa architektura oprogramowania i pakiety Laravel wielokrotnego użytku',
    'Tworzenie aplikacji biznesowych w modelu full-stack',
    'Złożona logika autoryzacji i buforowanie uprawnień w Redis',
    'Wyszukiwanie i filtrowanie dużych zbiorów danych za pomocą Meilisearch',
    'CI/CD, wdrażanie i zarządzanie infrastrukturą produkcyjną',
    'Integracja usług zewnętrznych i sprzętu fizycznego',
  ],
};

export const workClosing: WorkClosingContent = {
  kickerPrefix: '/',
  kicker: 'Zakres profesjonalny',
  title: ['O tych', 'projektowanie.'],
  accent: [false, true],
  description:
    'Łącznie projekty te pokazują różnorodność systemów, nad którymi pracowałem przez sześć lat zawodowego tworzenia oprogramowania, od biznesowych aplikacji internetowych po oprogramowanie współpracujące z fizycznym sprzętem.',
  actions: [
    { label: 'Rozpocznij rozmowę', href: `mailto:${site.email}` },
    { label: 'Zobacz pracę na uniwersytecie', symbol: '→', to: APP_ROUTES.academic, variant: 'text' },
  ],
};

export const learningPanel: WorkLearningPanelContent = {
  frame: { title: 'zawartość.biblioteka', meta: 'publikowanie z uwzględnieniem dostępu' },
  navigation: ['Przegląd', 'Wydarzenia', 'Głoska bezdźwięczna', 'Artykuły'],
  featured: { title: 'Wydarzenie edukacyjne', description: 'Rejestracja · odznaki · opinia' },
  formats: [
    { symbol: '▶', title: 'Wideo', description: 'Na żądanie' },
    { symbol: '◉', title: 'Podcast', description: 'Seria audio' },
    { symbol: '¶', title: 'Artykuł', description: 'Redakcyjny' },
  ],
  status: 'Dostarczanie treści uwzględniające role',
};

export const retailPanel: WorkRetailPanelContent = {
  frame: { title: 'sklep.rekord', meta: 'operacyjne źródło prawdy' },
  code: 'SHOP / 042',
  title: 'Profil lokalizacji',
  status: 'Zapis aktywny',
  fields: [
    { label: 'Godziny otwarcia', value: 'Skonfigurowane' },
    { label: 'Układ piętra', value: 'Dostępny' },
    { label: 'Dane pocztowe', value: 'Zarządzany' },
    { label: 'Zadania', value: 'Przydzielony' },
  ],
  sync: {
    label: 'Arkusze Excel mogą eksportować dane i synchronizować przesłane zmiany',
    source: 'Baza danych',
    target: '.XLSX',
  },
};

export const signagePanel: WorkSignagePanelContent = {
  frame: { title: 'wyświetlacz.kontrola', meta: 'gracz w Internecie' },
  remote: { label: 'ZDALNY', title: 'Administracja' },
  player: [
    { label: 'Interfejs KONTROLNY', title: 'Elektron' },
    { label: 'PRACA', title: 'Pyton' },
  ],
  outputs: [
    { connection: 'RS-232 →', title: 'Wyświetlacz', description: 'Kontrola odtwarzania' },
    { connection: 'Stan →', title: 'Operacje', description: 'Analityka' },
  ],
};

export const clientPanel: WorkClientPanelContent = {
  frame: { title: 'platforma.moduły', meta: 'skonfigurowane dla każdego klienta' },
  modules: [
    { number: '01', title: 'CMS-a', description: 'Publikuj treści' },
    { number: '02', title: 'Czat na żywo', description: 'Pozostań w kontakcie' },
    { number: '03', title: 'Wydarzenia', description: 'Koordynuj działania' },
    { number: '04', title: 'Zespoły', description: 'Zarządzaj grupami' },
  ],
  audiences: ['Trening personalny', 'Przedszkole'],
};

export const workMeta = {
  title: 'Doświadczenie zawodowe | Matthias Löhden',
  description:
    'Sześć lat doświadczenia w tworzeniu oprogramowania: aplikacje biznesowe, architektura oprogramowania, integracja systemów, testy i infrastruktura produkcyjna.',
};
