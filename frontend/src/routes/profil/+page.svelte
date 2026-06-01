<script lang="ts">
  import { auth } from '$lib/stores/auth';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';

  onMount(() => {
    const unsubscribe = auth.subscribe(($auth) => {
      if (!$auth.isAuthenticated) {
        goto('/auth/login');
      }
    });
    return unsubscribe;
  });
</script>

<svelte:head>
  <title>Mon Profil — Chwitiweb</title>
</svelte:head>

<div class="max-w-2xl mx-auto px-4 py-8">
  <h1 class="text-3xl font-heading font-bold text-yellow mb-8 uppercase">Mon Profil</h1>

  {#if $auth.isAuthenticated && $auth.user}
    <div class="bg-bg-card rounded-xl border border-border p-6 space-y-6">
      <div class="flex items-center gap-4">
        <div class="w-16 h-16 rounded-full bg-green-primary/20 flex items-center justify-center">
          <i class="fas fa-user text-2xl text-green-light"></i>
        </div>
        <div>
          <h2 class="text-xl font-heading font-bold text-text-primary">{$auth.user.first_name} {$auth.user.last_name}</h2>
          <p class="text-text-muted">{$auth.user.email}</p>
        </div>
      </div>

      <div class="border-t border-border pt-4 space-y-3">
        <div class="flex justify-between">
          <span class="text-text-muted">Email</span>
          <span class="text-text-primary">{$auth.user.email}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-text-muted">Prénom</span>
          <span class="text-text-primary">{$auth.user.first_name || '—'}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-text-muted">Nom</span>
          <span class="text-text-primary">{$auth.user.last_name || '—'}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-text-muted">Rôle</span>
          <span class="text-yellow font-heading">{$auth.user.role || 'Membre'}</span>
        </div>
      </div>

      <div class="border-t border-border pt-4">
        <button onclick={() => { auth.logout(); goto('/'); }} class="px-6 py-2 bg-red-600 text-white font-heading font-semibold uppercase rounded-lg hover:bg-red-700 transition-colors">
          <i class="fas fa-sign-out-alt mr-2"></i>Se déconnecter
        </button>
      </div>
    </div>
  {:else}
    <div class="text-center py-12">
      <i class="fas fa-lock text-4xl text-text-muted mb-4"></i>
      <p class="text-text-muted">Vous devez être connecté pour voir cette page.</p>
      <a href="/auth/login" class="mt-4 inline-block px-6 py-3 bg-green-primary text-white font-heading font-bold uppercase rounded-lg hover:bg-green-light transition-colors">Se connecter</a>
    </div>
  {/if}
</div>