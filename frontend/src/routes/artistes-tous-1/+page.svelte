<script lang="ts">
  import ArtistCard from '$lib/components/ArtistCard.svelte';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>Artistes — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Artistes' }]} />

  <h1 class="text-3xl font-heading font-bold text-yellow mb-8">
    <i class="fas fa-music text-green-neon mr-2"></i>Artistes
  </h1>

  {#if data.artistes.length > 0}
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {#each data.artistes as artiste (artiste.id)}
        <ArtistCard
          nom={artiste.nom}
          slug={artiste.slug}
          photo={artiste.photo}
          genre={artiste.genre}
          pays={artiste.pays}
        />
      {/each}
    </div>
  {:else}
    <div class="bg-bg-card rounded-xl border border-border p-8 text-center">
      <i class="fas fa-music text-4xl text-green-primary/30 mb-4"></i>
      <p class="text-text-muted">Les artistes seront bientôt présentés.</p>
    </div>
  {/if}
</div>