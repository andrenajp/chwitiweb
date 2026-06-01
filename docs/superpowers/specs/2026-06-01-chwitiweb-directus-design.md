# Chwitiweb - Reconstruction avec SvelteKit + Directus

## Resume

Reconstruction complete du site chwitiweb.com (webradio 100% reggae) en utilisant SvelteKit comme frontend et Directus comme CMS/backend, avec une architecture monolithique deployee via Docker Compose sur VPS. Le design sera modernise tout en conservant la palette de couleurs reggae originale.

## Choix technologiques

| Composant | Technologie |
|---|---|
| Frontend | SvelteKit (SSR, Node adapter) |
| CMS/Backend | Directus (headless CMS) |
| Base de donnees | PostgreSQL |
| Radio Streaming | AzuraCast (existant sur radio.chwitiweb.com) |
| Reverse Proxy | Nginx |
| Deploiement | Docker Compose sur VPS |
| Styling | Tailwind CSS |
| Audio Player | Howler.js (flux MP3) |
| Slideshow | Swiper.js |
| Lightbox | Photoswipe |
| Icons | Font Awesome |

## Architecture

```
docker-compose.yml
├── nginx (reverse proxy, ports 80/443)
│   ├── /           → SvelteKit (port 3000)
│   ├── /api/*      → Directus API (port 8055)
│   └── /admin/*    → Directus Admin (port 8055)
├── sveltekit (Node adapter, port 3000)
├── directus (port 8055)
│   └── Gère: contenu, users, auth, uploads, flows
├── postgresql (port 5432)
└── redis (port 6379, cache optionnel)
```

### URLs

- Site public : `https://chwitiweb.com`
- API Directus : `https://chwitiweb.com/api/`
- Admin Directus : `https://chwitiweb.com/admin/`
- Radio stream : `https://radio.chwitiweb.com/listen/chwitiweb/radio.mp3`
- AzuraCast API : `https://radio.chwitiweb.com/api/nowplaying/chwitiweb`
- AzuraCast public : `https://radio.chwitiweb.com/public/chwitiweb`
- AzuraCast on-demand : `https://radio.chwitiweb.com/public/chwitiweb/ondemand`
- AzuraCast podcasts : `https://radio.chwitiweb.com/public/chwitiweb/podcasts`

### Flux de donnees

1. SvelteKit charge les pages cote serveur (SSR) via Directus API
2. Le lecteur radio interroge l'API AzuraCast (now-playing, historique des titres)
3. Les formulaires (dedicaces, contact, jeux) sont soumis via SvelteKit → Directus API
4. Les uploads media (photos, pochettes) transitent par Directus
5. L'authentification utilise les tokens Directus avec cookies httpOnly

## Modele de donnees Directus

### Collections

#### news
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK, auto-increment |
| titre | string | Titre de l'article |
| slug | string | URL slug, unique |
| contenu | text | Contenu riche (WYSIWYG) |
| image | file | Image a la une |
| image_miniature | file | Thumbnail (auto par Directus) |
| date_publication | datetime | Date de publication |
| auteur | relation | → directus_users |
| tags | json | Tableau de tags |
| status | string | draft/published/archived |
| meta_description | string | SEO |
| date_created | datetime | Auto |
| date_updated | datetime | Auto |

#### events
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| titre | string | |
| slug | string | unique |
| description | text | |
| date_debut | datetime | |
| date_fin | datetime | |
| lieu | string | |
| ville | string | |
| pays | string | |
| image | file | |
| url_billetterie | string | |
| status | string | draft/published |
| date_created | datetime | Auto |
| date_updated | datetime | Auto |

#### emissions
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| titre | string | |
| slug | string | unique |
| description | text | |
| jour_semaine | string | lundi/mardi/... |
| heure_debut | string | format HH:MM |
| heure_fin | string | format HH:MM |
| image | file | Pochette/logo |
| animateurs | m2m | → equipes (junction) |
| replay_url | string | URL du replay |
| status | string | draft/published |
| date_created | datetime | Auto |
| date_updated | datetime | Auto |

