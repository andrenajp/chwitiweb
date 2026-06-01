<script lang="ts">
  let nom = $state('');
  let email = $state('');
  let sujet = $state('');
  let message = $state('');
  let submitting = $state(false);
  let submitted = $state(false);
  let error = $state('');

  async function handleSubmit(e: Event) {
    e.preventDefault();
    if (!nom.trim() || !email.trim() || !message.trim()) return;
    submitting = true;
    error = '';
    try {
      const directusUrl = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';
      const res = await fetch(`${directusUrl}/items/messages_contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom: nom.trim(), email: email.trim(), sujet: sujet.trim() || null, message: message.trim(), lu: false }),
      });
      if (!res.ok) throw new Error('Erreur lors de l\'envoi');
      submitted = true;
      nom = ''; email = ''; sujet = ''; message = '';
    } catch (err) {
      error = err instanceof Error ? err.message : 'Erreur inconnue';
    } finally {
      submitting = false;
    }
  }
</script>

<svelte:head>
  <title>Contact — Chwitiweb</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 py-8">
  <nav class="mb-6">
    <ul class="flex items-center gap-2 text-sm text-text-muted">
      <li><a href="/" class="hover:text-yellow"><i class="fas fa-house"></i></a></li>
      <li><i class="fas fa-chevron-right text-[10px]"></i></li>
      <li class="text-text-primary">Contact</li>
    </ul>
  </nav>

  <h1 class="text-3xl font-heading font-bold text-yellow mb-4 uppercase">Contact</h1>
  <p class="text-text-muted mb-8">Une question, une suggestion ? N'hésitez pas à nous contacter.</p>

  {#if submitted}
    <div class="bg-green-primary/20 border border-green-primary rounded-lg p-6 text-center">
      <i class="fas fa-check-circle text-4xl text-green-light mb-4"></i>
      <p class="text-green-light font-heading font-bold text-lg">Message envoyé avec succès !</p>
      <p class="text-text-muted mt-2">Nous vous répondrons dans les plus brefs délais.</p>
    </div>
  {:else}
    <form onsubmit={handleSubmit} class="bg-bg-card rounded-xl border border-border p-6 space-y-4">
      {#if error}
        <div class="bg-red-600/20 border border-red-600 rounded-lg p-4">
          <p class="text-red-400">{error}</p>
        </div>
      {/if}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label for="nom" class="block text-sm font-heading font-semibold text-text-primary mb-1">Nom *</label>
          <input type="text" id="nom" bind:value={nom} required class="w-full bg-bg-input border border-border rounded-lg px-4 py-2 text-text-primary focus:border-green-primary focus:outline-none" placeholder="Votre nom" />
        </div>
        <div>
          <label for="email" class="block text-sm font-heading font-semibold text-text-primary mb-1">Email *</label>
          <input type="email" id="email" bind:value={email} required class="w-full bg-bg-input border border-border rounded-lg px-4 py-2 text-text-primary focus:border-green-primary focus:outline-none" placeholder="votre@email.com" />
        </div>
      </div>
      <div>
        <label for="sujet" class="block text-sm font-heading font-semibold text-text-primary mb-1">Sujet</label>
        <input type="text" id="sujet" bind:value={sujet} class="w-full bg-bg-input border border-border rounded-lg px-4 py-2 text-text-primary focus:border-green-primary focus:outline-none" placeholder="Sujet de votre message" />
      </div>
      <div>
        <label for="message" class="block text-sm font-heading font-semibold text-text-primary mb-1">Message *</label>
        <textarea id="message" bind:value={message} required rows="6" class="w-full bg-bg-input border border-border rounded-lg px-4 py-2 text-text-primary focus:border-green-primary focus:outline-none resize-y" placeholder="Votre message..."></textarea>
      </div>
      <button type="submit" disabled={submitting} class="px-6 py-3 bg-green-primary text-white font-heading font-bold uppercase rounded-lg hover:bg-green-light transition-colors disabled:opacity-50">
        {#if submitting}<i class="fas fa-spinner fa-spin mr-2"></i>Envoi...{:else}<i class="fas fa-paper-plane mr-2"></i>Envoyer{/if}
      </button>
    </form>
  {/if}

  <div class="mt-12 text-center">
    <h2 class="text-xl font-heading font-bold text-yellow mb-4 uppercase">Suivez-nous</h2>
    <div class="flex justify-center gap-4">
      <a href="https://www.facebook.com/chwitiweb" target="_blank" rel="noopener noreferrer" class="w-12 h-12 rounded-full bg-bg-card border border-border flex items-center justify-center text-green-neon hover:text-yellow hover:border-green-primary/50 transition-colors"><i class="fab fa-facebook-f"></i></a>
      <a href="https://www.youtube.com/channel/UCjuXTtMmWkNW9cXRAdHBK-Q" target="_blank" rel="noopener noreferrer" class="w-12 h-12 rounded-full bg-bg-card border border-border flex items-center justify-center text-green-neon hover:text-yellow hover:border-green-primary/50 transition-colors"><i class="fab fa-youtube"></i></a>
      <a href="https://twitter.com/chwitiweb" target="_blank" rel="noopener noreferrer" class="w-12 h-12 rounded-full bg-bg-card border border-border flex items-center justify-center text-green-neon hover:text-yellow hover:border-green-primary/50 transition-colors"><i class="fab fa-x-twitter"></i></a>
      <a href="https://instagram.com/chwitiweb" target="_blank" rel="noopener noreferrer" class="w-12 h-12 rounded-full bg-bg-card border border-border flex items-center justify-center text-green-neon hover:text-yellow hover:border-green-primary/50 transition-colors"><i class="fab fa-instagram"></i></a>
    </div>
  </div>
</div>