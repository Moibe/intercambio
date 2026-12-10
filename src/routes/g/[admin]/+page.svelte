<script lang="ts">
  import { enhance } from '$app/forms';
  import Confirmar from '$lib/Confirmar.svelte';
  import Regalo from '$lib/Regalo.svelte';
  import { colorAvatar, iniciales } from '$lib/avatar';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();

  const nombreDe = (id: number) => data.miembros.find((m) => m.id === id)?.nombre ?? '?';
  const linkDe = (token: string) => `${data.origen}/p/${token}`;
  const linkAdmin = $derived(`${data.origen}/g/${data.grupo.adminToken}`);
  const ultimo = $derived(data.sorteos[0] ?? null);
  const vistoDe = (id: number) => data.vistos.find((v) => v.daId === id)?.visto ?? null;

  // Estado del último sorteo, siempre a la vista (sale de la base, no de la respuesta del
  // botón, así que sigue ahí al recargar).
  const yaVieron = $derived(data.vistos.filter((v) => v.visto).length);
  // Quien no tiene asignación en el sorteo vigente: lo agregaron después, o le tocaba
  // regalarle a alguien que ya se quitó del grupo.
  const sinAsignacion = $derived(
    ultimo ? data.miembros.filter((m) => !data.vistos.some((v) => v.daId === m.id)) : []
  );

  let nombreGuardado = $state(false);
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

  {#if form?.error}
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
  <div class="card">
    <h2>Sorteo</h2>
    {#if ultimo}
      <p class="tenue">
        Vigente: <strong>{ultimo.nombre}</strong>, del {fecha(ultimo.creado)}. Un sorteo nuevo lo
        reemplaza y evita que alguien repita a quien le tocó en este.
      </p>
    {:else}
      <p class="tenue">Cuando estén todos y las exclusiones, sortea. Después manda a cada quien su link.</p>
    {/if}
    <!-- "Guardar" solo guarda el nombre (formaction); "Sortear" sortea con ese nombre.
         reset:false para que el campo muestre lo guardado en vez de vaciarse. -->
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
        }}
    >
      <div class="campo">
        <label for="nombre-sorteo">Nombre del sorteo</label>
        <div class="fila fila-inline">
          <input
            id="nombre-sorteo"
            name="nombre"
            class="input"
            placeholder="Navidad {new Date().getFullYear()}"
            value={data.grupo.proximoSorteo ?? ''}
            required
            autocomplete="off"
          />
          <button class="btn btn-contorno" type="submit" formaction="?/guardarNombre">
            {nombreGuardado ? '¡Guardado!' : 'Guardar'}
          </button>
        </div>
      </div>
      <button class="btn btn-primario btn-bloque btn-seguir" type="submit" disabled={data.miembros.length < 2}>
        {ultimo ? 'Sortear de nuevo' : 'Sortear'}
      </button>
      {#if data.miembros.length < 2}
        <p class="tenue falta">Agrega al menos 2 personas para poder sortear.</p>
      {/if}
    </form>
    <p class="tenue nota">
      Tú también participas, así que aquí no se muestra a quién le toca a cada quien. Ábrelo desde tu
      propio link personal, como todos.
    </p>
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
