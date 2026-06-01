import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch, params }) => {
  const client = getPublicClient(fetch);
  try {
    const videos = await client.request(readItems('videos', {
      fields: ['id', 'titre', 'slug', 'description', 'url_video', 'image_miniature', 'date_publication', 'status'],
      filter: { _and: [{ slug: { _eq: params.slug } }, { status: { _eq: 'published' } }] },
      limit: 1,
    }));
    if (!videos || videos.length === 0) throw new Error('Not found');
    return { video: videos[0] };
  } catch (error) { throw error; }
};