<script lang="ts">
  let email = $state('');
  let submitted = $state(false);
  let error = $state('');
  let loading = $state(false);

  async function handleSubmit(e: Event) {
    e.preventDefault();
    if (!email.trim()) return;
    loading = true;
    error = '';
    try {
      const directusUrl = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';
      const res = await fetch(`${directusUrl}/auth/password/request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) throw new Error('Erreur');
      submitted = true;
    } catch (err) {
      error = 'Impossible d\'envoyer l\'email. Vérifiez votre adresse.';
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Mot de passe oublié — Chwitiweb</title>
</svelte:head>

<div class="max-w-md mx-auto px-4 py-16">
  <div class="bg-bg-card rounded-xl border border-border p-8">
    <h1 class="text-2xl font-heading font-bold text-yellow text-center mb-4 uppercase">Mot de passe oublié</h1>

    {#if submitted}
      <div class="text-center">
        <i class="fas fa-envelope-circle-check text-4xl text-green-light mb-4"></i>
        <p class="text-text-primary">Si un compte existe avec cet email, vous recevrez un lien de réinitialisation.</p>
        <a href="/auth/login" class="mt-4 inline-block text-green-light hover:text-yellow">Retour à la connexion</a>
      </div>
    {:else}
      <p class="text-text-muted text-center mb-6">Entrez votre email pour recevoir un lien de réinitialisation.</p>
      {#if error}
        <div class="bg-red-600/20 border border-red-600 rounded-lg p-3 mb-4"><p class="text-red-400 text-sm text-center">{error}</p></div>
      {/if}
      <form onsubmit={handleSubmit} class="space-y-4">
        <div>
          <label for="email" class="block text-sm font-heading font-semibold text-text-primary mb-1">Email</label>
          <input type="email" id="email" bind:value={email} required class="w-full bg-bg-input border border-border rounded-lg px-4 py-3 text-text-primary focus:border-green-primary focus:outline-none" placeholder="votre@email.com" />
        </div>
        <button type="submit" disabled={loading} class="w-full py-3 bg-green-primary text-white font-heading font-bold uppercase rounded-lg hover:bg-green-light transition-colors disabled:opacity-50">
          {#if loading}<i class="fas fa-spinner fa-spin mr-2"></i>Envoi...{:else}Envoyer le lien{/if}
        </button>
      </form>
      <div class="mt-4 text-center text-sm"><a href="/auth/login" class="text-green-light hover:text-yellow">Retour à la connexion</a></div>
    {/if}
  </div>
</div>