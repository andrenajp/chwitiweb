<script lang="ts">
  import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
</script>

<svelte:head>
  <title>Médias à la demande — Chwitiweb</title>
</svelte:head>

<div class="max-w-5xl mx-auto px-4 py-8">
  <Breadcrumbs items={[{ label: 'Médias' }, { label: 'Médias à la demande' }]} />
  <h1 class="text-3xl font-heading font-bold text-yellow mb-4 uppercase">Médias à la demande</h1>
  <p class="text-text-muted mb-8">Écoutez les émissions et contenus à la demande de Chwitiweb.</p>

  <div class="bg-bg-card rounded-xl border border-border overflow-hidden">
    <div class="aspect-video">
      <iframe
        src="https://radio.chwitiweb.com/public/chwitiweb/ondemand"
        title="Médias à la demande Chwitiweb"
        class="w-full h-full border-0"
        loading="lazy"
        allow="autoplay"
      ></iframe>
    </div>
  </div>
</div>