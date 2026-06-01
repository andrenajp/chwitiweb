# Chwitiweb Phase 2A - Directus Setup + Content Pages

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up Directus CMS with all collections and build the main content pages (homepage dynamic content, news, events, equipes, emissions, artistes, top 10, ckoi) connected to Directus API.

**Architecture:** Directus serves as headless CMS. SvelteKit loads data server-side via Directus SDK on each page's `+page.ts` load function, then renders with Svelte components. Each content type has its own route with list + detail pages where applicable.

**Tech Stack:** SvelteKit, Directus SDK, Tailwind CSS, Swiper.js (slider), Directus (collections + seed data)

---

## File Structure

```
frontend/src/
├── routes/
│   ├── +page.svelte                    # Homepage (dynamic slider, news, emissions, dedications)
│   ├── +page.ts                        # Homepage data loader
│   ├── news-1/
│   │   ├── +page.svelte               # News list
│   │   ├── +page.ts                   # News list loader
│   │   └── [slug]/
│   │       ├── +page.svelte           # News detail
│   │       └── +page.ts               # News detail loader
│   ├── events-1/
│   │   └── +page.svelte               # Events calendar
│   │   └── +page.ts                   # Events loader
│   ├── equipes-1/
│   │   └── +page.svelte               # Teams list
│   │   └── +page.ts                   # Teams loader
│   ├── emissions/
│   │   ├── +page.svelte               # Emissions grid + iframe AzuraCast
│   │   └── +page.ts                   # Emissions loader
│   ├── top10/
│   │   └── +page.svelte               # Top 10 music
│   │   └── +page.ts                   # Top 10 loader
│   ├── artistes-tous-1/
│   │   ├── +page.svelte               # Artists list
│   │   └── +page.ts                   # Artists loader
│   ├── musiques-1/
│   │   └── +page.svelte               # Playlist page
│   │   └── +page.ts                   # Playlist loader
│   └── ckoi/
│       └── +page.svelte               # Now playing / history
│       └── +page.ts                   # Ckoi loader
├── lib/
│   ├── components/
│   │   ├── NewsCard.svelte            # News article card
│   │   ├── EventCard.svelte           # Event card
│   │   ├── EmissionCard.svelte        # Emission card with ON AIR badge
│   │   ├── ArtistCard.svelte          # Artist card
│   │   ├── Slider.svelte              # Hero slider (Swiper.js)
│   │   ├── Breadcrumbs.svelte         # Breadcrumb navigation
│   │   └── Pagination.svelte         # List pagination
│   └── utils/
│       └── format.ts                  # Date/time formatters (updated)
directus/
└── snapshots/
    └── seed.sql                        # SQL seed data for initial setup
```

---

### Task 1: Directus Collection Schema Setup Script

**Files:**
- Create: `directus/setup.sh`
- Create: `directus/setup-collections.js`

- [ ] **Step 1: Create Directus setup script**

Create `directus/setup.sh`:

```bash
#!/bin/bash
set -e

DIRECTUS_URL="${DIRECTUS_URL:-http://localhost:8055}"
ADMIN_EMAIL="${DIRECTUS_ADMIN_EMAIL:-admin@chwitiweb.com}"
ADMIN_PASSWORD="${DIRECTUS_ADMIN_PASSWORD:-ChangeMe1234!}"

echo "Waiting for Directus to be ready..."
until curl -sf "$DIRECTUS_URL/server/health" > /dev/null 2>&1; do
  echo "  Directus not ready yet, waiting..."
  sleep 2
done

echo "Directus is ready. Running collection setup..."
node "$(dirname "$0")/setup-collections.js"
echo "Setup complete!"
```

- [ ] **Step 2: Create Directus collections setup script**

Create `directus/setup-collections.js`:

This Node.js script creates all Directus collections via the REST API. It creates collections for: news, events, emissions, equipes, artistes, musiques, podcasts, videos, photo_albums, photos, dedicaces, jeux_concours, jeux_participations, livefeeds, pages, messages_contact, sliders_accueil.

The script should:
1. Authenticate as admin
2. Create each collection with its fields
3. Set up relationships (m2m, m2o)
4. Create roles (admin, moderateur, membre) with permissions
5. Create a slider_accueil item and a few sample news items

