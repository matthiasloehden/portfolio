import {
  AUTOMATIC_LOCALE,
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type LanguagePreference,
  type SupportedLocale,
  isSupportedLocale,
} from '@/config/locales';
import { resolveBrowserLocale } from '@/utils/languageDetection';

const LANGUAGE_PREFERENCE_COOKIE = 'portfolio-language-preference';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const clientDisposers = new Map<object, () => void>();
if (import.meta.hot)
  import.meta.hot.dispose(() => {
    for (const dispose of clientDisposers.values()) dispose();
    clientDisposers.clear();
  });

export function useLanguagePreference() {
  const app = useNuxtApp();
  const { locale } = useI18n();
  const route = useRoute();
  const switchLocalePath = useSwitchLocalePath();
  const storedAutomaticPreference = useCookie<typeof AUTOMATIC_LOCALE | null>(LANGUAGE_PREFERENCE_COOKIE, {
    default: () => AUTOMATIC_LOCALE,
    maxAge: COOKIE_MAX_AGE,
    sameSite: 'lax',
  });
  // The layout runtime and lazy settings panel need one reactive source of truth;
  // the cookie remains the persistence boundary instead of coordinating instances.
  const automaticPreference = useState<typeof AUTOMATIC_LOCALE | null>(
    'portfolio-automatic-language-preference',
    () => AUTOMATIC_LOCALE,
  );
  const clientReady = useState('portfolio-language-preference-ready', () => false);
  const automaticLocale = useState<SupportedLocale>('portfolio-automatic-locale', () => DEFAULT_LOCALE);

  const selectedPreference = computed<LanguagePreference>(() => {
    if (clientReady.value && automaticPreference.value === AUTOMATIC_LOCALE) {
      return AUTOMATIC_LOCALE;
    }

    return isSupportedLocale(locale.value) ? locale.value : DEFAULT_LOCALE;
  });
  const hasLanguagePreferenceChanges = computed(
    () => clientReady.value && selectedPreference.value !== AUTOMATIC_LOCALE,
  );

  function detectBrowserLocale(): SupportedLocale {
    if (!import.meta.client) return DEFAULT_LOCALE;

    const languages = navigator.languages.length > 0 ? navigator.languages : [navigator.language];
    return resolveBrowserLocale(languages);
  }

  async function switchToLocale(nextLocale: SupportedLocale, replace = false): Promise<void> {
    const destination = switchLocalePath(nextLocale);
    if (destination && destination !== route.fullPath) {
      await navigateTo(destination, { replace });
    }
  }

  async function applyAutomaticLocale(replace = false): Promise<void> {
    automaticLocale.value = detectBrowserLocale();
    await switchToLocale(automaticLocale.value, replace);
  }

  function isDefaultLocaleRoute(): boolean {
    const basePath = useRuntimeConfig().app.baseURL.replace(/\/$/, '');
    let path = window.location.pathname;

    if (basePath && path.startsWith(`${basePath}/`)) path = path.slice(basePath.length);

    const firstSegment = path.split('/').filter(Boolean)[0];
    return !SUPPORTED_LOCALES.includes(firstSegment as SupportedLocale);
  }

  function persistAutomaticPreference(preference: typeof AUTOMATIC_LOCALE | null): void {
    automaticPreference.value = preference;
    storedAutomaticPreference.value = preference;
  }

  async function setLanguagePreference(preference: LanguagePreference): Promise<void> {
    if (preference === AUTOMATIC_LOCALE) {
      persistAutomaticPreference(AUTOMATIC_LOCALE);
      await applyAutomaticLocale();
      return;
    }

    persistAutomaticPreference(null);
    await switchToLocale(preference);
  }

  async function restoreDefaultLanguagePreference(): Promise<void> {
    persistAutomaticPreference(AUTOMATIC_LOCALE);
    await applyAutomaticLocale();
  }

  function onBrowserLanguageChange(): void {
    if (automaticPreference.value === AUTOMATIC_LOCALE) void applyAutomaticLocale(true);
  }

  function initializeLanguagePreference(): void {
    if (!import.meta.client || clientDisposers.has(app)) return;

    automaticPreference.value = storedAutomaticPreference.value;
    clientReady.value = true;
    if (automaticPreference.value === AUTOMATIC_LOCALE && isDefaultLocaleRoute()) {
      void applyAutomaticLocale(true);
    }
    window.addEventListener('languagechange', onBrowserLanguageChange);
    clientDisposers.set(app, () => window.removeEventListener('languagechange', onBrowserLanguageChange));
  }

  function disposeLanguagePreference(): void {
    clientDisposers.get(app)?.();
    clientDisposers.delete(app);
  }

  return {
    automaticLocale: readonly(automaticLocale),
    disposeLanguagePreference,
    hasLanguagePreferenceChanges,
    initializeLanguagePreference,
    restoreDefaultLanguagePreference,
    selectedPreference,
    setLanguagePreference,
  };
}
