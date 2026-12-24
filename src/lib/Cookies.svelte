<script lang="ts">
  // Aviso de cookies. Sale solo donde hay que pedir permiso (Unión Europea, Reino Unido y Suiza); en
  // los demás países Google se carga de entrada y esto se puede abrir desde el pie. Solo existe en
  // las páginas públicas, que son las únicas con Google (ver +layout.svelte).
  // Aceptar y rechazar son iguales y nada viene marcado: negarse no puede costar más trabajo. No
  // tapa la página ni se lleva el foco, así que se puede usar todo mientras se decide.
  import { onMount, tick } from 'svelte';
  import { fly } from 'svelte/transition';
  import {
    borrarDeGoogle,
    cargarGoogle,
    eleccionGuardada,
    googleCargado,
    guardarEleccion
  } from '$lib/analitica';
  import { hayQuePreguntar, type Permisos } from '$lib/consentimiento';
  import { idiomaActual, textos } from '$lib/i18n/actual';
  import { ruta } from '$lib/i18n/idiomas';
  import Rico from '$lib/Rico.svelte';

  let { hayPolitica }: { hayPolitica: boolean } = $props();

  const TODO: Permisos = { analitica: true, publicidad: true };
  const NADA: Permisos = { analitica: false, publicidad: false };

  const t = $derived(textos().cookies);
  // Google pide enlazar esta página desde el aviso. En portugués solo la tiene como pt-PT.
  const deGoogle = $derived(
    `https://business.safety.google/privacy/?hl=${idiomaActual() === 'pt' ? 'pt-PT' : idiomaActual()}`
  );
  // 'pregunta': falta contestar. 'preferencias': se abrió desde el pie y se puede cerrar sin más.
  let modo = $state<'pregunta' | 'preferencias' | null>(null);
  let detalle = $state(false);
  let marcados = $state({ ...NADA });
  let alto = $state(0);
  let aviso = $state<HTMLElement>();
  let vigentes = NADA;
  let regresarA: HTMLElement | null = null;

  onMount(() => {
    const guardada = eleccionGuardada();
    if (guardada) aplicar(guardada);
    else if (hayQuePreguntar(Intl.DateTimeFormat().resolvedOptions().timeZone)) modo = 'pregunta';
    else aplicar(TODO);
  });

  const iguales = (a: Permisos, b: Permisos) =>
    a.analitica === b.analitica && a.publicidad === b.publicidad;

  function aplicar(permisos: Permisos) {
    // Lo que Google ya tiene corriendo solo se quita del todo volviendo a cargar la página.
    const recargar = googleCargado() && !iguales(permisos, vigentes);
    vigentes = permisos;
    borrarDeGoogle(permisos);
    if (recargar) location.reload();
    else cargarGoogle(permisos);
  }

  function elegir(permisos: Permisos) {
    guardarEleccion(permisos);
    aplicar(permisos);
    cerrar();
  }

  function cerrar() {
    modo = null;
    detalle = false;
    regresarA?.focus();
    regresarA = null;
  }

  // Desde el pie. Al cerrar, el foco vuelve al botón que lo abrió.
  export async function abrir(boton: HTMLElement) {
    regresarA = boton;
    modo ??= 'preferencias';
    detalle = true;
    marcados = { ...vigentes };
    await tick();
    aviso?.focus();
  }

  async function configurar() {
    detalle = true;
    // El botón que se acaba de pulsar ya no está: el foco pasa a la primera casilla.
    await tick();
    aviso?.querySelector('input')?.focus();
  }

  // Si mientras tanto se contestó en otra pestaña, esta se pone al día.
  function alVolver() {
    const guardada = document.visibilityState === 'visible' ? eleccionGuardada() : null;
    if (!guardada || (modo !== 'pregunta' && iguales(guardada, vigentes))) return;
    aplicar(guardada);
    cerrar();
  }

  // El aviso tapa la parte de abajo: se agrega ese espacio al final para que el pie se pueda leer.
  $effect(() => {
    if (!modo) return;
    const espacio = `${alto + 28}px`;
    document.body.style.paddingBottom = espacio;
    document.documentElement.style.scrollPaddingBottom = espacio;
    return () => {
      document.body.style.paddingBottom = '';
      document.documentElement.style.scrollPaddingBottom = '';
    };
  });
</script>

<svelte:document onvisibilitychange={alVolver} />

