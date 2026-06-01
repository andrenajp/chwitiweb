<script lang="ts">
  import EmissionCard from '$lib/components/EmissionCard.svelte';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  let { data } = $props();
  let showPlayer = $state(false);
</script>

<svelte:head>
  <title>Émissions — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Émissions' }]} />

  <h1 class="text-3xl font-heading font-bold text-yellow mb-8">
    <i class="fas fa-broadcast-tower text-green-neon mr-2"></i>Émissions
  </h1>

  <div class="mb-8">
    <button
      onclick={() => showPlayer = !showPlayer}
      class="inline-flex items-center gap-2 px-4 py-2 bg-green-primary hover:bg-green-light text-white font-heading font-bold text-sm uppercase rounded-lg transition-colors"
    >
      <i class="fas fa-{showPlayer ? 'times' : 'radio'}"></i>
      {showPlayer ? 'Fermer le lecteur' : 'Écouter en direct'}
    </button>
  </div>

  {#if showPlayer}
    <div class="mb-8 rounded-xl overflow-hidden border border-border">
      <iframe
        src="https://radio.chwitiweb.com/public/chwitiweb"
        title="Lecteur Chwitiweb"
        class="w-full h-[200px]"
        allow="autoplay"
      ></iframe>
    </div>
  {/if}

  {#if data.emissions.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each data.emissions as em (em.id)}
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
</div>