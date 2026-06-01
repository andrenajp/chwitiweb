import { createDirectus, rest } from '@directus/sdk';

const DIRECTUS_URL = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';

export const directusUrl = DIRECTUS_URL;

export const client = createDirectus(DIRECTUS_URL).with(rest());

export function getPublicClient(fetchFn: typeof fetch) {
  return createDirectus(DIRECTUS_URL, {
    globals: {
      fetch: fetchFn as any,
    },
  }).with(rest());
}