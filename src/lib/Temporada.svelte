<script lang="ts">
  // Figuritas que caen de vez en cuando detrás del contenido, según la época del año
  // (ver $lib/temporadas.ts). Se decide en el navegador, con la fecha local de quien abre
  // la página; fuera de toda temporada no se pinta nada.
  import { onMount } from 'svelte';
  import { temporadaPara, temporadaForzada, type Temporada } from '$lib/temporadas';

  type Forma =
    | 'copo'
    | 'confeti'
    | 'chispa'
    | 'corazon'
    | 'corazon-rosa'
    | 'flor'
    | 'rosa-roja'
    | 'rosa-clara'
    | 'sol'
    | 'sandia'
    | 'paleta'
    | 'cempasuchil'
    | 'calabaza';

  const FORMAS: Record<Temporada, Forma[]> = {
    nieve: ['copo'],
    'anio-nuevo': ['confeti', 'chispa', 'confeti'],
    corazones: ['corazon', 'corazon-rosa'],
    flores: ['flor'],
    madres: ['rosa-roja', 'rosa-clara'],
    verano: ['sol', 'sandia', 'paleta'],
    muertos: ['cempasuchil', 'calabaza', 'cempasuchil']
  };

  // Cuánto gira cada figura en toda la caída: copos, flores y confeti dan vueltas;
  // corazones, rosas, calabazas, sandías y paletas apenas se ladean.
  const GIRO: Record<Forma, string> = {
    copo: '220deg',
    confeti: '540deg',
    chispa: '180deg',
    corazon: '25deg',
    'corazon-rosa': '-25deg',
    flor: '170deg',
    'rosa-roja': '30deg',
    'rosa-clara': '-30deg',
    sol: '120deg',
    sandia: '35deg',
    paleta: '-30deg',
    cempasuchil: '190deg',
    calabaza: '30deg'
  };

  const COLORES_CONFETI = ['#287cfb', '#e7131a', '#fac93d', '#138a4f', '#601aba'];
  const ROSAS = {
    'rosa-roja': { flor: '#e7131a', trazo: '#a30d12' },
    'rosa-clara': { flor: '#ff6fa3', trazo: '#d6336c' }
  };

  // Valores fijos para que la caída se vea igual siempre. izq: posición horizontal en %,
  // tam: px, dur: segundos del ciclo, ret: retraso inicial, vaiven: cuánto se mece (px).
  const lugares = [
    { izq: 6, tam: 18, dur: 22, ret: -4, vaiven: 30, op: 0.55 },
    { izq: 17, tam: 12, dur: 28, ret: 9, vaiven: -24, op: 0.4 },
    { izq: 29, tam: 22, dur: 25, ret: 17, vaiven: 36, op: 0.5 },
    { izq: 41, tam: 14, dur: 31, ret: -14, vaiven: -30, op: 0.45 },
    { izq: 54, tam: 20, dur: 24, ret: 5, vaiven: 28, op: 0.5 },
    { izq: 66, tam: 11, dur: 29, ret: 21, vaiven: -22, op: 0.4 },
    { izq: 77, tam: 24, dur: 27, ret: -19, vaiven: 34, op: 0.55 },
    { izq: 88, tam: 15, dur: 23, ret: 12, vaiven: -32, op: 0.45 },
    { izq: 95, tam: 13, dur: 33, ret: -8, vaiven: 20, op: 0.4 }
  ];

  let temporada = $state<Temporada | null>(null);

  onMount(() => {
    const forzada = temporadaForzada(new URLSearchParams(location.search).get('temporada'));
    temporada = forzada === undefined ? temporadaPara(new Date()) : forzada;
  });
</script>

