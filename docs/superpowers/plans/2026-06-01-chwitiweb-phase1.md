# Chwitiweb Phase 1 - Infrastructure + Layout + Lecteur Radio

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up the complete project foundation: Docker Compose infrastructure, Directus CMS with schema, SvelteKit frontend with base layout (header/footer/navigation), and a functional radio player connected to AzuraCast API.

**Architecture:** Monolithic deployment via Docker Compose. Nginx reverse proxy routes `/` to SvelteKit (port 3000), `/api` and `/admin` to Directus (port 8055). SvelteKit uses SSR to fetch content from Directus API. Radio player polls AzuraCast API via a server-side proxy to avoid CORS.

**Tech Stack:** SvelteKit, Directus, PostgreSQL, Nginx, Docker Compose, Tailwind CSS, Howler.js, Swiper.js, TypeScript

---

## File Structure

```
chwiti-web/
├── docker-compose.yml                    # All services orchestrated
├── .env                                  # Environment variables
├── nginx/
│   └── nginx.conf                        # Reverse proxy config
├── directus/
│   └── snapshots/
│       └── schema.yaml                   # Initial schema snapshot
├── frontend/
│   ├── Dockerfile                        # SvelteKit Docker build
│   ├── package.json
│   ├── svelte.config.js
│   ├── tailwind.config.ts
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── src/
│   │   ├── app.html
│   │   ├── app.css                       # Tailwind imports + custom
│   │   ├── routes/
│   │   │   ├── +layout.svelte            # Global layout
│   │   │   ├── +layout.ts                # Load user session + Directus client
│   │   │   ├── +page.svelte              # Homepage placeholder
│   │   │   └── api/
│   │   │       └── nowplaying/
│   │   │           └── +server.ts         # AzuraCast API proxy
│   │   └── lib/
│   │       ├── components/
│   │       │   ├── RadioPlayer.svelte     # Persistent audio player
│   │       │   ├── SiteHeader.svelte      # Navigation header
│   │       │   ├── SiteFooter.svelte      # Footer
│   │       │   ├── NavMenu.svelte         # Desktop nav
│   │       │   ├── MobileMenu.svelte      # Mobile nav (hamburger)
│   │       │   └── SocialLinks.svelte     # Social media links
│   │       ├── stores/
│   │       │   ├── radio.ts               # Radio player state store
│   │       │   └── auth.ts                # Auth state store
│   │       ├── utils/
│   │       │   ├── directus.ts            # Directus SDK client
│   │       │   ├── format.ts             # Date/time formatters
│   │       │   └── api.ts                 # Generic fetch helpers
│   │       └── types/
│   │           ├── directus.ts             # Directus response types
│   │           └── azuracast.ts           # AzuraCast API types
│   └── static/
│       ├── favicon.ico                    # Will use chwitiweb favicon
│       ├── robots.txt
│       └── manifest.json                  # PWA manifest
└── docs/
    └── superpowers/
        ├── specs/
        │   └── 2026-06-01-chwitiweb-directus-design.md
        └── plans/
            └── 2026-06-01-chwitiweb-phase1.md
```

---

### Task 1: Initialize SvelteKit Project

**Files:**
- Create: `frontend/package.json`
- Create: `frontend/svelte.config.js`
- Create: `frontend/vite.config.ts`
- Create: `frontend/tsconfig.json`
- Create: `frontend/src/app.html`
- Create: `frontend/src/app.css`

- [ ] **Step 1: Create SvelteKit project**

```bash
cd "/Users/andrena/Documents/chwiti web"
npx sv create frontend --template minimal --types ts
```

Choose minimal template, TypeScript. This creates the base project structure.

- [ ] **Step 2: Install core dependencies**

```bash
cd frontend
npm install @directus/sdk tailwindcss @tailwindcss/vite howler swiper
npm install -D @types/howler
```

- [ ] **Step 3: Configure Tailwind CSS**

Create `frontend/src/app.css`:

```css
@import 'tailwindcss';

@theme {
  --color-bg-primary: #040504;
  --color-bg-card: #1a1919;
  --color-bg-card-hover: #2a2828;
  --color-bg-input: #1d1d1d;
  --color-green-primary: #1f6b06;
  --color-green-light: #76ed02;
  --color-green-neon: #bbff00;
  --color-yellow: #dbdd18;
  --color-yellow-green: #d1ff00;
  --color-text-primary: #e8dede;
  --color-text-secondary: #bad904;
  --color-text-muted: #807a7a;
  --color-border: #3d3535;
  --color-accent: #89b60b;

  --font-heading: 'Oswald', sans-serif;
  --font-body: 'Inter', 'Nunito', sans-serif;
}
```

- [ ] **Step 4: Configure SvelteKit adapter**

Update `frontend/svelte.config.js`:

```js
import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite/kit';

export default {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({
      out: 'build',
      precompress: true,
      envPrefix: 'PUBLIC_',
    }),
  },
};
```

- [ ] **Step 5: Create base app.html**

Replace `frontend/src/app.html`:

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" href="%sveltekit.assets%/favicon.ico" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
    %sveltekit.head%
  </head>
  <body class="bg-bg-primary text-text-primary font-body">
    <div style="display: contents">%sveltekit.body%</div>
  </body>
</html>
```

- [ ] **Step 6: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git init
git add .
git commit -m "feat: initialize SvelteKit project with Tailwind and TypeScript"
```

---

### Task 2: Create Docker Compose Infrastructure

**Files:**
- Create: `.env`
- Create: `docker-compose.yml`
- Create: `nginx/nginx.conf`
- Create: `frontend/Dockerfile`

- [ ] **Step 1: Create .env file**

Create `.env`:

```env
# Directus
DIRECTUS_URL=http://directus:8055
DIRECTUS_PUBLIC_URL=https://chwitiweb.com/api
DIRECTUS_ADMIN_EMAIL=admin@chwitiweb.com
DIRECTUS_ADMIN_PASSWORD=ChangeMe1234!
DIRECTUS_DB_CLIENT=pg
DIRECTUS_DB_HOST=postgres
DIRECTUS_DB_PORT=5432
DIRECTUS_DB_DATABASE=chwitiweb
DIRECTUS_DB_USER=chwitiweb
DIRECTUS_DB_PASSWORD=ChangeMe1234!
DIRECTUS_KEY=change-me-to-a-random-string-32-chars
DIRECTUS_SECRET=change-me-to-another-random-32chars

# PostgreSQL
POSTGRES_DB=chwitiweb
POSTGRES_USER=chwitiweb
POSTGRES_PASSWORD=ChangeMe1234!

# SvelteKit
PUBLIC_DIRECTUS_URL=https://chwitiweb.com/api
PUBLIC_AZURACAST_URL=https://radio.chwitiweb.com
AZURACAST_API_KEY=

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
```

