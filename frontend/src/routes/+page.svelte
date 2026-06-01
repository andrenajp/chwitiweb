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