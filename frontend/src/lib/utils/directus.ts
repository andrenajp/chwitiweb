import { createDirectus, rest } from '@directus/sdk';

const DIRECTUS_URL = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';

export const directusUrl = DIRECTUS_URL;

export const client = createDirectus(directusUrl).with(rest());

export function getPublicClient(fetchFn: typeof fetch) {
  return createDirectus(directusUrl).with(rest()).with((_, options) => {
    options.fetch = fetchFn;
    return options;
  });
}