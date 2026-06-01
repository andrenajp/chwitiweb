<script lang="ts">
  import { getDirectusAssetUrl } from '$lib/utils/api';

  interface Props {
    nom: string;
    slug: string;
    photo?: string | null;
    genre?: string;
    pays?: string;
  }

  let { nom, slug, photo = null, genre, pays }: Props = $props();
</script>

<article class="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
  <a href={`/artistes-tous-1/${slug}`} class="block">
    {#if photo}
      <div class="aspect-square overflow-hidden">
        <img src={getDirectusAssetUrl(photo, 400, 400)} alt={nom} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
      </div>
    {:else}
      <div class="aspect-square bg-green-primary/10 flex items-center justify-center">
        <i class="fas fa-music text-4xl text-green-primary/30"></i>
      </div>
    {/if}
    <div class="p-4">
      <h3 class="text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors">{nom}</h3>
      {#if genre || pays}
        <p class="mt-1 text-sm text-text-muted">{[genre, pays].filter(Boolean).join(' · ')}</p>
      {/if}
    </div>
  </a>
</article>