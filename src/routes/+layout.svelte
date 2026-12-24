<script lang="ts">
  // Tailwind v4 + tokens de shadcn, y encima el look propio de la app (src/lib/ui.css).
  // Los estilos :global de abajo van sin @layer, así que pisan el @layer base de Tailwind.
  // Tipografías servidas desde aquí mismo (nada se pide a Google): Figtree para el texto y
  // Fraunces, con su eje de remates suaves, para los títulos.
  import '../app.css';
  import '@fontsource-variable/figtree';
  import '@fontsource-variable/fraunces/soft.css';
  import '$lib/ui.css';
  import type { Snippet } from 'svelte';
  import { beforeNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import type { LayoutData } from './$types';
  import { GTM_ID } from '$lib/analitica';
  import favicon from '$lib/assets/favicon.svg';
  import Cookies from '$lib/Cookies.svelte';
  import { paginaPublica, ruta } from '$lib/i18n/idiomas';
  import TopNav from '$lib/TopNav.svelte';
  import Temporada from '$lib/Temporada.svelte';

  let { children, data }: { children: Snippet; data: LayoutData } = $props();

  // Google solo va en las páginas públicas. En los links personales y en el panel nunca: ahí la
  // dirección es la llave y el título lleva nombres, y Google recibe las dos cosas.
  const conGoogle = $derived(GTM_ID !== '' && paginaPublica(page.url.pathname) !== null);
  let cookies = $state<Cookies>();

  // Entre unas y otras se carga la página completa: así lo de Google que ya esté corriendo se queda
  // en la pública y no se entera de la dirección a la que se va.
  beforeNavigate(({ from, to, willUnload, cancel }) => {
    if (!from || !to || willUnload) return;
    if (!paginaPublica(from.url.pathname) === !paginaPublica(to.url.pathname)) return;
    cancel();
    location.href = to.url.href;
  });

  // El servidor ya lo pone en el HTML; esto es por si se cambia de idioma navegando.
  $effect(() => {
    document.documentElement.lang = data.idioma;
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <meta name="theme-color" content="#ffffff" />
</svelte:head>

{#if conGoogle}<Cookies bind:this={cookies} hayPolitica={data.hayPolitica} />{/if}

<Temporada />

<div class="marco">
  <TopNav />
  <main>
    {@render children()}
  </main>
  <footer>
    <p>{data.t.pie}</p>
    {#if data.hayPolitica || conGoogle}
      <p class="legales">
        {#if data.hayPolitica}
          <a href={ruta(data.idioma, 'privacidad')}>{data.t.cookies.politica}</a>
        {/if}
        {#if conGoogle}
          <button type="button" onclick={(e) => cookies?.abrir(e.currentTarget)}>{data.t.cookies.preferencias}</button>
        {/if}
      </p>
    {/if}
  </footer>
</div>

<style>
  :global(html, body) {
    margin: 0;
    padding: 0;
  }
  :global(body) {
    background: #fff;
    color: var(--tinta);
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 26px;
    -webkit-text-size-adjust: 100%;
    overflow-x: hidden;
  }

  .marco {
    position: relative;
    z-index: 1;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* Contenido sobre fondo blanco; transparente para que se vean las figuritas de <Temporada />
     (nieve, corazones, flores...) que caen detrás. */
  main {
    flex: 1;
    padding: 36px 20px 48px;
  }

  footer {
    position: relative;
    background: #fff;
    border-top: 2px solid var(--linea);
    text-align: center;
    padding: 22px 16px 26px;
  }
  footer p {
    margin: 0;
    color: var(--tinta-suave);
    font-size: 14px;
  }
  .legales {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 20px;
    margin-top: 4px;
  }
  .legales a,
  .legales button {
    padding: 4px 2px;
    border: 0;
    background: none;
    color: var(--tinta-suave);
    font: inherit;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
  }
  .legales a:hover,
  .legales button:hover {
    color: var(--morado);
  }

  @media (max-width: 520px) {
    main {
      padding: 24px 16px 40px;
    }
  }
</style>
