<script lang="ts">
  import { enhance } from '$app/forms';
  import { invalidateAll } from '$app/navigation';
  import { fly } from 'svelte/transition';
  import { backOut } from 'svelte/easing';
  import Regalo from '$lib/Regalo.svelte';
  import { onMount } from 'svelte';
  import { colorAvatar, iniciales } from '$lib/avatar';
  import { SvelteSet } from 'svelte/reactivity';
  import { cuentaRegresiva, formatearFecha, formatearPresupuesto } from '$lib/detalles';
  import { esAmazon } from '$lib/enlaces';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();

  // Si ya lo había abierto antes, se muestra directo; si no, hay que "destapar".
  // svelte-ignore state_referenced_locally
  let revelado = $state(!!data.asignacion?.visto);
  // Solo hay animación y confeti cuando lo destapa en esta visita.
  let recienAbierto = $state(false);

  // La cuenta regresiva usa la fecha de quien abre la página, así que solo se calcula en el
  // navegador (el servidor puede estar en otra zona horaria).
  let hoy = $state<Date | null>(null);
  onMount(() => (hoy = new Date()));
  const cuenta = $derived(hoy && data.grupo.fecha ? cuentaRegresiva(data.grupo.fecha, hoy) : null);

  // Links de Amazon a los que ya se les dio clic: debajo sale un aviso, porque si la persona no
  // tiene sesión, Amazon (sobre todo su app) pide iniciarla y después la deja en la página
  // principal en vez del producto.
  const clicAmazon = new SvelteSet<number>();

  // Preguntas anónimas
  const SUGERENCIAS = [
    '¿Qué talla de ropa eres?',
    '¿Qué colores te gustan?',
    '¿Qué te gusta hacer en tu tiempo libre?',
    '¿Hay algo que definitivamente no quieras?'
  ];
  let nuevaPregunta = $state('');
  // Las sugerencias que ya preguntó ya no se ofrecen
  const sugerencias = $derived(SUGERENCIAS.filter((s) => !data.misPreguntas.some((p) => p.texto === s)));
  const sinResponder = $derived(data.preguntasParaMi.filter((p) => !p.respuesta).length);
  let respondida = $state<number | null>(null);

  // Se refresca sola cada pocos segundos mientras está a la vista, para que lleguen las
  // preguntas y respuestas nuevas sin recargar. Los campos usan defaultValue o bind, así que
  // no se pisa lo que se está escribiendo.
  let destapando = false;
  onMount(() => {
    const refrescar = () => {
      if (document.visibilityState === 'visible' && !destapando) invalidateAll();
    };
    const cada = setInterval(refrescar, 15000);
    document.addEventListener('visibilitychange', refrescar);
    return () => {
      clearInterval(cada);
      document.removeEventListener('visibilitychange', refrescar);
    };
  });
  // Si el organizador volvió a sortear mientras la página estaba abierta, la asignación nueva
  // llega sin destapar: se vuelve a mostrar el regalo cerrado.
  $effect(() => {
    if (data.asignacion && !data.asignacion.visto && !destapando) {
      revelado = false;
      recienAbierto = false;
    }
  });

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

