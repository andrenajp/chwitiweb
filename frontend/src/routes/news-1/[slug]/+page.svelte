<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl, formatDate } from '$lib/utils/api';

  let { data } = $props();

  const article = $derived(data.article);
</script>

<svelte:head>
  <title>{article ? article.titre : 'Article non trouvé'} — Chwitiweb</title>
  {#if article?.meta_description}
    <meta name="description" content={article.meta_description} />
    <meta property="og:description" content={article.meta_description} />
  {/if}
  {#if article?.image}
    <meta property="og:image" content={getDirectusAssetUrl(article.image, 1200, 630)} />
  {/if}
  {#if article}
    <meta property="og:title" content={article.titre} />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="https://chwitiweb.com/news-1/{article.slug}" />
    <link rel="canonical" href="https://chwitiweb.com/news-1/{article.slug}" />
  {/if}
</svelte:head>

<div class="max-w-4xl mx-auto px-4 py-8">
  {#if article}
    <Breadcrumbs items={[
      { label: 'Actualités', href: '/news-1' },
      { label: article.titre },
    ]} />

    <article>
      {#if article.image}
        <div class="rounded-xl overflow-hidden mb-8">
          <img
            src={getDirectusAssetUrl(article.image, 1200, 600)}
            alt={article.titre}
            class="w-full object-cover"
          />
        </div>
      {/if}

      <header class="mb-8">
        <time class="text-sm text-yellow">
          <i class="fas fa-calendar-alt mr-1"></i>{formatDate(article.date_publication)}
        </time>
        <h1 class="mt-2 text-3xl md:text-4xl font-heading font-bold text-text-primary">{article.titre}</h1>
        {#if article.tags && article.tags.length > 0}
          <div class="mt-4 flex flex-wrap gap-2">
            {#each article.tags as tag}
              <span class="px-3 py-1 text-sm bg-green-primary/20 text-green-light rounded-full">{tag}</span>
            {/each}
          </div>
        {/if}
      </header>

      <div class="prose prose-invert prose-green max-w-none text-text-primary">
        {@html article.contenu}
      </div>
    </article>
  {:else}
    <Breadcrumbs items={[
      { label: 'Actualités', href: '/news-1' },
      { label: 'Article non trouvé' },
    ]} />

    <div class="bg-bg-card rounded-xl border border-border p-8 text-center">
      <i class="fas fa-exclamation-circle text-4xl text-green-primary/30 mb-4"></i>
      <p class="text-text-muted">Cet article n'existe pas ou a été supprimé.</p>
      <a href="/news-1" class="mt-4 inline-block text-green-light hover:text-yellow transition-colors">
        <i class="fas fa-arrow-left mr-1"></i>Retour aux actualités
      </a>
    </div>
  {/if}
</div>