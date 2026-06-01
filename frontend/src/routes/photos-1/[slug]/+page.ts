import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch, params }) => {
  const client = getPublicClient(fetch);
  try {
    const albums = await client.request(readItems('photo_albums', {
      fields: ['id', 'titre', 'slug', 'description', 'couverture', 'date', 'status'],
      filter: { _and: [{ slug: { _eq: params.slug } }, { status: { _eq: 'published' } }] },
      limit: 1,
    }));
    if (!albums || albums.length === 0) throw new Error('Not found');

    const photos = await client.request(readItems('photos', {
      fields: ['id', 'titre', 'image', 'legende', 'date', 'sort'],
      filter: { album: { _eq: albums[0].id } },
      sort: ['sort'],
    }));

    return { album: albums[0], photos: photos || [] };
  } catch (error) { throw error; }
};