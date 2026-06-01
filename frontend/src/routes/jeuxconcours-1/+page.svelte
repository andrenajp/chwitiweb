<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl, formatDate } from '$lib/utils/api';
  let { data } = $props();

  function isActive(jeu: any): boolean {
    if (!jeu.date_fin) return true;
    return new Date(jeu.date_fin) > new Date();
  }
</script>

<svelte:head>
  <title>Jeux Concours — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Participez' }, { label: 'Jeux Concours' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Jeux Concours</h1>

  {#if data.jeux.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      {#each data.jeux as jeu}
        <div class="bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
          {#if jeu.image}
            <div class="aspect-video overflow-hidden">
              <img src={getDirectusAssetUrl(jeu.image, 600, 340)} alt={jeu.titre} class="w-full h-full object-cover" loading="lazy" />
            </div>
          {/if}
          <div class="p-6">
            <div class="flex items-center gap-2 mb-2">
              {#if isActive(jeu)}
                <span class="px-2 py-0.5 bg-green-primary text-white text-xs font-bold rounded">En cours</span>
              {:else}
                <span class="px-2 py-0.5 bg-text-muted text-text-primary text-xs font-bold rounded">Terminé</span>
              {/if}
              {#if jeu.date_fin}
                <span class="text-xs text-text-muted">Fin : {formatDate(jeu.date_fin)}</span>
              {/if}
            </div>
            <h3 class="text-lg font-heading font-bold text-text-primary">{jeu.titre}</h3>
            {#if jeu.prix}
              <p class="mt-1 text-yellow font-heading"><i class="fas fa-trophy"></i> {jeu.prix}</p>
            {/if}
            {#if jeu.description}
              <p class="mt-3 text-text-muted text-sm line-clamp-3">{jeu.description}</p>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-12">Aucun jeu concours en cours pour le moment.</p>
  {/if}
</div>