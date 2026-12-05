import type { ActionLinkContent } from '@/types/content';
import { APP_ROUTES } from '@/config/routes';

export const internal: ActionLinkContent = { label: 'Work', to: APP_ROUTES.work };
export const external: ActionLinkContent = { label: 'Contact', href: 'mailto:example@example.com' };
// @ts-expect-error A target is required.
export const missing: ActionLinkContent = { label: 'Missing' };
// @ts-expect-error A link cannot specify two targets.
export const ambiguous: ActionLinkContent = { label: 'Both', to: APP_ROUTES.work, href: '/work' };
