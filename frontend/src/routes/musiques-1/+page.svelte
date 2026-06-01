<script lang="ts">
  import { onMount } from 'svelte';
  import { radio, currentSong, songHistory, isLive } from '$lib/stores/radio';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  onMount(() => {
    radio.fetchNowPlaying();
  });
</script>

<svelte:head>
  <title>Musiques — Chwitiweb</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Musiques' }]} />

  <h1 class="text-3xl font-heading font-bold text-yellow mb-8">
    <i class="fas fa-music text-green-neon mr-2"></i>Musiques
  </h1>

  <section class="mb-12">
    <h2 class="text-xl font-heading font-bold text-green-light mb-4">En cours</h2>
    {#if $currentSong}
      <div class="bg-bg-card rounded-xl border border-border p-6 flex items-center gap-6">
        {#if $currentSong.art}
          <img src={$currentSong.art} alt={$currentSong.title} class="w-32 h-32 rounded-lg object-cover" />
        {:else}
          <div class="w-32 h-32 rounded-lg bg-green-primary/10 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-music text-3xl text-green-primary/30"></i>
          </div>
        {/if}
        <div class="min-w-0">
          {#if $isLive}
            <span class="inline-block px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded mb-2 animate-pulse">
              <i class="fas fa-circle text-[6px]"></i> LIVE
            </span>
          {/if}
          <h3 class="text-2xl font-heading font-bold text-text-primary truncate">{$currentSong.title}</h3>
          <p class="text-yellow">{$currentSong.artist}</p>
          {#if $currentSong.album}
            <p class="text-sm text-text-muted">{$currentSong.album}</p>
          {/if}
        </div>
      </div>
    {:else}
      <div class="bg-bg-card rounded-xl border border-border p-8 text-center">
        <p class="text-text-muted">Aucun titre en cours de diffusion.</p>
        <button
          onclick={() => radio.fetchNowPlaying()}
          class="mt-4 px-4 py-2 bg-green-primary hover:bg-green-light text-white rounded-lg transition-colors text-sm"
        >
          Rafraîchir
        </button>
      </div>
    {/if}
  </section>

  <section>
    <h2 class="text-xl font-heading font-bold text-green-light mb-4">Historique</h2>
    {#if $songHistory.length > 0}
      <div class="space-y-3">
        {#each $songHistory as entry (entry.sh_id)}
          <div class="flex items-center gap-4 bg-bg-card rounded-lg border border-border p-3 hover:border-green-primary/50 transition-colors">
            {#if entry.song.art}
              <img src={entry.song.art} alt={entry.song.title} class="w-12 h-12 rounded object-cover" loading="lazy" />
            {:else}
              <div class="w-12 h-12 rounded bg-green-primary/10 flex items-center justify-center flex-shrink-0">
                <i class="fas fa-music text-green-primary/30"></i>
              </div>
            {/if}
            <div class="min-w-0 flex-1">
              <p class="font-heading font-bold text-text-primary truncate">{entry.song.title}</p>
              <p class="text-sm text-yellow">{entry.song.artist}</p>
            </div>
            <time class="text-xs text-text-muted flex-shrink-0">
              {new Date(entry.played_at * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </time>
          </div>
        {/each}
      </div>
    {:else}
      <p class="text-text-muted">Aucun historique disponible.</p>
    {/if}
  </section>
</div>