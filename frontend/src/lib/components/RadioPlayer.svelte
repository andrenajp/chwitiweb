<script lang="ts">
  import { radio, currentSong, currentListeners } from '$lib/stores/radio';

  let showVolume = $state(false);
  let showHistory = $state(false);
</script>

<div class="fixed bottom-0 left-0 right-0 z-50 bg-bg-card/95 backdrop-blur-md border-t border-border">
  <div class="max-w-7xl mx-auto px-4 py-3">
    <div class="flex items-center gap-4">
      <!-- Play/Pause Button -->
      <button
        onclick={() => radio.toggle()}
        class="flex-shrink-0 w-12 h-12 rounded-full bg-green-primary hover:bg-green-light
               text-white flex items-center justify-center transition-all duration-200
               {$radio.isLoading ? 'animate-pulse' : ''}"
        aria-label={$radio.isPlaying ? 'Pause' : 'Play'}
      >
        {#if $radio.isLoading}
          <i class="fas fa-spinner fa-spin"></i>
        {:else if $radio.isPlaying}
          <i class="fas fa-pause"></i>
        {:else}
          <i class="fas fa-play ml-0.5"></i>
        {/if}
      </button>

      <!-- Song Info -->
      <div class="flex-1 min-w-0">
        {#if $currentSong}
          <div class="flex items-center gap-3">
            {#if $currentSong.art}
              <img
                src={$currentSong.art}
                alt={$currentSong.artist}
                class="w-10 h-10 rounded object-cover hidden sm:block"
              />
            {/if}
            <div class="min-w-0">
              <p class="text-sm font-semibold text-text-primary truncate">
                {$currentSong.artist}
              </p>
              <p class="text-xs text-yellow truncate">
                {$currentSong.title}
                {#if $currentSong.album}
                  <span class="text-text-muted"> — {$currentSong.album}</span>
                {/if}
              </p>
            </div>
          </div>
        {:else}
          <p class="text-sm text-text-muted">Chwitiweb - 100% Reggae 24/7</p>
        {/if}
      </div>

      <!-- Live Badge -->
      {#if $radio.nowPlaying?.live?.is_live}
        <span class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded animate-pulse">
          <i class="fas fa-circle text-[8px]"></i> LIVE
        </span>
      {/if}

      <!-- Listeners -->
      {#if $currentListeners > 0}
        <span class="hidden md:flex items-center gap-1 text-xs text-text-muted">
          <i class="fas fa-headphones"></i>
          {$currentListeners}
        </span>
      {/if}

      <!-- History Toggle -->
      <button
        onclick={() => (showHistory = !showHistory)}
        class="hidden sm:flex items-center gap-1 px-2 py-1 text-xs text-text-muted
               hover:text-yellow transition-colors duration-200"
        title="Historique des titres"
      >
        <i class="fas fa-clock-rotate-left"></i>
        <span class="hidden lg:inline">Historique</span>
      </button>

      <!-- Volume -->
      <div class="relative hidden sm:block">
        <button
          onclick={() => (showVolume = !showVolume)}
          class="flex items-center text-text-muted hover:text-yellow transition-colors duration-200"
          aria-label="Volume"
        >
          <i class="fas fa-volume-high"></i>
        </button>
        {#if showVolume}
          <div class="absolute bottom-full right-0 mb-2 bg-bg-card border border-border rounded-lg p-3 shadow-xl">
            <input
              type="range"
              min="0"
              max="100"
              value={$radio.volume}
              onchange={(e) => radio.setVolume(Number((e.target as HTMLInputElement).value))}
              class="w-24 accent-green-primary"
            />
          </div>
        {/if}
      </div>
    </div>
  </div>

  <!-- History Panel -->
  {#if showHistory && $radio.nowPlaying?.song_history}
    <div class="max-w-7xl mx-auto px-4 pb-3">
      <div class="bg-bg-primary rounded-lg border border-border p-3 max-h-48 overflow-y-auto">
        <h4 class="text-xs font-heading font-semibold text-yellow mb-2 uppercase">
          Derniers titres
        </h4>
        <div class="space-y-2">
          {#each $radio.nowPlaying.song_history.slice(0, 10) as track}
            <div class="flex items-center gap-2 text-sm">
              {#if track.song.art}
                <img src={track.song.art} alt="" class="w-8 h-8 rounded object-cover" />
              {:else}
                <div class="w-8 h-8 rounded bg-green-primary/30 flex items-center justify-center">
                  <i class="fas fa-music text-[10px] text-green-light"></i>
                </div>
              {/if}
              <div class="min-w-0">
                <p class="text-text-primary truncate text-xs font-semibold">{track.song.artist}</p>
                <p class="text-text-muted truncate text-xs">{track.song.title}</p>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  {/if}
</div>