/// <reference types="@sveltejs/kit" />

declare namespace App {}

declare module '$env/static/public' {
  export const PUBLIC_DIRECTUS_URL: string;
  export const PUBLIC_AZURACAST_URL: string;
}