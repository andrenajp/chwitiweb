import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);

  try {
    const artistes = await client.request(readItems('artistes', {
      fields: ['id', 'nom', 'slug', 'photo', 'genre', 'pays', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['nom'],
    }));

    return { artistes: artistes || [] };
  } catch (error) {
    console.error('Failed to load artistes:', error);
    return { artistes: [] };
  }
};