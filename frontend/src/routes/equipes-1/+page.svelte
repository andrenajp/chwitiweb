<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { getDirectusAssetUrl } from '$lib/utils/api';

  let { data } = $props();

  const SOCIAL_ICONS: Record<string, string> = {
    facebook: 'fab fa-facebook',
    twitter: 'fab fa-twitter',
    instagram: 'fab fa-instagram',
    youtube: 'fab fa-youtube',
    tiktok: 'fab fa-tiktok',
    spotify: 'fab fa-spotify',
    soundcloud: 'fab fa-soundcloud',
    website: 'fas fa-globe',
  };
</script>

<svelte:head>
  <title>L'Équipe — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: "L'Équipe" }]} />

  <h1 class="text-3xl font-heading font-bold text-yellow mb-8">
    <i class="fas fa-users text-green-neon mr-2"></i>L'Équipe
  </h1>

  {#if data.equipes.length > 0}
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each data.equipes as membre (membre.id)}
        <div class="bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200">
          {#if membre.photo}
            <div class="aspect-square overflow-hidden">
              <img
                src={getDirectusAssetUrl(membre.photo, 400, 400)}
                alt={membre.nom}
                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          {:else}
            <div class="aspect-square bg-green-primary/10 flex items-center justify-center">
              <i class="fas fa-user text-4xl text-green-primary/30"></i>
            </div>
          {/if}
          <div class="p-4">
            <h3 class="text-lg font-heading font-bold text-text-primary">{membre.nom}</h3>
            {#if membre.role}
              <p class="text-sm text-yellow font-semibold">{membre.role}</p>
            {/if}
            {#if membre.bio}
              <p class="mt-2 text-sm text-text-muted line-clamp-3">{membre.bio}</p>
            {/if}
            {#if membre.reseaux_sociaux && Object.keys(membre.reseaux_sociaux).length > 0}
              <div class="mt-3 flex gap-3">
                {#each Object.entries(membre.reseaux_sociaux) as [platform, url]}
                  <a href={url} target="_blank" rel="noopener noreferrer" class="text-text-muted hover:text-green-light transition-colors">
                    <i class={SOCIAL_ICONS[platform] || 'fas fa-link'}></i>
                  </a>
                {/each}
              </div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="bg-bg-card rounded-xl border border-border p-8 text-center">
      <i class="fas fa-users text-4xl text-green-primary/30 mb-4"></i>
      <p class="text-text-muted">L'équipe sera bientôt présentée.</p>
    </div>
  {/if}
</div>