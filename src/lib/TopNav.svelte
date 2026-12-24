<script lang="ts">
  // Encabezado blanco con una raya lila abajo: el regalo y el nombre a la izquierda, los links a
  // la derecha (en tinta; el de la página actual, en morado sobre una pastilla clara).
  import { page } from '$app/state';
  import { idiomaActual, textos } from '$lib/i18n/actual';
  import { ruta } from '$lib/i18n/idiomas';
  import Idiomas from '$lib/Idiomas.svelte';
  import Regalo from '$lib/Regalo.svelte';

  const t = $derived(textos());
  const items = $derived([
    { href: ruta(idiomaActual(), 'inicio'), label: t.nav.inicio },
    { href: ruta(idiomaActual(), 'como'), label: t.nav.como }
  ]);
</script>

<header class="cabecera">
  <div class="cabecera-fila">
    <a href={items[0].href} class="marca" aria-label={t.nav.irInicio}>
      <Regalo size={38} />
      <span class="marca-texto">{t.marca}</span>
    </a>

    <nav class="nav">
      {#each items as it (it.href)}
        <a href={it.href} class="nav-link" aria-current={page.url.pathname === it.href ? 'page' : undefined}>
          {it.label}
        </a>
      {/each}
      <Idiomas />
    </nav>
  </div>
</header>

<style>
  .cabecera {
    position: relative;
    z-index: 2;
    background: #fff;
    padding: 12px 20px;
    border-bottom: 2px solid var(--linea);
  }
  .cabecera-fila {
    max-width: 980px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .marca {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
  }
  .marca-texto {
    font: 700 25px/1 var(--font-headings);
    font-variation-settings: var(--titulos-ajuste);
    color: var(--tinta);
    letter-spacing: -0.015em;
  }
  .nav {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .nav-link {
    padding: 8px 12px;
    border-radius: 10px;
    color: var(--tinta);
    font-weight: 700;
    font-size: 15px;
    text-decoration: none;
    white-space: nowrap;
    transition: background 0.15s;
  }
  .nav-link:hover {
    background: var(--fondo-suave);
  }
  .nav-link[aria-current='page'] {
    background: var(--morado-claro);
    color: var(--morado);
  }
  .nav-link:focus-visible {
    outline: 3px solid rgba(var(--morado-rgb), 0.45);
    outline-offset: 1px;
  }

  @media (max-width: 520px) {
    .cabecera {
      padding: 9px 14px;
    }
    .marca-texto {
      font-size: 20px;
    }
    .nav-link {
      padding: 6px 8px;
      font-size: 14px;
    }
  }
  @media (max-width: 380px) {
    .marca-texto {
      display: none;
    }
  }
  /* En pantallas muy angostas el menú en francés no cabe: el logo ya lleva al inicio. */
  @media (max-width: 350px) {
    .nav-link:first-child {
      display: none;
    }
  }
</style>