{#if temporada}
  {@const formas = FORMAS[temporada]}
  <div class="particulas" aria-hidden="true" data-temporada={temporada}>
    {#each lugares as l, i (i)}
      {@const forma = formas[i % formas.length]}
      <span
        class="particula"
        style:left="{l.izq}%"
        style:--vaiven="{l.vaiven}px"
        style:--giro={GIRO[forma]}
        style:--op={l.op}
        style:animation-duration="{l.dur}s, {l.dur / 3}s"
        style:animation-delay="{l.ret}s, {l.ret}s"
      >
        <svg viewBox="0 0 24 24" width={forma === 'copo' ? l.tam : l.tam + 4} height={forma === 'copo' ? l.tam : l.tam + 4}>
          {#if forma === 'copo'}
            <g stroke="rgb(75,146,251)" stroke-width="1.6" stroke-linecap="round" fill="none">
              <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
              <path d="M9.5 3.6L12 6l2.5-2.4M9.5 20.4L12 18l2.5 2.4" />
              <path d="M3.2 10.3l3.3-.9-.9-3.3M20.8 13.7l-3.3.9.9 3.3" />
              <path d="M3.2 13.7l3.3.9-.9 3.3M20.8 10.3l-3.3-.9.9-3.3" />
            </g>
          {:else if forma === 'corazon' || forma === 'corazon-rosa'}
            <path
              d="M12 21s-7.5-4.6-9.6-9.1C.9 8.7 2.7 5 6.3 5c2.1 0 3.9 1.2 5.7 3.3C13.8 6.2 15.6 5 17.7 5c3.6 0 5.4 3.7 3.9 6.9C19.5 16.4 12 21 12 21z"
              fill={forma === 'corazon' ? '#e7131a' : '#ff6fa3'}
            />
          {:else if forma === 'flor'}
            <g fill="#fac93d">
              {#each [0, 72, 144, 216, 288] as g (g)}
                <ellipse cx="12" cy="6.6" rx="3.7" ry="5" transform="rotate({g} 12 12)" />
              {/each}
            </g>
            <circle cx="12" cy="12" r="3" fill="#f28c28" />
          {:else if forma === 'confeti'}
            <rect x="9" y="4" width="6" height="16" rx="1.2" fill={COLORES_CONFETI[i % COLORES_CONFETI.length]} />
          {:else if forma === 'chispa'}
            <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="#e8b923" />
          {:else if forma === 'rosa-roja' || forma === 'rosa-clara'}
            {@const r = ROSAS[forma]}
            <path d="M12 15.5v6.5" stroke="#4c8c2b" stroke-width="1.8" stroke-linecap="round" />
            <path d="M12 19.2c-2.4-.2-4-1.4-4.6-3 2.2-.4 3.8.6 4.6 3z" fill="#5fa83a" />
            <path d="M12 17.6c2.2-.1 3.6-1.1 4.2-2.6-2-.4-3.5.5-4.2 2.6z" fill="#5fa83a" />
            <!-- capullo: copa con tres puntas de pétalo arriba -->
            <path
              d="M5.6 7.4c0-1.9 1.5-3.2 3.1-2.7.8-1.5 2-2.3 3.3-2.3s2.5.8 3.3 2.3c1.6-.5 3.1.8 3.1 2.7 0 4.6-2.9 7.9-6.4 7.9S5.6 12 5.6 7.4z"
              fill={r.flor}
            />
            <g stroke={r.trazo} stroke-width="1.2" stroke-linecap="round" fill="none">
              <path d="M8.7 4.8c.3 2.6 1.6 4.2 3.3 4.2s3-1.6 3.3-4.2" />
              <path d="M7.4 10.2c1 2 2.7 3 4.6 3s3.6-1 4.6-3" />
            </g>
          {:else if forma === 'sol'}
            <g stroke="#f5b301" stroke-width="2" stroke-linecap="round">
              {#each [0, 45, 90, 135, 180, 225, 270, 315] as g (g)}
                <path d="M12 2.2v2.8" transform="rotate({g} 12 12)" />
              {/each}
            </g>
            <circle cx="12" cy="12" r="5.2" fill="#fac93d" />
          {:else if forma === 'sandia'}
            <path d="M2 8h20a10 10 0 0 1-20 0z" fill="#4c8c2b" />
            <path d="M3.4 8h17.2a8.6 8.6 0 0 1-17.2 0z" fill="#d8f0c2" />
            <path d="M4.4 8h15.2a7.6 7.6 0 0 1-15.2 0z" fill="#f0475a" />
            <g fill="#3a2a2a">
              <ellipse cx="8.6" cy="10.4" rx=".7" ry="1.1" />
              <ellipse cx="12" cy="12.6" rx=".7" ry="1.1" />
              <ellipse cx="15.4" cy="10.4" rx=".7" ry="1.1" />
            </g>
          {:else if forma === 'paleta'}
            <rect x="10.8" y="14" width="2.4" height="8" rx="1.2" fill="#d9a066" />
            <rect x="7" y="2" width="10" height="14" rx="5" fill="#ff6fa3" />
            <rect x="9" y="4.5" width="1.8" height="7" rx=".9" fill="#fff" fill-opacity=".45" />
          {:else if forma === 'cempasuchil'}
            <g fill="#f28c28">
              {#each [0, 36, 72, 108, 144, 180, 216, 252, 288, 324] as g (g)}
                <circle cx="12" cy="4.4" r="3.3" transform="rotate({g} 12 12)" />
              {/each}
            </g>
            <g fill="#fbb03b">
              {#each [18, 63, 108, 153, 198, 243, 288, 333] as g (g)}
                <circle cx="12" cy="7.6" r="2.9" transform="rotate({g} 12 12)" />
              {/each}
            </g>
            <circle cx="12" cy="12" r="2.6" fill="#e0661a" />
          {:else}
            <ellipse cx="7.6" cy="14.5" rx="5" ry="6.8" fill="#e0701a" />
            <ellipse cx="16.4" cy="14.5" rx="5" ry="6.8" fill="#e0701a" />
            <ellipse cx="12" cy="14.5" rx="4.6" ry="7.2" fill="#f7931e" />
            <path d="M12 7.6c0-2.2.7-3.8 2.3-4.8" stroke="#4c8c2b" stroke-width="2" fill="none" stroke-linecap="round" />
            <path d="M13.2 5.4c1.6-1.4 3.6-1.3 4.6-.4-1.3 1.2-3 1.4-4.6.4z" fill="#5fa83a" />
          {/if}
        </svg>
      </span>
    {/each}
  </div>
{/if}

<style>
  .particulas {
    position: fixed;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
  }
  .particula {
    position: absolute;
    top: 0;
    display: block;
    opacity: 0;
    animation-name: caer, mecer;
    animation-timing-function: linear, ease-in-out;
    animation-iteration-count: infinite, infinite;
    animation-direction: normal, alternate;
    will-change: transform;
  }
  .particula svg {
    display: block;
  }

  /* Cae desde arriba de la pantalla hasta abajo girando despacio. Solo se ve una parte
     del ciclo, así parece que pasa una de vez en cuando. */
  @keyframes caer {
    0% {
      transform: translateY(-40px) rotate(0deg);
      opacity: 0;
    }
    8% {
      opacity: var(--op);
    }
    60% {
      opacity: var(--op);
    }
    70% {
      transform: translateY(105vh) rotate(var(--giro));
      opacity: 0;
    }
    100% {
      transform: translateY(105vh) rotate(var(--giro));
      opacity: 0;
    }
  }
  @keyframes mecer {
    from {
      margin-left: calc(var(--vaiven) * -0.5);
    }
    to {
      margin-left: calc(var(--vaiven) * 0.5);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .particulas {
      display: none;
    }
  }
</style>
