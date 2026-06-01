<script lang="ts">
  import '../app.css';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import RadioPlayer from '$lib/components/RadioPlayer.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <title>Chwitiweb.com — Webradio 100% Reggae 24/7</title>
  <meta name="description" content="Chwitiweb est une Webradio libre internationale aux couleurs 100% reggae, originaire de Guyane. Diffusion 24h/24 et 7j/7 dans plus de 120 pays." />
</svelte:head>

<div class="min-h-screen flex flex-col">
  <SiteHeader />

  <div class="h-20 lg:h-[5rem]"></div>

  <main class="flex-1 pb-20">
    {@render children()}
  </main>

  <SiteFooter />
  <RadioPlayer />
</div>