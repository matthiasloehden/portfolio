import { readFile } from 'node:fs/promises';

import { Encrypter } from 'age-encryption';

import { appPath, expect, test } from './support/app-test';

const TEST_PASSPHRASE = 'public-fixture-passphrase-not-a-secret';
const TEST_PDF = '%PDF-1.4\nArtificial portfolio regression fixture.\n%%EOF';

test('decrypts an artificial document, downloads it and returns home', async ({ page }) => {
  const encrypter = new Encrypter();
  encrypter.setPassphrase(TEST_PASSPHRASE);
  const ciphertext = await encrypter.encrypt(new TextEncoder().encode(TEST_PDF));
  await page.route('**/protected-documents/lebenslauf.age', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/octet-stream',
      body: Buffer.from(ciphertext),
    }),
  );
  page.on('dialog', async (dialog) => {
    expect(dialog.type()).toBe('prompt');
    await dialog.accept(TEST_PASSPHRASE);
  });
  const downloaded = page.waitForEvent('download');
  await page.goto(appPath('/files/lebenslauf'));
  const download = await downloaded;
  expect(download.suggestedFilename()).toBe('Lebenslauf.pdf');
  const path = await download.path();
  if (!path) throw new Error('The artificial document download has no local path');
  expect(await readFile(path, 'utf8')).toBe(TEST_PDF);
  await expect(page).toHaveURL((url) => url.pathname === appPath('/'));
});