```javascript
import { createDirectus, rest, login, createCollection, createField, createItem } from '@directus/sdk';

const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8055';
const ADMIN_EMAIL = process.env.DIRECTUS_ADMIN_EMAIL || 'admin@chwitiweb.com';
const ADMIN_PASSWORD = process.env.DIRECTUS_ADMIN_PASSWORD || 'ChangeMe1234!';

async function setup() {
  const client = createDirectus(DIRECTUS_URL).with(rest());
  
  // Authenticate
  const { access_token } = await client.request(login(ADMIN_EMAIL, ADMIN_PASSWORD));
  const authClient = createDirectus(DIRECTUS_URL)
    .with(rest())
    .with((_, options) => {
      options.headers = { ...options.headers, Authorization: `Bearer ${access_token}` };
      return options;
    });

  console.log('Authenticated as admin');

  // Collection definitions
  const collections = [
    {
      collection: 'news',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'titre', type: 'string', meta: { interface: 'input', required: true }, schema: { is_nullable: false } },
        { field: 'slug', type: 'string', meta: { interface: 'input', readonly: true, special: ['slug'] }, schema: { is_nullable: false, unique: true } },
        { field: 'contenu', type: 'text', meta: { interface: 'input-rich-text-html' }, schema: { is_nullable: true } },
        { field: 'image', type: 'uuid', meta: { interface: 'file-image', special: ['file'] }, schema: { is_nullable: true } },
        { field: 'date_publication', type: 'datetime', meta: { interface: 'datetime', required: true }, schema: { is_nullable: false } },
        { field: 'auteur', type: 'uuid', meta: { interface: 'select-dropdown-m2o', special: ['m2o'], options: { template: '{{id}}' } }, schema: { is_nullable: true, foreign_key: { table: 'directus_users', column: 'id' } } },
        { field: 'tags', type: 'json', meta: { interface: 'tags' }, schema: { is_nullable: true } },
        { field: 'status', type: 'string', meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Draft', value: 'draft' }, { text: 'Published', value: 'published' }, { text: 'Archived', value: 'archived' }] } }, schema: { default_value: 'draft', is_nullable: false } },
        { field: 'meta_description', type: 'text', meta: { interface: 'input-textarea' }, schema: { is_nullable: true } },
      ]
    },
    {
      collection: 'events',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'titre', type: 'string', meta: { interface: 'input', required: true }, schema: { is_nullable: false } },
        { field: 'slug', type: 'string', meta: { interface: 'input', readonly: true, special: ['slug'] }, schema: { is_nullable: false, unique: true } },
        { field: 'description', type: 'text', meta: { interface: 'input-rich-text-html' }, schema: { is_nullable: true } },
        { field: 'date_debut', type: 'datetime', meta: { interface: 'datetime', required: true }, schema: { is_nullable: false } },
        { field: 'date_fin', type: 'datetime', meta: { interface: 'datetime' }, schema: { is_nullable: true } },
        { field: 'lieu', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'ville', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'pays', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'image', type: 'uuid', meta: { interface: 'file-image', special: ['file'] }, schema: { is_nullable: true } },
        { field: 'url_billetterie', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'status', type: 'string', meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Draft', value: 'draft' }, { text: 'Published', value: 'published' }] } }, schema: { default_value: 'draft' } },
      ]
    },
    {
      collection: 'emissions',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'titre', type: 'string', meta: { interface: 'input', required: true }, schema: { is_nullable: false } },
        { field: 'slug', type: 'string', meta: { interface: 'input', readonly: true, special: ['slug'] }, schema: { is_nullable: false, unique: true } },
        { field: 'description', type: 'text', meta: { interface: 'input-rich-text-html' }, schema: { is_nullable: true } },
        { field: 'jour_semaine', type: 'string', meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Lundi', value: 'lundi' }, { text: 'Mardi', value: 'mardi' }, { text: 'Mercredi', value: 'mercredi' }, { text: 'Jeudi', value: 'jeudi' }, { text: 'Vendredi', value: 'vendredi' }, { text: 'Samedi', value: 'samedi' }, { text: 'Dimanche', value: 'dimanche' }] } }, schema: { is_nullable: true } },
        { field: 'heure_debut', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'heure_fin', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'image', type: 'uuid', meta: { interface: 'file-image', special: ['file'] }, schema: { is_nullable: true } },
        { field: 'replay_url', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'status', type: 'string', meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Draft', value: 'draft' }, { text: 'Published', value: 'published' }] } }, schema: { default_value: 'draft' } },
      ]
    },
    {
      collection: 'equipes',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'nom', type: 'string', meta: { interface: 'input', required: true }, schema: { is_nullable: false } },
        { field: 'slug', type: 'string', meta: { interface: 'input', readonly: true, special: ['slug'] }, schema: { is_nullable: false, unique: true } },
        { field: 'role', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'bio', type: 'text', meta: { interface: 'input-rich-text-html' }, schema: { is_nullable: true } },
        { field: 'photo', type: 'uuid', meta: { interface: 'file-image', special: ['file'] }, schema: { is_nullable: true } },
        { field: 'reseaux_sociaux', type: 'json', meta: { interface: 'input-code' }, schema: { is_nullable: true } },
        { field: 'status', type: 'string', meta: { interface: 'select-dropdown' }, schema: { default_value: 'published' } },
        { field: 'sort', type: 'integer', meta: { interface: 'numeric' }, schema: { default_value: 0, is_nullable: true } },
      ]
    },
    {
      collection: 'artistes',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'nom', type: 'string', meta: { interface: 'input', required: true }, schema: { is_nullable: false } },
        { field: 'slug', type: 'string', meta: { interface: 'input', readonly: true, special: ['slug'] }, schema: { is_nullable: false, unique: true } },
        { field: 'bio', type: 'text', meta: { interface: 'input-rich-text-html' }, schema: { is_nullable: true } },
        { field: 'photo', type: 'uuid', meta: { interface: 'file-image', special: ['file'] }, schema: { is_nullable: true } },
        { field: 'genre', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'pays', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'reseaux_sociaux', type: 'json', meta: { interface: 'input-code' }, schema: { is_nullable: true } },
        { field: 'status', type: 'string', meta: { interface: 'select-dropdown' }, schema: { default_value: 'published' } },
      ]
    },
    {
      collection: 'musiques',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'titre', type: 'string', meta: { interface: 'input', required: true }, schema: { is_nullable: false } },
        { field: 'artiste', type: 'integer', meta: { interface: 'select-dropdown-m2o', special: ['m2o'] }, schema: { is_nullable: true, foreign_key: { table: 'artistes', column: 'id' } } },
        { field: 'album', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'pochette', type: 'uuid', meta: { interface: 'file-image', special: ['file'] }, schema: { is_nullable: true } },
        { field: 'fichier_audio', type: 'uuid', meta: { interface: 'file', special: ['file'] }, schema: { is_nullable: true } },
        { field: 'duree', type: 'integer', meta: { interface: 'numeric' }, schema: { is_nullable: true } },
        { field: 'genre', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'position_classement', type: 'integer', meta: { interface: 'numeric' }, schema: { is_nullable: true } },
        { field: 'status', type: 'string', meta: { interface: 'select-dropdown' }, schema: { default_value: 'published' } },
      ]
    },
    {
      collection: 'slides_accueil',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'image', type: 'uuid', meta: { interface: 'file-image', special: ['file'], required: true }, schema: { is_nullable: false } },
        { field: 'url', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'titre', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'ordre', type: 'integer', meta: { interface: 'numeric' }, schema: { default_value: 0 } },
        { field: 'actif', type: 'boolean', meta: { interface: 'toggle' }, schema: { default_value: true, is_nullable: false } },
      ]
    },
    {
      collection: 'dedicaces',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'nom', type: 'string', meta: { interface: 'input', required: true }, schema: { is_nullable: false } },
        { field: 'message', type: 'text', meta: { interface: 'input-textarea', required: true }, schema: { is_nullable: false } },
        { field: 'morceau_demande', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'status', type: 'string', meta: { interface: 'select-dropdown', options: { choices: [{ text: 'En attente', value: 'pending' }, { text: 'Approuvé', value: 'approved' }, { text: 'Rejeté', value: 'rejected' }] } }, schema: { default_value: 'pending' } },
        { field: 'date_created', type: 'datetime', meta: { interface: 'datetime', readonly: true, special: ['date-created'] }, schema: { is_nullable: true } },
      ]
    },
    {
      collection: 'messages_contact',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'nom', type: 'string', meta: { interface: 'input', required: true }, schema: { is_nullable: false } },
        { field: 'email', type: 'string', meta: { interface: 'input-email', required: true }, schema: { is_nullable: false } },
        { field: 'sujet', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'message', type: 'text', meta: { interface: 'input-textarea', required: true }, schema: { is_nullable: false } },
        { field: 'date_created', type: 'datetime', meta: { interface: 'datetime', readonly: true, special: ['date-created'] }, schema: { is_nullable: true } },
        { field: 'lu', type: 'boolean', meta: { interface: 'toggle' }, schema: { default_value: false } },
      ]
    },
    {
      collection: 'livefeeds',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'plateforme', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'url', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'titre', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'icone', type: 'string', meta: { interface: 'input' }, schema: { is_nullable: true } },
        { field: 'ordre', type: 'integer', meta: { interface: 'numeric' }, schema: { default_value: 0 } },
        { field: 'actif', type: 'boolean', meta: { interface: 'toggle' }, schema: { default_value: true } },
      ]
    },
    {
      collection: 'pages',
      fields: [
        { field: 'id', type: 'integer', meta: { interface: 'numeric', special: ['auto-increment'], readonly: true }, schema: { is_primary_key: true, auto_increment: true } },
        { field: 'titre', type: 'string', meta: { interface: 'input', required: true }, schema: { is_nullable: false } },
        { field: 'slug', type: 'string', meta: { interface: 'input', readonly: true, special: ['slug'] }, schema: { is_nullable: false, unique: true } },
        { field: 'contenu', type: 'text', meta: { interface: 'input-rich-text-html' }, schema: { is_nullable: true } },
        { field: 'meta_description', type: 'string', meta: { interface: 'input-textarea' }, schema: { is_nullable: true } },
        { field: 'status', type: 'string', meta: { interface: 'select-dropdown' }, schema: { default_value: 'draft' } },
      ]
    },
  ];

  for (const col of collections) {
    try {
      await authClient.request(createCollection(col));
      console.log(`Created collection: ${col.collection}`);
    } catch (e) {
      if (e.message?.includes('already exists')) {
        console.log(`Collection already exists: ${col.collection}`);
      } else {
        console.error(`Error creating collection ${col.collection}:`, e.message);
      }
    }
  }

  console.log('All collections created!');
}

setup().catch(console.error);
```