#### equipes
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| nom | string | |
| slug | string | unique |
| role | string | Animateur/DJ/Staff |
| bio | text | |
| photo | file | |
| reseaux_sociaux | json | {facebook, twitter, instagram, ...} |
| status | string | |
| sort | integer | Ordre d'affichage |

#### artistes
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| nom | string | |
| slug | string | unique |
| bio | text | |
| photo | file | |
| genre | string | |
| pays | string | |
| reseaux_sociaux | json | |
| status | string | |
| date_created | datetime | Auto |
| date_updated | datetime | Auto |

#### musiques
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| titre | string | |
| artiste | m2o | → artistes |
| album | string | |
| pochette | file | |
| fichier_audio | file | |
| duree | integer | Secondes |
| genre | string | |
| position_classement | integer | Pour le Top 10 |
| status | string | |

#### podcasts
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| titre | string | |
| slug | string | unique |
| emission | m2o | → emissions |
| description | text | |
| fichier_audio | file | |
| duree | integer | Secondes |
| image | file | |
| date_publication | datetime | |
| status | string | |

#### videos
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| titre | string | |
| slug | string | unique |
| description | text | |
| url_video | string | URL YouTube/Vimeo |
| image_miniature | file | |
| date_publication | datetime | |
| status | string | |

#### photo_albums
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| titre | string | |
| slug | string | unique |
| description | text | |
| couverture | file | |
| date | datetime | |
| status | string | |

#### photos
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| titre | string | |
| album | m2o | → photo_albums |
| image | file | |
| legende | string | |
| date | datetime | |
| sort | integer | |

#### dedicaces
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| nom | string | |
| message | text | |
| morceau_demande | string | |
| status | string | pending/approved/rejected |
| date_created | datetime | Auto |
| utilisateur | m2o | → directus_users (optionnel) |

#### jeux_concours
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| titre | string | |
| slug | string | unique |
| description | text | |
| regles | text | |
| date_debut | datetime | |
| date_fin | datetime | |
| image | file | |
| prix | string | |
| status | string | |

#### jeux_participations
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| jeu | m2o | → jeux_concours |
| utilisateur | m2o | → directus_users |
| reponses | json | |
| date_created | datetime | |

#### livefeeds
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| plateforme | string | facebook/youtube/twitter/instagram/snapchat |
| url | string | |
| titre | string | |
| icone | string | Classe CSS icone |
| ordre | integer | |
| actif | boolean | |

#### pages
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| titre | string | |
| slug | string | unique |
| contenu | text | WYSIWYG |
| meta_description | string | |
| status | string | |

#### messages_contact
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| nom | string | |
| email | string | |
| sujet | string | |
| message | text | |
| date_created | datetime | Auto |
| lu | boolean | |

#### sliders_accueil
| Champ | Type | Notes |
|---|---|---|
| id | integer | PK |
| image | file | |
| url | string | Lien optionnel |
| titre | string | |
| ordre | integer | |
| actif | boolean | |

### Relations

- `emissions` ↔ `equipes` (many-to-many via junction table `emissions_equipes`)
- `musiques` → `artistes` (many-to-one)
- `podcasts` → `emissions` (many-to-one)
- `photos` → `photo_albums` (many-to-one)
- `news` ↔ `tags` (many-to-many via junction ou JSON)
- `jeux_participations` → `jeux_concours` + `directus_users`

### Systeme utilisateur

Utilisation native de Directus :
- Roles : `admin`, `moderateur`, `membre`
- Auth : email + mot de passe via `/api/auth/login`
- Sessions : cookies httpOnly, geres par SvelteKit hooks
- Inscription publique via `/api/users` (role membre par defaut)

## Structure des pages SvelteKit

