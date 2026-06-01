<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  const PLATFORM_ICONS: Record<string, string> = {
    facebook: 'fab fa-facebook-f', youtube: 'fab fa-youtube', twitter: 'fab fa-x-twitter',
    instagram: 'fab fa-instagram', snapchat: 'fab fa-snapchat', tiktok: 'fab fa-tiktok',
    twitch: 'fab fa-twitch', spotify: 'fab fa-spotify',
  };
  let { data } = $props();
</script>

<svelte:head>
  <title>Réseaux Sociaux — Chwitiweb</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Médias' }, { label: 'Réseaux sociaux' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-4 uppercase">Suivez-nous sur les réseaux</h1>
  <p class="text-text-muted mb-8">Retrouvez Chwitiweb sur toutes les plateformes sociales pour ne rien manquer de l'actualité reggae.</p>

  {#if data.livefeeds.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      {#each data.livefeeds as feed}
        <a href={feed.url} target="_blank" rel="noopener noreferrer"
           class="flex items-center gap-4 bg-bg-card rounded-xl border border-border p-6 hover:border-green-primary/50 transition-all duration-200 group">
          <div class="w-14 h-14 rounded-full bg-green-primary/20 flex items-center justify-center text-green-neon text-2xl group-hover:bg-green-primary/40 transition-colors">
            <i class="{feed.icone || PLATFORM_ICONS[feed.plateforme] || 'fas fa-link'}"></i>
          </div>
          <div>
            <h3 class="text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors">{feed.titre || feed.plateforme}</h3>
            <p class="text-sm text-text-muted capitalize">{feed.plateforme}</p>
          </div>
          <i class="fas fa-external-link-alt ml-auto text-text-muted group-hover:text-green-light transition-colors"></i>
        </a>
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-12">Liens sociaux bientôt disponibles.</p>
  {/if}

  <div class="mt-12">
    <h2 class="text-xl font-heading font-bold text-yellow mb-6 uppercase">Nos réseaux</h2>
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
      <a href="https://www.facebook.com/chwitiweb" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 bg-bg-card rounded-lg border border-border p-4 hover:border-green-primary/50 transition-colors">
        <i class="fab fa-facebook-f text-2xl text-blue-500"></i><span class="text-text-primary font-heading">Facebook</span>
      </a>
      <a href="https://www.youtube.com/channel/UCjuXTtMmWkNW9cXRAdHBK-Q" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 bg-bg-card rounded-lg border border-border p-4 hover:border-green-primary/50 transition-colors">
        <i class="fab fa-youtube text-2xl text-red-600"></i><span class="text-text-primary font-heading">YouTube</span>
      </a>
      <a href="https://twitter.com/chwitiweb" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 bg-bg-card rounded-lg border border-border p-4 hover:border-green-primary/50 transition-colors">
        <i class="fab fa-x-twitter text-2xl text-text-primary"></i><span class="text-text-primary font-heading">X / Twitter</span>
      </a>
      <a href="https://instagram.com/chwitiweb" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 bg-bg-card rounded-lg border border-border p-4 hover:border-green-primary/50 transition-colors">
        <i class="fab fa-instagram text-2xl text-pink-500"></i><span class="text-text-primary font-heading">Instagram</span>
      </a>
      <a href="https://www.snapchat.com/add/chwitiweb" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 bg-bg-card rounded-lg border border-border p-4 hover:border-green-primary/50 transition-colors">
        <i class="fab fa-snapchat text-2xl text-yellow-400"></i><span class="text-text-primary font-heading">Snapchat</span>
      </a>
    </div>
  </div>
</div>