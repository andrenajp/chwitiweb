<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
  import { formatDate } from '$lib/utils/api';
  let { data } = $props();

  let nom = $state('');
  let message = $state('');
  let morceau = $state('');
  let submitting = $state(false);
  let submitted = $state(false);
  let error = $state('');

  async function handleSubmit(e: Event) {
    e.preventDefault();
    if (!nom.trim() || !message.trim()) return;
    submitting = true;
    error = '';
    try {
      const directusUrl = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';
      const res = await fetch(`${directusUrl}/items/dedicaces`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom: nom.trim(), message: message.trim(), morceau_demande: morceau.trim() || null, status: 'pending' }),
      });
      if (!res.ok) throw new Error('Erreur lors de l\'envoi');
      submitted = true;
      nom = ''; message = ''; morceau = '';
    } catch (err) {
      error = err instanceof Error ? err.message : 'Erreur inconnue';
    } finally {
      submitting = false;
    }
  }
</script>

<svelte:head>
  <title>Dédicaces — Chwitiweb</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Participez' }, { label: 'Dédicaces' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Dédicaces</h1>

  <div class="bg-bg-card rounded-xl border border-border p-6 mb-12">
    <h2 class="text-xl font-heading font-bold text-yellow mb-4">Envoyer une dédicace</h2>

    {#if submitted}
      <div class="bg-green-primary/20 border border-green-primary rounded-lg p-4 mb-4">
        <p class="text-green-light font-heading font-semibold"><i class="fas fa-check-circle mr-2"></i>Votre dédicace a été envoyée ! Elle sera visible après validation.</p>
      </div>
    {/if}

    {#if error}
      <div class="bg-red-600/20 border border-red-600 rounded-lg p-4 mb-4">
        <p class="text-red-400">{error}</p>
      </div>
    {/if}

    <form onsubmit={handleSubmit} class="space-y-4">
      <div>
        <label for="nom" class="block text-sm font-heading font-semibold text-text-primary mb-1">Nom *</label>
        <input type="text" id="nom" bind:value={nom} required class="w-full bg-bg-input border border-border rounded-lg px-4 py-2 text-text-primary focus:border-green-primary focus:outline-none transition-colors" placeholder="Votre nom" />
      </div>
      <div>
        <label for="message" class="block text-sm font-heading font-semibold text-text-primary mb-1">Message *</label>
        <textarea id="message" bind:value={message} required rows="4" class="w-full bg-bg-input border border-border rounded-lg px-4 py-2 text-text-primary focus:border-green-primary focus:outline-none transition-colors resize-y" placeholder="Votre message de dédicace..."></textarea>
      </div>
      <div>
        <label for="morceau" class="block text-sm font-heading font-semibold text-text-primary mb-1">Morceau demandé</label>
        <input type="text" id="morceau" bind:value={morceau} class="w-full bg-bg-input border border-border rounded-lg px-4 py-2 text-text-primary focus:border-green-primary focus:outline-none transition-colors" placeholder="Artiste - Titre (optionnel)" />
      </div>
      <button type="submit" disabled={submitting} class="px-6 py-3 bg-green-primary text-white font-heading font-bold uppercase rounded-lg hover:bg-green-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        {#if submitting}<i class="fas fa-spinner fa-spin mr-2"></i>Envoi...{:else}<i class="fas fa-paper-plane mr-2"></i>Envoyer{/if}
      </button>
    </form>
  </div>

  <h2 class="text-xl font-heading font-bold text-yellow mb-4">Dédicaces récentes</h2>
  {#if data.dedicaces.length > 0}
    <div class="space-y-4">
      {#each data.dedicaces as dedi}
        <div class="bg-bg-card rounded-lg border border-border p-4">
          <p class="text-text-primary italic">"{dedi.message}"</p>
          {#if dedi.morceau_demande}
            <p class="mt-1 text-sm text-yellow"><i class="fas fa-music text-xs"></i> {dedi.morceau_demande}</p>
          {/if}
          <div class="mt-2 flex items-center gap-2">
            <span class="text-yellow font-heading font-semibold text-sm">— {dedi.nom}</span>
            <span class="text-text-muted text-xs">{formatDate(dedi.date_created)}</span>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <p class="text-text-muted text-center py-8">Aucune dédicace pour le moment. Soyez le premier !</p>
  {/if}
</div>