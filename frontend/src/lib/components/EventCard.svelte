<script lang="ts">
  import { getDirectusAssetUrl, formatDate } from '$lib/utils/api';

  interface Props {
    titre: string;
    slug: string;
    date_debut: string;
    date_fin?: string;
    lieu?: string;
    ville?: string;
    image?: string | null;
  }

  let { titre, slug, date_debut, date_fin, lieu, ville, image = null }: Props = $props();
</script>

<article class="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
  <a href={`/events-1/${slug}`} class="block">
    {#if image}
      <div class="aspect-video overflow-hidden">
        <img src={getDirectusAssetUrl(image, 600, 340)} alt={titre} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
      </div>
    {/if}
    <div class="p-4">
      <div class="flex items-center gap-2 text-xs text-yellow">
        <i class="fas fa-calendar-alt"></i>
        <time>{formatDate(date_debut)}</time>
      </div>
      <h3 class="mt-1 text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors line-clamp-2">{titre}</h3>
      {#if lieu || ville}
        <p class="mt-1 text-sm text-text-muted">{[lieu, ville].filter(Boolean).join(', ')}</p>
      {/if}
    </div>
  </a>
</article>