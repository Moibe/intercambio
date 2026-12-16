<script lang="ts">
  import { textos } from '$lib/i18n/actual';

  // Regalo dibujado a mano (SVG propio) con los colores del app.
  // abierto: la tapa salta y aparecen destellos. agitar: se mueve para llamar la atención.
  let {
    size = 120,
    abierto = false,
    agitar = false
  }: { size?: number; abierto?: boolean; agitar?: boolean } = $props();
</script>

<svg
  class="regalo"
  class:abierto
  class:agitar
  width={size}
  height={size}
  viewBox="0 0 120 120"
  role="img"
  aria-label={textos().regalo}
>
  <ellipse cx="60" cy="110" rx="40" ry="5" fill="rgba(65,65,65,.14)" />
  <!-- caja -->
  <rect x="22" y="54" width="76" height="52" rx="6" fill="#e7131a" />
  <rect x="22" y="54" width="76" height="7" fill="rgba(0,0,0,.14)" />
  <rect x="53" y="54" width="14" height="52" fill="#fac93d" />
  <rect x="53" y="54" width="14" height="7" fill="rgba(0,0,0,.12)" />
  <!-- destellos (solo al abrir) -->
  <g class="destellos" fill="#fac93d">
    <path d="M60 14l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
    <path d="M30 26l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#287cfb" />
    <path d="M92 24l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#287cfb" />
  </g>
  <!-- tapa con moño -->
  <g class="tapa">
    <ellipse cx="45" cy="31" rx="14" ry="8.5" transform="rotate(-24 45 31)" fill="#fac93d" />
    <ellipse cx="75" cy="31" rx="14" ry="8.5" transform="rotate(24 75 31)" fill="#fac93d" />
    <ellipse cx="46" cy="31.5" rx="6.5" ry="3.4" transform="rotate(-24 46 31.5)" fill="#e0a800" />
    <ellipse cx="74" cy="31.5" rx="6.5" ry="3.4" transform="rotate(24 74 31.5)" fill="#e0a800" />
    <rect x="16" y="38" width="88" height="19" rx="5" fill="#ff3b41" />
    <rect x="53" y="38" width="14" height="19" fill="#fac93d" />
    <circle cx="60" cy="36" r="6.5" fill="#f2b705" />
  </g>
</svg>

<style>
  .regalo {
    display: block;
    overflow: visible;
  }
  .tapa {
    transform-box: view-box;
    transform-origin: 18px 57px;
    transition: transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .abierto .tapa {
    transform: translate(-6px, -30px) rotate(-20deg);
  }
  .destellos {
    opacity: 0;
    transform-box: view-box;
    transform-origin: 60px 40px;
    transform: scale(0.4);
    transition:
      opacity 0.4s 0.25s,
      transform 0.5s 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .abierto .destellos {
    opacity: 1;
    transform: scale(1) translateY(-14px);
  }
  .agitar {
    animation: agitar 2.6s ease-in-out infinite;
    transform-origin: 50% 90%;
  }
  @keyframes agitar {
    0%, 70%, 100% { transform: rotate(0); }
    76% { transform: rotate(-5deg); }
    82% { transform: rotate(5deg); }
    88% { transform: rotate(-3deg); }
    94% { transform: rotate(2deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .agitar { animation: none; }
    .tapa, .destellos { transition: none; }
  }
</style>
