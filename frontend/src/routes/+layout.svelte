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
  <meta property="og:site_name" content="Chwitiweb" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://chwitiweb.com" />
  <meta property="og:title" content="Chwitiweb.com — Webradio 100% Reggae" />
  <meta property="og:description" content="Webradio libre internationale aux couleurs 100% reggae. Diffusion 24h/24 et 7j/7 dans plus de 120 pays." />
  <meta property="og:image" content="https://chwitiweb.com/upload/design/5c71e63a8dd593.68475244.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="canonical" href="https://chwitiweb.com" />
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