```
src/routes/
├── +layout.svelte                    # Layout global (header + lecteur radio sticky + footer)
├── +page.svelte                      # Accueil (slider + actus + emission en cours + dedis)
├── news/
│   ├── +page.svelte                  # Liste actualites (paginee)
│   └── [slug]/+page.svelte           # Article detail
├── events/
│   └── +page.svelte                  # Calendrier evenements
├── equipes/
│   └── +page.svelte                  # Liste equipes
├── emissions/
│   ├── +page.svelte                  # Liste emissions + grille (iframe AzuraCast)
│   └── [slug]/+page.svelte           # Detail emission
├── top10/
│   └── +page.svelte                  # Top 10 musique
├── artistes/
│   ├── +page.svelte                  # Liste artistes
│   └── [slug]/+page.svelte           # Page artiste detaillee
├── musiques/
│   └── +page.svelte                  # Playlist complete
├── ckoi/
│   └── +page.svelte                  # Titres en cours / historique
├── photos/
│   ├── +page.svelte                  # Liste albums photo
│   └── [slug]/+page.svelte           # Album photo (lightbox)
├── livefeeds/
│   └── +page.svelte                  # Reseaux sociaux embed
├── podcasts/
│   └── +page.svelte                  # Iframe AzuraCast podcasts
├── ondemand/
│   └── +page.svelte                  # Iframe AzuraCast on-demand
├── videos/
│   ├── +page.svelte                  # Liste videos
│   └── [slug]/+page.svelte           # Player video
├── dedicaces/
│   └── +page.svelte                  # Formulaire + liste dedicaces
├── jeuxconcours/
│   ├── +page.svelte                  # Liste concours actifs
│   └── [slug]/+page.svelte            # Detail concours + participation
├── contact/
│   └── +page.svelte                  # Formulaire de contact
├── recherche/
│   └── [query]/+page.svelte          # Resultats recherche globale
├── inscription/
│   └── +page.svelte                  # Formulaire creation de compte
├── profil/
│   └── +page.svelte                  # Profil membre (auth requis)
├── auth/
│   ├── login/+page.svelte            # Connexion
│   └── mot-de-passe-oublie/+page.svelte
└── api/
    └── nowplaying/+server.ts          # Proxy API AzuraCast (eviter CORS)
```

## Composants Svelte partages

| Composant | Description |
|---|---|
| `<RadioPlayer>` | Lecteur audio persistant (Howler.js), barre sticky, Now Playing via AzuraCast API, play/pause/volume |
| `<SiteHeader>` | Navigation bureau/mobile (logo + menu + espace membre + liens sociaux) |
| `<SiteFooter>` | Footer avec liens, reseaux sociaux, newsletter |
| `<NewsCard>` | Carte actualite (image, titre, date, extrait) |
| `<EventCard>` | Carte evenement |
| `<EmissionCard>` | Carte emission (image, titre, horaire, badge ON AIR) |
| `<ArtistCard>` | Carte artiste (photo, nom, genre) |
| `<PhotoGallery>` | Grille photo avec lightbox Photoswipe |
| `<DedicationForm>` | Formulaire de dedicace soumis a Directus |
| `<ContactForm>` | Formulaire de contact soumis a Directus |
| `<SearchBar>` | Recherche globale avec autocompletion |
| `<Slider>` | Hero slider (Swiper.js) pour la page d'accueil |
| `<VideoEmbed>` | Embed YouTube/Vimeo responsive |
| `<Breadcrumbs>` | Fil d'Ariane |
| `<Pagination>` | Pagination des listes |

## Integration Radio

### Lecteur Audio
- Source : `https://radio.chwitiweb.com/listen/chwitiweb/radio.mp3`
- Now Playing API : `https://radio.chwitiweb.com/api/nowplaying/chwitiweb` (polling 30s)
- Affichage : artiste, titre, pochette, barre de progression, bouton play/pause, volume
- Le lecteur reste actif pendant la navigation (SPA transitions)
- Proxy cote serveur (`/api/nowplaying`) pour eviter les problemes CORS

### Integration AzuraCast (iframes)
- Planning/emissions : iframe `https://radio.chwitiweb.com/public/chwitiweb`
- On-demand : iframe `https://radio.chwitiweb.com/public/chwitiweb/ondemand`
- Podcasts : iframe `https://radio.chwitiweb.com/public/chwitiweb/podcasts`
- Les iframes sont responsive et s'integrent visuellement avec le theme du site

## Design Modernise

