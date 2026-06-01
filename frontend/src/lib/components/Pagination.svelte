<script lang="ts">
  interface Props { currentPage: number; totalPages: number; baseUrl: string; }
  let { currentPage, totalPages, baseUrl }: Props = $props();
  function getUrl(page: number): string { const sep = baseUrl.includes('?') ? '&' : '?'; return `${baseUrl}${sep}page=${page}`; }
</script>

{#if totalPages > 1}
  <nav class="flex items-center justify-center gap-2 mt-8" aria-label="Pagination">
    {#if currentPage > 1}<a href={getUrl(currentPage - 1)} class="px-3 py-2 bg-bg-card border border-border rounded-lg text-text-primary hover:text-yellow hover:border-green-primary/50 transition-colors"><i class="fas fa-chevron-left"></i></a>{/if}
    {#each Array.from({ length: totalPages }, (_, i) => i + 1) as page}
      {#if page === currentPage}<span class="px-3 py-2 bg-green-primary text-white rounded-lg font-semibold">{page}</span>
      {:else if page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1}<a href={getUrl(page)} class="px-3 py-2 bg-bg-card border border-border rounded-lg text-text-primary hover:text-yellow hover:border-green-primary/50 transition-colors">{page}</a>
      {:else if Math.abs(page - currentPage) === 2}<span class="px-2 text-text-muted">...</span>{/if}
    {/each}
    {#if currentPage < totalPages}<a href={getUrl(currentPage + 1)} class="px-3 py-2 bg-bg-card border border-border rounded-lg text-text-primary hover:text-yellow hover:border-green-primary/50 transition-colors"><i class="fas fa-chevron-right"></i></a>{/if}
  </nav>
{/if}