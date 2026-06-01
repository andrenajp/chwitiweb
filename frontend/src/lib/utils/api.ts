import { getPublicClient } from './directus';
import { readItems } from '@directus/sdk';

export async function fetchFromDirectus<T>(
  collection: string,
  options: Record<string, unknown> = {},
  fetchFn: typeof fetch = fetch
): Promise<T[]> {
  const client = getPublicClient(fetchFn);
  const result = await client.request(readItems(collection, options as any));
  return result as T[];
}

export function getDirectusAssetUrl(
  fileId: string,
  width?: number,
  height?: number,
  fit: 'cover' | 'contain' | 'inside' = 'cover'
): string {
  const baseUrl = import.meta.env.PUBLIC_DIRECTUS_URL || 'https://chwitiweb.com/api';
  if (!fileId) return '';
  let url = `${baseUrl}/assets/${fileId}`;
  const params: string[] = [];
  if (width) params.push(`width=${width}`);
  if (height) params.push(`height=${height}`);
  if (width || height) params.push(`fit=${fit}`);
  if (params.length > 0) url += '?' + params.join('&');
  return url;
}

export function formatDate(dateStr: string, locale: string = 'fr-FR'): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatTime(timeStr: string): string {
  return timeStr;
}