- [ ] **Step 3: Make setup script executable**

```bash
chmod +x "/Users/andrena/Documents/chwiti web/directus/setup.sh"
```

- [ ] **Step 4: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add directus/setup.sh directus/setup-collections.js
git commit -m "feat: add Directus collection setup script"
```

---

### Task 2: Shared UI Components (NewsCard, EventCard, EmissionCard, ArtistCard, Breadcrumbs, Pagination, Slider)

**Files:**
- Create: `frontend/src/lib/components/NewsCard.svelte`
- Create: `frontend/src/lib/components/EventCard.svelte`
- Create: `frontend/src/lib/components/EmissionCard.svelte`
- Create: `frontend/src/lib/components/ArtistCard.svelte`
- Create: `frontend/src/lib/components/Breadcrumbs.svelte`
- Create: `frontend/src/lib/components/Pagination.svelte`
- Create: `frontend/src/lib/components/Slider.svelte`

- [ ] **Step 1: Create NewsCard component**

Create `frontend/src/lib/components/NewsCard.svelte`:

```svelte
<script lang="ts">
  import { getDirectusAssetUrl } from '$lib/utils/api';
  import { formatDate } from '$lib/utils/api';

  interface Props {
    titre: string;
    slug: string;
    image: string | null;
    date_publication: string;
    tags?: string[];
    meta_description?: string;
  }

  let { titre, slug, image, date_publication, tags = [], meta_description = '' }: Props = $props();
</script>

