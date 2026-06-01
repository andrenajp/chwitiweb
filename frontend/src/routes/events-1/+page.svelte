<script lang="ts">
  import EventCard from '$lib/components/EventCard.svelte';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>Événements — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Événements' }]} />

  <h1 class="text-3xl font-heading font-bold text-yellow mb-8">
    <i class="fas fa-calendar-alt text-green-neon mr-2"></i>Événements
  </h1>

  {#if data.events.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each data.events as event (event.id)}
        <EventCard
          titre={event.titre}
          slug={event.slug}
          date_debut={event.date_debut}
          date_fin={event.date_fin}
          lieu={event.lieu}
          ville={event.ville}
          image={event.image}
        />
      {/each}
    </div>
  {:else}
    <div class="bg-bg-card rounded-xl border border-border p-8 text-center">
      <i class="fas fa-calendar-alt text-4xl text-green-primary/30 mb-4"></i>
      <p class="text-text-muted">Aucun événement prévu pour le moment.</p>
    </div>
  {/if}
</div>