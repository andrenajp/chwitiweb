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