{#if modo}
  <div
    class="cookies"
    class:con-cerrar={modo === 'preferencias'}
    role="dialog"
    aria-labelledby="cookies-titulo"
    tabindex="-1"
    bind:this={aviso}
    bind:offsetHeight={alto}
    onkeydown={(e) => e.key === 'Escape' && modo === 'preferencias' && cerrar()}
    in:fly={{ y: 24, duration: 220 }}
  >
    <div class="contenido">
      <h2 id="cookies-titulo">{t.titulo}</h2>
      <p><Rico texto={t.texto} /></p>
      <p class="links">
        <a href={deGoogle} target="_blank" rel="noopener">{t.google}</a>
        {#if hayPolitica}<a href={ruta(idiomaActual(), 'privacidad')}>{t.politica}</a>{/if}
      </p>

      {#if detalle}
        <ul>
          <li>
            <div class="tipo"><strong>{t.necesarias[0]}</strong><span class="chip chip-ok">{t.siempre}</span></div>
            <p>{t.necesarias[1]}</p>
          </li>
          <li>
            <label class="tipo">
              <strong>{t.analitica[0]}</strong><input type="checkbox" bind:checked={marcados.analitica} />
            </label>
            <p>{t.analitica[1]}</p>
          </li>
          <li>
            <label class="tipo">
              <strong>{t.publicidad[0]}</strong><input type="checkbox" bind:checked={marcados.publicidad} />
            </label>
            <p>{t.publicidad[1]}</p>
          </li>
        </ul>
      {/if}
    </div>

    <div class="acciones">
      <button type="button" class="btn" onclick={() => elegir(TODO)}>{t.aceptar}</button>
      <button type="button" class="btn" onclick={() => elegir(NADA)}>{t.rechazar}</button>
      {#if detalle}
        <button type="button" class="btn btn-contorno" onclick={() => elegir({ ...marcados })}>{t.guardar}</button>
      {:else}
        <button type="button" class="btn btn-contorno" onclick={configurar}>{t.configurar}</button>
      {/if}
    </div>

    {#if modo === 'preferencias'}
      <button type="button" class="cerrar" aria-label={t.cerrar} onclick={cerrar}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    {/if}
  </div>
{/if}

<style>
  .cookies {
    position: fixed;
    z-index: 60;
    inset: auto 12px 12px;
    max-width: 760px;
    /* El texto cede y se desplaza por dentro; los botones siempre quedan a la vista. */
    max-height: min(560px, calc(100vh - 80px));
    max-height: min(560px, calc(100dvh - 80px));
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 14px;
    box-sizing: border-box;
    padding: 14px 20px 18px;
    background: #fff;
    border: 2px solid var(--linea);
    border-radius: 20px;
    box-shadow:
      0 5px 0 var(--linea-fuerte),
      0 18px 50px rgba(42, 36, 56, 0.34);
    font-size: 14px;
    line-height: 21px;
  }
  .cookies:focus-visible {
    outline: 3px solid rgba(var(--morado-rgb), 0.45);
    outline-offset: 2px;
  }
  .contenido {
    min-height: 84px;
    overflow-y: auto;
  }
  h2 {
    margin: 0 0 4px;
    font: 650 19px/24px var(--font-headings);
    font-variation-settings: var(--titulos-ajuste);
  }
  .con-cerrar h2 {
    padding-right: 36px;
  }
  p {
    margin: 0;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 18px;
    margin-top: 6px;
  }
  a {
    color: var(--morado);
    font-weight: 700;
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
    text-decoration-color: rgba(var(--morado-rgb), 0.3);
  }
  a:hover {
    text-decoration-color: currentColor;
  }

  ul {
    list-style: none;
    margin: 14px 0 0;
    padding: 0;
    display: grid;
    gap: 8px;
  }
  li {
    padding: 10px 14px;
    border-radius: 12px;
    background: var(--fondo-suave);
  }
  li p {
    color: var(--tinta-suave);
  }
  .tipo {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-size: 15px;
    line-height: 24px;
  }
  label {
    cursor: pointer;
  }
  input {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    margin: 0;
    accent-color: var(--morado);
    cursor: pointer;
  }

  .acciones {
    flex-shrink: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .acciones .btn {
    flex: 1 1 112px;
    min-height: 44px;
    padding: 8px 10px;
    font-size: 15px;
    white-space: normal;
  }

  .cerrar {
    position: absolute;
    top: 8px;
    right: 10px;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: none;
    color: var(--tinta-suave);
    cursor: pointer;
  }
  .cerrar:hover {
    background: var(--fondo-suave);
  }
  .cerrar svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.2;
    stroke-linecap: round;
  }

  @media (max-width: 520px) {
    .cookies {
      inset: auto 8px 8px;
      padding: 10px 16px 14px;
    }
  }
</style>