### Palette de couleurs (conservee de l'original)
- Fond principal : `#040504` (noir profond)
- Vert primaire : `#1f6b06` (vert reggae) - boutons, liens actifs, selections
- Vert clair : `#76ed02` - texte secondaire, icone
- Vert neon : `#bbff00` / `#d1ff00` - accents, badges ON AIR
- Jaune : `#dbdd18` - titres de sections
- Texte clair : `#e8dede` - texte principal sur fond sombre
- Gris fonce : `#1a1919` / `#3d3535` - footer, cards backgrounds

### Typographie
- Titres : Oswald (comme l'original), bold/extrabold
- Corps : Inter ou Nunito (modernisation de Arial)
- Tailles : echelle modulaire basee sur 16px

### Elements de design
- Dark theme avec glassmorphism (backgrounds semi-transparents rgba)
- Cartes avec coins arrondis (8-12px), ombres subtiles
- Grille responsive CSS Grid (remplace Bootstrap float)
- Header sticky avec lecteur radio integre
- Navigation mobile : hamburger menu avec slide-in
- Hero slider : Swiper.js avec transitions fluides
- Gallery photo : Photoswipe avec gestes tactiles
- Formulaires : validation en temps reel, styles modernes
- Animations : transitions Svelte (fade/fly/slide)
- Logo identique : `/upload/design/5c71e63a8dd593.68475244.png` (importe dans Directus)

## Structure du projet

```
chwiti-web/
├── docker-compose.yml
├── nginx/
│   └── nginx.conf
├── frontend/
│   ├── package.json
│   ├── svelte.config.js
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── src/
│   │   ├── routes/           # Routes SvelteKit (voir structure detaillee)
│   │   ├── lib/
│   │   │   ├── components/   # Composants Svelte partages
│   │   │   ├── stores/       # Svelte stores (radio, auth, etc.)
│   │   │   ├── utils/        # Helpers (api, formatage, etc.)
│   │   │   └── types/        # TypeScript types
│   │   └── app.html
│   ├── static/               # Favicon, robots.txt, manifest.json
│   └── Dockerfile
├── directus/
│   ├── snapshots/            # Schema Directus (migrations)
│   ├── extensions/           # Extensions custom si besoin
│   └── uploads/              # Fichiers uploade (volume Docker)
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-06-01-chwitiweb-directus-design.md
```

## SEO & Performance

- Toutes les pages de contenu generees en SSR pour le SEO
- Sitemap dynamique : `src/routes/sitemap.xml/+server.ts`
- OpenGraph / meta tags par page (titre, description, image)
- Lazy loading sur les images (Directus genere les thumbnails)
- Service Worker pour PWA (mise en cache, offline mode)
- HTTPS obligatoire via Nginx + Let's Encrypt
- Compression gzip/brotli via Nginx

## Fonctionnalites communautaires

### Authentification
- Inscription : formulaire public, role membre par defaut
- Connexion : email + mot de passe via Directus auth
- Mot de passe oublie : via Directus password reset flow
- Session : cookie httpOnly, SvelteKit hooks pour injection utilisateur
- Profils utilisateur : nom, avatar, reseaux sociaux

### Dedicaces
- Formulaire public (nom, message, morceau demande)
- Status : en attente → approuve/rejete (moderation via Directus admin)
- Affichage des dedicaces approuvees sur la page d'accueil et page dedicas

### Jeux concours
- Creation via Directus admin
- Participation reservee aux membres connectes
- Dates limites automatiques
- Affichage automatique des concours actifs

### Recherche globale
- Recherche full-text sur : news, artistes, emissions, musiques
- Implementee via Directus API avec filtres
- Resultats pagines

## Priorites d'implementation

1. **Phase 1** : Infrastructure (Docker Compose, Directus setup, nginx) + Layout (header/footer) + Lecteur radio
2. **Phase 2** : Pages de contenu (accueil, news, emissions, artistes, events)
3. **Phase 3** : Pages Media (photos, videos, podcasts, livefeeds)
4. **Phase 4** : Fonctionnalites communautaires (auth, dedicaces, jeux concours, contact)
5. **Phase 5** : Recherche, SEO, PWA, optimisation