<article class="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
  <a href={`/news-1/${slug}`} class="block">
    {#if image}
      <div class="aspect-video overflow-hidden">
        <img
          src={getDirectusAssetUrl(image, 600, 340)}
          alt={titre}
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
    {:else}
      <div class="aspect-video bg-green-primary/10 flex items-center justify-center">
        <i class="fas fa-newspaper text-3xl text-green-primary/30"></i>
      </div>
    {/if}
    <div class="p-4">
      <time class="text-xs text-text-muted">{formatDate(date_publication)}</time>
      <h3 class="mt-1 text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors line-clamp-2">
        {titre}
      </h3>
      {#if meta_description}
        <p class="mt-2 text-sm text-text-muted line-clamp-2">{meta_description}</p>
      {/if}
      {#if tags.length > 0}
        <div class="mt-3 flex flex-wrap gap-1">
          {#each tags.slice(0, 3) as tag}
            <span class="px-2 py-0.5 text-xs bg-green-primary/20 text-green-light rounded-full">{tag}</span>
          {/each}
        </div>
      {/if}
    </div>
  </a>
</article>
```

- [ ] **Step 2: Create EventCard component**

Create `frontend/src/lib/components/EventCard.svelte`:

```svelte
<script lang="ts">
  import { getDirectusAssetUrl, formatDate } from '$lib/utils/api';

  interface Props {
    titre: string;
    slug: string;
    date_debut: string;
    date_fin?: string;
    lieu?: string;
    ville?: string;
    image?: string | null;
  }

  let { titre, slug, date_debut, date_fin, lieu, ville, image = null }: Props = $props();
</script>

<article class="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
  <a href={`/events-1/${slug}`} class="block">
    {#if image}
      <div class="aspect-video overflow-hidden">
        <img
          src={getDirectusAssetUrl(image, 600, 340)}
          alt={titre}
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
    {/if}
    <div class="p-4">
      <div class="flex items-center gap-2 text-xs text-yellow">
        <i class="fas fa-calendar-alt"></i>
        <time>{formatDate(date_debut)}</time>
      </div>
      <h3 class="mt-1 text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors line-clamp-2">
        {titre}
      </h3>
      {#if lieu || ville}
        <p class="mt-1 text-sm text-text-muted">
          {[lieu, ville].filter(Boolean).join(', ')}
        </p>
      {/if}
    </div>
  </a>
</article>
```

- [ ] **Step 3: Create EmissionCard component**

Create `frontend/src/lib/components/EmissionCard.svelte`:

```svelte
<script lang="ts">
  import { getDirectusAssetUrl } from '$lib/utils/api';

  interface Props {
    titre: string;
    slug: string;
    description?: string;
    jour_semaine?: string;
    heure_debut?: string;
    heure_fin?: string;
    image?: string | null;
    isOnAir?: boolean;
  }

  let { titre, slug, description, jour_semaine, heure_debut, heure_fin, image = null, isOnAir = false }: Props = $props();

  const JOURS: Record<string, string> = {
    lundi: 'Lundi', mardi: 'Mardi', mercredi: 'Mercredi',
    jeudi: 'Jeudi', vendredi: 'Vendredi', samedi: 'Samedi', dimanche: 'Dimanche',
  };
</script>

<article class="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200 relative">
  {#if isOnAir}
    <span class="absolute top-3 left-3 z-10 px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded animate-pulse">
      <i class="fas fa-circle text-[6px]"></i> ON AIR
    </span>
  {/if}
  <a href={`/emissions/${slug}`} class="block">
    {#if image}
      <div class="aspect-square overflow-hidden">
        <img
          src={getDirectusAssetUrl(image, 400, 400)}
          alt={titre}
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
    {:else}
      <div class="aspect-square bg-green-primary/10 flex items-center justify-center">
        <i class="fas fa-broadcast-tower text-4xl text-green-primary/30"></i>
      </div>
    {/if}
    <div class="p-4">
      <h3 class="text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors line-clamp-1">
        {titre}
      </h3>
      {#if jour_semaine && heure_debut}
        <p class="mt-1 text-sm text-yellow">
          <i class="fas fa-clock text-xs"></i>
          {JOURS[jour_semaine] || jour_semaine} {heure_debut}{heure_fin ? ` - ${heure_fin}` : ''}
        </p>
      {/if}
      {#if description}
        <p class="mt-2 text-sm text-text-muted line-clamp-2">{description}</p>
      {/if}
    </div>
  </a>
</article>
```

- [ ] **Step 4: Create ArtistCard component**

Create `frontend/src/lib/components/ArtistCard.svelte`:

```svelte
<script lang="ts">
  import { getDirectusAssetUrl } from '$lib/utils/api';

  interface Props {
    nom: string;
    slug: string;
    photo?: string | null;
    genre?: string;
    pays?: string;
  }

  let { nom, slug, photo = null, genre, pays }: Props = $props();
</script>

<article class="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
  <a href={`/artistes-tous-1/${slug}`} class="block">
    {#if photo}
      <div class="aspect-square overflow-hidden">
        <img
          src={getDirectusAssetUrl(photo, 400, 400)}
          alt={nom}
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
    {:else}
      <div class="aspect-square bg-green-primary/10 flex items-center justify-center">
        <i class="fas fa-music text-4xl text-green-primary/30"></i>
      </div>
    {/if}
    <div class="p-4">
      <h3 class="text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors">
        {nom}
      </h3>
      {#if genre || pays}
        <p class="mt-1 text-sm text-text-muted">{[genre, pays].filter(Boolean).join(' · ')}</p>
      {/if}
    </div>
  </a>
</article>
```

- [ ] **Step 5: Create Breadcrumbs component**

Create `frontend/src/lib/components/Breadcrumbs.svelte`:

```svelte
<script lang="ts">
  interface Crumb {
    label: string;
    href?: string;
  }

  interface Props {
    items: Crumb[];
  }

  let { items }: Props = $props();
</script>

<nav class="breadcrumbIn mb-6" aria-label="Breadcrumb">
  <ul class="flex items-center gap-2 text-sm text-text-muted">
    <li>
      <a href="/" class="hover:text-yellow transition-colors" title="Accueil">
        <i class="fas fa-house"></i>
      </a>
    </li>
    {#each items as item, i}
      <li class="flex items-center gap-2">
        <i class="fas fa-chevron-right text-[10px]"></i>
        {#if item.href}
          <a href={item.href} class="hover:text-yellow transition-colors">{item.label}</a>
        {:else}
          <span class="text-text-primary">{item.label}</span>
        {/if}
      </li>
    {/each}
  </ul>
</nav>
```

- [ ] **Step 6: Create Pagination component**

Create `frontend/src/lib/components/Pagination.svelte`:

```svelte
<script lang="ts">
  interface Props {
    currentPage: number;
    totalPages: number;
    baseUrl: string;
  }

  let { currentPage, totalPages, baseUrl }: Props = $props();

  function getPageUrl(page: number): string {
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}page=${page}`;
  }
</script>

{#if totalPages > 1}
  <nav class="flex items-center justify-center gap-2 mt-8" aria-label="Pagination">
    {#if currentPage > 1}
      <a
        href={getPageUrl(currentPage - 1)}
        class="px-3 py-2 bg-bg-card border border-border rounded-lg text-text-primary hover:text-yellow hover:border-green-primary/50 transition-colors"
      >
        <i class="fas fa-chevron-left"></i>
      </a>
    {/if}

    {#each Array.from({ length: totalPages }, (_, i) => i + 1) as page}
      {#if page === currentPage}
        <span class="px-3 py-2 bg-green-primary text-white rounded-lg font-semibold">
          {page}
        </span>
      {:else if page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1}
        <a
          href={getPageUrl(page)}
          class="px-3 py-2 bg-bg-card border border-border rounded-lg text-text-primary hover:text-yellow hover:border-green-primary/50 transition-colors"
        >
          {page}
        </a>
      {:else if Math.abs(page - currentPage) === 2}
        <span class="px-2 text-text-muted">...</span>
      {/if}
    {/each}

    {#if currentPage < totalPages}
      <a
        href={getPageUrl(currentPage + 1)}
        class="px-3 py-2 bg-bg-card border border-border rounded-lg text-text-primary hover:text-yellow hover:border-green-primary/50 transition-colors"
      >
        <i class="fas fa-chevron-right"></i>
      </a>
    {/if}
  </nav>
{/if}
```

- [ ] **Step 7: Create Slider component (Swiper.js)**

Create `frontend/src/lib/components/Slider.svelte`:

```svelte
<script lang="ts">
  import { onMount } from 'svelte';

  interface Slide {
    id: number;
    image: string;
    url?: string;
    titre?: string;
  }

  interface Props {
    slides: Slide[];
  }

  let { slides }: Props = $props();

  let swiperInstance: any = null;
  let currentSlide = $state(0);

  onMount(async () => {
    const { default: Swiper } = await import('swiper');
    const { Navigation, Pagination, Autoplay } = await import('swiper/modules');
    await import('swiper/css');
    await import('swiper/css/navigation');
    await import('swiper/css/pagination');

    const container = document.querySelector('.hero-swiper') as HTMLElement;
    if (container) {
      swiperInstance = new Swiper(container, {
        modules: [Navigation, Pagination, Autoplay],
        loop: true,
        autoplay: {
          delay: 6000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        on: {
          slideChange: () => {
            currentSlide = swiperInstance?.realIndex ?? 0;
          },
        },
      });
    }
  });
</script>

{#if slides.length > 0}
  <div class="hero-swiper swiper-container relative rounded-xl overflow-hidden">
    <div class="swiper-wrapper">
      {#each slides as slide}
        <div class="swiper-slide">
          <a href={slide.url || '#'} class="block">
            <img
              src={slide.image}
              alt={slide.titre || ''}
              class="w-full h-[300px] md:h-[400px] lg:h-[500px] object-cover"
            />
            {#if slide.titre}
              <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h2 class="text-2xl md:text-3xl font-heading font-bold text-white">{slide.titre}</h2>
              </div>
            {/if}
          </a>
        </div>
      {/each}
    </div>
    <div class="swiper-pagination"></div>
    <div class="swiper-button-prev"></div>
    <div class="swiper-button-next"></div>
  </div>
{/if}

<style>
  :global(.swiper-button-prev),
  :global(.swiper-button-next) {
    color: var(--color-green-neon);
  }
  :global(.swiper-pagination-bullet-active) {
    background: var(--color-green-neon);
  }
</style>
```

- [ ] **Step 8: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/lib/components/
git commit -m "feat: add shared UI components (cards, breadcrumbs, pagination, slider)"
```

---

### Task 3: Homepage Dynamic Content

**Files:**
- Modify: `frontend/src/routes/+page.svelte`
- Create: `frontend/src/routes/+page.ts`

- [ ] **Step 1: Create homepage data loader**

Create `frontend/src/routes/+page.ts`:

```typescript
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

    return {
      news: news || [],
      emissions: emissions || [],
      slides: slides || [],
      dedicaces: dedicaces || [],
    };
  } catch (error) {
    console.error('Failed to load homepage data:', error);
    return {
      news: [],
      emissions: [],
      slides: [],
      dedicaces: [],
    };
  }
};
```

- [ ] **Step 2: Update homepage with dynamic content**

Update `frontend/src/routes/+page.svelte`:

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import { radio, currentSong } from '$lib/stores/radio';
  import Slider from '$lib/components/Slider.svelte';
  import NewsCard from '$lib/components/NewsCard.svelte';
  import EmissionCard from '$lib/components/EmissionCard.svelte';
  import { getDirectusAssetUrl } from '$lib/utils/api';

  let { data } = $props();

  const JOURS: Record<string, string> = {
    lundi: 'Lundi', mardi: 'Mardi', mercredi: 'Mercredi',
    jeudi: 'Jeudi', vendredi: 'Vendredi', samedi: 'Samedi', dimanche: 'Dimanche',
  };

  onMount(() => {
    radio.fetchNowPlaying();
  });
</script>

<svelte:head>
  <title>Chwitiweb.com — Webradio 100% Reggae 24/7</title>
  <meta name="description" content="Chwitiweb est une Webradio libre internationale aux couleurs 100% reggae, originaire de Guyane. Diffusion 24h/24 et 7j/7 dans plus de 120 pays." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <!-- Hero Section -->
  <section class="relative rounded-xl overflow-hidden mb-12 bg-gradient-to-br from-green-primary/20 to-bg-card">
    <div class="px-8 py-16 text-center">
      <h1 class="text-4xl md:text-6xl font-heading font-bold text-yellow mb-4 tracking-tight">
        CHWITIWEB
      </h1>
      <p class="text-xl md:text-2xl text-green-light mb-2">Webradio 100% Reggae</p>
      <p class="text-text-muted mb-8">Diffusion 24h/24 — 7j/7 — Plus de 120 pays</p>

      <button
        onclick={() => radio.toggle()}
        class="inline-flex items-center gap-3 px-8 py-4 bg-green-primary hover:bg-green-light
               text-white font-heading font-bold text-lg uppercase rounded-lg
               transition-all duration-200 transform hover:scale-105"
      >
        {#if $radio.isLoading}
          <i class="fas fa-spinner fa-spin"></i> Chargement...
        {:else if $radio.isPlaying}
          <i class="fas fa-pause"></i> Écoute en cours
        {:else}
          <i class="fas fa-play"></i> Écoutez maintenant
        {/if}
      </button>
    </div>
  </section>

  <!-- Slider -->
  {#if data.slides.length > 0}
    <section class="mb-12">
      <Slider slides={data.slides.map((s: any) => ({
        id: s.id,
        image: getDirectusAssetUrl(s.image, 1200, 500),
        url: s.url || undefined,
        titre: s.titre || undefined,
      }))} />
    </section>
  {/if}

  <!-- Dedicaces -->
  {#if data.dedicaces.length > 0}
    <section class="mb-12">
      <h2 class="text-2xl font-heading font-bold text-yellow mb-6 uppercase">Dédicaces</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {#each data.dedicaces as dedi}
          <div class="bg-bg-card rounded-lg border border-border p-4">
            <p class="text-text-primary text-sm italic">"{dedi.message}"</p>
            <div class="mt-2 flex items-center gap-2">
              <span class="text-yellow font-heading font-semibold text-sm">— {dedi.nom}</span>
              {#if dedi.morceau_demande}
                <span class="text-text-muted text-xs">♫ {dedi.morceau_demande}</span>
              {/if}
            </div>
          </div>
        {/each}
      </div>
      <div class="mt-4 text-center">
        <a href="/dedicaces-1" class="text-green-light hover:text-yellow transition-colors text-sm font-heading uppercase">
          Envoyer une dédicace <i class="fas fa-arrow-right ml-1"></i>
        </a>
      </div>
    </section>
  {/if}

  <!-- News -->
  {#if data.news.length > 0}
    <section class="mb-12">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-heading font-bold text-yellow uppercase">Actualités</h2>
        <a href="/news-1" class="text-green-light hover:text-yellow transition-colors text-sm font-heading uppercase">
          Toutes les actus <i class="fas fa-arrow-right ml-1"></i>
        </a>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each data.news as article}
          <NewsCard {...article} />
        {/each}
      </div>
    </section>
  {:else}
    <section class="mb-12">
      <h2 class="text-2xl font-heading font-bold text-yellow mb-6 uppercase">Actualités</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="bg-bg-card rounded-xl border border-border p-6">
          <h3 class="text-yellow font-heading font-bold text-lg mb-3">Actualités</h3>
          <p class="text-text-muted">Les dernières nouvelles seront bientôt disponibles.</p>
        </div>
      </div>
    </section>
  {/if}

  <!-- Emissions -->
  {#if data.emissions.length > 0}
    <section class="mb-12">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-heading font-bold text-yellow uppercase">Émissions</h2>
        <a href="/emissions" class="text-green-light hover:text-yellow transition-colors text-sm font-heading uppercase">
          Toutes les émissions <i class="fas fa-arrow-right ml-1"></i>
        </a>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {#each data.emissions as emission}
          <EmissionCard {...emission} />
        {/each}
      </div>
    </section>
  {:else}
    <section class="mb-12">
      <h2 class="text-2xl font-heading font-bold text-yellow mb-6 uppercase">Émissions</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="bg-bg-card rounded-xl border border-border p-6">
          <h3 class="text-yellow font-heading font-bold text-lg mb-3">Émissions</h3>
          <p class="text-text-muted">La grille des émissions sera bientôt disponible.</p>
        </div>
      </div>
    </section>
  {/if}
</div>
```

- [ ] **Step 3: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/routes/+page.ts frontend/src/routes/+page.svelte
git commit -m "feat: add dynamic homepage with slider, news, emissions, and dedicaces from Directus"
```

---

### Task 4: News List & Detail Pages

**Files:**
- Create: `frontend/src/routes/news-1/+page.svelte`
- Create: `frontend/src/routes/news-1/+page.ts`
- Create: `frontend/src/routes/news-1/[slug]/+page.svelte`
- Create: `frontend/src/routes/news-1/[slug]/+page.ts`

Note: SvelteKit routes use `news-1` to match the original site URL structure.

- [ ] **Step 1: Create news list loader**

Create `frontend/src/routes/news-1/+page.ts`:

```typescript
import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch, url }) => {
  const client = getPublicClient(fetch);
  const page = parseInt(url.searchParams.get('page') || '1');
  const perPage = 12;

  try {
    const news = await client.request(readItems('news', {
      fields: ['id', 'titre', 'slug', 'image', 'date_publication', 'tags', 'meta_description', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['-date_publication'],
      limit: perPage,
      offset: (page - 1) * perPage,
    }));

    const total = await client.request(readItems('news', {
      fields: ['id'],
      filter: { status: { _eq: 'published' } },
      aggregate: { count: 'id' },
    }));

    return {
      news: news || [],
      currentPage: page,
      totalPages: Math.ceil((Array.isArray(total) ? total.length : 1) / perPage),
    };
  } catch (error) {
    console.error('Failed to load news:', error);
    return { news: [], currentPage: 1, totalPages: 1 };
  }
};
```

- [ ] **Step 2: Create news list page**

Create `frontend/src/routes/news-1/+page.svelte`:

```svelte
<script lang="ts">
  import NewsCard from '$lib/components/NewsCard.svelte';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import Pagination from '$lib/components/Pagination.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>Actualités — Chwitiweb</title>
  <meta name="description" content="Découvrez toutes les actualités de Chwitiweb, webradio 100% reggae." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Actualités' }]} />

  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Actualités</h1>

  {#if data.news.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each data.news as article}
        <NewsCard {...article} />
      {/each}
    </div>

    <Pagination currentPage={data.currentPage} totalPages={data.totalPages} baseUrl="/news-1" />
  {:else}
    <p class="text-text-muted text-center py-12">Aucune actualité pour le moment.</p>
  {/if}
</div>
```

- [ ] **Step 3: Create news detail loader**

Create `frontend/src/routes/news-1/[slug]/+page.ts`:

```typescript
import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItem } from '@directus/sdk';

export const load: PageLoad = async ({ fetch, params }) => {
  const client = getPublicClient(fetch);

  try {
    const newsItems = await client.request(readItems('news', {
      fields: ['id', 'titre', 'slug', 'contenu', 'image', 'date_publication', 'tags', 'meta_description', 'status'],
      filter: {
        _and: [
          { slug: { _eq: params.slug } },
          { status: { _eq: 'published' } },
        ],
      },
      limit: 1,
    }));

    if (!newsItems || newsItems.length === 0) {
      throw new Error('Not found');
    }

    return { article: newsItems[0] };
  } catch (error) {
    throw error;
  }
};
```

- [ ] **Step 4: Create news detail page**

Create `frontend/src/routes/news-1/[slug]/+page.svelte`:

```svelte
<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl, formatDate } from '$lib/utils/api';

  let { data } = $props();
  const article = data.article;
</script>

<svelte:head>
  <title>{article.titre} — Chwitiweb</title>
  <meta name="description" content={article.meta_description || article.titre} />
  {#if article.image}
    <meta property="og:image" content={getDirectusAssetUrl(article.image, 1200, 630)} />
  {/if}
</svelte:head>

<div class="max-w-4xl mx-auto px-4 py-8">
  <Breadcrumbs items={[
    { label: 'Actualités', href: '/news-1' },
    { label: article.titre },
  ]} />

  <article>
    <header class="mb-8">
      <time class="text-sm text-text-muted">{formatDate(article.date_publication)}</time>
      <h1 class="mt-2 text-3xl md:text-4xl font-heading font-bold text-text-primary">{article.titre}</h1>
      {#if article.tags && article.tags.length > 0}
        <div class="mt-4 flex flex-wrap gap-2">
          {#each article.tags as tag}
            <span class="px-3 py-1 text-xs bg-green-primary/20 text-green-light rounded-full">{tag}</span>
          {/each}
        </div>
      {/if}
    </header>

    {#if article.image}
      <div class="mb-8 rounded-xl overflow-hidden">
        <img
          src={getDirectusAssetUrl(article.image, 1200, 630, 'inside')}
          alt={article.titre}
          class="w-full h-auto"
        />
      </div>
    {/if}

    <div class="prose prose-invert max-w-none text-text-primary
                prose-headings:font-heading prose-headings:text-yellow
                prose-a:text-green-light prose-a:hover:text-yellow
                prose-img:rounded-xl">
      {@html article.contenu || ''}
    </div>
  </article>
</div>
```

- [ ] **Step 5: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/routes/news-1/
git commit -m "feat: add news list and detail pages with Directus integration"
```

---

### Task 5: Events, Equipes, Emissions Pages

**Files:**
- Create: `frontend/src/routes/events-1/+page.svelte` and `+page.ts`
- Create: `frontend/src/routes/equipes-1/+page.svelte` and `+page.ts`
- Create: `frontend/src/routes/emissions/+page.svelte` and `+page.ts`

- [ ] **Step 1: Create events page**

Create `frontend/src/routes/events-1/+page.ts`:

```typescript
import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);
  try {
    const events = await client.request(readItems('events', {
      fields: ['id', 'titre', 'slug', 'description', 'date_debut', 'date_fin', 'lieu', 'ville', 'pays', 'image', 'url_billetterie', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['date_debut'],
    }));
    return { events: events || [] };
  } catch (error) {
    console.error('Failed to load events:', error);
    return { events: [] };
  }
};
```

Create `frontend/src/routes/events-1/+page.svelte`:

```svelte
<script lang="ts">
  import EventCard from '$lib/components/EventCard.svelte';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>Évènements — Chwitiweb</title>
  <meta name="description" content="Découvrez les évènements reggae de Chwitiweb." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Évènements' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Évènements</h1>

  {#if data.events.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each data.events as event}
        <EventCard {...event} />
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-12">Aucun évènement à venir.</p>
  {/if}
</div>
```

- [ ] **Step 2: Create equipes page**

Create `frontend/src/routes/equipes-1/+page.ts`:

```typescript
import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);
  try {
    const equipes = await client.request(readItems('equipes', {
      fields: ['id', 'nom', 'slug', 'role', 'bio', 'photo', 'reseaux_sociaux', 'status', 'sort'],
      filter: { status: { _eq: 'published' } },
      sort: ['sort'],
    }));
    return { equipes: equipes || [] };
  } catch (error) {
    console.error('Failed to load equipes:', error);
    return { equipes: [] };
  }
};
```

Create `frontend/src/routes/equipes-1/+page.svelte`:

```svelte
<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl } from '$lib/utils/api';

  let { data } = $props();
</script>

<svelte:head>
  <title>Équipes — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Équipes' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Équipes</h1>

  {#if data.equipes.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each data.equipes as membre}
        <div class="bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
          <div class="p-6 text-center">
            {#if membre.photo}
              <img
                src={getDirectusAssetUrl(membre.photo, 200, 200)}
                alt={membre.nom}
                class="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                loading="lazy"
              />
            {:else}
              <div class="w-24 h-24 rounded-full mx-auto mb-4 bg-green-primary/20 flex items-center justify-center">
                <i class="fas fa-user text-2xl text-green-light"></i>
              </div>
            {/if}
            <h3 class="text-lg font-heading font-bold text-text-primary">{membre.nom}</h3>
            {#if membre.role}
              <p class="text-yellow text-sm">{membre.role}</p>
            {/if}
            {#if membre.bio}
              <p class="mt-3 text-text-muted text-sm line-clamp-3">{membre.bio}</p>
            {/if}
            {#if membre.reseaux_sociaux}
              <div class="mt-4 flex justify-center gap-3">
                {#if membre.reseaux_sociaux.facebook}
                  <a href={membre.reseaux_sociaux.facebook} target="_blank" rel="noopener noreferrer" class="text-green-neon hover:text-yellow"><i class="fab fa-facebook-f"></i></a>
                {/if}
                {#if membre.reseaux_sociaux.twitter}
                  <a href={membre.reseaux_sociaux.twitter} target="_blank" rel="noopener noreferrer" class="text-green-neon hover:text-yellow"><i class="fab fa-x-twitter"></i></a>
                {/if}
                {#if membre.reseaux_sociaux.instagram}
                  <a href={membre.reseaux_sociaux.instagram} target="_blank" rel="noopener noreferrer" class="text-green-neon hover:text-yellow"><i class="fab fa-instagram"></i></a>
                {/if}
              </div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-12">Aucun membre d'équipe pour le moment.</p>
  {/if}
</div>
```

- [ ] **Step 3: Create emissions page with AzuraCast iframe**

Create `frontend/src/routes/emissions/+page.ts`:

```typescript
import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);
  try {
    const emissions = await client.request(readItems('emissions', {
      fields: ['id', 'titre', 'slug', 'description', 'jour_semaine', 'heure_debut', 'heure_fin', 'image', 'replay_url', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['jour_semaine', 'heure_debut'],
    }));
    return { emissions: emissions || [] };
  } catch (error) {
    console.error('Failed to load emissions:', error);
    return { emissions: [] };
  }
};
```

Create `frontend/src/routes/emissions/+page.svelte`:

```svelte
<script lang="ts">
  import EmissionCard from '$lib/components/EmissionCard.svelte';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  let { data } = $props();
  let showIframe = $state(false);
</script>

<svelte:head>
  <title>Émissions — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Émissions' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Émissions</h1>

  <!-- AzuraCast Schedule Iframe -->
  <div class="mb-12 bg-bg-card rounded-xl border border-border overflow-hidden">
    <div class="p-4 flex items-center justify-between border-b border-border">
      <h2 class="text-lg font-heading font-bold text-yellow">Programmation Radio</h2>
      <button
        onclick={() => (showIframe = !showIframe)}
        class="px-4 py-2 bg-green-primary text-white text-sm font-heading font-semibold uppercase rounded hover:bg-green-light transition-colors"
      >
        {showIframe ? 'Masquer' : 'Voir la grille complète'}
      </button>
    </div>
    {#if showIframe}
      <div class="aspect-video">
        <iframe
          src="https://radio.chwitiweb.com/public/chwitiweb"
          title="Programmation Chwitiweb"
          class="w-full h-full border-0"
          loading="lazy"
        ></iframe>
      </div>
    {/if}
  </div>

  <!-- Emissions Grid -->
  {#if data.emissions.length > 0}
    <h2 class="text-xl font-heading font-bold text-yellow mb-6">Nos Émissions</h2>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {#each data.emissions as emission}
        <EmissionCard {...emission} />
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-12">Aucune émission pour le moment.</p>
  {/if}
</div>
```

- [ ] **Step 4: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/routes/events-1/ frontend/src/routes/equipes-1/ frontend/src/routes/emissions/
git commit -m "feat: add events, equipes, and emissions pages with Directus and AzuraCast"
```

---

### Task 6: Artists, Top 10, Playlist, Ckoi Pages

**Files:**
- Create: `frontend/src/routes/artistes-tous-1/+page.svelte` and `+page.ts`
- Create: `frontend/src/routes/top10/+page.svelte` and `+page.ts`
- Create: `frontend/src/routes/musiques-1/+page.svelte` and `+page.ts`
- Create: `frontend/src/routes/ckoi/+page.svelte` and `+page.ts`

- [ ] **Step 1: Create artists list page**

Create `frontend/src/routes/artistes-tous-1/+page.ts`:

```typescript
import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);
  try {
    const artistes = await client.request(readItems('artistes', {
      fields: ['id', 'nom', 'slug', 'photo', 'genre', 'pays', 'status'],
      filter: { status: { _eq: 'published' } },
      sort: ['nom'],
    }));
    return { artistes: artistes || [] };
  } catch (error) {
    console.error('Failed to load artistes:', error);
    return { artistes: [] };
  }
};
```

Create `frontend/src/routes/artistes-tous-1/+page.svelte`:

```svelte
<script lang="ts">
  import ArtistCard from '$lib/components/ArtistCard.svelte';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>Artistes — Chwitiweb</title>
  <meta name="description" content="Découvrez les artistes reggae diffusés sur Chwitiweb." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Artistes' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Artistes</h1>

  {#if data.artistes.length > 0}
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {#each data.artistes as artiste}
        <ArtistCard {...artiste} />
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-12">Aucun artiste pour le moment.</p>
  {/if}
</div>
```

- [ ] **Step 2: Create Top 10 page**

Create `frontend/src/routes/top10/+page.ts`:

```typescript
import type { PageLoad } from './$types';
import { getPublicClient } from '$lib/utils/directus';
import { readItems } from '@directus/sdk';

export const load: PageLoad = async ({ fetch }) => {
  const client = getPublicClient(fetch);
  try {
    const musiques = await client.request(readItems('musiques', {
      fields: ['id', 'titre', 'artiste', 'album', 'pochette', 'position_classement', 'status'],
      filter: {
        _and: [
          { status: { _eq: 'published' } },
          { position_classement: { _nnull: true } },
        ],
      },
      sort: ['position_classement'],
      limit: 10,
    }));
    return { musiques: musiques || [] };
  } catch (error) {
    console.error('Failed to load top 10:', error);
    return { musiques: [] };
  }
};
```

Create `frontend/src/routes/top10/+page.svelte`:

```svelte
<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl } from '$lib/utils/api';

  let { data } = $props();
</script>

<svelte:head>
  <title>Top 10 — Chwitiweb</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Musique' }, { label: 'Top 10' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Top 10</h1>

  {#if data.musiques.length > 0}
    <div class="space-y-4">
      {#each data.musiques as musique, i}
        <div class="flex items-center gap-4 bg-bg-card rounded-xl border border-border p-4 hover:border-green-primary/50 transition-colors">
          <span class="text-3xl font-heading font-bold text-yellow w-12 text-center">{musique.position_classement || i + 1}</span>
          {#if musique.pochette}
            <img
              src={getDirectusAssetUrl(musique.pochette, 80, 80)}
              alt={musique.titre}
              class="w-16 h-16 rounded-lg object-cover"
              loading="lazy"
            />
          {:else}
            <div class="w-16 h-16 rounded-lg bg-green-primary/10 flex items-center justify-center flex-shrink-0">
              <i class="fas fa-music text-green-light"></i>
            </div>
          {/if}
          <div class="flex-1 min-w-0">
            <h3 class="text-lg font-heading font-bold text-text-primary truncate">{musique.titre}</h3>
            <p class="text-sm text-text-muted truncate">{musique.album || ''}</p>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-12">Le Top 10 sera bientôt disponible.</p>
  {/if}
</div>
```

- [ ] **Step 3: Create Playlist page**

Create `frontend/src/routes/musiques-1/+page.svelte`:

```svelte
<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { radio, songHistory } from '$lib/stores/radio';
  import { onMount } from 'svelte';

  onMount(() => {
    radio.fetchNowPlaying();
  });
</script>

<svelte:head>
  <title>Playlist — Chwitiweb</title>
</svelte:head>

<div class="max-w-5xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Musique' }, { label: 'Playlist' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Playlist</h1>

  <!-- Currently Playing -->
  {#if $radio.nowPlaying?.now_playing?.song}
    <div class="bg-bg-card rounded-xl border border-green-primary/50 p-6 mb-8">
      <div class="flex items-center gap-4">
        {#if $radio.nowPlaying.now_playing.song.art}
          <img
            src={$radio.nowPlaying.now_playing.song.art}
            alt={$radio.nowPlaying.now_playing.song.artist}
            class="w-20 h-20 rounded-lg object-cover"
          />
        {:else}
          <div class="w-20 h-20 rounded-lg bg-green-primary/20 flex items-center justify-center">
            <i class="fas fa-music text-2xl text-green-light"></i>
          </div>
        {/if}
        <div>
          <span class="px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded animate-pulse">EN COURS</span>
          <h2 class="mt-1 text-xl font-heading font-bold text-text-primary">
            {$radio.nowPlaying.now_playing.song.artist}
          </h2>
          <p class="text-yellow">{$radio.nowPlaying.now_playing.song.title}</p>
          {#if $radio.nowPlaying.now_playing.song.album}
            <p class="text-sm text-text-muted">{$radio.nowPlaying.now_playing.song.album}</p>
          {/if}
        </div>
      </div>
    </div>
  {/if}

  <!-- Song History -->
  <h2 class="text-xl font-heading font-bold text-yellow mb-4">Derniers titres diffusés</h2>
  {#if $songHistory.length > 0}
    <div class="space-y-3">
      {#each $songHistory as track}
        <div class="flex items-center gap-3 bg-bg-card rounded-lg border border-border p-3">
          {#if track.song.art}
            <img src={track.song.art} alt={track.song.artist} class="w-12 h-12 rounded object-cover" />
          {:else}
            <div class="w-12 h-12 rounded bg-green-primary/20 flex items-center justify-center">
              <i class="fas fa-music text-green-light"></i>
            </div>
          {/if}
          <div class="flex-1 min-w-0">
            <p class="text-text-primary font-semibold text-sm truncate">{track.song.artist}</p>
            <p class="text-text-muted text-xs truncate">{track.song.title}</p>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-8">Aucun historique disponible pour le moment.</p>
  {/if}
</div>
```

- [ ] **Step 4: Create Ckoi (Now Playing / History) page**

Create `frontend/src/routes/ckoi/+page.svelte`:

```svelte
<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { radio, songHistory, currentListeners } from '$lib/stores/radio';
  import { onMount } from 'svelte';

  onMount(() => {
    radio.fetchNowPlaying();
  });
</script>

<svelte:head>
  <title>C'koi ? — Chwitiweb</title>
</svelte:head>

<div class="max-w-5xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Musique' }, { label: "Titres diffusés" }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-4 uppercase">C'koi ?</h1>
  <p class="text-text-muted mb-8">Retrouvez les titres en cours de diffusion et les derniers morceaux joués sur Chwitiweb.</p>

  <!-- Now Playing -->
  {#if $radio.nowPlaying?.now_playing?.song}
    <div class="bg-bg-card rounded-xl border-2 border-green-primary p-6 mb-8">
      <div class="flex items-center gap-6">
        {#if $radio.nowPlaying.now_playing.song.art}
          <img
            src={$radio.nowPlaying.now_playing.song.art}
            alt={$radio.nowPlaying.now_playing.song.artist}
            class="w-32 h-32 rounded-xl object-cover"
          />
        {:else}
          <div class="w-32 h-32 rounded-xl bg-green-primary/20 flex items-center justify-center">
            <i class="fas fa-music text-4xl text-green-light"></i>
          </div>
        {/if}
        <div>
          <span class="inline-flex items-center gap-1 px-3 py-1 bg-red-600 text-white text-sm font-bold rounded-full animate-pulse mb-2">
            <i class="fas fa-circle text-[8px]"></i> EN COURS
          </span>
          <h2 class="text-2xl font-heading font-bold text-text-primary">
            {$radio.nowPlaying.now_playing.song.artist}
          </h2>
          <p class="text-xl text-yellow">{$radio.nowPlaying.now_playing.song.title}</p>
          {#if $radio.nowPlaying.now_playing.song.album}
            <p class="text-text-muted">{$radio.nowPlaying.now_playing.song.album}</p>
          {/if}
          {#if $currentListeners > 0}
            <p class="mt-2 text-sm text-text-muted">
              <i class="fas fa-headphones"></i> {$currentListeners} auditeur{$currentListeners > 1 ? 's' : ''}
            </p>
          {/if}
        </div>
      </div>
    </div>
  {:else}
    <div class="bg-bg-card rounded-xl border border-border p-8 mb-8 text-center">
      <i class="fas fa-broadcast-tower text-4xl text-green-primary mb-4"></i>
      <p class="text-text-muted">Chargement des informations en cours...</p>
    </div>
  {/if}

  <!-- History -->
  <h2 class="text-xl font-heading font-bold text-yellow mb-4">Historique des titres</h2>
  {#if $songHistory.length > 0}
    <div class="space-y-3">
      {#each $songHistory as track, i}
        <div class="flex items-center gap-4 bg-bg-card rounded-lg border border-border p-4">
          <span class="text-lg font-heading font-bold text-text-muted w-8 text-center">{i + 1}</span>
          {#if track.song.art}
            <img src={track.song.art} alt={track.song.artist} class="w-14 h-14 rounded object-cover" />
          {:else}
            <div class="w-14 h-14 rounded bg-green-primary/20 flex items-center justify-center">
              <i class="fas fa-music text-green-light"></i>
            </div>
          {/if}
          <div class="flex-1 min-w-0">
            <p class="text-text-primary font-semibold truncate">{track.song.artist}</p>
            <p class="text-text-muted text-sm truncate">{track.song.title}{track.song.album ? ` — ${track.song.album}` : ''}</p>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-8">Aucun historique disponible.</p>
  {/if}
</div>
```

- [ ] **Step 5: Commit**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add frontend/src/routes/artistes-tous-1/ frontend/src/routes/top10/ frontend/src/routes/musiques-1/ frontend/src/routes/ckoi/
git commit -m "feat: add artists, top 10, playlist, and now-playing pages"
```

---

### Task 7: Verify Build & Final Commit

- [ ] **Step 1: Verify SvelteKit build passes**

```bash
cd "/Users/andrena/Documents/chwiti web/frontend"
npm run build
```

Expected: Build succeeds with no errors.

- [ ] **Step 2: Verify all pages exist**

```bash
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/+page.svelte"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/+page.ts"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/news-1/+page.svelte"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/news-1/+page.ts"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/news-1/[slug]/+page.svelte"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/news-1/[slug]/+page.ts"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/events-1/"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/equipes-1/"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/emissions/"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/artistes-tous-1/"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/top10/"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/musiques-1/"
ls -la "/Users/andrena/Documents/chwiti web/frontend/src/routes/ckoi/"
```

Expected: All files present.

- [ ] **Step 3: Final commit if any uncommitted changes**

```bash
cd "/Users/andrena/Documents/chwiti web"
git add -A
git diff --staged --quiet || git commit -m "feat: Phase 2A complete - content pages with Directus integration"
```

---

## Self-Review

**Spec coverage check:**
- Homepage (dynamic): ✅ Task 3
- News list + detail: ✅ Task 4
- Events: ✅ Task 5
- Equipes: ✅ Task 5
- Emissions (with AzuraCast iframe): ✅ Task 5
- Artistes list: ✅ Task 6
- Top 10: ✅ Task 6
- Playlist (now playing + history): ✅ Task 6
- C'koi (detailed now-playing): ✅ Task 6
- Directus collections setup: ✅ Task 1
- Shared UI components: ✅ Task 2

**Missing from Phase 2A (covered in Phase 2B):**
- Photos, photo albums (detail pages)
- Videos (list + detail)
- Podcasts (AzuraCast iframe + Directus)
- Livefeeds (social media embeds)
- Dedicaces (form + list)
- Jeux concours (list + detail + participation)
- Contact (form)
- Auth pages (login, register, profile, password reset)
- Search