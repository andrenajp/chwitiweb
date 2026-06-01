<script lang="ts">
  import { auth } from '$lib/stores/auth';
  import { goto } from '$app/navigation';

  let email = $state('');
  let password = $state('');
  let error = $state('');
  let loading = $state(false);

  async function handleSubmit(e: Event) {
    e.preventDefault();
    if (!email.trim() || !password) return;
    loading = true;
    error = '';
    try {
      await auth.login(email.trim(), password);
      goto('/');
    } catch (err) {
      error = err instanceof Error ? err.message : 'Erreur de connexion';
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Connexion — Chwitiweb</title>
</svelte:head>

<div class="max-w-md mx-auto px-4 py-16">
  <div class="bg-bg-card rounded-xl border border-border p-8">
    <h1 class="text-2xl font-heading font-bold text-yellow text-center mb-8 uppercase">Connexion</h1>

    {#if error}
      <div class="bg-red-600/20 border border-red-600 rounded-lg p-3 mb-4 text-center">
        <p class="text-red-400 text-sm">{error}</p>
      </div>
    {/if}

    <form onsubmit={handleSubmit} class="space-y-4">
      <div>
        <label for="email" class="block text-sm font-heading font-semibold text-text-primary mb-1">Email</label>
        <input type="email" id="email" bind:value={email} required autocomplete="email" class="w-full bg-bg-input border border-border rounded-lg px-4 py-3 text-text-primary focus:border-green-primary focus:outline-none" placeholder="votre@email.com" />
      </div>
      <div>
        <label for="password" class="block text-sm font-heading font-semibold text-text-primary mb-1">Mot de passe</label>
        <input type="password" id="password" bind:value={password} required autocomplete="current-password" class="w-full bg-bg-input border border-border rounded-lg px-4 py-3 text-text-primary focus:border-green-primary focus:outline-none" placeholder="••••••••" />
      </div>
      <button type="submit" disabled={loading} class="w-full py-3 bg-green-primary text-white font-heading font-bold uppercase rounded-lg hover:bg-green-light transition-colors disabled:opacity-50">
        {#if loading}<i class="fas fa-spinner fa-spin mr-2"></i>Connexion...{:else}Se connecter{/if}
      </button>
    </form>

    <div class="mt-6 text-center text-sm text-text-muted">
      <p>Pas encore de compte ? <a href="/inscription" class="text-green-light hover:text-yellow">Créer un compte</a></p>
    </div>
    <div class="mt-2 text-center text-sm text-text-muted">
      <a href="/auth/mot-de-passe-oublie" class="text-green-light hover:text-yellow">Mot de passe oublié ?</a>
    </div>
  </div>
</div>