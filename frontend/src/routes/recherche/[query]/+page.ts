import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch, params }) => {
  const query = params.query;
  const client = getPublicClient(fetch);
  const filter = { _and: [{ status: { _eq: 'published' } }, { titre: { _contains: query } }] };

  try {
    const [news, emissions, artistes] = await Promise.all([
      client.request(readItems('news', { fields: ['id', 'titre', 'slug', 'image', 'date_publication', 'meta_description'], filter, sort: ['-date_publication'], limit: 10 })),
      client.request(readItems('emissions', { fields: ['id', 'titre', 'slug', 'description', 'jour_semaine', 'heure_debut', 'image'], filter: { _and: [{ status: { _eq: 'published' } }, { titre: { _contains: query } }] }, sort: ['titre'], limit: 10 })),
      client.request(readItems('artistes', { fields: ['id', 'nom', 'slug', 'photo', 'genre', 'pays'], filter: { _and: [{ status: { _eq: 'published' } }, { nom: { _contains: query } }] }, sort: ['nom'], limit: 10 })),
    ]);
    return { query, news: news || [], emissions: emissions || [], artistes: artistes || [] };
  } catch (error) {
    console.error('Search failed:', error);
    return { query, news: [], emissions: [], artistes: [] };
  }
};