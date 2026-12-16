<script lang="ts">
  // Tailwind v4 + tokens de shadcn, y encima el look al estilo Drawnames (src/lib/ui.css).
  // Los estilos :global de abajo van sin @layer, así que pisan el @layer base de Tailwind.
  import '../app.css';
  import '@fontsource/noto-sans/400.css';
  import '@fontsource/noto-sans/600.css';
  import '@fontsource/noto-sans/700.css';
  import '@fontsource/poppins/600.css';
  import '@fontsource/poppins/700.css';
  import '$lib/ui.css';
  import type { Snippet } from 'svelte';
  import type { LayoutData } from './$types';
  import favicon from '$lib/assets/favicon.svg';
  import TopNav from '$lib/TopNav.svelte';
  import Temporada from '$lib/Temporada.svelte';

  let { children, data }: { children: Snippet; data: LayoutData } = $props();

  // El servidor ya lo pone en el HTML; esto es por si se cambia de idioma navegando.
  $effect(() => {
    document.documentElement.lang = data.idioma;
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <meta name="theme-color" content="#ffffff" />
</svelte:head>

<Temporada />

<div class="marco">
  <TopNav />
  <main>
    {@render children()}
  </main>
  <footer>
    <p>{data.t.pie}</p>
  </footer>
</div>

<style>
  :global(html, body) {
    margin: 0;
    padding: 0;
  }
  :global(body) {
    background: #fff;
    color: var(--dn-texto);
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
     (nieve, corazones, flores...) que caen detrás. Sube 16px para pasar por debajo de las esquinas del encabezado. */
  main {
    flex: 1;
    margin-top: -16px;
    padding: 52px 20px 64px;
  }

  footer {
    position: relative;
    margin-top: -16px;
    background: #fff;
    border-top: 1px solid #ececf3;
    text-align: center;
    padding: 22px 16px 26px;
  }
  footer p {
    margin: 0;
    color: var(--dn-gris);
    font-size: 14px;
  }

  @media (max-width: 520px) {
    main {
      padding: 40px 16px 56px;
    }
  }
</style>
