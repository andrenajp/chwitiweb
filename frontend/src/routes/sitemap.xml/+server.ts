import type { RequestHandler } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

const SITE_URL = 'https://chwitiweb.com';

function url(path: string, priority: string, changefreq: string) {
  return `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <priority>${priority}</priority>\n    <changefreq>${changefreq}</changefreq>\n  </url>`;
}

export const GET: RequestHandler = async ({ fetch }) => {
  const client = getPublicClient(fetch);

  let news: { slug: string }[] = [];
  let emissions: { slug: string }[] = [];
  let artistes: { slug: string }[] = [];

  try {
    [news, emissions, artistes] = await Promise.all([
      client.request(readItems('news', { fields: ['slug'], filter: { status: { _eq: 'published' } }, limit: -1 })),
      client.request(readItems('emissions', { fields: ['slug'], filter: { status: { _eq: 'published' } }, limit: -1 })),
      client.request(readItems('artistes', { fields: ['slug'], filter: { status: { _eq: 'published' } }, limit: -1 })),
    ]);
  } catch {
    // Return static routes even if Directus is unreachable
  }

  const staticRoutes = [
    url('/', '1.0', 'daily'),
    url('/news-1', '0.9', 'daily'),
    url('/events-1', '0.8', 'weekly'),
    url('/emissions', '0.8', 'weekly'),
    url('/artistes-tous-1', '0.8', 'weekly'),
    url('/top10', '0.7', 'weekly'),
    url('/musiques-1', '0.7', 'weekly'),
    url('/ckoi', '0.6', 'daily'),
    url('/photos-1', '0.7', 'weekly'),
    url('/videos-1', '0.7', 'weekly'),
    url('/podcasts-1', '0.8', 'weekly'),
    url('/ondemand', '0.7', 'weekly'),
    url('/dedicaces-1', '0.6', 'weekly'),
    url('/livefeeds-1', '0.5', 'weekly'),
    url('/jeuxconcours-1', '0.6', 'monthly'),
    url('/equipes-1', '0.5', 'monthly'),
    url('/contact', '0.5', 'monthly'),
  ];

  const dynamicRoutes = [
    ...(news || []).map((n) => url(`/news-1/${n.slug}`, '0.7', 'monthly')),
    ...(emissions || []).map((e) => url(`/emissions/${e.slug}`, '0.7', 'monthly')),
    ...(artistes || []).map((a) => url(`/artistes-tous-1/${a.slug}`, '0.7', 'monthly')),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticRoutes, ...dynamicRoutes].join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'max-age=3600',
    },
  });
};