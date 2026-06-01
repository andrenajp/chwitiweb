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
        { label: 'Titres diffusés', href: '/ckoi' },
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

<footer class="bg-bg-card border-t border-border">
  <div class="max-w-7xl mx-auto px-4 py-12">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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