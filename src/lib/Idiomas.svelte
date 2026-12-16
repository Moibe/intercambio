<script lang="ts">
  // Selector de idioma del encabezado. Cada opción recarga la página con ?idioma=xx: el servidor lo
  // guarda en una cookie y regresa a la misma página en ese idioma (ver hooks.server.ts).
  // Es un <details>, así que funciona también sin JavaScript.
  import { idiomaActual, textos } from '$lib/i18n/actual';
  import { fly } from 'svelte/transition';
  import { IDIOMAS, NOMBRE_IDIOMA } from '$lib/i18n/idiomas';

  const t = $derived(textos());
  let abierto = $state(false);
  let raiz: HTMLDetailsElement;

  function fuera(e: PointerEvent) {
    if (abierto && !raiz.contains(e.target as Node)) abierto = false;
  }
  function escape(e: KeyboardEvent) {
    if (abierto && e.key === 'Escape') {
      abierto = false;
      raiz.querySelector('summary')?.focus();
    }
  }
</script>

<svelte:window onpointerdown={fuera} onkeydown={escape} />

<details class="idiomas" bind:this={raiz} bind:open={abierto}>
  <summary aria-label="{t.nav.idioma}: {NOMBRE_IDIOMA[idiomaActual()]}">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.5 3.9 5.6 3.9 9s-1.3 6.5-3.9 9c-2.6-2.5-3.9-5.6-3.9-9S9.4 5.5 12 3z" />
    </svg>
    <span>{idiomaActual().toUpperCase()}</span>
  </summary>
  <ul in:fly={{ y: -6, duration: 140 }}>
    {#each IDIOMAS as i (i)}
      <li>
        <a
          href="?idioma={i}"
          lang={i}
          rel="nofollow"
          data-sveltekit-reload
          data-sveltekit-preload-data="off"
          aria-current={i === idiomaActual() ? 'true' : undefined}>{NOMBRE_IDIOMA[i]}</a
        >
      </li>
    {/each}
  </ul>
</details>

<style>
  .idiomas {
    position: relative;
  }
  summary {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 10px;
    border-radius: 8px;
    color: var(--dn-azul-link);
    font-weight: 700;
    font-size: 15px;
    cursor: pointer;
    list-style: none;
    user-select: none;
    transition: background 0.15s;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary:hover,
  .idiomas[open] summary {
    background: var(--dn-gris-extra);
  }
  summary:focus-visible {
    outline: 2px solid var(--dn-azul);
    outline-offset: 1px;
  }
  summary svg {
    width: 19px;
    height: 19px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.9;
    stroke-linecap: round;
  }
  ul {
    position: absolute;
    z-index: 40;
    top: calc(100% + 8px);
    right: 0;
    min-width: 160px;
    margin: 0;
    padding: 8px;
    list-style: none;
    background: #fff;
    border-radius: 14px;
    border-top: 5px solid var(--dn-amarillo);
    box-shadow:
      0 24px 48px -16px rgba(var(--dn-tema), 0.55),
      0 2px 10px rgba(0, 0, 0, 0.08);
  }
  a {
    display: block;
    padding: 9px 12px;
    border-radius: 8px;
    color: var(--dn-texto);
    font-size: 15px;
    line-height: 20px;
    text-decoration: none;
  }
  a:hover {
    background: var(--dn-gris-extra);
  }
  a[aria-current] {
    background: #e6f0ff;
    color: var(--dn-azul-link);
    font-weight: 700;
  }

  @media (max-width: 520px) {
    summary {
      padding: 6px 8px;
      font-size: 14px;
    }
  }
</style>
