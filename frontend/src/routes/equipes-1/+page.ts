import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);

  try {
    const equipes = await client.request(readItems('equipes', {
      fields: ['id', 'nom', 'slug', 'role', 'bio', 'photo', 'reseaux_sociaux', 'sort'],
      filter: { status: { _eq: 'published' } },
      sort: ['sort'],
    }));

    return { equipes: equipes || [] };
  } catch (error) {
    console.error('Failed to load equipes:', error);
    return { equipes: [] };
  }
};