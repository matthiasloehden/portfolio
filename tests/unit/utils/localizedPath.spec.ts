import { expect, it } from 'vitest';

import { SUPPORTED_LOCALES } from '@/config/locales';
import { getCanonicalContentPath } from '@/utils/localizedPath';

it.each(SUPPORTED_LOCALES)('normalizes %s paths without stripping unrelated route segments', (locale) => {
  expect(getCanonicalContentPath(`/${locale}/`)).toBe('/');
  expect(getCanonicalContentPath(`/${locale}/work/`)).toBe('/work');
  expect(getCanonicalContentPath(`/${locale}/work?view=1#case`)).toBe('/work');
  expect(getCanonicalContentPath('/work/#case')).toBe('/work');
  expect(getCanonicalContentPath('/portfolio/work')).toBe('/portfolio/work');
});
