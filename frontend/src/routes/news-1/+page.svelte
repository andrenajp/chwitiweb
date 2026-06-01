<script lang="ts">
  import NewsCard from '$lib/components/NewsCard.svelte';
  import Pagination from '$lib/components/Pagination.svelte';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>Actualités — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Actualités' }]} />

  <h1 class="text-3xl font-heading font-bold text-yellow mb-8">
    <i class="fas fa-newspaper text-green-neon mr-2"></i>Actualités
  </h1>

  {#if data.news.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each data.news as item (item.id)}
        <NewsCard
          titre={item.titre}
          slug={item.slug}
          image={item.image}
          date_publication={item.date_publication}
          tags={item.tags}
          meta_description={item.meta_description}
        />
      {/each}
    </div>

    <Pagination currentPage={data.page} totalPages={data.totalPages} baseUrl="/news-1" />
  {:else}
    <div class="bg-bg-card rounded-xl border border-border p-8 text-center">
      <i class="fas fa-newspaper text-4xl text-green-primary/30 mb-4"></i>
      <p class="text-text-muted">Aucune actualité pour le moment.</p>
    </div>
  {/if}
</div>