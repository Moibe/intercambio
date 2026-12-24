<script lang="ts">
  import { enhance } from '$app/forms';
  import { medir } from '$lib/analitica';
  import { monedaDeZona, ruta } from '$lib/i18n/idiomas';
  import { MAX_NOMBRE_GRUPO, MAX_NOMBRE_PERSONA } from '$lib/limites';
  import Regalo from '$lib/Regalo.svelte';
  import Seo from '$lib/Seo.svelte';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();

  const t = $derived(data.t);

  // El botón se apaga mientras se crea, para que un doble clic no haga dos grupos. Si después
  // alguien regresa con "atrás", el navegador puede traer esta página tal como se quedó: se prende.
  let creando = $state(false);

  // Haz de luz que le da la vuelta al cuadro, para recordar que el paso que sigue es llenarlo.
  // Son diez trazos encimados con la misma punta: del más largo y tenue (la cola) al más corto y
  // grueso (la punta). Encimados, la luz se va desvaneciendo hacia atrás.
  const TRAZOS = Array.from({ length: 10 }, (_, i) => {
    const largo = +(26 * 0.7336 ** i).toFixed(2); // % de la vuelta: de 26 a 1,6
    return {
      // Un hueco y luego el trazo, que termina donde termina el patrón: así la punta de todos coincide.
      rayas: `0 ${+(100 - largo).toFixed(2)} ${largo} 0`,
      brillo: +(1 / (10 - i)).toFixed(3), // encimados suman 0,1 · 0,2 · … · 1
      grosor: +(2 + (2 * i) / 9).toFixed(2) // px: de 2 a 4
    };
  });

  // El haz solo cuenta mientras el cuadro está a la vista: en el teléfono queda abajo de la
  // pantalla y la vuelta se perdería. Sin JavaScript corre igual, contando desde que carga la página.
  let cuadro = $state<HTMLDivElement>();
  let aLaVista = $state(true);
  $effect(() => {
    if (!cuadro) return;
    const observador = new IntersectionObserver(
      (cambios) => (aLaVista = cambios[cambios.length - 1].intersectionRatio >= 0.5),
      { threshold: 0.5 }
    );
    observador.observe(cuadro);
    return () => observador.disconnect();
  });
</script>

<svelte:window onpageshow={() => (creando = false)} />

<Seo pagina="inicio" titulo={t.seo.inicioTitulo} descripcion={t.seo.inicioDescripcion} />

