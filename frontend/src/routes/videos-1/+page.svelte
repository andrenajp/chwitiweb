<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import Pagination from '$lib/components/Pagination.svelte';
  import { getDirectusAssetUrl, formatDate } from '$lib/utils/api';
  let { data } = $props();

  function getYouTubeId(url: string): string | null {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  }
  function getVimeoId(url: string): string | null {
    const match = url.match(/vimeo\.com\/(\d+)/);
    return match ? match[1] : null;
  }
  function getThumbnail(video: any): string {
    if (video.image_miniature) return getDirectusAssetUrl(video.image_miniature, 600, 340);
    const ytId = getYouTubeId(video.url_video);
    if (ytId) return `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`;
    return '';
  }
</script>

<svelte:head>
  <title>Vidéos — Chwitiweb</title>
  <meta name="description" content="Vidéos reggae sur Chwitiweb." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Médias' }, { label: 'Vidéos' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Vidéos</h1>

  {#if data.videos.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each data.videos as video}
        <article class="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
          <a href="/videos-1/{video.slug}" class="block">
            <div class="aspect-video overflow-hidden relative">
              <img src={getThumbnail(video)} alt={video.titre} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
              <div class="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors">
                <i class="fas fa-play-circle text-4xl text-white opacity-80 group-hover:opacity-100 transition-opacity"></i>
              </div>
            </div>
            <div class="p-4">
              <h3 class="text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors line-clamp-2">{video.titre}</h3>
              {#if video.date_publication}
                <time class="text-xs text-text-muted">{formatDate(video.date_publication)}</time>
              {/if}
            </div>
          </a>
        </article>
      {/each}
    </div>
    <Pagination currentPage={data.currentPage} totalPages={data.totalPages} baseUrl="/videos-1" />
  {:else}
    <p class="text-text-muted text-center py-12">Aucune vidéo pour le moment.</p>
  {/if}
</div>