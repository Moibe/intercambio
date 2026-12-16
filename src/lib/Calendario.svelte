<script lang="ts">
  // Selector de fecha propio (el nativo del navegador se ve distinto en cada uno y no combina).
  // Manda la fecha como 'AAAA-MM-DD' en un input oculto con el `name` que le pases.
  // Si cambia `valor` (porque el panel se refrescó) solo se aplica cuando nadie la ha tocado,
  // para no pisar lo que la persona está eligiendo.
  import { tick, untrack } from 'svelte';
  import { fly } from 'svelte/transition';
  import { textos } from '$lib/i18n/actual';
  import { formatearFecha, mayuscula } from '$lib/detalles';

  let {
    id,
    name,
    valor = null
  }: { id: string; name: string; valor?: string | null } = $props();

  const t = $derived(textos());
  const f = $derived(t.fechas);

  let fecha = $state(untrack(() => valor ?? ''));
  let tocado = false;
  $effect(() => {
    const v = valor ?? '';
    untrack(() => {
      // Ya se guardó lo elegido (o nadie lo tocó): vuelve a seguir al servidor.
      if (!tocado || v === fecha) {
        fecha = v;
        tocado = false;
      }
    });
  });

  let abierto = $state(false);
  let raiz: HTMLDivElement;
  let rejilla = $state<HTMLDivElement>();
  let disparador: HTMLButtonElement;

  // Mes a la vista y día con el foco del teclado
  let anio = $state(2026);
  let mes = $state(0);
  let foco = $state('');
  let hoy = $state('');

  const dos = (n: number) => String(n).padStart(2, '0');
  const aIso = (d: Date) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
  const deIso = (iso: string) => {
    const [a, m, d] = iso.split('-').map(Number);
    return new Date(a, m - 1, d);
  };

  // Los días de la semana empezando por el que se acostumbra en cada idioma
  const etiquetas = $derived(f.diasCortos.map((_, i) => f.diasCortos[(i + f.semanaDesde) % 7]));

  const celdas = $derived.by(() => {
    const huecos = (new Date(anio, mes, 1).getDay() - f.semanaDesde + 7) % 7;
    const total = new Date(anio, mes + 1, 0).getDate();
    const lista: (string | null)[] = Array(huecos).fill(null);
    for (let d = 1; d <= total; d++) lista.push(`${anio}-${dos(mes + 1)}-${dos(d)}`);
    return lista;
  });

  // No deja irse a meses anteriores al actual (ni al de la fecha ya guardada, si es vieja)
  const primerMes = $derived.by(() => {
    const base = fecha && fecha < hoy ? fecha : hoy;
    return base.slice(0, 7);
  });
  const puedeAtras = $derived(`${anio}-${dos(mes + 1)}` > primerMes);

  function verMes(iso: string) {
    const d = deIso(iso);
    anio = d.getFullYear();
    mes = d.getMonth();
  }

  async function enfocar() {
    await tick();
    rejilla?.querySelector<HTMLButtonElement>(`[data-iso="${foco}"]`)?.focus();
  }

  function abrir() {
    hoy = aIso(new Date());
    foco = fecha || hoy;
    verMes(foco);
    abierto = true;
    enfocar();
  }

  function cerrar(devolverFoco = true) {
    abierto = false;
    if (devolverFoco) disparador?.focus();
  }

  function elegir(iso: string) {
    if (iso < hoy) return;
    fecha = iso;
    tocado = true;
    cerrar();
  }

  function quitar() {
    fecha = '';
    tocado = true;
    cerrar();
  }

  function cambiarMes(paso: number) {
    if (paso < 0 && !puedeAtras) return;
    const d = new Date(anio, mes + paso, 1);
    anio = d.getFullYear();
    mes = d.getMonth();
  }

  function moverFoco(dias: number, meses = 0) {
    const d = deIso(foco);
    const nueva = meses ? new Date(d.getFullYear(), d.getMonth() + meses, Math.min(d.getDate(), 28)) : new Date(d.getFullYear(), d.getMonth(), d.getDate() + dias);
    let iso = aIso(nueva);
    if (iso < hoy) iso = hoy;
    foco = iso;
    verMes(iso);
    enfocar();
  }

  function teclaDia(e: KeyboardEvent) {
    const mapa: Record<string, () => void> = {
      ArrowLeft: () => moverFoco(-1),
      ArrowRight: () => moverFoco(1),
      ArrowUp: () => moverFoco(-7),
      ArrowDown: () => moverFoco(7),
      PageUp: () => moverFoco(0, -1),
      PageDown: () => moverFoco(0, 1)
    };
    if (mapa[e.key]) {
      e.preventDefault();
      mapa[e.key]();
    }
  }

  function fuera(e: PointerEvent) {
    if (abierto && !raiz.contains(e.target as Node)) cerrar(false);
  }
  function escape(e: KeyboardEvent) {
    if (abierto && e.key === 'Escape') cerrar();
  }

  const etiquetaDia = (iso: string) => {
    const d = deIso(iso);
    return f.larga(f.dias[d.getDay()], d.getDate(), f.meses[d.getMonth()], d.getFullYear());
  };
</script>

<svelte:window onpointerdown={fuera} onkeydown={escape} />

