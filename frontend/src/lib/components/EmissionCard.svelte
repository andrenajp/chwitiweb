<script lang="ts">
  import { getDirectusAssetUrl } from '$lib/utils/api';

  interface Props {
    titre: string;
    slug: string;
    description?: string;
    jour_semaine?: string;
    heure_debut?: string;
    heure_fin?: string;
    image?: string | null;
    isOnAir?: boolean;
  }

  let { titre, slug, description = '', jour_semaine, heure_debut, heure_fin, image = null, isOnAir = false }: Props = $props();

  const JOURS: Record<string, string> = { lundi: 'Lundi', mardi: 'Mardi', mercredi: 'Mercredi', jeudi: 'Jeudi', vendredi: 'Vendredi', samedi: 'Samedi', dimanche: 'Dimanche' };
</script>

<article class="group bg-bg-card rounded-xl border border-border overflow-hidden hover:border-green-primary/50 transition-all duration-200 relative">
  {#if isOnAir}
    <span class="absolute top-3 left-3 z-10 px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded animate-pulse">
      <i class="fas fa-circle text-[6px]"></i> ON AIR
    </span>
  {/if}
  <a href={`/emissions/${slug}`} class="block">
    {#if image}
      <div class="aspect-square overflow-hidden">
        <img src={getDirectusAssetUrl(image, 400, 400)} alt={titre} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
      </div>
    {:else}
      <div class="aspect-square bg-green-primary/10 flex items-center justify-center">
        <i class="fas fa-broadcast-tower text-4xl text-green-primary/30"></i>
      </div>
    {/if}
    <div class="p-4">
      <h3 class="text-lg font-heading font-bold text-text-primary group-hover:text-yellow transition-colors line-clamp-1">{titre}</h3>
      {#if jour_semaine && heure_debut}
        <p class="mt-1 text-sm text-yellow"><i class="fas fa-clock text-xs"></i> {JOURS[jour_semaine] || jour_semaine} {heure_debut}{heure_fin ? ` - ${heure_fin}` : ''}</p>
      {/if}
      {#if description}
        <p class="mt-2 text-sm text-text-muted line-clamp-2">{description}</p>
      {/if}
    </div>
  </a>
</article>