- [ ] **Step 2: Create docker-compose.yml**

```yaml
version: '3.8'

services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
      - ./nginx/certs:/etc/nginx/certs:ro
    depends_on:
      - frontend
      - directus
    restart: unless-stopped
    networks:
      - chwitiweb

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    environment:
      - PUBLIC_DIRECTUS_URL=${PUBLIC_DIRECTUS_URL}
      - PUBLIC_AZURACAST_URL=${PUBLIC_AZURACAST_URL}
    expose:
      - "3000"
    restart: unless-stopped
    networks:
      - chwitiweb

  directus:
    image: directus/directus:latest
    ports:
      - "8055:8055"
    volumes:
      - ./directus/uploads:/directus/uploads
      - ./directus/snapshots:/directus/snapshots
    environment:
      - KEY=${DIRECTUS_KEY}
      - SECRET=${DIRECTUS_SECRET}
      - ADMIN_EMAIL=${DIRECTUS_ADMIN_EMAIL}
      - ADMIN_PASSWORD=${DIRECTUS_ADMIN_PASSWORD}
      - DB_CLIENT=${DIRECTUS_DB_CLIENT}
      - DB_HOST=${DIRECTUS_DB_HOST}
      - DB_PORT=${DIRECTUS_DB_PORT}
      - DB_DATABASE=${DIRECTUS_DB_DATABASE}
      - DB_USER=${DIRECTUS_DB_USER}
      - DB_PASSWORD=${DIRECTUS_DB_PASSWORD}
      - WEBSITE_URL=https://chwitiweb.com
      - PUBLIC_URL=https://chwitiweb.com
      - CORS_ENABLED=true
      - CORS_ORIGIN=https://chwitiweb.com
    depends_on:
      - postgres
      - redis
    restart: unless-stopped
    networks:
      - chwitiweb

  postgres:
    image: postgres:16-alpine
    environment:
      - POSTGRES_DB=${POSTGRES_DB}
      - POSTGRES_USER=${POSTGRES_USER}
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
    volumes:
      - pgdata:/var/lib/postgresql/data
    restart: unless-stopped
    networks:
      - chwitiweb

  redis:
    image: redis:7-alpine
    volumes:
      - redisdata:/data
    restart: unless-stopped
    networks:
      - chwitiweb

volumes:
  pgdata:
  redisdata:

networks:
  chwitiweb:
    driver: bridge
```

- [ ] **Step 3: Create Nginx configuration**

Create `nginx/nginx.conf`:

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=30r/m;

    upstream sveltekit {
        server frontend:3000;
    }

    upstream directus {
        server directus:8055;
    }

    server {
        listen 80;
        server_name chwitiweb.com www.chwitiweb.com;

        # Remove www redirect
        if ($host = www.chwitiweb.com) {
            return 301 https://chwitiweb.com$request_uri;
        }

        client_max_body_size 100M;

        # Directus Admin
        location /admin/ {
            proxy_pass http://directus/admin/;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Directus API
        location /api/ {
            limit_req zone=api burst=10 nodelay;
            proxy_pass http://directus/;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            rewrite ^/api/(.*) /$1 break;
        }

        # Directus assets
        location /assets/ {
            proxy_pass http://directus/assets/;
            proxy_set_header Host $host;
        }

        # SvelteKit (everything else)
        location / {
            proxy_pass http://sveltekit;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_set_header X-Request-Base http://$host;
        }
    }
}
```

- [ ] **Step 4: Create SvelteKit Dockerfile**

Create `frontend/Dockerfile`:

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/build ./build
COPY --from=builder /app/package.json .
RUN npm install --production
EXPOSE 3000
ENV HOST=0.0.0.0
ENV PORT=3000
CMD ["node", "build"]
```

- [ ] **Step 5: Create .dockerignore**

Create `frontend/.dockerignore`:

```
node_modules
.svelte-kit
build
.env
.env.*
```

- [ ] **Step 6: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add .env docker-compose.yml nginx/ frontend/Dockerfile frontend/.dockerignore
git commit -m "feat: add Docker Compose infrastructure with nginx, Directus, PostgreSQL"
```

---

### Task 3: Directus SDK Client & Types

**Files:**
- Create: `frontend/src/lib/utils/directus.ts`
- Create: `frontend/src/lib/types/directus.ts`
- Create: `frontend/src/lib/types/azuracast.ts`
- Create: `frontend/src/lib/utils/api.ts`

- [ ] **Step 1: Create Directus SDK client**

Create `frontend/src/lib/utils/directus.ts`:

```typescript
import { createDirectus, rest, readItems } from '@directus/sdk';
import { DIRECTUS_URL } from '$env/static/private';

export const directusUrl = DIRECTUS_URL || 'http://directus:8055';

export const client = createDirectus(directusUrl).with(rest());

export function getPublicClient(fetchFn: typeof fetch) {
  return createDirectus(directusUrl).with(rest()).with((_, options) => {
    options.fetch = fetchFn;
    return options;
  });
}
```

- [ ] **Step 2: Create Directus types**

Create `frontend/src/lib/types/directus.ts`:

```typescript
export interface NewsItem {
  id: number;
  titre: string;
  slug: string;
  contenu: string;
  image: string;
  date_publication: string;
  auteur: string;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  meta_description: string;
}

export interface EventItem {
  id: number;
  titre: string;
  slug: string;
  description: string;
  date_debut: string;
  date_fin: string;
  lieu: string;
  ville: string;
  pays: string;
  image: string;
  url_billetterie: string;
  status: 'draft' | 'published';
}

export interface Emission {
  id: number;
  titre: string;
  slug: string;
  description: string;
  jour_semaine: string;
  heure_debut: string;
  heure_fin: string;
  image: string;
  animateurs: Equipe[];
  replay_url: string;
  status: 'draft' | 'published';
}

export interface Equipe {
  id: number;
  nom: string;
  slug: string;
  role: string;
  bio: string;
  photo: string;
  reseaux_sociaux: Record<string, string>;
  status: string;
  sort: number;
}

export interface Artiste {
  id: number;
  nom: string;
  slug: string;
  bio: string;
  photo: string;
  genre: string;
  pays: string;
  reseaux_sociaux: Record<string, string>;
  status: string;
}

