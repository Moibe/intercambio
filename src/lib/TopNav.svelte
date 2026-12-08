<script lang="ts">
  // Encabezado blanco con esquinas inferiores redondeadas y sombra suave, al estilo Drawnames:
  // logo a la izquierda, links en azul y negrita a la derecha.
  import { page } from '$app/state';
  import Regalo from '$lib/Regalo.svelte';

  const items = [
    { href: '/', label: 'Inicio' },
    { href: '/como-funciona', label: 'Cómo funciona' }
  ];
</script>

<header class="cabecera">
  <div class="cabecera-fila">
    <a href="/" class="marca" aria-label="Intercambio, inicio">
      <Regalo size={38} />
      <span class="marca-texto">Intercambio</span>
    </a>

    <nav class="nav">
      {#each items as it (it.href)}
        <a href={it.href} class="nav-link" aria-current={page.url.pathname === it.href ? 'page' : undefined}>
          {it.label}
        </a>
      {/each}
    </nav>
  </div>
</header>

<style>
  .cabecera {
    position: relative;
    z-index: 2;
    background: #fff;
    padding: 14px 20px;
    border-bottom-left-radius: 16px;
    border-bottom-right-radius: 16px;
    box-shadow: 0 8px 24px -12px rgba(0, 0, 0, 0.16);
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
    font: 700 22px/1 var(--font-headings);
    color: var(--dn-texto);
    letter-spacing: -0.01em;
  }
  .nav {
    display: flex;
    gap: 6px;
  }
  .nav-link {
    padding: 8px 12px;
    border-radius: 8px;
    color: var(--dn-azul-link);
    font-weight: 700;
    font-size: 15px;
    text-decoration: none;
    white-space: nowrap;
    transition: background 0.15s;
  }
  .nav-link:hover {
    background: var(--dn-gris-extra);
  }
  .nav-link[aria-current='page'] {
    background: #e6f0ff;
  }

  @media (max-width: 520px) {
    .cabecera {
      padding: 10px 14px;
    }
    .marca-texto {
      font-size: 18px;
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
</style>
