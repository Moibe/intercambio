<script lang="ts">
  import { page } from '$app/state';
  import { idiomaActual, textos } from '$lib/i18n/actual';
  import { ruta } from '$lib/i18n/idiomas';
  import Regalo from '$lib/Regalo.svelte';

  const t = $derived(textos());
  const titulo = $derived(
    page.status === 404 ? t.error.t404 : page.status === 429 ? t.error.t429 : t.error.otro
  );
  // Los errores que lanza la app ya vienen en el idioma de la visita; los de SvelteKit
  // ("Not Found", "Internal Error") vienen en inglés y se cambian aquí.
  const mensaje = $derived(
    page.status >= 500
      ? t.error.intenta
      : !page.error?.message || /^Not [Ff]ound/.test(page.error.message)
        ? t.error.revisa
        : page.error.message
  );
</script>

<svelte:head>
  <title>{titulo} · {t.marca}</title>
</svelte:head>

<div class="pagina">
  <div class="card error">
    <Regalo size={84} />
    <h1>{titulo}</h1>
    <p class="sub">{mensaje}</p>
    <a class="btn btn-contorno" href={ruta(idiomaActual(), 'inicio')}>{t.error.inicio}</a>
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
