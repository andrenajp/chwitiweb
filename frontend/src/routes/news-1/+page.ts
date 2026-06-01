import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';
import { aggregate } from '@directus/sdk';

const PER_PAGE = 12;

export const load: PageLoad = async ({ fetch, url }) => {
  const client = getPublicClient(fetch);
  const page = Math.max(1, parseInt(url.searchParams.get('page') || '1'));

  try {
    const [news, countResult] = await Promise.all([
      client.request(readItems('news', {
        fields: ['id', 'titre', 'slug', 'image', 'date_publication', 'tags', 'meta_description'],
        filter: { status: { _eq: 'published' } },
        sort: ['-date_publication'],
        limit: PER_PAGE,
        offset: (page - 1) * PER_PAGE,
      })),
      client.request(aggregate('news', {
        query: {
          filter: { status: { _eq: 'published' } },
          aggregate: { count: '*' },
        },
      })),
    ]);

    const total = countResult?.[0]?.count ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

    return { news: news || [], page, totalPages };
  } catch (error) {
    console.error('Failed to load news:', error);
    return { news: [], page: 1, totalPages: 1 };
  }
};