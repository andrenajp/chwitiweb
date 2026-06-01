import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);
  try {
    const livefeeds = await client.request(readItems('livefeeds', {
      fields: ['id', 'plateforme', 'url', 'titre', 'icone', 'ordre', 'actif'],
      filter: { actif: { _eq: true } },
      sort: ['ordre'],
    }));
    return { livefeeds: livefeeds || [] };
  } catch (error) {
    console.error('Failed to load livefeeds:', error);
    return { livefeeds: [] };
  }
};