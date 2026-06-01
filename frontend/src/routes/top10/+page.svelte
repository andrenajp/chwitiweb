<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl } from '$lib/utils/api';

  let { data } = $props();

  const musique = $derived(data.musiques);
</script>

<svelte:head>
  <title>Top 10 — Chwitiweb</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Top 10' }]} />

  <h1 class="text-3xl font-heading font-bold text-yellow mb-8">
    <i class="fas fa-trophy text-green-neon mr-2"></i>Top 10
  </h1>

  {#if musique.length > 0}
    <div class="space-y-4">
      {#each musique as m (m.id)}
        {@const position = m.position_classement}
        {@const artisteName = typeof m.artiste === 'object' && m.artiste ? m.artiste.nom : ''}
        <div class="flex items-center gap-4 bg-bg-card rounded-xl border border-border p-4 hover:border-green-primary/50 transition-all duration-200">
          <div class="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full {position <= 3 ? 'bg-yellow text-bg-primary' : 'bg-green-primary/20 text-green-light'} font-heading font-bold text-xl">
            {position}
          </div>
          {#if m.pochette}
            <div class="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden">
              <img src={getDirectusAssetUrl(m.pochette, 100, 100)} alt={m.titre} class="w-full h-full object-cover" loading="lazy" />
            </div>
          {:else}
            <div class="flex-shrink-0 w-16 h-16 rounded-lg bg-green-primary/10 flex items-center justify-center">
              <i class="fas fa-music text-green-primary/30"></i>
            </div>
          {/if}
          <div class="flex-1 min-w-0">
            <h3 class="font-heading font-bold text-text-primary truncate">{m.titre}</h3>
            {#if artisteName}
              <p class="text-sm text-yellow">{artisteName}</p>
            {/if}
            {#if m.album}
              <p class="text-xs text-text-muted">{m.album}</p>
            {/if}
          </div>
          {#if m.genre}
            <span class="hidden sm:inline-block px-2 py-0.5 text-xs bg-green-primary/20 text-green-light rounded-full">{m.genre}</span>
          {/if}
        </div>
      {/each}
    </div>
  {:else}
    <div class="bg-bg-card rounded-xl border border-border p-8 text-center">
      <i class="fas fa-trophy text-4xl text-green-primary/30 mb-4"></i>
      <p class="text-text-muted">Le classement Top 10 sera bientôt disponible.</p>
    </div>
  {/if}
</div>