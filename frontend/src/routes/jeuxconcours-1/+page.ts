import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);
  try {
    const jeux = await client.request(readItems('jeux_concours', {
      fields: ['id', 'titre', 'slug', 'description', 'date_debut', 'date_fin', 'image', 'prix', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['-date_debut'],
    }));
    return { jeux: jeux || [] };
  } catch (error) {
    console.error('Failed to load jeux concours:', error);
    return { jeux: [] };
  }
};