<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import NewsCard from '$lib/components/NewsCard.svelte';
  import EmissionCard from '$lib/components/EmissionCard.svelte';
  import ArtistCard from '$lib/components/ArtistCard.svelte';
  let { data } = $props();
  const total = data.news.length + data.emissions.length + data.artistes.length;
</script>

<svelte:head>
  <title>Recherche : {data.query} — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Recherche' }, { label: data.query }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-2 uppercase">Recherche</h1>
  <p class="text-text-muted mb-8">{total} résultat{total !== 1 ? 's' : ''} pour "<span class="text-yellow">{data.query}</span>"</p>

  {#if data.news.length > 0}
    <section class="mb-12">
      <h2 class="text-xl font-heading font-bold text-yellow mb-4">Actualités ({data.news.length})</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each data.news as article}<NewsCard {...article} />{/each}
      </div>
    </section>
  {/if}

  {#if data.emissions.length > 0}
    <section class="mb-12">
      <h2 class="text-xl font-heading font-bold text-yellow mb-4">Émissions ({data.emissions.length})</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {#each data.emissions as em}<EmissionCard {...em} />{/each}
      </div>
    </section>
  {/if}

  {#if data.artistes.length > 0}
    <section class="mb-12">
      <h2 class="text-xl font-heading font-bold text-yellow mb-4">Artistes ({data.artistes.length})</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {#each data.artistes as art}<ArtistCard {...art} />{/each}
      </div>
    </section>
  {/if}

  {#if total === 0}
    <div class="text-center py-12">
      <i class="fas fa-search text-4xl text-text-muted mb-4"></i>
      <p class="text-text-muted">Aucun résultat trouvé pour "{data.query}"</p>
    </div>
  {/if}
</div>