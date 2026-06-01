import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);

  try {
    const musiques = await client.request(readItems('musiques', {
      fields: ['id', 'titre', 'artiste', 'album', 'pochette', 'genre', 'position_classement', 'status'],
      filter: {
        status: { _eq: 'published' },
        position_classement: { _nnull: true },
      },
      sort: ['position_classement'],
      limit: 10,
    }));

    return { musiques: musiques || [] };
  } catch (error) {
    console.error('Failed to load top 10:', error);
    return { musiques: [] };
  }
};