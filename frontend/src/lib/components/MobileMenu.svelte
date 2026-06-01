<script lang="ts">
  import { goto } from '$app/navigation';

  interface Props {
    isOpen: boolean;
    onClose: () => void;
  }

  let { isOpen, onClose }: Props = $props();
  let mobileQuery = $state('');

  function handleMobileSearch(e: SubmitEvent) {
    e.preventDefault();
    const term = mobileQuery.trim();
    if (!term) return;
    onClose();
    goto(`/recherche/${encodeURIComponent(term)}`);
  }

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
    <div class="px-6 pb-4">
      <form onsubmit={handleMobileSearch} class="flex items-center gap-2">
        <input
          type="text"
          bind:value={mobileQuery}
          placeholder="Rechercher..."
          class="flex-1 bg-bg-input border border-border rounded px-3 py-2 text-sm text-text-primary
                 placeholder:text-text-muted focus:outline-none focus:border-green-light transition-colors"
        />
        <button
          type="submit"
          class="bg-green-primary hover:bg-green-light text-white px-3 py-2 rounded text-sm
                 font-heading font-semibold uppercase transition-colors duration-200"
        >
          <i class="fas fa-search"></i>
        </button>
      </form>
    </div>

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