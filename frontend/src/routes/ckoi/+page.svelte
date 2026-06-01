<script lang="ts">
  import { onMount } from 'svelte';
  import { radio, currentSong, songHistory, isLive, currentListeners } from '$lib/stores/radio';
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

  onMount(() => {
    radio.fetchNowPlaying();
  });
</script>

<svelte:head>
  <title>C'koi ? — Chwitiweb</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: "C'koi ?" }]} />

  <h1 class="text-3xl font-heading font-bold text-yellow mb-8">
    <i class="fas fa-headphones text-green-neon mr-2"></i>C'koi ?
  </h1>

  <section class="mb-12">
    {#if $currentSong}
      <div class="bg-bg-card rounded-2xl border border-border overflow-hidden">
        <div class="flex flex-col md:flex-row items-center gap-8 p-8">
          {#if $currentSong.art}
            <img src={$currentSong.art} alt={$currentSong.title} class="w-64 h-64 rounded-xl object-cover shadow-lg" />
          {:else}
            <div class="w-64 h-64 rounded-xl bg-green-primary/10 flex items-center justify-center flex-shrink-0">
              <i class="fas fa-music text-6xl text-green-primary/30"></i>
            </div>
          {/if}
          <div class="flex-1 text-center md:text-left">
            {#if $isLive}
              <span class="inline-block px-3 py-1 bg-red-600 text-white text-sm font-bold rounded mb-3 animate-pulse">
                <i class="fas fa-circle text-[8px]"></i> LIVE
              </span>
            {/if}
            <h2 class="text-3xl font-heading font-bold text-text-primary">{$currentSong.title}</h2>
            <p class="text-xl text-yellow mt-2">{$currentSong.artist}</p>
            {#if $currentSong.album}
              <p class="text-text-muted mt-1">{$currentSong.album}</p>
            {/if}
            {#if $currentSong.genre}
              <span class="inline-block mt-3 px-3 py-1 text-sm bg-green-primary/20 text-green-light rounded-full">{$currentSong.genre}</span>
            {/if}
            <div class="mt-4 flex items-center justify-center md:justify-start gap-4 text-sm text-text-muted">
              <span><i class="fas fa-users mr-1"></i>{$currentListeners} auditeurs</span>
            </div>
            <button
              onclick={() => radio.toggle()}
              class="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-green-primary hover:bg-green-light text-white font-heading font-bold rounded-lg transition-colors"
            >
              {#if $radio.isPlaying}
                <i class="fas fa-pause"></i> Pause
              {:else}
                <i class="fas fa-play"></i> Écouter
              {/if}
            </button>
          </div>
        </div>
      </div>
    {:else}
      <div class="bg-bg-card rounded-2xl border border-border p-12 text-center">
        <i class="fas fa-headphones text-5xl text-green-primary/30 mb-4"></i>
        <p class="text-text-muted mb-4">Aucune information disponible sur le titre en cours.</p>
        <button
          onclick={() => radio.fetchNowPlaying()}
          class="px-4 py-2 bg-green-primary hover:bg-green-light text-white rounded-lg transition-colors"
        >
          Rafraîchir
        </button>
      </div>
    {/if}
  </section>

  <section>
    <h2 class="text-xl font-heading font-bold text-green-light mb-4">
      <i class="fas fa-history mr-1"></i>Historique récent
    </h2>
    {#if $songHistory.length > 0}
      <div class="space-y-3">
        {#each $songHistory as entry (entry.sh_id)}
          <div class="flex items-center gap-4 bg-bg-card rounded-lg border border-border p-3 hover:border-green-primary/50 transition-colors">
            {#if entry.song.art}
              <img src={entry.song.art} alt={entry.song.title} class="w-16 h-16 rounded-lg object-cover" loading="lazy" />
            {:else}
              <div class="w-16 h-16 rounded-lg bg-green-primary/10 flex items-center justify-center flex-shrink-0">
                <i class="fas fa-music text-green-primary/30"></i>
              </div>
            {/if}
            <div class="min-w-0 flex-1">
              <p class="font-heading font-bold text-text-primary truncate">{entry.song.title}</p>
              <p class="text-sm text-yellow">{entry.song.artist}</p>
              {#if entry.song.album}
                <p class="text-xs text-text-muted">{entry.song.album}</p>
              {/if}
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