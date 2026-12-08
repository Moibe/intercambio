<script lang="ts">
  import { page } from '$app/state';
  import Regalo from '$lib/Regalo.svelte';

  const titulo = $derived(
    page.status === 404
      ? 'No encontramos esa página'
      : page.status === 429
        ? 'Espera un momento'
        : 'Algo salió mal'
  );
  // Los 404 de rutas que no existen traen el "Not Found" de SvelteKit en inglés.
  const mensaje = $derived(
    !page.error?.message || page.error.message === 'Not Found'
      ? 'Revisa que la dirección esté bien escrita.'
      : page.error.message
  );
</script>

<svelte:head>
  <title>{titulo} · Intercambio</title>
</svelte:head>

<div class="pagina">
  <div class="card error">
    <Regalo size={84} />
    <h1>{titulo}</h1>
    <p class="sub">{mensaje}</p>
    <a class="btn btn-contorno" href="/">Ir al inicio</a>
  </div>
</div>

<style>
  .error {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  .error h1 {
    margin: 10px 0 0;
  }
  .error .sub {
    margin: 0 0 14px;
  }
</style>