<div class="selector-fecha" bind:this={raiz}>
  <input type="hidden" {name} value={fecha} />
  <button
    {id}
    bind:this={disparador}
    type="button"
    class="input disparador"
    class:vacio={!fecha}
    class:activo={abierto}
    aria-haspopup="dialog"
    aria-expanded={abierto}
    onclick={() => (abierto ? cerrar() : abrir())}
  >
    <span>{fecha ? formatearFecha(fecha, t) : t.calendario.elige}</span>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  </button>

  {#if abierto}
    <div class="calendario" role="dialog" aria-label={t.calendario.elegir} transition:fly={{ y: -6, duration: 140 }}>
      <div class="cal-cabeza">
        <button type="button" class="cal-flecha" onclick={() => cambiarMes(-1)} disabled={!puedeAtras} aria-label={t.calendario.anterior}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <strong aria-live="polite">{mayuscula(f.meses[mes])} {anio}</strong>
        <button type="button" class="cal-flecha" onclick={() => cambiarMes(1)} aria-label={t.calendario.siguiente}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      <div class="cal-semana" aria-hidden="true">
        {#each etiquetas as e (e)}<span>{e}</span>{/each}
      </div>

      <div class="cal-dias" role="grid" tabindex="-1" bind:this={rejilla}>
        {#each celdas as iso, i (iso ?? 'h' + i)}
          {#if iso}
            <button
              type="button"
              class="cal-dia"
              class:hoy={iso === hoy}
              class:elegido={iso === fecha}
              data-iso={iso}
              tabindex={iso === foco ? 0 : -1}
              disabled={iso < hoy}
              aria-label={etiquetaDia(iso)}
              aria-pressed={iso === fecha}
              onclick={() => elegir(iso)}
              onkeydown={teclaDia}
            >
              {Number(iso.slice(8))}
            </button>
          {:else}
            <span></span>
          {/if}
        {/each}
      </div>

      <div class="cal-pie">
        <button type="button" class="cal-texto" onclick={() => elegir(hoy)}>{t.calendario.hoy}</button>
        {#if fecha}
          <button type="button" class="cal-texto cal-quitar" onclick={quitar}>{t.calendario.quitar}</button>
        {/if}
      </div>
    </div>
  {/if}
</div>

<style>
  .selector-fecha {
    position: relative;
  }
  .disparador {
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    text-align: left;
    cursor: pointer;
  }
  .disparador span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .disparador.vacio span {
    color: #9a9a9a;
  }
  .disparador svg {
    flex: none;
    width: 20px;
    height: 20px;
    fill: none;
    stroke: var(--dn-azul);
    stroke-width: 1.8;
    stroke-linecap: round;
  }
  .disparador.activo {
    border-color: var(--dn-azul);
    box-shadow: 0 0 0 3px rgba(var(--dn-tema), 0.22);
  }

  .calendario {
    position: absolute;
    z-index: 30;
    top: calc(100% + 8px);
    left: 0;
    width: min(316px, calc(100vw - 32px));
    box-sizing: border-box;
    padding: 18px 16px 12px;
    background: #fff;
    border-radius: 16px;
    border-top: 5px solid var(--dn-amarillo);
    box-shadow:
      0 24px 48px -16px rgba(var(--dn-tema), 0.55),
      0 2px 10px rgba(0, 0, 0, 0.08);
  }

  .cal-cabeza {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .cal-cabeza strong {
    font: 600 17px var(--font-headings);
    color: var(--dn-texto);
  }
  .cal-flecha {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border: 0;
    border-radius: 50%;
    background: var(--dn-gris-extra);
    cursor: pointer;
    transition: background 0.15s;
  }
  .cal-flecha:hover:not(:disabled) {
    background: rgba(var(--dn-tema), 0.16);
  }
  .cal-flecha:disabled {
    opacity: 0.35;
    cursor: default;
  }
  .cal-flecha svg {
    width: 18px;
    height: 18px;
    fill: none;
    stroke: var(--dn-texto);
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .cal-semana,
  .cal-dias {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 2px;
  }
  .cal-semana span {
    text-align: center;
    font-size: 12px;
    font-weight: 600;
    color: var(--dn-gris);
    padding-bottom: 6px;
  }
  .cal-dias {
    outline: none;
  }
  .cal-dia {
    position: relative;
    aspect-ratio: 1;
    width: 100%;
    max-width: 40px;
    justify-self: center;
    border: 0;
    border-radius: 50%;
    background: transparent;
    font: 15px var(--font-body);
    color: var(--dn-texto);
    cursor: pointer;
    transition:
      background 0.12s,
      color 0.12s;
  }
  .cal-dia:hover:not(:disabled):not(.elegido) {
    background: rgba(var(--dn-tema), 0.14);
  }
  .cal-dia:focus-visible {
    outline: 2px solid var(--dn-azul);
    outline-offset: 1px;
  }
  .cal-dia:disabled {
    color: var(--dn-gris-medio);
    cursor: default;
  }
  .cal-dia.hoy {
    font-weight: 700;
    color: var(--dn-azul);
  }
  .cal-dia.hoy::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 5px;
    width: 4px;
    height: 4px;
    margin-left: -2px;
    border-radius: 50%;
    background: currentColor;
  }
  .cal-dia.elegido {
    background: var(--dn-azul);
    color: #fff;
    font-weight: 700;
    box-shadow: 0 6px 14px -4px rgba(var(--dn-tema), 0.9);
  }

  .cal-pie {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px solid var(--dn-gris-claro);
  }
  .cal-texto {
    border: 0;
    background: none;
    padding: 6px 4px;
    font: 600 14px var(--font-body);
    color: var(--dn-azul-link);
    cursor: pointer;
  }
  .cal-texto:hover {
    text-decoration: underline;
  }
  .cal-quitar {
    color: var(--dn-rojo);
  }
</style>