export interface Musique {
  id: number;
  titre: string;
  artiste: number | Artiste;
  album: string;
  pochette: string;
  fichier_audio: string;
  duree: number;
  genre: string;
  position_classement: number | null;
  status: string;
}

export interface Dedication {
  id: number;
  nom: string;
  message: string;
  morceau_demande: string;
  status: 'pending' | 'approved' | 'rejected';
  date_created: string;
  utilisateur: number | null;
}

export interface SliderAccueil {
  id: number;
  image: string;
  url: string;
  titre: string;
  ordre: number;
  actif: boolean;
}

export interface PhotoAlbum {
  id: number;
  titre: string;
  slug: string;
  description: string;
  couverture: string;
  date: string;
  status: string;
}

export interface Photo {
  id: number;
  titre: string;
  album: number | PhotoAlbum;
  image: string;
  legende: string;
  date: string;
  sort: number;
}

export interface Video {
  id: number;
  titre: string;
  slug: string;
  description: string;
  url_video: string;
  image_miniature: string;
  date_publication: string;
  status: string;
}

export interface Livefeed {
  id: number;
  plateforme: string;
  url: string;
  titre: string;
  icone: string;
  ordre: number;
  actif: boolean;
}

export interface JeuConcours {
  id: number;
  titre: string;
  slug: string;
  description: string;
  regles: string;
  date_debut: string;
  date_fin: string;
  image: string;
  prix: string;
  status: string;
}

export interface MessageContact {
  id: number;
  nom: string;
  email: string;
  sujet: string;
  message: string;
  date_created: string;
  lu: boolean;
}

export interface DirectusFile {
  id: string;
  type: string;
  title: string;
  width: number;
  height: number;
}
```

- [ ] **Step 3: Create AzuraCast types**

Create `frontend/src/lib/types/azuracast.ts`:

```typescript
export interface AzuraCastNowPlaying {
  station: AzuraCastStation;
  listeners: AzuraCastListeners;
  live: AzuraCastLive;
  now_playing: AzuraCastNowPlayingTrack;
  playing_next: AzuraCastPlayingNext | null;
  song_history: AzuraCastSongHistory[];
  is_online: boolean;
}

export interface AzuraCastStation {
  id: number;
  name: string;
  shortcode: string;
  description: string;
  listen_url: string;
  url: string;
  public_player_url: string;
  is_public: boolean;
  mounts: AzuraCastMount[];
  hls_enabled: boolean;
  hls_url: string | null;
}

export interface AzuraCastMount {
  id: number;
  name: string;
  url: string;
  bitrate: number;
  format: string;
  listeners: { total: number; unique: number; current: number };
  path: string;
  is_default: boolean;
}

export interface AzuraCastListeners {
  total: number;
  unique: number;
  current: number;
}

export interface AzuraCastLive {
  is_live: boolean;
  streamer_name: string;
  broadcast_start: string | null;
  art: string | null;
}

export interface AzuraCastSong {
  id: string;
  art: string;
  text: string;
  artist: string;
  title: string;
  album: string;
  genre: string;
}

export interface AzuraCastNowPlayingTrack {
  sh_id: number;
  played_at: number;
  duration: number;
  playlist: string;
  streamer: string;
  is_request: boolean;
  song: AzuraCastSong;
  elapsed: number;
  remaining: number;
}

export interface AzuraCastPlayingNext {
  cued_at: number;
  played_at: number;
  duration: number;
  playlist: string;
  is_request: boolean;
  song: AzuraCastSong;
}

export interface AzuraCastSongHistory {
  sh_id: number;
  played_at: number;
  duration: number;
  playlist: string;
  streamer: string;
  is_request: boolean;
  song: AzuraCastSong;
}
```

- [ ] **Step 4: Create API helpers**

Create `frontend/src/lib/utils/api.ts`:

```typescript
import { getPublicClient } from './directus';

export async function fetchFromDirectus<T>(
  collection: string,
  options: Record<string, unknown> = {},
  fetchFn: typeof fetch = fetch
): Promise<T[]> {
  const client = getPublicClient(fetchFn);
  const result = await client.request(readItems(collection, options as any));
  return result as T[];
}

