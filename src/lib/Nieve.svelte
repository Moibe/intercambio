<script lang="ts">
  // Unos cuantos copos cayendo de vez en cuando detrás del contenido.
  // Valores fijos (no aleatorios) para que el HTML del servidor y el del cliente coincidan.
  // izq: posición horizontal en %, tam: px, dur: segundos de la caída, ret: retraso inicial,
  // vaiven: cuánto se mece de lado (px), op: opacidad.
  const copos = [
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
</script>

<div class="nieve" aria-hidden="true">
  {#each copos as c, i (i)}
    <span
      class="copo"
      style:left="{c.izq}%"
      style:--tam="{c.tam}px"
      style:--vaiven="{c.vaiven}px"
      style:--op={c.op}
      style:animation-duration="{c.dur}s, {c.dur / 3}s"
      style:animation-delay="{c.ret}s, {c.ret}s"
    >
      <svg viewBox="0 0 24 24" width={c.tam} height={c.tam}>
        <g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none">
          <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
          <path d="M9.5 3.6L12 6l2.5-2.4M9.5 20.4L12 18l2.5 2.4" />
          <path d="M3.2 10.3l3.3-.9-.9-3.3M20.8 13.7l-3.3.9.9 3.3" />
          <path d="M3.2 13.7l3.3.9-.9 3.3M20.8 10.3l-3.3-.9.9-3.3" />
        </g>
      </svg>
    </span>
  {/each}
</div>

<style>
  .nieve {
    position: fixed;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
  }
  .copo {
    position: absolute;
    top: 0;
    display: block;
    color: rgb(var(--dn-tema));
    opacity: 0;
    animation-name: caer, mecer;
    animation-timing-function: linear, ease-in-out;
    animation-iteration-count: infinite, infinite;
    animation-direction: normal, alternate;
    will-change: transform;
  }
  .copo svg {
    display: block;
  }

  /* Cae desde arriba de la pantalla hasta abajo girando despacio.
     Solo se ve una parte del ciclo, así parece que pasa uno de vez en cuando. */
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
      transform: translateY(105vh) rotate(220deg);
      opacity: 0;
    }
    100% {
      transform: translateY(105vh) rotate(220deg);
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
    .nieve {
      display: none;
    }
  }
</style>
