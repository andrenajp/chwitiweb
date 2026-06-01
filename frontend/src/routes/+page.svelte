<script lang="ts">
  let count = $state(0);
</script>

<h1>Welcome to SvelteKit</h1>
<p>Count: {count}</p>
<button onclick={() => count++}>Increment</button>