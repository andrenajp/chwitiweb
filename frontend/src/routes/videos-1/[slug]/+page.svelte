<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl, formatDate } from '$lib/utils/api';
  let { data } = $props();
  const video = data.video;

  function getEmbedUrl(url: string): string {
    const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    return url;
  }
</script>

<svelte:head>
  <title>{video.titre} — Chwitiweb</title>
  <meta name="description" content={video.description || video.titre} />
  <meta property="og:title" content={video.titre} />
  <meta property="og:description" content={video.description || video.titre} />
  <meta property="og:type" content="video.other" />
  <meta property="og:url" content="https://chwitiweb.com/videos-1/{video.slug}" />
  <link rel="canonical" href="https://chwitiweb.com/videos-1/{video.slug}" />
</svelte:head>

<div class="max-w-5xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Médias' }, { label: 'Vidéos', href: '/videos-1' }, { label: video.titre }]} />

  <div class="aspect-video rounded-xl overflow-hidden bg-black mb-6">
    <iframe src={getEmbedUrl(video.url_video)} title={video.titre} class="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  </div>

  <h1 class="text-2xl md:text-3xl font-heading font-bold text-text-primary mb-2">{video.titre}</h1>
  {#if video.date_publication}
    <time class="text-sm text-text-muted">{formatDate(video.date_publication)}</time>
  {/if}
  {#if video.description}
    <div class="mt-6 prose prose-invert max-w-none text-text-primary">{@html video.description}</div>
  {/if}
</div>