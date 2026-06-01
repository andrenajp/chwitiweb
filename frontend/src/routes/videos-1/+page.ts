import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch, url }) => {
  const client = getPublicClient(fetch);
  const page = parseInt(url.searchParams.get('page') || '1');
  const perPage = 12;
  try {
    const videos = await client.request(readItems('videos', {
      fields: ['id', 'titre', 'slug', 'description', 'url_video', 'image_miniature', 'date_publication', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['-date_publication'],
      limit: perPage,
      offset: (page - 1) * perPage,
    }));
    return { videos: videos || [], currentPage: page, totalPages: Math.ceil((videos?.length || perPage) / perPage) || 1 };
  } catch (error) {
    console.error('Failed to load videos:', error);
    return { videos: [], currentPage: 1, totalPages: 1 };
  }
};