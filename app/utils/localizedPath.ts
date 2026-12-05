import { SUPPORTED_LOCALES } from '@/config/locales';

export function getCanonicalContentPath(path: string): string {
  const pathname = path.split(/[?#]/, 1)[0] ?? '/';
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const segments = normalizedPath.split('/');

  if (segments[1] && SUPPORTED_LOCALES.some((locale) => locale === segments[1])) {
    return `/${segments.slice(2).join('/')}`.replace(/\/+$/, '') || '/';
  }

  return normalizedPath;
}
