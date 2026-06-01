<script lang="ts">
  import { goto } from '$app/navigation';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  let query = $state('');

  function handleSearch(e: SubmitEvent) {
    e.preventDefault();
    const term = query.trim();
    if (!term) return;
    goto(`/recherche/${encodeURIComponent(term)}`);
  }
</script>

<svelte:head>
  <title>Recherche — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Recherche' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-6 uppercase">Recherche</h1>

  <form onsubmit={handleSearch} class="max-w-xl">
    <div class="flex items-center gap-2">
      <input
        type="text"
        bind:value={query}
        placeholder="Rechercher sur Chwitiweb..."
        class="flex-1 bg-bg-input border border-border rounded px-4 py-3 text-text-primary
               placeholder:text-text-muted focus:outline-none focus:border-green-light transition-colors"
        autofocus
      />
      <button
        type="submit"
        class="bg-green-primary hover:bg-green-light text-white px-6 py-3 rounded
               font-heading font-semibold uppercase transition-colors duration-200"
      >
        <i class="fas fa-search mr-2"></i>OK
      </button>
    </div>
    <p class="text-text-muted text-sm mt-3">
      Recherchez dans les actualités, émissions, artistes...
    </p>
  </form>
</div>