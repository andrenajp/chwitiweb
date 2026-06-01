<script lang="ts">
  import { auth } from '$lib/stores/auth';
  import { goto } from '$app/navigation';

  let firstName = $state('');
  let lastName = $state('');
  let email = $state('');
  let password = $state('');
  let confirmPassword = $state('');
  let error = $state('');
  let loading = $state(false);

  async function handleSubmit(e: Event) {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !password) return;
    if (password !== confirmPassword) {
      error = 'Les mots de passe ne correspondent pas.';
      return;
    }
    if (password.length < 8) {
      error = 'Le mot de passe doit contenir au moins 8 caractères.';
      return;
    }
    loading = true;
    error = '';
    try {
      await auth.register(email.trim(), password, firstName.trim(), lastName.trim());
      goto('/');
    } catch (err) {
      error = err instanceof Error ? err.message : 'Erreur lors de l\'inscription';
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Créer un compte — Chwitiweb</title>
</svelte:head>

<div class="max-w-md mx-auto px-4 py-16">
  <div class="bg-bg-card rounded-xl border border-border p-8">
    <h1 class="text-2xl font-heading font-bold text-yellow text-center mb-8 uppercase">Créer un compte</h1>

    {#if error}
      <div class="bg-red-600/20 border border-red-600 rounded-lg p-3 mb-4 text-center">
        <p class="text-red-400 text-sm">{error}</p>
      </div>
    {/if}

    <form onsubmit={handleSubmit} class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="firstName" class="block text-sm font-heading font-semibold text-text-primary mb-1">Prénom</label>
          <input type="text" id="firstName" bind:value={firstName} required class="w-full bg-bg-input border border-border rounded-lg px-4 py-3 text-text-primary focus:border-green-primary focus:outline-none" placeholder="Prénom" />
        </div>
        <div>
          <label for="lastName" class="block text-sm font-heading font-semibold text-text-primary mb-1">Nom</label>
          <input type="text" id="lastName" bind:value={lastName} class="w-full bg-bg-input border border-border rounded-lg px-4 py-3 text-text-primary focus:border-green-primary focus:outline-none" placeholder="Nom" />
        </div>
      </div>
      <div>
        <label for="email" class="block text-sm font-heading font-semibold text-text-primary mb-1">Email</label>
        <input type="email" id="email" bind:value={email} required autocomplete="email" class="w-full bg-bg-input border border-border rounded-lg px-4 py-3 text-text-primary focus:border-green-primary focus:outline-none" placeholder="votre@email.com" />
      </div>
      <div>
        <label for="password" class="block text-sm font-heading font-semibold text-text-primary mb-1">Mot de passe</label>
        <input type="password" id="password" bind:value={password} required autocomplete="new-password" class="w-full bg-bg-input border border-border rounded-lg px-4 py-3 text-text-primary focus:border-green-primary focus:outline-none" placeholder="Min. 8 caractères" />
      </div>
      <div>
        <label for="confirmPassword" class="block text-sm font-heading font-semibold text-text-primary mb-1">Confirmer le mot de passe</label>
        <input type="password" id="confirmPassword" bind:value={confirmPassword} required autocomplete="new-password" class="w-full bg-bg-input border border-border rounded-lg px-4 py-3 text-text-primary focus:border-green-primary focus:outline-none" placeholder="••••••••" />
      </div>
      <button type="submit" disabled={loading} class="w-full py-3 bg-green-primary text-white font-heading font-bold uppercase rounded-lg hover:bg-green-light transition-colors disabled:opacity-50">
        {#if loading}<i class="fas fa-spinner fa-spin mr-2"></i>Création...{:else}Créer mon compte{/if}
      </button>
    </form>

    <div class="mt-6 text-center text-sm text-text-muted">
      <p>Déjà un compte ? <a href="/auth/login" class="text-green-light hover:text-yellow">Se connecter</a></p>
    </div>
  </div>
</div>