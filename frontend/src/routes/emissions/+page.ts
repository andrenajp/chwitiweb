import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);

  try {
    const emissions = await client.request(readItems('emissions', {
      fields: ['id', 'titre', 'slug', 'description', 'jour_semaine', 'heure_debut', 'heure_fin', 'image', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['jour_semaine', 'heure_debut'],
    }));

    return { emissions: emissions || [] };
  } catch (error) {
    console.error('Failed to load emissions:', error);
    return { emissions: [] };
  }
};