<div class="pagina-ancha">
  <section class="hero">
    <div class="hero-texto">
      <Regalo size={96} agitar />
      <h1>{t.inicio.titulo}</h1>
      <p class="lema">{t.inicio.lema}</p>
      <ul class="beneficios">
        {#each t.inicio.beneficios as b (b)}
          <li>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="11" />
              <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>{b}</span>
          </li>
        {/each}
      </ul>
    </div>

    <div class="card hero-card" class:fuera={!aLaVista} bind:this={cuadro}>
      <svg class="haz" width="0" height="0" fill="none" aria-hidden="true">
        {#each TRAZOS as { rayas, brillo, grosor } (rayas)}
          <rect width="100%" height="100%" rx="19" pathLength="100" stroke-dasharray={rayas} stroke-opacity={brillo} stroke-width={grosor} />
        {/each}
      </svg>
      <h2>{t.inicio.crea}</h2>
      {#if form?.error}
        <div class="aviso aviso-error">{form.error}</div>
      {/if}
      <form
        method="POST"
        action="?/crear"
        use:enhance={({ formData }) => {
          creando = true;
          // Moneda con la que empieza el grupo, según la zona horaria del aparato. Solo viaja el
          // símbolo; si la zona no dice nada, el servidor decide por el idioma del navegador.
          const moneda = monedaDeZona(Intl.DateTimeFormat().resolvedOptions().timeZone);
          if (moneda) formData.set('moneda', moneda);
          return async ({ result, update }) => {
            if (result.type === 'redirect') await medir('grupo_creado');
            else creando = false;
            await update();
          };
        }}
      >
        <div class="campo">
          <label for="nombre">{t.inicio.nombreGrupo}</label>
          <input
            id="nombre"
            name="nombre"
            class="input"
            placeholder={data.ejemplo.grupo}
            value={form?.nombre ?? ''}
            maxlength={MAX_NOMBRE_GRUPO}
            autocomplete="off"
            required
          />
        </div>
        <div class="campo">
          <label for="organizador">{t.inicio.tuNombre}</label>
          <input
            id="organizador"
            name="organizador"
            class="input"
            placeholder={data.ejemplo.nombre}
            value={form?.organizador ?? ''}
            maxlength={MAX_NOMBRE_PERSONA}
            autocomplete="off"
            required
          />
        </div>
        <p class="tenue nota">{t.inicio.nota}</p>
        <button class="btn btn-primario btn-bloque btn-seguir" type="submit" disabled={creando}>
          {t.inicio.comenzar}
        </button>
      </form>
    </div>
  </section>

  <section class="card">
    <h2>{t.inicio.como}</h2>
    <ol class="pasos">
      {#each t.inicio.pasos as [titulo, texto], i (i)}
        <li class="paso">
          <span class="paso-num">{i + 1}</span>
          <div>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </div>
        </li>
      {/each}
    </ol>
    <p class="mas"><a href={ruta(data.idioma, 'como')}>{t.inicio.detalles}</a></p>
  </section>

  <p class="tenue regreso">{t.inicio.regreso}</p>
</div>

<style>
  .hero {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 40px;
    align-items: center;
    margin-bottom: 40px;
  }
  .hero-texto h1 {
    font-size: 40px;
    line-height: 46px;
    letter-spacing: -0.02em;
    margin: 18px 0 10px;
  }
  .lema {
    margin: 0 0 20px;
    font-size: 18px;
    line-height: 28px;
    color: var(--tinta-suave);
  }
  .beneficios {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 12px;
  }
  .beneficios li {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 17px;
  }
  .beneficios svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
  .beneficios circle {
    fill: var(--morado);
  }
  .hero-card {
    position: relative;
    margin-bottom: 0;
  }

  /* El haz corre por en medio del borde de 2px del cuadro: por eso el dibujo sale 1px por lado y
     las esquinas son de 19 (las del cuadro miden 20 por fuera). Espera 7 s y después da una vuelta
     cada 20 s; la vuelta dura el primer 13 % del ciclo (2,6 s). */
  .haz {
    position: absolute;
    top: -1px;
    left: -1px;
    width: calc(100% + 2px);
    height: calc(100% + 2px);
    overflow: visible;
    pointer-events: none;
    stroke: var(--liston);
    stroke-linecap: round;
    filter: drop-shadow(0 0 2px rgba(255, 176, 0, 0.9)) drop-shadow(0 0 7px rgba(250, 201, 61, 0.85));
  }
  .haz rect {
    opacity: 0;
    animation: haz-vuelta 20s linear 7s infinite;
  }
  /* Los trazos miden su vuelta en 100 (pathLength): recorrer -100 es dar la vuelta completa. */
  @keyframes haz-vuelta {
    0% {
      stroke-dashoffset: 0;
      opacity: 0;
      animation-timing-function: ease-in-out;
    }
    1.5%,
    11.5% {
      opacity: 1;
    }
    13%,
    100% {
      stroke-dashoffset: -100px;
      opacity: 0;
    }
  }
  /* Quien ya está escribiendo en el cuadro no necesita el aviso, y si el cuadro no está a la vista
     no hay a quién avisarle. Al salir de escribir o al volver a verlo, vuelve a contar los 7 s. */
  .hero-card:focus-within .haz rect,
  .hero-card.fuera .haz rect {
    animation: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .haz {
      display: none;
    }
  }
  .nota {
    margin: -4px 0 16px;
  }
  .mas {
    margin: 18px 0 0;
  }
  .regreso {
    text-align: center;
    max-width: 520px;
    margin: 0 auto;
  }

  @media (max-width: 800px) {
    .hero {
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .hero-texto h1 {
      font-size: 30px;
      line-height: 36px;
    }
  }
</style>
