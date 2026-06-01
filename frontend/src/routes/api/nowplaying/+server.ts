import type { RequestHandler } from './$types';
import type { AzuraCastNowPlaying } from '$lib/types/azuracast';

const AZURACAST_API = 'https://radio.chwitiweb.com/api';
const CACHE_DURATION = 25;
let cachedData: AzuraCastNowPlaying | null = null;
let lastFetch = 0;

export const GET: RequestHandler = async ({ fetch }) => {
  const now = Math.floor(Date.now() / 1000);

  if (cachedData && now - lastFetch < CACHE_DURATION) {
    return new Response(JSON.stringify(cachedData), {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': `public, max-age=${CACHE_DURATION}`,
      },
    });
  }

  try {
    const response = await fetch(`${AZURACAST_API}/nowplaying/chwitiweb`);
    if (!response.ok) {
      throw new Error(`AzuraCast API returned ${response.status}`);
    }
    const data: AzuraCastNowPlaying = await response.json();
    cachedData = data;
    lastFetch = now;

    return new Response(JSON.stringify(data), {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': `public, max-age=${CACHE_DURATION}`,
      },
    });
  } catch (error) {
    if (cachedData) {
      return new Response(JSON.stringify(cachedData), {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
      });
    }
    return new Response(JSON.stringify({ error: 'Failed to fetch now playing data' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};