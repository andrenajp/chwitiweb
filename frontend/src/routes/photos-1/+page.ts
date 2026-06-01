import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);
  try {
    const albums = await client.request(readItems('photo_albums', {
      fields: ['id', 'titre', 'slug', 'description', 'couverture', 'date', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['-date'],
    }));
    return { albums: albums || [] };
  } catch (error) {
    console.error('Failed to load photo albums:', error);
    return { albums: [] };
  }
};