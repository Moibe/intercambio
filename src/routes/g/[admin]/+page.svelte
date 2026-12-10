<script lang="ts">
  import { enhance } from '$app/forms';
  import { invalidateAll } from '$app/navigation';
  import { onMount } from 'svelte';
  import Calendario from '$lib/Calendario.svelte';
  import Confirmar from '$lib/Confirmar.svelte';
  import Regalo from '$lib/Regalo.svelte';
  import { colorAvatar, iniciales } from '$lib/avatar';
  import { formatearFecha, formatearPresupuesto } from '$lib/detalles';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();

  const nombreDe = (id: number) => data.miembros.find((m) => m.id === id)?.nombre ?? '?';
  const linkDe = (token: string) => `${data.origen}/p/${token}`;
  const linkAdmin = $derived(`${data.origen}/g/${data.grupo.adminToken}`);
  const ultimo = $derived(data.sorteos[0] ?? null);
  const deseosDe = (id: number) => data.deseos.find((d) => d.miembroId === id)?.n ?? 0;
  const vistoDe = (id: number) => data.vistos.find((v) => v.daId === id)?.visto ?? null;

  // Estado del último sorteo, siempre a la vista (sale de la base, no de la respuesta del
  // botón, así que sigue ahí al recargar).
  const yaVieron = $derived(data.vistos.filter((v) => v.visto).length);
  // Quien no tiene asignación en el sorteo vigente: lo agregaron después, o le tocaba
  // regalarle a alguien que ya se quitó del grupo.
  const sinAsignacion = $derived(
    ultimo ? data.miembros.filter((m) => !data.vistos.some((v) => v.daId === m.id)) : []
  );

  // Casi en tiempo real: cada pocos segundos vuelve a pedir los datos (quién ya abrió su
  // resultado, deseos, etc.) mientras la pestaña esté a la vista, y al volver a ella.
  onMount(() => {
    const refrescar = () => {
      if (document.visibilityState === 'visible') invalidateAll();
    };
    const cada = setInterval(refrescar, 7000);
    document.addEventListener('visibilitychange', refrescar);
    return () => {
      clearInterval(cada);
      document.removeEventListener('visibilitychange', refrescar);
    };
  });

  let nombreGuardado = $state(false);
  let detallesGuardados = $state(false);
  // null = lo decide si ya hay un nombre guardado para el siguiente intercambio;
  // true/false = el organizador abrió u ocultó las opciones.
  let masOpciones = $state<boolean | null>(null);
  const opcionesAbiertas = $derived(masOpciones ?? !!data.grupo.proximoSorteo);
  let copiado = $state<string | null>(null);
  async function copiar(texto: string, clave: string) {
    try {
      await navigator.clipboard.writeText(texto);
      copiado = clave;
      setTimeout(() => (copiado = null), 1500);
    } catch {
      copiado = null;
    }
  }

  // Modales de confirmación (sin confirm() nativo)
  let modalAbierto = $state(false);
  let modalTitulo = $state('');
  let modalTexto = $state('');
  let modalConfirmar = $state('Sí, continuar');
  let modalAccion = $state<() => void>(() => {});
  function pedirConfirmacion(titulo: string, texto: string, confirmar: string, accion: () => void) {
    modalTitulo = titulo;
    modalTexto = texto;
    modalConfirmar = confirmar;
    modalAccion = accion;
    modalAbierto = true;
  }
  let formQuitar: HTMLFormElement;
  let formBorrarSorteo: HTMLFormElement;
  let formRegenerar: HTMLFormElement;
  let formRehacer: HTMLFormElement;
  let idPendiente = $state(0);

  function quitarMiembro(id: number, nombre: string) {
    pedirConfirmacion(
      `¿Quitar a ${nombre}?`,
      ultimo
        ? 'Su link dejará de funcionar y el sorteo actual quedará incompleto: tendrás que volver a sortear.'
        : 'Su link dejará de funcionar.',
      'Sí, quitar',
      () => {
        idPendiente = id;
        queueMicrotask(() => formQuitar.requestSubmit());
      }
    );
  }
  function regenerarLink(id: number, nombre: string) {
    pedirConfirmacion(
      `¿Nuevo link para ${nombre}?`,
      'El link anterior dejará de funcionar. Tendrás que mandarle el nuevo.',
      'Sí, generar otro',
      () => {
        idPendiente = id;
        queueMicrotask(() => formRegenerar.requestSubmit());
      }
    );
  }
  function rehacerSorteo() {
    if (!ultimo) return;
    const anterior = data.sorteos[1];
    pedirConfirmacion(
      `¿Volver a sortear "${ultimo.nombre}"?`,
      [
        'Se reemplaza el sorteo actual y a cada quien le puede tocar alguien distinto.',
        yaVieron === 1
          ? 'La persona que ya vio su resultado tendrá que volver a abrir su link.'
          : yaVieron > 1
            ? `Las ${yaVieron} personas que ya vieron su resultado tendrán que volver a abrir su link.`
            : '',
        anterior ? `Se sigue evitando repetir a quien le tocó en "${anterior.nombre}".` : ''
      ]
        .filter(Boolean)
        .join(' '),
      'Sí, volver a sortear',
      () => queueMicrotask(() => formRehacer.requestSubmit())
    );
  }
  function borrarSorteo(id: number, nombre: string) {
    pedirConfirmacion(
      `¿Borrar "${nombre}"?`,
      'Se pierden las asignaciones. Si era el más reciente, el siguiente sorteo evitará repetir contra el anterior a este.',
      'Sí, borrar',
      () => {
        idPendiente = id;
        queueMicrotask(() => formBorrarSorteo.requestSubmit());
      }
    );
  }

  const fecha = (d: Date) =>
    new Date(d).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });
</script>

<svelte:head>
  <title>{data.grupo.nombre} · organizador</title>
</svelte:head>

<div class="pagina">
  <div class="encabezado">
    <Regalo size={64} />
    <div>
      <span class="etiqueta">Panel del organizador</span>
      <h1>{data.grupo.nombre}</h1>
    </div>
  </div>

  <!-- El dominio puede partirse donde sea; las tres palabras van juntas y en negritas,
       que es lo que hay que recordar. -->
  {#snippet link(ruta: 'g' | 'p', token: string)}
    <span class="link-caja">{data.origen}/{ruta}/<wbr /><span class="link-palabras">{token}</span></span>
  {/snippet}

  <div class="card link-admin">
    <h2>Tu link de organizador</h2>
    <p class="tenue">Guárdalo bien: es tu única forma de volver a este panel.</p>
    {@render link('g', data.grupo.adminToken)}
    <button class="btn btn-contorno btn-bloque copiar-admin" type="button" onclick={() => copiar(linkAdmin, 'admin')}>
      {copiado === 'admin' ? '¡Copiado!' : 'Copiar link de organizador'}
    </button>
  </div>

  {#if form?.error && !form?.enSorteo}
    <div class="aviso aviso-error">{form.error}</div>
  {/if}
  {#if ultimo}
    {#if sinAsignacion.length > 0}
      <div class="aviso aviso-error estado-sorteo">
        <strong>El sorteo "{ultimo.nombre}" quedó incompleto.</strong>
        {sinAsignacion.map((m) => m.nombre).join(', ')}
        {sinAsignacion.length === 1 ? 'no tiene' : 'no tienen'} a quién regalarle porque cambió la lista de
        participantes después de sortear. Vuelve a sortear para que a todos les toque alguien.
      </div>
    {:else}
      <div class="aviso aviso-ok estado-sorteo">
        <strong>
          {form?.sorteado ? '¡Sorteo hecho!' : 'Sorteo realizado:'}
          "{ultimo.nombre}", el {fecha(ultimo.creado)}.
        </strong>
        {#if yaVieron === data.vistos.length}
          Todos ya vieron a quién le regalan.
        {:else}
          {yaVieron} de {data.vistos.length} ya {yaVieron === 1 ? 'vio a quién le regala' : 'vieron a quién le regalan'}.
          Manda a cada quien su link.
        {/if}
        {#if !ultimo.sinRepetir}
          <span class="repeticion">
            Con estas exclusiones no fue posible evitar que alguien repita a quien le tocó la vez pasada.
          </span>
        {/if}
      </div>
    {/if}
  {/if}

  <!-- Fecha y presupuesto: los ven todos en su link -->
  <div class="card">
    <h2>Fecha y presupuesto</h2>
    {#if data.grupo.fecha || data.grupo.presupuesto}
      <p class="tenue">
        Así los ven todos en su link:
        {#if data.grupo.fecha}<strong>{formatearFecha(data.grupo.fecha)}</strong>{/if}{#if data.grupo.fecha && data.grupo.presupuesto}{' · '}{/if}{#if data.grupo.presupuesto}<strong>{formatearPresupuesto(data.grupo.presupuesto)}</strong> por regalo{/if}.
      </p>
    {:else}
      <p class="tenue">Opcionales. Todos los verán en su link y puedes cambiarlos cuando quieras.</p>
    {/if}
    {#if form?.errorDetalles}
      <div class="aviso aviso-error">{form.errorDetalles}</div>
    {/if}
    <form
      method="POST"
      action="?/guardarDetalles"
      use:enhance={() =>
        async ({ result, update }) => {
          await update({ reset: false });
          if (result.type === 'success' && result.data?.detallesGuardados) {
            detallesGuardados = true;
            setTimeout(() => (detallesGuardados = false), 1800);
          }
        }}
    >
      <div class="detalles-form">
        <div class="campo">
          <label for="fecha">Fecha del intercambio</label>
          <Calendario id="fecha" name="fecha" valor={data.grupo.fecha} />
        </div>
        <div class="campo">
          <label for="presupuesto">Presupuesto por regalo</label>
          <div class="con-signo">
            <span aria-hidden="true">$</span>
            <input
              id="presupuesto"
              name="presupuesto"
              class="input"
              inputmode="numeric"
              placeholder="500"
              maxlength="12"
              autocomplete="off"
              defaultValue={data.grupo.presupuesto ?? ''}
            />
          </div>
        </div>
      </div>
      <button class="btn btn-contorno btn-bloque" type="submit">
        {detallesGuardados ? '¡Guardado!' : 'Guardar'}
      </button>
    </form>
  </div>

  <!-- Participantes -->
  <div class="card">
    <h2>Participantes <span class="chip chip-azul">{data.miembros.length}</span></h2>
    <form method="POST" action="?/agregar" use:enhance class="fila fila-inline agregar">
      <input name="nombre" class="input" placeholder="Nombre de quien participa" required autocomplete="off" aria-label="Nombre" />
      <button class="btn" type="submit">Agregar</button>
    </form>

    {#if data.miembros.length === 0}
      <p class="tenue">Aún no hay nadie.</p>
    {:else}
      <ul class="lista">
        {#each data.miembros as m (m.id)}
          <li>
            <div class="persona">
              <span class="avatar" style="background:{colorAvatar(m.nombre)}">{iniciales(m.nombre)}</span>
              <div class="persona-datos">
                <div class="fila nombre-fila">
                  <strong>{m.nombre}</strong>
                  {#if ultimo}
                    {#if vistoDe(m.id)}
                      <span class="chip chip-ok">ya vio su resultado</span>
                    {:else}
                      <span class="chip">aún no lo abre</span>
                    {/if}
                  {/if}
                  {#if deseosDe(m.id) > 0}
                    <span class="chip chip-aviso">{deseosDe(m.id)} {deseosDe(m.id) === 1 ? 'deseo' : 'deseos'}</span>
                  {/if}
                </div>
                {@render link('p', m.token)}
              </div>
            </div>
            <div class="fila acciones">
              <button class="btn btn-chico btn-contorno" type="button" onclick={() => copiar(linkDe(m.token), m.token)}>
                {copiado === m.token ? '¡Copiado!' : 'Copiar link'}
              </button>
              <button class="btn btn-chico btn-contorno" type="button" onclick={() => regenerarLink(m.id, m.nombre)}>
                Nuevo link
              </button>
              <button class="btn-quitar" type="button" onclick={() => quitarMiembro(m.id, m.nombre)}>
                Quitar
              </button>
            </div>
          </li>
        {/each}
      </ul>
    {/if}
  </div>

  <!-- Exclusiones -->
  <div class="card">
    <h2>Exclusiones</h2>
    <p class="tenue">Quién NO puede regalarle a quién: parejas, hermanos, compañeros de la misma área, etc.</p>
    {#if data.miembros.length >= 2}
      <form method="POST" action="?/excluir" use:enhance class="excl-form">
        <select name="a" class="select" required aria-label="Quién">
          <option value="">Quién…</option>
          {#each data.miembros as m (m.id)}<option value={m.id}>{m.nombre}</option>{/each}
        </select>
        <span class="excl-texto">no le regala a</span>
        <select name="b" class="select" required aria-label="A quién">
          <option value="">…a quién</option>
          {#each data.miembros as m (m.id)}<option value={m.id}>{m.nombre}</option>{/each}
        </select>
        <label class="casilla"><input type="checkbox" name="mutua" checked /> En ambos sentidos</label>
        <button class="btn" type="submit">Agregar exclusión</button>
      </form>
    {/if}
    {#if ultimo}
      <p class="tenue pista">
        Ya sorteaste: si cambias las exclusiones, vuelve a sortear (en "Sorteo", abajo) para que se apliquen.
      </p>
    {/if}

    {#if data.exclusiones.length === 0}
      <p class="tenue vacio">Sin exclusiones: cualquiera le puede tocar a cualquiera.</p>
    {:else}
      <ul class="lista">
        {#each data.exclusiones as e (e.id)}
          <li>
            <div class="excl-par">
              <span class="avatar avatar-chico" style="background:{colorAvatar(nombreDe(e.miembroId))}">{iniciales(nombreDe(e.miembroId))}</span>
              <strong>{nombreDe(e.miembroId)}</strong>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-label="no le regala a">
                <circle cx="12" cy="12" r="9" fill="none" stroke="#e7131a" stroke-width="2.4" />
                <path d="M6 18L18 6" stroke="#e7131a" stroke-width="2.4" stroke-linecap="round" />
              </svg>
              <span class="avatar avatar-chico" style="background:{colorAvatar(nombreDe(e.excluidoId))}">{iniciales(nombreDe(e.excluidoId))}</span>
              <strong>{nombreDe(e.excluidoId)}</strong>
            </div>
            <form method="POST" action="?/quitarExclusion" use:enhance>
              <input type="hidden" name="id" value={e.id} />
              <button class="btn-quitar" type="submit">Quitar</button>
            </form>
          </li>
        {/each}
      </ul>
    {/if}
  </div>

  <!-- Sorteo -->
  <!-- El formulario (nombre + Guardar + Sortear). "Guardar" solo guarda el nombre (formaction).
       reset:false para que el campo muestre lo guardado en vez de vaciarse. -->
  {#snippet formSorteo()}
    <form
      method="POST"
      action="?/sortear"
      use:enhance={() =>
        async ({ result, update }) => {
          await update({ reset: false });
          if (result.type === 'success' && result.data?.nombreGuardado) {
            nombreGuardado = true;
            setTimeout(() => (nombreGuardado = false), 1800);
          }
          if (result.type === 'success' && result.data?.sorteado) masOpciones = null;
        }}
    >
      <div class="campo">
        <label for="nombre-sorteo">Nombre del sorteo</label>
        <div class="fila fila-inline">
          <input
            id="nombre-sorteo"
            name="nombre"
            class="input"
            placeholder="Navidad {ultimo ? new Date(ultimo.creado).getFullYear() + 1 : new Date().getFullYear()}"
            defaultValue={data.grupo.proximoSorteo ?? ''}
            required
            autocomplete="off"
          />
          <button class="btn btn-contorno" type="submit" formaction="?/guardarNombre">
            {nombreGuardado ? '¡Guardado!' : 'Guardar'}
          </button>
        </div>
      </div>
      <button class="btn btn-primario btn-bloque btn-seguir" type="submit" disabled={data.miembros.length < 2}>
        Sortear
      </button>
      {#if data.miembros.length < 2}
        <p class="tenue falta">Agrega al menos 2 personas para poder sortear.</p>
      {/if}
    </form>
  {/snippet}

  <div class="card" id="sorteo">
    <h2>Sorteo</h2>
    {#if form?.error && form?.enSorteo}
      <div class="aviso aviso-error">{form.error}</div>
    {/if}
    {#if !ultimo}
      <p class="tenue">Cuando estén todos y las exclusiones, sortea. Después manda a cada quien su link.</p>
      {@render formSorteo()}
    {:else}
      <p class="tenue">Vigente: <strong>{ultimo.nombre}</strong>, del {fecha(ultimo.creado)}.</p>
      {#if sinAsignacion.length > 0}
        <button class="btn btn-primario btn-bloque btn-seguir" type="button" onclick={rehacerSorteo}>
          Volver a sortear "{ultimo.nombre}"
        </button>
      {/if}
    {/if}
    <p class="tenue nota">
      Tú también participas, así que aquí no se muestra a quién le toca a cada quien. Ábrelo desde tu
      propio link personal, como todos.
    </p>

    <!-- Ya sorteado: lo de volver a sortear queda guardado detrás de un enlace -->
    {#if ultimo}
      {#if !opcionesAbiertas}
        <button class="mas-opciones" type="button" onclick={() => (masOpciones = true)}>
          {sinAsignacion.length > 0 ? 'Empezar otro intercambio' : 'Volver a sortear o empezar otro intercambio'}
        </button>
      {:else}
        <div class="opciones">
          {#if sinAsignacion.length === 0}
            <div class="opcion">
              <h3>Volver a sortear "{ultimo.nombre}"</h3>
              <p class="tenue">
                Si cambiaron las exclusiones o algo salió mal. Reemplaza este sorteo: a cada quien le puede
                tocar alguien distinto, aunque ya haya visto su resultado.
              </p>
              <button class="btn btn-contorno btn-bloque" type="button" onclick={rehacerSorteo}>
                Volver a sortear
              </button>
            </div>
          {/if}
          <div class="opcion">
            <h3>Empezar otro intercambio</h3>
            <p class="tenue">
              Para el siguiente, por ejemplo el del próximo año. "{ultimo.nombre}" queda en el historial y
              nadie repetirá a quien le tocó ahí. Recuerda actualizar la fecha y el presupuesto.
            </p>
            {@render formSorteo()}
          </div>
          <button class="mas-opciones" type="button" onclick={() => (masOpciones = false)}>Ocultar</button>
        </div>
      {/if}
    {/if}
  </div>

  <!-- Historial -->
  {#if data.sorteos.length > 0}
    <div class="card">
      <h2>Historial</h2>
      <ul class="lista">
        {#each data.sorteos as s, i (s.id)}
          <li>
            <div class="fila">
              <strong>{s.nombre}</strong>
              <span class="tenue">{fecha(s.creado)}</span>
              {#if i === 0}<span class="chip chip-azul">vigente</span>{/if}
              {#if !s.sinRepetir}<span class="chip chip-aviso">con repeticiones</span>{/if}
            </div>
            <button class="btn-quitar" type="button" onclick={() => borrarSorteo(s.id, s.nombre)}>
              Borrar
            </button>
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</div>

<!-- Forms ocultos que disparan las acciones confirmadas en el modal -->
<form method="POST" action="?/quitar" use:enhance bind:this={formQuitar} hidden>
  <input type="hidden" name="id" value={idPendiente} />
</form>
<form method="POST" action="?/regenerar" use:enhance bind:this={formRegenerar} hidden>
  <input type="hidden" name="id" value={idPendiente} />
</form>
<form method="POST" action="?/borrarSorteo" use:enhance bind:this={formBorrarSorteo} hidden>
  <input type="hidden" name="id" value={idPendiente} />
</form>
<form
  method="POST"
  action="?/rehacer"
  bind:this={formRehacer}
  hidden
  use:enhance={() =>
    async ({ result, update }) => {
      await update();
      if (result.type === 'success') masOpciones = null;
    }}
></form>

<Confirmar
  bind:abierto={modalAbierto}
  titulo={modalTitulo}
  texto={modalTexto}
  confirmar={modalConfirmar}
  onconfirmar={modalAccion}
/>

<style>
  .encabezado {
    display: flex;
    gap: 14px;
    align-items: center;
    margin-bottom: 24px;
  }
  .encabezado h1 {
    margin: 0;
  }
  .link-admin .tenue {
    margin: -6px 0 10px;
  }
  .link-admin .link-caja {
    background: var(--dn-gris-extra);
    border-radius: 6px;
    padding: 10px 12px;
    margin-bottom: 12px;
  }
  .card > .tenue {
    margin: -6px 0 16px;
  }
  .agregar {
    margin-bottom: 8px;
  }
  .persona-datos {
    min-width: 0;
  }
  .nombre-fila {
    gap: 8px;
  }
  .acciones {
    gap: 6px;
  }
  .excl-form {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 10px 12px;
    align-items: center;
    margin-bottom: 12px;
  }
  .excl-form .select {
    margin-top: 0;
  }
  .excl-texto {
    font-weight: 600;
    font-size: 14px;
    color: var(--dn-gris);
  }
  .excl-form .casilla {
    grid-column: 1 / 3;
  }
  .excl-form .btn {
    grid-column: 3;
  }
  .excl-par {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .vacio {
    margin: 8px 0 0;
  }
  /* Misma especificidad que .card > .tenue y va después: gana su margen. */
  .card > .nota {
    margin: 14px 0 0;
  }
  .estado-sorteo strong {
    font-weight: 700;
  }
  .repeticion {
    display: block;
    margin-top: 4px;
  }
  .mas-opciones {
    display: inline-block;
    margin-top: 14px;
    padding: 0;
    border: 0;
    background: none;
    font: 700 15px var(--font-body);
    color: var(--dn-azul-link);
    cursor: pointer;
  }
  .mas-opciones:hover {
    text-decoration: underline;
  }
  .opciones {
    display: grid;
    gap: 22px;
    margin-top: 18px;
    padding-top: 18px;
    border-top: 1px solid var(--dn-gris-claro);
  }
  .opciones .mas-opciones {
    margin-top: 0;
    justify-self: start;
  }
  .opcion h3 {
    margin: 0 0 4px;
    font: 700 16px/24px var(--font-headings);
  }
  .opcion > .tenue {
    margin: 0 0 12px;
  }
  .pista {
    margin: 12px 0 0;
    font-size: 14px;
  }
  .detalles-form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 12px;
  }
  .con-signo {
    position: relative;
  }
  .con-signo span {
    position: absolute;
    left: 16px;
    top: 8px;
    height: 48px;
    display: flex;
    align-items: center;
    font-weight: 600;
    color: var(--dn-gris);
    pointer-events: none;
  }
  .con-signo .input {
    padding-left: 32px;
  }
  @media (max-width: 520px) {
    .detalles-form {
      grid-template-columns: 1fr;
    }
  }
  .falta {
    margin: 10px 0 0;
    font-size: 14px;
    text-align: center;
  }
  @media (max-width: 560px) {
    .excl-form {
      grid-template-columns: 1fr;
    }
    .excl-form .casilla,
    .excl-form .btn {
      grid-column: 1;
    }
  }
</style>
