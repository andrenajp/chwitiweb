<script lang="ts">
  import { onMount } from 'svelte';
  import { radio } from '$lib/stores/radio';
  import Slider from '$lib/components/Slider.svelte';
  import NewsCard from '$lib/components/NewsCard.svelte';
  import EmissionCard from '$lib/components/EmissionCard.svelte';
  import { getDirectusAssetUrl } from '$lib/utils/api';

  let { data } = $props();
  let { news, emissions, slides, dedicaces } = $derived(data);

  const slidesWithUrls = $derived(
    slides.map((s: any) => ({
      ...s,
      image: getDirectusAssetUrl(s.image, 1200, 500),
    }))
  );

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

  {#if slidesWithUrls.length > 0}
    <section class="mb-12">
      <Slider slides={slidesWithUrls} />
    </section>
  {/if}

  {#if dedicaces.length > 0}
    <section class="mb-12">
      <h2 class="text-2xl font-heading font-bold text-yellow mb-6">
        <i class="fas fa-heart text-green-neon mr-2"></i>Dédicaces
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {#each dedicaces as d}
          <div class="bg-bg-card rounded-xl border border-border p-4">
            <p class="text-text-primary italic">"{d.morceau_demande}"</p>
            <p class="mt-2 text-sm text-text-muted">{d.message}</p>
            <p class="mt-1 text-xs text-yellow font-semibold">— {d.nom}</p>
          </div>
        {/each}
      </div>
    </section>
  {/if}

  <section class="mb-12">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-heading font-bold text-yellow">
        <i class="fas fa-newspaper text-green-neon mr-2"></i>Actualités
      </h2>
      {#if news.length > 0}
        <a href="/news-1" class="text-sm text-green-light hover:text-yellow transition-colors">
          Voir tout <i class="fas fa-arrow-right ml-1"></i>
        </a>
      {/if}
    </div>
    {#if news.length > 0}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each news as item (item.id)}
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
    {:else}
      <div class="bg-bg-card rounded-xl border border-border p-8 text-center">
        <i class="fas fa-newspaper text-4xl text-green-primary/30 mb-4"></i>
        <p class="text-text-muted">Les actualités seront bientôt disponibles.</p>
      </div>
    {/if}
  </section>

  <section class="mb-12">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-heading font-bold text-yellow">
        <i class="fas fa-broadcast-tower text-green-neon mr-2"></i>Émissions
      </h2>
      {#if emissions.length > 0}
        <a href="/emissions" class="text-sm text-green-light hover:text-yellow transition-colors">
          Voir tout <i class="fas fa-arrow-right ml-1"></i>
        </a>
      {/if}
    </div>
    {#if emissions.length > 0}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {#each emissions as em (em.id)}
          <EmissionCard
            titre={em.titre}
            slug={em.slug}
            description={em.description}
            jour_semaine={em.jour_semaine}
            heure_debut={em.heure_debut}
            heure_fin={em.heure_fin}
            image={em.image}
          />
        {/each}
      </div>
    {:else}
      <div class="bg-bg-card rounded-xl border border-border p-8 text-center">
        <i class="fas fa-broadcast-tower text-4xl text-green-primary/30 mb-4"></i>
        <p class="text-text-muted">La grille des émissions sera bientôt disponible.</p>
      </div>
    {/if}
  </section>
</div>