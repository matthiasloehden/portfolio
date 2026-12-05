import { PROTECTED_DOCUMENT_ROUTE_PATHS } from '@/config/protected-documents';
import { APP_ROUTE_PATHS } from '@/config/routes';
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from '@/config/locales';

import { appPath, expect, test } from './support/app-test';
import { STATIC_ARTIFACT_MODE } from './support/paths';

test.describe('generated deployment routes', () => {
  test.skip(!STATIC_ARTIFACT_MODE, 'Requires the generated-artifact server');

  test('serves every localized and protected route as a prerendered document', async ({ request }) => {
    const localized = SUPPORTED_LOCALES.flatMap((locale) =>
      Object.values(APP_ROUTE_PATHS).map((path) =>
        locale === DEFAULT_LOCALE ? path : `/${locale}${path === '/' ? '' : path}`,
      ),
    );
    for (const route of [...localized, ...PROTECTED_DOCUMENT_ROUTE_PATHS]) {
      const response = await request.get(appPath(route));
      expect(response.status(), route).toBe(200);
      expect(response.headers()['content-type'], route).toContain('text/html');
    }
    expect((await request.get(appPath('/missing-prerendered-page'))).status()).toBe(404);
    expect((await request.get(appPath('/_nuxt/missing-asset.js'))).status()).toBe(404);
  });
});
