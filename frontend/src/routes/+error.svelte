<script lang="ts">
  import { page } from '$app/stores';

  const status = $page.status;
  const message = $page.error?.message || 'Une erreur est survenue';

  const errorConfig: Record<number, { title: string; description: string }> = {
    404: {
      title: 'Page introuvable',
      description: 'La page que vous recherchez n\'existe pas ou a été déplacée.'
    },
    500: {
      title: 'Erreur serveur',
      description: 'Une erreur interne est survenue. Veuillez réessayer plus tard.'
    },
    403: {
      title: 'Accès refusé',
      description: 'Vous n\'avez pas les permissions nécessaires pour afficher cette page.'
    }
  };

  const config = errorConfig[status] || errorConfig[500]!;
</script>

<svelte:head>
  <title>{config.title} — Chwitiweb</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 py-16 text-center">
  <div class="max-w-md mx-auto">
    <div class="text-8xl font-heading font-bold text-green-primary mb-4">{status}</div>
    <h1 class="text-2xl font-heading font-bold text-yellow uppercase mb-4">{config.title}</h1>
    <p class="text-text-muted mb-8">{config.description}</p>
    {#if status !== 404}
      <p class="text-text-muted text-sm mb-8 bg-bg-card rounded p-3 border border-border">
        {message}
      </p>
    {/if}
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href="/"
        class="inline-flex items-center gap-2 px-6 py-3 bg-green-primary text-white
               font-heading font-semibold uppercase rounded-lg hover:bg-green-light
               transition-colors duration-200"
      >
        <i class="fas fa-house"></i>
        Retour à l'accueil
      </a>
      {#if status === 404}
        <a
          href="/recherche/"
          class="inline-flex items-center gap-2 px-6 py-3 border border-yellow text-yellow
                 font-heading font-semibold uppercase rounded-lg hover:bg-yellow hover:text-black
                 transition-colors duration-200"
        >
          <i class="fas fa-search"></i>
          Rechercher
        </a>
      {/if}
    </div>
  </div>
</div>