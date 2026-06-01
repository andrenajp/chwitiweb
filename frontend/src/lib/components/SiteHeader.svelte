<script lang="ts">
  import NavMenu from './NavMenu.svelte';
  import MobileMenu from './MobileMenu.svelte';
  import SocialLinks from './SocialLinks.svelte';
  import { currentSong } from '$lib/stores/radio';

  let mobileMenuOpen = $state(false);

  const logoUrl = 'https://chwitiweb.com/upload/design/5c71e63a8dd593.68475244.png';

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }
</script>

<header class="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-border">
  <div class="max-w-7xl mx-auto px-4">
    <div class="flex items-center justify-between h-16 lg:h-20">
      <a href="/" class="flex-shrink-0">
        <img
          src={logoUrl}
          alt="Chwitiweb.com - webradio 100% reggae"
          class="h-10 lg:h-14 w-auto"
        />
      </a>

      <NavMenu />

      <div class="flex items-center gap-3">
        <div class="hidden xl:block">
          <SocialLinks variant="header" />
        </div>

        <a
          href="/auth/login"
          class="hidden lg:inline-flex items-center gap-2 px-3 py-1.5
                 bg-green-primary text-white text-sm font-heading font-semibold
                 uppercase rounded hover:bg-green-light transition-colors duration-200"
        >
          <i class="fas fa-user"></i>
          <span>Espace membre</span>
        </a>

        <button
          class="text-text-primary hover:text-yellow transition-colors duration-200 p-2"
          aria-label="Rechercher"
        >
          <i class="fas fa-magnifying-glass"></i>
        </button>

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