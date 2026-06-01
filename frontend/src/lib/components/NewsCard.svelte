<script lang="ts">
  import { getDirectusAssetUrl, formatDate } from '$lib/utils/api';

  interface Props {
    titre: string;
    slug: string;
    image?: string | null;
    date_publication: string;
    tags?: string[];
    meta_description?: string;
  }

  let { titre, slug, image = null, date_publication, tags = [], meta_description = '' }: Props = $props();
</script>

<article class="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
  <a href={`/news-1/${slug}`} class="block">
    {#if image}
      <div class="aspect-video overflow-hidden">
        <img src={getDirectusAssetUrl(image, 600, 340)} alt={titre} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
      </div>
    {:else}
      <div class="aspect-video bg-green-primary/10 flex items-center justify-center">
        <i class="fas fa-newspaper text-3xl text-green-primary/30"></i>
      </div>
    {/if}
    <div class="p-4">
      <time class="text-xs text-text-muted">{formatDate(date_publication)}</time>
      <h3 class="mt-1 text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors line-clamp-2">{titre}</h3>
      {#if meta_description}
        <p class="mt-2 text-sm text-text-muted line-clamp-2">{meta_description}</p>
      {/if}
      {#if tags && tags.length > 0}
        <div class="mt-3 flex flex-wrap gap-1">
          {#each tags.slice(0, 3) as tag}
            <span class="px-2 py-0.5 text-xs bg-green-primary/20 text-green-light rounded-full">{tag}</span>
          {/each}
        </div>
      {/if}
    </div>
  </a>
</article>