{#snippet verLink(d: { id: number; url: string | null })}
  {#if d.url}
    {@const amazon = esAmazon(d.url)}
    <a
      href={d.url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      onclick={() => amazon && clicAmazon.add(d.id)}
      onauxclick={() => amazon && clicAmazon.add(d.id)}>Ver link</a
    >
    {#if clicAmazon.has(d.id)}
      <small class="nota-amazon" transition:fly={{ y: -4, duration: 160 }}>
        ¿Amazon te pidió iniciar sesión y te dejó en la página principal? Vuelve a dar clic en
        "Ver link" y ahora sí abrirá el producto.
      </small>
    {/if}
  {/if}
{/snippet}

<div class="pagina">
  <span class="etiqueta">{data.grupo.nombre}</span>
  <h1>Hola, {data.yo.nombre}</h1>
  <p class="sub">Este es tu link personal para el intercambio. No lo compartas.</p>

  {#if data.grupo.fecha || data.grupo.presupuesto}
    <div class="evento">
      {#if data.grupo.fecha}
        <div class="dato">
          <span class="icono" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
          </span>
          <div>
            <span class="dato-etiqueta">Fecha del intercambio</span>
            <strong>{formatearFecha(data.grupo.fecha)}</strong>
            {#if cuenta}<span class="dato-extra">{cuenta}</span>{/if}
          </div>
        </div>
      {/if}
      {#if data.grupo.presupuesto}
        <div class="dato">
          <span class="icono" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" />
              <circle cx="7.5" cy="7.5" r="1.5" />
            </svg>
          </span>
          <div>
            <span class="dato-etiqueta">Presupuesto</span>
            <strong>{formatearPresupuesto(data.grupo.presupuesto)}</strong>
            <span class="dato-extra tenue">por regalo</span>
          </div>
        </div>
      {/if}
    </div>
  {/if}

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
            destapando = true;
            recienAbierto = true;
            revelado = true;
            return async ({ update }) => {
              await update({ reset: false });
              destapando = false;
            };
          }}
        >
          <button class="btn btn-primario btn-bloque btn-seguir" type="submit">Ver a quién le regalo</button>
        </form>
      {/if}
    </div>
  {/if}

  <!-- Preguntas que me hizo quien me regala (sin saber quién es) -->
  {#if data.preguntasParaMi.length > 0}
    <div class="card card-preguntas">
      <h2>
        Preguntas de quien te regala
        {#if sinResponder > 0}<span class="chip chip-aviso">{sinResponder} sin responder</span>{/if}
      </h2>
      <p class="tenue">
        Quien te regala quiere atinarle. No sabrás quién es, y tus respuestas solo las verá esa
        persona.
      </p>
      <ul class="lista preguntas">
        {#each data.preguntasParaMi as p (p.id)}
          <li>
            <div class="pregunta">
              <p class="pregunta-texto">{p.texto}</p>
              {#if form?.errorRespuesta && form.preguntaId === p.id}
                <div class="aviso aviso-error">{form.errorRespuesta}</div>
              {/if}
              <form
                method="POST"
                action="?/responder"
                class="respuesta-form"
                use:enhance={() =>
                  async ({ result, update }) => {
                    await update({ reset: false });
                    if (result.type === 'success') {
                      respondida = p.id;
                      setTimeout(() => respondida === p.id && (respondida = null), 1800);
                    }
                  }}
              >
                <input type="hidden" name="id" value={p.id} />
                <input
                  name="respuesta"
                  class="input"
                  placeholder="Tu respuesta"
                  maxlength="300"
                  autocomplete="off"
                  aria-label="Respuesta a: {p.texto}"
                  defaultValue={p.respuesta ?? ''}
                />
                <button class="btn {p.respuesta ? 'btn-contorno' : ''}" type="submit">
                  {respondida === p.id ? '¡Listo!' : p.respuesta ? 'Cambiar' : 'Responder'}
                </button>
              </form>
            </div>
          </li>
        {/each}
      </ul>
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
                {@render verLink(d)}
              </span>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/if}

  <!-- Preguntas anónimas que le hago a quien me tocó -->
  {#if revelado && data.asignacion?.visto}
    <div class="card">
      <h2>Pregúntale a {data.asignacion.recibe}</h2>
      <p class="tenue">
        ¿Tienes dudas para su regalo? Pregúntale aquí: {data.asignacion.recibe} no sabrá que eres tú.
      </p>
      {#if form?.errorPregunta}
        <div class="aviso aviso-error">{form.errorPregunta}</div>
      {/if}
      {#if data.misPreguntas.length < data.maxPreguntas}
        {#if sugerencias.length > 0}
          <div class="sugerencias">
            {#each sugerencias as s (s)}
              <button type="button" class="sugerencia" onclick={() => (nuevaPregunta = s)}>{s}</button>
            {/each}
          </div>
        {/if}
        <form method="POST" action="?/preguntar" use:enhance class="pregunta-form">
          <input
            name="texto"
            class="input"
            placeholder="Escribe tu pregunta…"
            maxlength="200"
            required
            autocomplete="off"
            aria-label="Pregunta"
            bind:value={nuevaPregunta}
          />
          <button class="btn" type="submit">Preguntar</button>
        </form>
      {/if}
      {#if data.misPreguntas.length > 0}
        <ul class="lista preguntas">
          {#each data.misPreguntas as p (p.id)}
            <li>
              <div class="pregunta">
                <p class="pregunta-texto">{p.texto}</p>
                {#if p.respuesta}
                  <p class="respuesta"><span>{data.asignacion.recibe}:</span> {p.respuesta}</p>
                {:else}
                  <p class="sin-respuesta">Aún no responde</p>
                {/if}
              </div>
              <form method="POST" action="?/quitarPregunta" use:enhance>
                <input type="hidden" name="id" value={p.id} />
                <button class="btn-quitar" type="submit">Quitar</button>
              </form>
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
              {@render verLink(d)}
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
  .evento {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 12px;
    margin: -8px 0 28px;
  }
  .dato {
    display: flex;
    align-items: center;
    gap: 12px;
    background: #fff;
    border: 2px solid #d6e6ff;
    border-radius: 12px;
    padding: 12px 14px;
  }
  .icono {
    flex-shrink: 0;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: #e6f0ff;
    color: var(--dn-azul);
  }
  .dato strong {
    display: block;
    font: 700 16px/22px var(--font-headings);
    color: var(--dn-texto);
  }
  .dato-etiqueta {
    display: block;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--dn-azul-link);
  }
  .dato-extra {
    display: block;
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
    color: var(--dn-rojo);
  }
  .dato-extra.tenue {
    font-weight: 400;
    color: var(--dn-gris);
  }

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
  .nota-amazon {
    display: block;
    margin-top: 6px;
    padding: 6px 10px;
    border-left: 3px solid var(--dn-amarillo);
    border-radius: 4px;
    background: #fff8e1;
    font-size: 13px;
    line-height: 18px;
    color: var(--dn-texto);
  }
  @media (max-width: 560px) {
    .deseo-form {
      grid-template-columns: 1fr;
    }
  }

  /* Preguntas anónimas */
  .card-preguntas {
    background:
      linear-gradient(#fffdf5, #fffdf5) padding-box,
      linear-gradient(to bottom, rgba(250, 201, 61, 0.75), rgba(250, 201, 61, 0.15)) border-box;
  }
  .sugerencias {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 10px;
  }
  .sugerencia {
    padding: 5px 12px;
    border: 1px solid rgba(var(--dn-tema), 0.35);
    border-radius: 999px;
    background: #f3f7ff;
    font: 13px var(--font-body);
    color: var(--dn-azul-link);
    cursor: pointer;
    transition: background 0.15s;
  }
  .sugerencia:hover {
    background: #e2ecff;
  }
  .pregunta-form,
  .respuesta-form {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 8px;
    margin-bottom: 8px;
  }
  .respuesta-form {
    margin: 8px 0 0;
  }
  .respuesta-form .btn {
    min-width: 132px;
  }
  .pregunta-form .input,
  .respuesta-form .input {
    margin-top: 0;
    min-width: 0;
  }
  .pregunta {
    flex: 1;
    min-width: 0;
    word-break: break-word;
  }
  .pregunta-texto {
    margin: 0;
    font-weight: 600;
  }
  .pregunta-texto::before {
    content: '❓';
    margin-right: 6px;
    font-size: 14px;
  }
  .respuesta {
    position: relative;
    margin: 8px 0 0;
    padding: 8px 12px;
    border-radius: 4px 12px 12px 12px;
    background: #e6f0ff;
    color: var(--dn-texto);
  }
  .respuesta span {
    font-weight: 700;
    color: var(--dn-azul-link);
  }
  .sin-respuesta {
    margin: 6px 0 0;
    font-size: 14px;
    font-style: italic;
    color: var(--dn-gris);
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
