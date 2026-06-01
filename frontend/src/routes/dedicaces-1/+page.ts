import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);
  try {
    const dedicaces = await client.request(readItems('dedicaces', {
      fields: ['id', 'nom', 'message', 'morceau_demande', 'date_created'],
      filter: { status: { _eq: 'approved' } },
      sort: ['-date_created'],
      limit: 50,
    }));
    return { dedicaces: dedicaces || [] };
  } catch (error) {
    console.error('Failed to load dedicaces:', error);
    return { dedicaces: [] };
  }
};