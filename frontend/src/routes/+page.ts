import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);

  try {
    const [news, emissions, slides, dedicaces] = await Promise.all([
      client.request(readItems('news', {
        fields: ['id', 'titre', 'slug', 'image', 'date_publication', 'tags', 'meta_description', 'status'],
        filter: { status: { _eq: 'published' } },
        sort: ['-date_publication'],
        limit: 6,
      })),
      client.request(readItems('emissions', {
        fields: ['id', 'titre', 'slug', 'description', 'jour_semaine', 'heure_debut', 'heure_fin', 'image', 'status'],
        filter: { status: { _eq: 'published' } },
        sort: ['jour_semaine', 'heure_debut'],
        limit: 8,
      })),
      client.request(readItems('slides_accueil', {
        fields: ['id', 'image', 'url', 'titre', 'ordre', 'actif'],
        filter: { actif: { _eq: true } },
        sort: ['ordre'],
      })),
      client.request(readItems('dedicaces', {
        fields: ['id', 'nom', 'message', 'morceau_demande', 'date_created'],
        filter: { status: { _eq: 'approved' } },
        sort: ['-date_created'],
        limit: 5,
      })),
    ]);

    return { news: news || [], emissions: emissions || [], slides: slides || [], dedicaces: dedicaces || [] };
  } catch (error) {
    console.error('Failed to load homepage data:', error);
    return { news: [], emissions: [], slides: [], dedicaces: [] };
  }
};