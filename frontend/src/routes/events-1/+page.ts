import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);

  try {
    const events = await client.request(readItems('events', {
      fields: ['id', 'titre', 'slug', 'date_debut', 'date_fin', 'lieu', 'ville', 'image', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['date_debut'],
    }));

    return { events: events || [] };
  } catch (error) {
    console.error('Failed to load events:', error);
    return { events: [] };
  }
};