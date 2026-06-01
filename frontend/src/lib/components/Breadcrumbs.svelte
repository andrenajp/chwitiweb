<script lang="ts">
  interface Crumb { label: string; href?: string; }
  interface Props { items: Crumb[]; }
  let { items }: Props = $props();
</script>

<nav class="mb-6" aria-label="Breadcrumb">
  <ul class="flex items-center gap-2 text-sm text-text-muted">
    <li><a href="/" class="hover:text-yellow transition-colors" title="Accueil"><i class="fas fa-house"></i></a></li>
    {#each items as item, i}
      <li class="flex items-center gap-2">
        <i class="fas fa-chevron-right text-[10px]"></i>
        {#if item.href}<a href={item.href} class="hover:text-yellow transition-colors">{item.label}</a>
        {:else}<span class="text-text-primary">{item.label}</span>{/if}
      </li>
    {/each}
  </ul>
</nav>