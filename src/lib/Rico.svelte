<script lang="ts">
  // Pinta un texto traducido con **negritas**. Sin {@html}: todo sale como texto, así que un
  // nombre escrito por alguien nunca se interpreta como HTML.
  let { texto }: { texto: string } = $props();
</script>

{#each texto.split('**') as parte, i (i)}{#if i % 2}<strong>{parte}</strong>{:else}{parte}{/if}{/each}
