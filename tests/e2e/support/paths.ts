export const STATIC_ARTIFACT_MODE = process.env.PLAYWRIGHT_STATIC === '1';
export const TEST_BASE_PATH = STATIC_ARTIFACT_MODE ? (process.env.NUXT_APP_BASE_URL || '/portfolio/') : '/';

/** Leading-slash navigation must include the deployment prefix; URL base resolution would discard it. */
export function appPath(path: string): string {
  return `${TEST_BASE_PATH.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