export function getDirectusAssetUrl(fileId: string, width?: number, height?: number, fit: 'cover' | 'contain' | 'inside' = 'cover'): string {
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
```

- [ ] **Step 5: Add SvelteKit env types**

Create `frontend/src/env.d.ts` (or update existing):

```typescript
/// <reference types="@sveltejs/kit" />

declare module '$env/static/private' {
  export const DIRECTUS_URL: string;
}

declare module '$env/static/public' {
  export const PUBLIC_DIRECTUS_URL: string;
  export const PUBLIC_AZURACAST_URL: string;
}
```

- [ ] **Step 6: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/lib/
git commit -m "feat: add Directus SDK client, types, and API helpers"
```

---

### Task 4: Radio Player Store & AzuraCast Proxy

**Files:**
- Create: `frontend/src/lib/stores/radio.ts`
- Create: `frontend/src/routes/api/nowplaying/+server.ts`

- [ ] **Step 1: Create radio store**

Create `frontend/src/lib/stores/radio.ts`:

```typescript
import { writable, derived } from 'svelte/store';
import type { AzuraCastNowPlaying, AzuraCastSong } from '$lib/types/azuracast';

interface RadioState {
  isPlaying: boolean;
  volume: number;
  isLoading: boolean;
  nowPlaying: AzuraCastNowPlaying | null;
  error: string | null;
}

function createRadioStore() {
  const { subscribe, set, update } = writable<RadioState>({
    isPlaying: false,
    volume: 80,
    isLoading: false,
    nowPlaying: null,
    error: null,
  });

  let audio: HTMLAudioElement | null = null;
  let pollInterval: ReturnType<typeof setInterval> | null = null;
  const STREAM_URL = 'https://radio.chwitiweb.com/listen/chwitiweb/radio.mp3';

  async function fetchNowPlaying() {
    try {
      const response = await fetch('/api/nowplaying');
      if (!response.ok) throw new Error('Failed to fetch now playing');
      const data: AzuraCastNowPlaying = await response.json();
      update((state) => ({ ...state, nowPlaying: data, error: null }));
    } catch (err) {
      update((state) => ({
        ...state,
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  }

  function startPolling() {
    fetchNowPlaying();
    pollInterval = setInterval(fetchNowPlaying, 30000);
  }

  function stopPolling() {
    if (pollInterval) {
      clearInterval(pollInterval);
      pollInterval = null;
    }
  }

  function play() {
    if (!audio) {
      audio = new Audio(STREAM_URL);
      audio.volume = 0.8;
      audio.addEventListener('playing', () => {
        update((state) => ({ ...state, isPlaying: true, isLoading: false }));
      });
      audio.addEventListener('waiting', () => {
        update((state) => ({ ...state, isLoading: true }));
      });
      audio.addEventListener('error', () => {
        update((state) => ({
          ...state,
          isPlaying: false,
          isLoading: false,
          error: 'Stream error',
        }));
      });
    }
    update((state) => ({ ...state, isLoading: true }));
    audio.play().catch(() => {
      update((state) => ({ ...state, isLoading: false, isPlaying: false }));
    });
    startPolling();
  }

  function pause() {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      update((state) => ({ ...state, isPlaying: false }));
    }
    stopPolling();
  }

  function toggle() {
    let currentState: RadioState | undefined;
    const unsub = subscribe((state) => (currentState = state));
    unsub();
    if (currentState?.isPlaying) {
      pause();
    } else {
      play();
    }
  }

  function setVolume(volume: number) {
    if (audio) {
      audio.volume = volume / 100;
    }
    update((state) => ({ ...state, volume }));
  }

  return {
    subscribe,
    play,
    pause,
    toggle,
    setVolume,
    fetchNowPlaying,
  };
}

export const radio = createRadioStore();

export const currentSong = derived(radio, ($radio) => {
  if (!$radio.nowPlaying?.now_playing?.song) return null;
  return $radio.nowPlaying.now_playing.song;
});

export const isLive = derived(radio, ($radio) => {
  return $radio.nowPlaying?.live?.is_live ?? false;
});

export const currentListeners = derived(radio, ($radio) => {
  return $radio.nowPlaying?.listeners?.current ?? 0;
});

export const songHistory = derived(radio, ($radio) => {
  return $radio.nowPlaying?.song_history ?? [];
});

export const streamUrl = 'https://radio.chwitiweb.com/listen/chwitiweb/radio.mp3';
```

- [ ] **Step 2: Create AzuraCast proxy endpoint**

Create `frontend/src/routes/api/nowplaying/+server.ts`:

```typescript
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
```

- [ ] **Step 3: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/lib/stores/radio.ts frontend/src/routes/api/nowplaying/
git commit -m "feat: add radio player store with AzuraCast API proxy"
```

---

### Task 5: Auth Store

**Files:**
- Create: `frontend/src/lib/stores/auth.ts`

- [ ] **Step 1: Create auth store**

Create `frontend/src/lib/stores/auth.ts`:

```typescript
import { writable, derived } from 'svelte/store';
import { DIRECTUS_URL } from '$env/static/private';

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string | null;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

function createAuthStore() {
  const { subscribe, set, update } = writable<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
  });

  async function login(email: string, password: string) {
    update((state) => ({ ...state, isLoading: true }));

    try {
      const response = await fetch(`${import.meta.env.PUBLIC_DIRECTUS_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.errors?.[0]?.message || 'Login failed');
      }

      const { data } = await response.json();

      if (typeof window !== 'undefined') {
        document.cookie = `directus_token=${data.access_token}; path=/; max-age=${data.expires}; SameSite=Lax`;
      }

      update((state) => ({
        ...state,
        token: data.access_token,
        isAuthenticated: true,
        isLoading: false,
      }));

      await fetchUser(data.access_token);
    } catch (error) {
      update((state) => ({
        ...state,
        isLoading: false,
        isAuthenticated: false,
        token: null,
        user: null,
      }));
      throw error;
    }
  }

  async function fetchUser(token: string) {
    try {
      const response = await fetch(`${import.meta.env.PUBLIC_DIRECTUS_URL}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const { data } = await response.json();
        update((state) => ({ ...state, user: data }));
      }
    } catch {
      // User fetch failed, still authenticated via token
    }
  }

  async function logout() {
    if (typeof window !== 'undefined') {
      document.cookie = 'directus_token=; path=/; max-age=0';
    }
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  }

  async function register(email: string, password: string, first_name: string, last_name: string) {
    const response = await fetch(`${import.meta.env.PUBLIC_DIRECTUS_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password,
        first_name,
        last_name,
        role: 'member',
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.errors?.[0]?.message || 'Registration failed');
    }

    return await login(email, password);
  }

  return {
    subscribe,
    login,
    logout,
    register,
    fetchUser,
  };
}

export const auth = createAuthStore();

export const userName = derived(auth, ($auth) => {
  if (!$auth.user) return '';
  return `${$auth.user.first_name} ${$auth.user.last_name}`.trim() || $auth.user.email;
});
```

- [ ] **Step 2: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/lib/stores/auth.ts
git commit -m "feat: add auth store with Directus login/register/logout"
```

---

### Task 6: SiteHeader Component

**Files:**
- Create: `frontend/src/lib/components/SiteHeader.svelte`
- Create: `frontend/src/lib/components/NavMenu.svelte`
- Create: `frontend/src/lib/components/MobileMenu.svelte`
- Create: `frontend/src/lib/components/SocialLinks.svelte`

- [ ] **Step 1: Create SocialLinks component**

Create `frontend/src/lib/components/SocialLinks.svelte`:

```svelte
<script lang="ts">
  interface Props {
    variant?: 'header' | 'footer' | 'mobile';
  }

  let { variant = 'header' }: Props = $props();

  const socialLinks = [
    { platform: 'facebook', url: 'https://www.facebook.com/chwitiweb', icon: 'fa-facebook-f', label: 'Facebook' },
    { platform: 'youtube', url: 'https://www.youtube.com/channel/UCjuXTtMmWkNW9cXRAdHBK-Q', icon: 'fa-youtube', label: 'YouTube' },
    { platform: 'twitter', url: 'https://twitter.com/chwitiweb', icon: 'fa-x-twitter', label: 'X (Twitter)' },
    { platform: 'instagram', url: 'https://instagram.com/chwitiweb', icon: 'fa-instagram', label: 'Instagram' },
    { platform: 'snapchat', url: 'https://www.snapchat.com/add/chwitiweb', icon: 'fa-snapchat', label: 'Snapchat' },
    { platform: 'apple', url: 'https://itunes.apple.com/fr/app/chwitiweb/id1451952104', icon: 'fa-apple', label: 'App Store' },
    { platform: 'android', url: 'https://play.google.com/store/apps/details?id=com.icreo.chwitiweb', icon: 'fa-android', label: 'Google Play' },
  ];

  const sizeClasses = {
    header: 'text-sm gap-3',
    footer: 'text-lg gap-4',
    mobile: 'text-xl gap-4',
  };

  const iconClasses = {
    header: 'w-8 h-8',
    footer: 'w-10 h-10',
    mobile: 'w-10 h-10',
  };
</script>

<div class="flex items-center {sizeClasses[variant]}">
  {#each socialLinks as link}
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      title={link.label}
      class="flex items-center justify-center {iconClasses[variant]} rounded-full
             text-green-neon hover:text-yellow
             transition-colors duration-200
             {variant === 'header' ? 'hover:bg-green-primary/20' : ''}"
    >
      <i class="fab {link.icon}"></i>
    </a>
  {/each}
</div>
```

- [ ] **Step 2: Create NavMenu component**

Create `frontend/src/lib/components/NavMenu.svelte`:

```svelte
<script lang="ts">
  const menuItems = [
    { label: 'Accueil', href: '/' },
    {
      label: 'Radio',
      href: '/news-1',
      children: [
        { label: 'Actualités', href: '/news-1' },
        { label: 'Évènements', href: '/events-1' },
        { label: 'Équipes', href: '/equipes-1' },
        { label: 'Émissions', href: '/emissions' },
      ],
    },
    {
      label: 'Musique',
      href: '/emissions',
      children: [
        { label: 'Top 10', href: '/top10' },
        { label: 'Artistes', href: '/artistes-tous-1' },
        { label: 'Playlist', href: '/musiques-1' },
        { label: 'Titres diffusés', href: '/ckoi' },
      ],
    },
    {
      label: 'Médias',
      href: '/photos-1',
      children: [
        { label: 'Photos', href: '/photos-1' },
        { label: 'Réseaux sociaux', href: '/livefeeds-1' },
        { label: 'Podcasts', href: '/podcasts-1' },
        { label: 'Vidéos', href: '/videos-1' },
      ],
    },
    {
      label: 'Participez',
      href: '/dedicaces-1',
      children: [
        { label: 'Dédicaces', href: '/dedicaces-1' },
        { label: 'Jeux Concours', href: '/jeuxconcours-1' },
      ],
    },
    { label: 'Contact', href: '/contact' },
  ];
</script>

<nav class="hidden lg:flex items-center gap-1">
  {#each menuItems as item}
    {#if item.children}
      <div class="group relative">
        <a
          href={item.href}
          class="px-3 py-2 text-sm font-heading font-semibold uppercase tracking-wider
                 text-text-primary hover:text-yellow transition-colors duration-200
                 flex items-center gap-1"
        >
          {item.label}
          <i class="fas fa-chevron-down text-[10px] transition-transform duration-200 group-hover:rotate-180"></i>
        </a>
        <div
          class="absolute top-full left-0 invisible opacity-0
                 group-hover:visible group-hover:opacity-100
                 transition-all duration-200 z-50
                 bg-bg-card border border-border rounded-lg shadow-xl
                 min-w-[200px] py-2"
        >
          {#each item.children as child}
            <a
              href={child.href}
              class="block px-4 py-2 text-sm text-text-primary hover:text-yellow
                     hover:bg-green-primary/20 transition-colors duration-150"
            >
              {child.label}
            </a>
          {/each}
        </div>
      </div>
    {:else}
      <a
        href={item.href}
        class="px-3 py-2 text-sm font-heading font-semibold uppercase tracking-wider
               text-text-primary hover:text-yellow transition-colors duration-200"
      >
        {item.label}
      </a>
    {/if}
  {/each}
</nav>
```

- [ ] **Step 3: Create MobileMenu component**

Create `frontend/src/lib/components/MobileMenu.svelte`:

```svelte
<script lang="ts">
  interface Props {
    isOpen: boolean;
    onClose: () => void;
  }

  let { isOpen, onClose }: Props = $props();

  const menuItems = [
    { label: 'Accueil', href: '/' },
    { label: 'Actualités', href: '/news-1' },
    { label: 'Évènements', href: '/events-1' },
    { label: 'Équipes', href: '/equipes-1' },
    { label: 'Émissions', href: '/emissions' },
    { label: 'Top 10', href: '/top10' },
    { label: 'Artistes', href: '/artistes-tous-1' },
    { label: 'Playlist', href: '/musiques-1' },
    { label: 'Titres diffusés', href: '/ckoi' },
    { label: 'Photos', href: '/photos-1' },
    { label: 'Podcasts', href: '/podcasts-1' },
    { label: 'Vidéos', href: '/videos-1' },
    { label: 'Dédicaces', href: '/dedicaces-1' },
    { label: 'Jeux Concours', href: '/jeuxconcours-1' },
    { label: 'Contact', href: '/contact' },
  ];
</script>

{#if isOpen}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="fixed inset-0 bg-black/60 z-40 lg:hidden"
    onclick={onClose}
    onkeydown={(e) => e.key === 'Escape' && onClose()}
  ></div>
{/if}

<div
  class="fixed top-0 left-0 h-full w-[280px] bg-bg-card z-50 transform transition-transform duration-300
         {isOpen ? 'translate-x-0' : '-translate-x-full'}
         lg:hidden overflow-y-auto"
>
  <div class="flex items-center justify-between p-4 border-b border-border">
    <a href="/" onclick={onClose}>
      <img
        src="https://chwitiweb.com/upload/design/5c71e63a8dd593.68475244.png"
        alt="Chwitiweb"
        class="h-10"
      />
    </a>
    <button onclick={onClose} class="text-text-primary hover:text-yellow p-2" aria-label="Fermer">
      <i class="fas fa-times text-xl"></i>
    </button>
  </div>

  <nav class="py-4">
    {#each menuItems as item}
      <a
        href={item.href}
        onclick={onClose}
        class="block px-6 py-3 text-text-primary hover:text-yellow hover:bg-green-primary/20
               font-heading font-semibold uppercase text-sm tracking-wider
               transition-colors duration-150 border-b border-border/50"
      >
        {item.label}
      </a>
    {/each}
  </nav>

  <div class="px-6 py-4 border-t border-border">
    <a
      href="/auth/login"
      class="block w-full py-3 text-center bg-green-primary text-white font-heading font-semibold
             uppercase rounded-lg hover:bg-green-light transition-colors duration-200"
    >
      Se connecter
    </a>
  </div>
</div>
```

- [ ] **Step 4: Create SiteHeader component**

Create `frontend/src/lib/components/SiteHeader.svelte`:

```svelte
<script lang="ts">
  import NavMenu from './NavMenu.svelte';
  import MobileMenu from './MobileMenu.svelte';
  import SocialLinks from './SocialLinks.svelte';
  import { radio, currentSong } from '$lib/stores/radio';

  let mobileMenuOpen = $state(false);

  const logoUrl = 'https://chwitiweb.com/upload/design/5c71e63a8dd593.68475244.png';

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }
</script>

<header class="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-border">
  <div class="max-w-7xl mx-auto px-4">
    <div class="flex items-center justify-between h-16 lg:h-20">
      <!-- Logo -->
      <a href="/" class="flex-shrink-0">
        <img
          src={logoUrl}
          alt="Chwitiweb.com - webradio 100% reggae"
          class="h-10 lg:h-14 w-auto"
        />
      </a>

      <!-- Desktop Nav -->
      <NavMenu />

      <!-- Header Right -->
      <div class="flex items-center gap-3">
        <!-- Social Links (desktop) -->
        <div class="hidden xl:block">
          <SocialLinks variant="header" />
        </div>

        <!-- Member button -->
        <a
          href="/auth/login"
          class="hidden lg:inline-flex items-center gap-2 px-3 py-1.5
                 bg-green-primary text-white text-sm font-heading font-semibold
                 uppercase rounded hover:bg-green-light transition-colors duration-200"
        >
          <i class="fas fa-user"></i>
          <span>Espace membre</span>
        </a>

        <!-- Search -->
        <button
          class="text-text-primary hover:text-yellow transition-colors duration-200 p-2"
          aria-label="Rechercher"
        >
          <i class="fas fa-magnifying-glass"></i>
        </button>

        <!-- Mobile menu toggle -->
        <button
          onclick={toggleMobileMenu}
          class="lg:hidden text-green-neon hover:text-yellow transition-colors duration-200 p-2"
          aria-label="Menu"
        >
          <i class="fas fa-bars text-xl"></i>
        </button>
      </div>
    </div>
  </div>
</header>

<!-- Now Playing Bar -->
{#if $currentSong}
<div class="fixed top-16 lg:top-20 left-0 right-0 z-40 bg-bg-card/90 backdrop-blur-sm border-b border-border">
  <div class="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3">
    {#if $currentSong.art}
      <img
        src={$currentSong.art}
        alt={$currentSong.artist}
        class="w-10 h-10 rounded object-cover"
      />
    {:else}
      <div class="w-10 h-10 rounded bg-green-primary/30 flex items-center justify-center">
        <i class="fas fa-music text-green-light"></i>
      </div>
    {/if}
    <div class="flex-1 min-w-0">
      <p class="text-sm font-semibold text-text-primary truncate">
        {$currentSong.artist}
      </p>
      <p class="text-xs text-yellow truncate">
        {$currentSong.title}
      </p>
    </div>
  </div>
</div>
{/if}

<MobileMenu isOpen={mobileMenuOpen} onClose={() => (mobileMenuOpen = false)} />
```

- [ ] **Step 5: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/lib/components/SocialLinks.svelte frontend/src/lib/components/NavMenu.svelte frontend/src/lib/components/MobileMenu.svelte frontend/src/lib/components/SiteHeader.svelte
git commit -m "feat: add SiteHeader, NavMenu, MobileMenu, and SocialLinks components"
```

---

### Task 7: RadioPlayer Component

**Files:**
- Create: `frontend/src/lib/components/RadioPlayer.svelte`

- [ ] **Step 1: Create RadioPlayer component**

Create `frontend/src/lib/components/RadioPlayer.svelte`:

```svelte
<script lang="ts">
  import { radio, currentSong, currentListeners } from '$lib/stores/radio';

  let showVolume = $state(false);
  let showHistory = $state(false);
</script>

<div class="fixed bottom-0 left-0 right-0 z-50 bg-bg-card/95 backdrop-blur-md border-t border-border">
  <div class="max-w-7xl mx-auto px-4 py-3">
    <div class="flex items-center gap-4">
      <!-- Play/Pause Button -->
      <button
        onclick={() => radio.toggle()}
        class="flex-shrink-0 w-12 h-12 rounded-full bg-green-primary hover:bg-green-light
               text-white flex items-center justify-center transition-all duration-200
               {$radio.isLoading ? 'animate-pulse' : ''}"
        aria-label={$radio.isPlaying ? 'Pause' : 'Play'}
      >
        {#if $radio.isLoading}
          <i class="fas fa-spinner fa-spin"></i>
        {:else if $radio.isPlaying}
          <i class="fas fa-pause"></i>
        {:else}
          <i class="fas fa-play ml-0.5"></i>
        {/if}
      </button>

      <!-- Song Info -->
      <div class="flex-1 min-w-0">
        {#if $currentSong}
          <div class="flex items-center gap-3">
            {#if $currentSong.art}
              <img
                src={$currentSong.art}
                alt={$currentSong.artist}
                class="w-10 h-10 rounded object-cover hidden sm:block"
              />
            {/if}
            <div class="min-w-0">
              <p class="text-sm font-semibold text-text-primary truncate">
                {$currentSong.artist}
              </p>
              <p class="text-xs text-yellow truncate">
                {$currentSong.title}
                {#if $currentSong.album}
                  <span class="text-text-muted"> — {$currentSong.album}</span>
                {/if}
              </p>
            </div>
          </div>
        {:else}
          <p class="text-sm text-text-muted">Chwitiweb - 100% Reggae 24/7</p>
        {/if}
      </div>

      <!-- Live Badge -->
      {#if $radio.nowPlaying?.live?.is_live}
        <span class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded animate-pulse">
          <i class="fas fa-circle text-[8px]"></i> LIVE
        </span>
      {/if}

      <!-- Listeners -->
      {#if $currentListeners > 0}
        <span class="hidden md:flex items-center gap-1 text-xs text-text-muted">
          <i class="fas fa-headphones"></i>
          {$currentListeners}
        </span>
      {/if}

      <!-- History Toggle -->
      <button
        onclick={() => (showHistory = !showHistory)}
        class="hidden sm:flex items-center gap-1 px-2 py-1 text-xs text-text-muted
               hover:text-yellow transition-colors duration-200"
        title="Historique des titres"
      >
        <i class="fas fa-clock-rotate-left"></i>
        <span class="hidden lg:inline">Historique</span>
      </button>

      <!-- Volume -->
      <div class="relative hidden sm:block">
        <button
          onclick={() => (showVolume = !showVolume)}
          class="flex items-center text-text-muted hover:text-yellow transition-colors duration-200"
        >
          <i class="fas fa-volume-high"></i>
        </button>
        {#if showVolume}
          <div class="absolute bottom-full right-0 mb-2 bg-bg-card border border-border rounded-lg p-3 shadow-xl">
            <input
              type="range"
              min="0"
              max="100"
              value={$radio.volume}
              onchange={(e) => radio.setVolume(Number((e.target as HTMLInputElement).value))}
              class="w-24 accent-green-primary"
            />
          </div>
        {/if}
      </div>
    </div>
  </div>

  <!-- History Panel -->
  {#if showHistory && $radio.nowPlaying?.song_history}
    <div class="max-w-7xl mx-auto px-4 pb-3">
      <div class="bg-bg-primary rounded-lg border border-border p-3 max-h-48 overflow-y-auto">
        <h4 class="text-xs font-heading font-semibold text-yellow mb-2 uppercase">
          Derniers titres
        </h4>
        <div class="space-y-2">
          {#each $radio.nowPlaying.song_history.slice(0, 10) as track}
            <div class="flex items-center gap-2 text-sm">
              {#if track.song.art}
                <img src={track.song.art} alt="" class="w-8 h-8 rounded object-cover" />
              {:else}
                <div class="w-8 h-8 rounded bg-green-primary/30 flex items-center justify-center">
                  <i class="fas fa-music text-[10px] text-green-light"></i>
                </div>
              {/if}
              <div class="min-w-0">
                <p class="text-text-primary truncate text-xs font-semibold">{track.song.artist}</p>
                <p class="text-text-muted truncate text-xs">{track.song.title}</p>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  {/if}
</div>
```

- [ ] **Step 2: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/lib/components/RadioPlayer.svelte
git commit -m "feat: add RadioPlayer component with play/pause, volume, and song history"
```

---

### Task 8: SiteFooter Component

**Files:**
- Create: `frontend/src/lib/components/SiteFooter.svelte`

- [ ] **Step 1: Create SiteFooter component**

Create `frontend/src/lib/components/SiteFooter.svelte`:

```svelte
<script lang="ts">
  import SocialLinks from './SocialLinks.svelte';

  const currentYear = new Date().getFullYear();

  const menuSections = [
    {
      title: 'Radio',
      links: [
        { label: 'Actualités', href: '/news-1' },
        { label: 'Évènements', href: '/events-1' },
        { label: 'Équipes', href: '/equipes-1' },
        { label: 'Émissions', href: '/emissions' },
      ],
    },
    {
      title: 'Musique',
      links: [
        { label: 'Top 10', href: '/top10' },
        { label: 'Artistes', href: '/artistes-tous-1' },
        { label: 'Playlist', href: '/musiques-1' },
        { label: "Titres diffusés", href: '/ckoi' },
      ],
    },
    {
      title: 'Médias',
      links: [
        { label: 'Photos', href: '/photos-1' },
        { label: 'Podcasts', href: '/podcasts-1' },
        { label: 'Vidéos', href: '/videos-1' },
      ],
    },
    {
      title: 'Participez',
      links: [
        { label: 'Dédicaces', href: '/dedicaces-1' },
        { label: 'Jeux Concours', href: '/jeuxconcours-1' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ];
</script>

<footer id="newbottom" class="bg-bg-card border-t border-border">
  <div class="max-w-7xl mx-auto px-4 py-12">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <!-- Logo & Description -->
      <div class="lg:col-span-1">
        <a href="/" class="inline-block mb-4">
          <img
            src="https://chwitiweb.com/upload/design/5c71e63a8dd593.68475244.png"
            alt="Chwitiweb"
            class="h-14 w-auto mb-4"
          />
        </a>
        <p class="text-sm text-yellow-green mb-4">
          Webradio libre internationale aux couleurs 100% reggae, originaire de Guyane.
          Diffusion 24h/24 et 7j/7 dans plus de 120 pays.
        </p>
        <SocialLinks variant="footer" />
      </div>

      <!-- Menu Sections -->
      {#each menuSections as section}
        <div>
          <h3 class="text-yellow font-heading font-bold text-sm uppercase mb-4 tracking-wider">
            {section.title}
          </h3>
          <ul class="space-y-2">
            {#each section.links as link}
              <li>
                <a
                  href={link.href}
                  class="text-sm text-yellow-green hover:text-text-primary transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>

    <!-- Bottom Bar -->
    <div class="mt-12 pt-8 border-t border-green-primary/30 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-xs text-yellow-green">
        &copy; {currentYear} Chwitiweb.com — Webradio 100% Reggae
      </p>
      <div class="flex items-center gap-4 text-xs text-text-muted">
        <a href="/mentions-legales" class="hover:text-yellow transition-colors">Mentions légales</a>
        <span>|</span>
        <a href="/politique-confidentialite" class="hover:text-yellow transition-colors">Confidentialité</a>
      </div>
    </div>
  </div>
</footer>
```

- [ ] **Step 2: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/lib/components/SiteFooter.svelte
git commit -m "feat: add SiteFooter component with navigation and social links"
```

---

### Task 9: Layout & Root Page

**Files:**
- Create: `frontend/src/routes/+layout.svelte`
- Create: `frontend/src/routes/+layout.ts`
- Update: `frontend/src/routes/+page.svelte`

- [ ] **Step 1: Create layout.ts for auth and Directus client**

Create `frontend/src/routes/+layout.ts`:

```typescript
import { getPublicClient } from '$lib/utils/directus';

export const load = async ({ fetch }) => {
  const client = getPublicClient(fetch);

  let user = null;
  let token = null;

  if (typeof document !== 'undefined') {
    const cookies = document.cookie.split(';');
    const tokenCookie = cookies.find((c) => c.trim().startsWith('directus_token='));
    if (tokenCookie) {
      token = tokenCookie.split('=')[1];
    }
  }

  return {
    user,
    token,
  };
};
```

- [ ] **Step 2: Create main layout**

Create `frontend/src/routes/+layout.svelte`:

```svelte
<script lang="ts">
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import RadioPlayer from '$lib/components/RadioPlayer.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <title>Chwitiweb.com — Webradio 100% Reggae 24/7</title>
  <meta name="description" content="Chwitiweb est une Webradio libre internationale aux couleurs 100% reggae, originaire de Guyane. Diffusion 24h/24 et 7j/7 dans plus de 120 pays." />
</svelte:head>

<div class="min-h-screen flex flex-col">
  <SiteHeader />

  <!-- Spacer for fixed header + now playing bar -->
  <div class="h-20 lg:h-[5rem]"></div>

  <main class="flex-1 pb-20">
    {@render children()}
  </main>

  <SiteFooter />
  <RadioPlayer />
</div>
```

- [ ] **Step 3: Create homepage placeholder**

Update `frontend/src/routes/+page.svelte`:

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import { radio } from '$lib/stores/radio';

  onMount(() => {
    radio.fetchNowPlaying();
  });
</script>

<svelte:head>
  <title>Chwitiweb.com — Webradio 100% Reggae 24/7</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <!-- Hero Section -->
  <section class="relative rounded-xl overflow-hidden mb-12 bg-gradient-to-br from-green-primary/20 to-bg-card">
    <div class="px-8 py-16 text-center">
      <h1 class="text-4xl md:text-6xl font-heading font-bold text-yellow mb-4 tracking-tight">
        CHWITIWEB
      </h1>
      <p class="text-xl md:text-2xl text-green-light mb-2">
        Webradio 100% Reggae
      </p>
      <p class="text-text-muted mb-8">
        Diffusion 24h/24 — 7j/7 — Plus de 120 pays
      </p>

      <button
        onclick={() => radio.toggle()}
        class="inline-flex items-center gap-3 px-8 py-4 bg-green-primary hover:bg-green-light
               text-white font-heading font-bold text-lg uppercase rounded-lg
               transition-all duration-200 transform hover:scale-105"
      >
        {#if $radio.isPlaying}
          <i class="fas fa-pause"></i>
          Écoute en cours
        {:else}
          <i class="fas fa-play"></i>
          Écoutez maintenant
        {/if}
      </button>
    </div>
  </section>

  <!-- Placeholder sections - will be built in Phase 2 -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
    <div class="bg-bg-card rounded-xl border border-border p-6">
      <h3 class="text-yellow font-heading font-bold text-lg mb-3">Actualités</h3>
      <p class="text-text-muted">Les dernières nouvelles seront bientôt disponibles.</p>
    </div>
    <div class="bg-bg-card rounded-xl border border-border p-6">
      <h3 class="text-yellow font-heading font-bold text-lg mb-3">Émissions</h3>
      <p class="text-text-muted">La grille des émissions sera bientôt disponible.</p>
    </div>
    <div class="bg-bg-card rounded-xl border border-border p-6">
      <h3 class="text-yellow font-heading font-bold text-lg mb-3">Dédicaces</h3>
      <p class="text-text-muted">Envoyez vos dédicaces très bientôt.</p>
    </div>
  </div>
</div>
```

- [ ] **Step 4: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/routes/+layout.svelte frontend/src/routes/+layout.ts frontend/src/routes/+page.svelte
git commit -m "feat: add main layout with header, footer, radio player, and homepage placeholder"
```

---

### Task 10: Static Assets & PWA Manifest

**Files:**
- Create: `frontend/static/robots.txt`
- Create: `frontend/static/manifest.json`

- [ ] **Step 1: Create robots.txt**

Create `frontend/static/robots.txt`:

```
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

Sitemap: https://chwitiweb.com/sitemap.xml
```

- [ ] **Step 2: Create PWA manifest**

Create `frontend/static/manifest.json`:

```json
{
  "name": "Chwitiweb - Webradio 100% Reggae",
  "short_name": "Chwitiweb",
  "description": "Webradio libre internationale aux couleurs 100% reggae. Diffusion 24h/24 et 7j/7.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#040504",
  "theme_color": "#1f6b06",
  "icons": [
    {
      "src": "/favicon.ico",
      "sizes": "any",
      "type": "image/x-icon"
    }
  ]
}
```

- [ ] **Step 3: Copy favicon from original site**

```bash
mkdir -p "/Users/andrena/Documents/chwiti web/frontend/static"
curl -o "/Users/andrena/Documents/chwiti web/frontend/static/favicon.ico" "https://chwitiweb.com/upload/5c44efa98a0fe3.17228419.ico"
```

- [ ] **Step 4: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/static/
git commit -m "feat: add static assets, robots.txt, PWA manifest, and favicon"
```

---

### Task 11: Docker Compose Configuration & Testing

**Files:**
- Verify: `docker-compose.yml`
- Verify: `nginx/nginx.conf`
- Verify: `frontend/Dockerfile`

- [ ] **Step 1: Verify project structure is complete**

Run a sanity check that all required files exist:

```bash
cd "/Users/andrena/Documents/chwiti web"
ls -la docker-compose.yml .env nginx/nginx.conf frontend/Dockerfile frontend/.dockerignore
ls -la frontend/src/routes/+layout.svelte frontend/src/routes/+page.svelte
ls -la frontend/src/lib/components/SiteHeader.svelte frontend/src/lib/components/SiteFooter.svelte
ls -la frontend/src/lib/components/RadioPlayer.svelte
ls -la frontend/src/lib/stores/radio.ts frontend/src/lib/stores/auth.ts
ls -la frontend/src/lib/utils/directus.ts frontend/src/lib/utils/api.ts
ls -la frontend/src/routes/api/nowplaying/+server.ts
```

Expected: All files should be present.

- [ ] **Step 2: Verify SvelteKit builds locally**

```bash
cd "/Users/andrena/Documents/chwiti web/frontend"
npm run build
```

Expected: Build succeeds with no errors.

- [ ] **Step 3: Test Docker Compose syntax**

```bash
cd "/Users/andrena/Documents/chwiti web"
docker compose config
```

Expected: Valid YAML configuration with no errors.

- [ ] **Step 4: Final commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add -A
git commit -m "feat: Phase 1 complete - infrastructure, layout, radio player"
```

---

## Directus Schema Setup (Manual)

After the infrastructure is running, the Directus schema must be configured manually (or via snapshot). This is a manual step for Phase 1:

1. Start Docker Compose: `docker compose up -d`
2. Access Directus admin at `https://chwitiweb.com/admin/` (or `http://localhost:8055` for local dev)
3. Log in with `DIRECTUS_ADMIN_EMAIL` / `DIRECTUS_ADMIN_PASSWORD`
4. Create all collections from the spec:
   - news, events, emissions, equipes, artistes, musiques, podcasts, videos
   - photo_albums, photos, dedicaces, jeux_concours, jeux_participations
   - livefeeds, pages, messages_contact, sliders_accueil
5. Set up roles: `admin`, `moderateur`, `membre`
6. Configure permissions for each role
7. Upload logo and default images
8. Create a Directus snapshot: `docker compose exec directus npx directus schema snapshot ./snapshots/schema.yaml`

This manual setup will be automated in Phase 2 with a seed script.

---

## What's Next (Phase 2)

The next phase will cover:
- Homepage content sections (slider, news feed, emissions grid, dedications)
- Content pages (news, events, equipes, emissions detail, artistes)
- Directus data seeding script
- SSR data loading from Directus API
- SEO meta tags per page