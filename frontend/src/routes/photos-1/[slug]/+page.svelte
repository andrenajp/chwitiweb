<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl } from '$lib/utils/api';
  let { data } = $props();
  const album = data.album;
  const photos = data.photos;
  let selectedPhoto = $state<string | null>(null);

  function openLightbox(imageId: string) { selectedPhoto = imageId; }
  function closeLightbox() { selectedPhoto = null; }
</script>

<svelte:head>
  <title>{album.titre} — Chwitiweb</title>
  {#if album.description}
    <meta name="description" content={album.description} />
    <meta property="og:description" content={album.description} />
  {/if}
  <meta property="og:title" content={album.titre} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://chwitiweb.com/photos-1/{album.slug}" />
  <link rel="canonical" href="https://chwitiweb.com/photos-1/{album.slug}" />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Photos', href: '/photos-1' }, { label: album.titre }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">{album.titre}</h1>
  {#if album.description}
    <p class="text-text-muted mb-8">{album.description}</p>
  {/if}

  {#if photos.length > 0}
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {#each photos as photo}
        <button onclick={() => openLightbox(photo.image)} class="group block aspect-square overflow-hidden rounded-lg border border-border hover:border-green-primary/50 transition-all duration-200">
          <img src={getDirectusAssetUrl(photo.image, 400, 400)} alt={photo.legende || photo.titre || ''} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
        </button>
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-12">Aucune photo dans cet album.</p>
  {/if}
</div>

{#if selectedPhoto}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4" onclick={closeLightbox} onkeydown={(e) => e.key === 'Escape' && closeLightbox()}>
    <button onclick={closeLightbox} class="absolute top-4 right-4 text-white text-3xl hover:text-yellow z-[101]" aria-label="Fermer"><i class="fas fa-times"></i></button>
    <img src={getDirectusAssetUrl(selectedPhoto, 1200, 800, 'inside')} alt="" class="max-w-full max-h-[90vh] rounded-lg" onclick={(e) => e.stopPropagation()} />
  </div>
{/if}