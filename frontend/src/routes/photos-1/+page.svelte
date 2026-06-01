<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl } from '$lib/utils/api';
  import { formatDate } from '$lib/utils/api';
  let { data } = $props();
</script>

<svelte:head>
  <title>Photos — Chwitiweb</title>
  <meta name="description" content="Galerie photos de Chwitiweb, webradio 100% reggae." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Photos' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Photos</h1>

  {#if data.albums.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each data.albums as album}
        <a href="/photos-1/{album.slug}" class="group block bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
          {#if album.couverture}
            <div class="aspect-video overflow-hidden">
              <img src={getDirectusAssetUrl(album.couverture, 600, 340)} alt={album.titre} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
            </div>
          {:else}
            <div class="aspect-video bg-green-primary/10 flex items-center justify-center">
              <i class="fas fa-images text-4xl text-green-primary/30"></i>
            </div>
          {/if}
          <div class="p-4">
            <h3 class="text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors">{album.titre}</h3>
            {#if album.date}
              <time class="text-sm text-text-muted">{formatDate(album.date)}</time>
            {/if}
            {#if album.description}
              <p class="mt-2 text-sm text-text-muted line-clamp-2">{album.description}</p>
            {/if}
          </div>
        </a>
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-12">Aucun album photo pour le moment.</p>
  {/if}
</div>