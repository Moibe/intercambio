<script lang="ts">
  import { enhance } from '$app/forms';
  import { fly } from 'svelte/transition';
  import { backOut } from 'svelte/easing';
  import Regalo from '$lib/Regalo.svelte';
  import { colorAvatar, iniciales } from '$lib/avatar';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();

  // Si ya lo había abierto antes, se muestra directo; si no, hay que "destapar".
  // svelte-ignore state_referenced_locally
  let revelado = $state(!!data.asignacion?.visto);
  // Solo hay animación y confeti cuando lo destapa en esta visita.
  let recienAbierto = $state(false);

  const CONFETI = ['#e7131a', '#fac93d', '#287cfb', '#601aba', '#138a4f'];
  const piezas = Array.from({ length: 18 }, (_, i) => ({
    x: Math.round(Math.cos((i / 18) * Math.PI * 2) * (90 + (i % 3) * 30)),
    y: Math.round(Math.sin((i / 18) * Math.PI * 2) * (60 + (i % 4) * 18)) - 40,
    r: (i * 47) % 360,
    c: CONFETI[i % CONFETI.length],
    d: (i % 5) * 40
  }));
</script>

<svelte:head>
  <title>{data.grupo.nombre} · {data.yo.nombre}</title>
</svelte:head>

<div class="pagina">
  <span class="etiqueta">{data.grupo.nombre}</span>
  <h1>Hola, {data.yo.nombre}</h1>
  <p class="sub">Este es tu link personal para el intercambio. No lo compartas.</p>

  {#if !data.sorteo}
    <div class="card centro">
      <Regalo size={110} />
      <h2>Todavía no hay sorteo</h2>
      <p class="tenue">
        El organizador aún no sortea. Guarda este link: cuando esté listo, aquí verás a quién le regalas.
      </p>
    </div>
  {:else if !data.asignacion}
    <div class="card centro">
      <Regalo size={110} />
      <h2>{data.sorteo.nombre}</h2>
      <p class="tenue">
        Te agregaron después del sorteo, así que todavía no tienes a nadie asignado. Pídele al
        organizador que vuelva a sortear.
      </p>
    </div>
  {:else}
    <div class="card centro destape">
      <span class="chip chip-azul">{data.sorteo.nombre}</span>
      <div class="escena" class:escena-abierta={revelado}>
        <Regalo size={150} abierto={revelado} agitar={!revelado} />
        {#if recienAbierto}
          <div class="confeti" aria-hidden="true">
            {#each piezas as p, i (i)}
              <span
                style="--x:{p.x}px; --y:{p.y}px; --r:{p.r}deg; background:{p.c}; animation-delay:{p.d}ms"
              ></span>
            {/each}
          </div>
        {/if}
      </div>
      {#if revelado}
        <div class="resultado" in:fly={{ y: 24, duration: recienAbierto ? 500 : 0, delay: recienAbierto ? 250 : 0, easing: backOut }}>
          <p class="tenue previa">Te toca regalarle a</p>
          <p class="nombre">{data.asignacion.recibe}</p>
          <p class="tenue">Shhh… es secreto. 🤫</p>
        </div>
      {:else}
        <p class="instruccion">Tu regalo está listo. Ábrelo cuando nadie esté viendo tu pantalla.</p>
        <form
          method="POST"
          action="?/ver"
          use:enhance={() => {
            recienAbierto = true;
            revelado = true;
            return async ({ update }) => update({ reset: false });
          }}
        >
          <button class="btn btn-primario btn-bloque btn-seguir" type="submit">Ver a quién le regalo</button>
        </form>
      {/if}
    </div>
  {/if}

  <!-- Lo que quiere quien me tocó: solo después de destapar -->
  {#if revelado && data.asignacion?.visto}
    <div class="card">
      <h2>Lo que le gustaría a {data.asignacion.recibe}</h2>
      {#if data.deseosDeQuienMeToco.length === 0}
        <p class="tenue sin-margen">
          Todavía no anota nada en su lista de deseos. Vuelve a abrir tu link más adelante.
        </p>
      {:else}
        <ul class="lista deseos">
          {#each data.deseosDeQuienMeToco as d (d.id)}
            <li>
              <span class="deseo">
                {d.texto}
                {#if d.url}<a href={d.url} target="_blank" rel="noopener noreferrer nofollow">Ver link</a>{/if}
              </span>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/if}

  <!-- Mi lista de deseos -->
  <div class="card">
    <h2>Mi lista de deseos <span class="chip chip-azul">{data.misDeseos.length}</span></h2>
    <p class="tenue">
      Ayuda a quien te regala: anota ideas de lo que te gustaría. Solo las ve la persona a la que le
      tocaste.
    </p>
    {#if form?.errorDeseo}
      <div class="aviso aviso-error">{form.errorDeseo}</div>
    {/if}
    {#if data.misDeseos.length < data.maxDeseos}
      <form method="POST" action="?/agregarDeseo" use:enhance class="deseo-form">
        <input name="texto" class="input" placeholder="Un libro, calcetines divertidos…" maxlength="200" required autocomplete="off" aria-label="Deseo" />
        <input name="url" class="input" placeholder="Link (opcional)" maxlength="500" autocomplete="off" inputmode="url" aria-label="Link opcional" />
        <button class="btn" type="submit">Agregar</button>
      </form>
    {/if}
    {#if data.misDeseos.length > 0}
      <ul class="lista deseos">
        {#each data.misDeseos as d (d.id)}
          <li>
            <span class="deseo">
              {d.texto}
              {#if d.url}<a href={d.url} target="_blank" rel="noopener noreferrer nofollow">Ver link</a>{/if}
            </span>
            <form method="POST" action="?/quitarDeseo" use:enhance>
              <input type="hidden" name="id" value={d.id} />
              <button class="btn-quitar" type="submit">Quitar</button>
            </form>
          </li>
        {/each}
      </ul>
    {/if}
  </div>

  <div class="card">
    <h2>Participan <span class="chip chip-azul">{data.companeros.length}</span></h2>
    <ul class="companeros">
      {#each data.companeros as n, i (i)}
        <li>
          <span class="avatar avatar-chico" style="background:{colorAvatar(n)}">{iniciales(n)}</span>
          {n}
        </li>
      {/each}
    </ul>
  </div>
</div>

<style>
  .centro {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .centro h2 {
    margin-top: 12px;
  }
  .centro .tenue {
    margin: 0;
  }
  .destape {
    padding-top: 24px;
    padding-bottom: 28px;
  }
  .escena {
    position: relative;
    margin: 22px 0 10px;
    transition: margin-top 0.5s ease-out;
  }
  /* La tapa salta hacia arriba: deja aire para que no tape la etiqueta del sorteo. */
  .escena-abierta {
    margin-top: 58px;
  }
  .instruccion {
    margin: 4px 0 18px;
    max-width: 360px;
  }
  .destape form {
    width: 100%;
    max-width: 360px;
  }
  .resultado {
    margin-top: 4px;
  }
  .previa {
    margin: 0;
  }
  .nombre {
    font: 700 40px/48px var(--font-headings);
    color: var(--dn-rojo);
    margin: 4px 0 8px;
    letter-spacing: -0.01em;
    word-break: break-word;
  }

  .confeti {
    position: absolute;
    left: 50%;
    top: 45%;
    width: 0;
    height: 0;
    pointer-events: none;
  }
  .confeti span {
    position: absolute;
    width: 9px;
    height: 14px;
    border-radius: 2px;
    opacity: 0;
    animation: confeti 1.4s ease-out forwards;
  }
  @keyframes confeti {
    0% {
      opacity: 1;
      transform: translate(0, 0) rotate(0);
    }
    70% {
      opacity: 1;
    }
    100% {
      opacity: 0;
      transform: translate(var(--x), calc(var(--y) + 70px)) rotate(var(--r));
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .confeti {
      display: none;
    }
  }

  .card > .tenue {
    margin: -6px 0 16px;
  }
  .card > .sin-margen {
    margin: -6px 0 0;
  }
  .deseo-form {
    display: grid;
    grid-template-columns: 1.4fr 1fr auto;
    gap: 8px;
    margin-bottom: 8px;
  }
  .deseo-form .input {
    margin-top: 0;
    min-width: 0;
  }
  .deseo {
    min-width: 0;
    flex: 1;
    word-break: break-word;
  }
  .deseo a {
    margin-left: 8px;
    font-weight: 700;
    color: var(--dn-azul-link);
    white-space: nowrap;
  }
  @media (max-width: 560px) {
    .deseo-form {
      grid-template-columns: 1fr;
    }
  }

  .companeros {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .companeros li {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 12px 4px 4px;
    border-radius: 999px;
    background: var(--dn-gris-extra);
    font-size: 15px;
    font-weight: 600;
  }
</style>
