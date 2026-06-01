import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch, params }) => {
  const client = getPublicClient(fetch);

  try {
    const articles = await client.request(readItems('news', {
      fields: ['id', 'titre', 'slug', 'contenu', 'image', 'date_publication', 'tags', 'meta_description', 'auteur'],
      filter: {
        status: { _eq: 'published' },
        slug: { _eq: params.slug },
      },
      limit: 1,
    }));

    const article = articles?.[0] || null;

    return { article };
  } catch (error) {
    console.error('Failed to load article:', error);
    return { article: null };
  }
};