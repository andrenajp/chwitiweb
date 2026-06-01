<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';

  let searchOpen = $state(false);
  let query = $state('');

  function handleSearch(e: SubmitEvent) {
    e.preventDefault();
    const term = query.trim();
    if (!term) return;
    searchOpen = false;
    goto(`/recherche/${encodeURIComponent(term)}`);
  }

  function toggle() {
    searchOpen = !searchOpen;
    if (!searchOpen) query = '';
  }
</script>

<div class="relative">
  <button
    onclick={toggle}
    class="text-text-primary hover:text-yellow transition-colors duration-200 p-2"
    aria-label="Rechercher"
  >
    <i class="fas fa-magnifying-glass"></i>
  </button>

  {#if searchOpen}
    <form
      onsubmit={handleSearch}
      class="absolute right-0 top-full mt-2 w-72 bg-bg-card border border-border rounded-lg shadow-xl p-3 z-50"
    >
      <div class="flex items-center gap-2">
        <input
          type="text"
          bind:value={query}
          placeholder="Rechercher..."
          class="flex-1 bg-bg-input border border-border rounded px-3 py-2 text-sm text-text-primary
                 placeholder:text-text-muted focus:outline-none focus:border-green-light transition-colors"
          autofocus
        />
        <button
          type="submit"
          class="bg-green-primary hover:bg-green-light text-white px-3 py-2 rounded text-sm
                 font-heading font-semibold uppercase transition-colors duration-200"
        >
          OK
        </button>
      </div>
    </form>
  {/if}
</div>