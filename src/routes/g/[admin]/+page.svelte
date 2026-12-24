<script lang="ts">
  import { enhance } from '$app/forms';
  import { invalidateAll } from '$app/navigation';
  import { onMount, tick, untrack } from 'svelte';
  import { prefersReducedMotion } from 'svelte/motion';
  import { fly } from 'svelte/transition';
  import Calendario from '$lib/Calendario.svelte';
  import Confirmar from '$lib/Confirmar.svelte';
  import Regalo from '$lib/Regalo.svelte';
  import { colorAvatar, iniciales } from '$lib/avatar';
  import { formatearFecha, formatearPresupuesto } from '$lib/detalles';
  import { MONEDAS } from '$lib/i18n/idiomas';
  import { MAX_NOMBRE_GRUPO, MAX_NOMBRE_PERSONA, MAX_NOMBRE_SORTEO } from '$lib/limites';
  import Rico from '$lib/Rico.svelte';
  import Seo from '$lib/Seo.svelte';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();
  const t = $derived(data.t);
  const tp = $derived(t.panel);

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

  // Los cuadros aparecen conforme hay con qué llenarlos: el de exclusiones y el de sorteo, hasta
  // que hay al menos dos participantes (con menos no hay a quién excluir ni qué sortear). El de
  // sorteo se queda además siempre que ya exista uno, aunque después se quite gente: ahí están su
  // estado y la forma de volver a sortear.
  const hayDos = $derived(data.miembros.length >= 2);
  const verSorteo = $derived(hayDos || !!ultimo);
  // El nombre del sorteo va arriba, bajo el título del grupo: el que se guardó para el siguiente
  // o, si no hay, el del sorteo vigente.
  const nombreSorteo = $derived(data.grupo.proximoSorteo || ultimo?.nombre || '');
  // Antes del primer sorteo el nombre se escribe ahí mismo: el campo está a la vista mientras no
  // haya nombre; al guardarlo se cierra y queda el nombre con un lápiz para cambiarlo. El botón de
  // sortear sigue abajo, en su cuadro, y manda este mismo formulario (form="nombrar-sorteo"): si
  // hay algo escrito sin guardar, vale lo escrito.
  let cambiandoSorteo = $state(false);
  let borradorSorteo = $state('');
  let errorSorteo = $state(untrack(() => form?.errorSorteo ?? ''));
  let campoSorteo = $state<HTMLInputElement>();
  let lapizSorteo = $state<HTMLButtonElement>();
  // Con algo escrito no se cierra solo, aunque el nombre llegue guardado desde otro aparato.
  const escribiendoSorteo = $derived(
    !ultimo && (cambiandoSorteo || !data.grupo.proximoSorteo || !!borradorSorteo)
  );
  async function cambiarSorteo() {
    borradorSorteo = data.grupo.proximoSorteo ?? '';
    errorSorteo = '';
    cambiandoSorteo = true;
    await tick();
    campoSorteo?.focus();
  }
  async function cerrarSorteo() {
    borradorSorteo = '';
    errorSorteo = '';
    cambiandoSorteo = false;
    await tick();
    lapizSorteo?.focus();
  }
  // «Sortear» se apaga mientras sortea, para que un doble clic no haga dos sorteos.
  let sorteando = $state(false);
  const esSortear = (accion: URL) => accion.search === '?/sortear';
  // Entrada suave de un cuadro que aparece con la página ya abierta (al cargarla no se anima), para
  // que se note que hay un paso nuevo. Sin movimiento si el aparato pide reducirlo.
  const entrada = (retraso = 0) =>
    prefersReducedMotion.current ? { duration: 0 } : { y: 14, duration: 320, delay: retraso };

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

  // Cambiar el nombre del grupo: el lápiz junto al título abre el campo. El campo lleva su propio
  // estado (no value={data…}) para que el refresco automático no pise lo que se está escribiendo.
  let editandoNombre = $state(false);
  let nombreNuevo = $state('');
  let errorNombre = $state('');
  let campoNombre = $state<HTMLInputElement>();
  let botonNombre = $state<HTMLButtonElement>();
  async function editarNombre() {
    nombreNuevo = data.grupo.nombre;
    errorNombre = '';
    editandoNombre = true;
    await tick();
    campoNombre?.focus();
  }
  // Al cerrar, el foco vuelve al lápiz (si no, se pierde con el campo que desaparece).
  async function cerrarNombre() {
    editandoNombre = false;
    await tick();
    botonNombre?.focus();
  }

  // Lo mismo para el nombre de cada participante: un lápiz por renglón y un solo campo abierto a la
  // vez. Su link personal no cambia, así que corregir un nombre no obliga a quitar y volver a agregar.
  let editandoPersona = $state<number | null>(null);
  let nombrePersona = $state('');
  let errorPersona = $state('');
  let campoPersona = $state<HTMLInputElement>();
  // Al agregar a alguien, SvelteKit manda el foco al inicio de la página: se regresa al campo
  // para escribir el siguiente nombre sin tener que volver a dar clic.
  let campoAgregar = $state<HTMLInputElement>();
  // «Agregar» se apaga mientras se manda, para que un doble clic o dos Enter no agreguen dos veces
  // a la misma persona.
  let agregando = $state(false);
  const lapices: Record<number, HTMLButtonElement | null> = {};
  async function editarPersona(id: number, nombre: string) {
    nombrePersona = nombre;
    errorPersona = '';
    editandoPersona = id;
    await tick();
    campoPersona?.focus();
  }
  // Si mientras se guardaba ya se abrió el campo de otra persona, no hay nada que cerrar aquí.
  async function cerrarPersona(id: number) {
    if (editandoPersona !== id) return;
    editandoPersona = null;
    await tick();
    lapices[id]?.focus();
  }

  let nombreGuardado = $state(false);
  let detallesGuardados = $state(false);
  // Con bind (no value={data…}) para que el refresco automático no pise lo que se está eligiendo.
  let moneda = $state(untrack(() => data.grupo.moneda));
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
  let modalConfirmar = $state('');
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
      tp.quitarTitulo(nombre),
      ultimo ? tp.quitarConSorteo : tp.quitarSinSorteo,
      tp.quitarSi,
      () => {
        idPendiente = id;
        queueMicrotask(() => formQuitar.requestSubmit());
      }
    );
  }
  function regenerarLink(id: number, nombre: string) {
    pedirConfirmacion(
      tp.regenerarTitulo(nombre),
      tp.regenerarQue,
      tp.regenerarSi,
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
      tp.rehacerTitulo(ultimo.nombre),
      [
        tp.rehacerQue,
        yaVieron > 0 ? tp.rehacerVieron(yaVieron) : '',
        anterior ? tp.rehacerEvita(anterior.nombre) : ''
      ]
        .filter(Boolean)
        .join(' '),
      tp.rehacerSi,
      () => queueMicrotask(() => formRehacer.requestSubmit())
    );
  }
  function borrarSorteo(id: number, nombre: string) {
    pedirConfirmacion(
      tp.borrarTitulo(nombre),
      tp.borrarQue,
      tp.borrarSi,
      () => {
        idPendiente = id;
        queueMicrotask(() => formBorrarSorteo.requestSubmit());
      }
    );
  }

  const fecha = (d: Date) =>
    new Date(d).toLocaleDateString(t.locale, { day: 'numeric', month: 'short', year: 'numeric' });
</script>

<Seo titulo={tp.tituloPestana(data.grupo.nombre)} descripcion={t.seo.panelDescripcion} />

<div class="pagina">
  {#snippet iconoLapiz(lado: number)}
    <svg viewBox="0 0 24 24" width={lado} height={lado} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 20h4L19 9l-4-4L4 16z" />
      <path d="M13 7l4 4" />
    </svg>
  {/snippet}

  <div class="encabezado" class:editando={editandoNombre}>
    <Regalo size={64} />
    <div class="titulo">
      <span class="etiqueta">{tp.etiqueta}</span>
      {#if editandoNombre}
        <form
          method="POST"
          action="?/renombrar"
          class="renombrar"
          use:enhance={() =>
            async ({ result, update }) => {
              await update({ reset: false });
              if (result.type === 'success') cerrarNombre();
              else if (result.type === 'failure') errorNombre = String(result.data?.errorNombre ?? '');
            }}
        >
          <input
            name="nombre"
            class="input"
            bind:value={nombreNuevo}
            bind:this={campoNombre}
            maxlength={MAX_NOMBRE_GRUPO}
            required
            autocomplete="off"
            aria-label={t.inicio.nombreGrupo}
            onkeydown={(e) => e.key === 'Escape' && cerrarNombre()}
          />
          {#if errorNombre}
            <div class="aviso aviso-error">{errorNombre}</div>
          {/if}
          <div class="fila">
            <button class="btn btn-chico" type="submit">{t.comun.guardar}</button>
            <button class="btn btn-chico btn-contorno" type="button" onclick={cerrarNombre}>{t.comun.cancelar}</button>
          </div>
        </form>
      {:else}
        <div class="nombre-grupo">
          <h1>{data.grupo.nombre}</h1>
          <button
            class="lapiz"
            type="button"
            bind:this={botonNombre}
            onclick={editarNombre}
            aria-label={tp.cambiarNombre}
            title={tp.cambiarNombre}
          >
            {@render iconoLapiz(18)}
          </button>
        </div>
        {#if nombreSorteo && !escribiendoSorteo}
          <p class="nombre-sorteo">
            <span>{nombreSorteo}</span>
            {#if !ultimo}
              <button
                class="lapiz lapiz-persona"
                type="button"
                bind:this={lapizSorteo}
                onclick={cambiarSorteo}
                aria-label={tp.cambiarNombreSorteo}
                title={tp.cambiarNombreSorteo}
              >
                {@render iconoLapiz(15)}
              </button>
            {/if}
          </p>
        {/if}
      {/if}
    </div>
  </div>

  <!-- Nombre del sorteo, antes del primero. Lo mandan dos botones: Guardar, aquí, y Sortear, hasta
       abajo. Con el nombre ya guardado y sin cambiarlo, el formulario queda escondido y lo lleva en
       un campo oculto, para que Sortear lo siga mandando. -->
  {#if !ultimo}
    <form
      id="nombrar-sorteo"
      class="nombrar-sorteo"
      method="POST"
      action="?/guardarNombre"
      hidden={!escribiendoSorteo}
      use:enhance={({ action }) => {
        const sortea = esSortear(action);
        if (sortea) sorteando = true;
        return async ({ result, update }) => {
          await update({ reset: false });
          if (sortea) sorteando = false;
          if (result.type === 'success') {
            if (result.data?.sorteado) masOpciones = null;
            cerrarSorteo();
          } else if (result.type === 'failure') errorSorteo = String(result.data?.errorSorteo ?? '');
        };
      }}
    >
      {#if escribiendoSorteo}
        <div class="campo">
          <label for="nombre-sorteo">{tp.nombreSorteo}</label>
          <div class="fila" class:fila-inline={!cambiandoSorteo}>
            <input
              id="nombre-sorteo"
              name="nombre"
              class="input"
              placeholder={tp.ejemploSorteo(new Date().getFullYear())}
              bind:value={borradorSorteo}
              bind:this={campoSorteo}
              maxlength={MAX_NOMBRE_SORTEO}
              required
              autocomplete="off"
              oninput={() => (errorSorteo = '')}
              onkeydown={(e) => e.key === 'Escape' && cambiandoSorteo && cerrarSorteo()}
            />
            {#if cambiandoSorteo}
              <button class="btn btn-chico" type="submit">{t.comun.guardar}</button>
              <button class="btn btn-chico btn-contorno" type="button" onclick={cerrarSorteo}>{t.comun.cancelar}</button>
            {:else}
              <button class="btn btn-contorno" type="submit">{t.comun.guardar}</button>
            {/if}
          </div>
          {#if errorSorteo}
            <div class="aviso aviso-error">{errorSorteo}</div>
          {/if}
        </div>
      {:else}
        <input type="hidden" name="nombre" value={data.grupo.proximoSorteo} />
      {/if}
    </form>
  {/if}

  <!-- El dominio puede partirse donde sea; las tres palabras van juntas y en negritas,
       que es lo que hay que recordar. -->
  {#snippet link(ruta: 'g' | 'p', token: string)}
    <span class="link-caja">{data.origen}/{ruta}/<wbr /><span class="link-palabras">{token}</span></span>
  {/snippet}

  <div class="card link-admin">
    <h2>{tp.tuLink}</h2>
    <p class="tenue">{tp.guardalo}</p>
    {@render link('g', data.grupo.adminToken)}
    <button class="btn btn-contorno btn-bloque copiar-admin" type="button" onclick={() => copiar(linkAdmin, 'admin')}>
      {copiado === 'admin' ? t.comun.copiado : tp.copiarAdmin}
    </button>
  </div>

  <!-- Los avisos del sorteo salen en su cuadro; si ese cuadro no está a la vista, salen aquí. -->
  {#if form?.error && !(form?.enSorteo && verSorteo) && !form?.enParticipantes}
    <div class="aviso aviso-error">{form.error}</div>
  {/if}
  {#if ultimo}
    {#if sinAsignacion.length > 0}
      <div class="aviso aviso-error estado-sorteo">
        <strong>{tp.incompleto(ultimo.nombre)}</strong>
        {tp.sinAQuien(sinAsignacion.map((m) => m.nombre).join(', '), sinAsignacion.length)}
      </div>
    {:else}
      <div class="aviso aviso-ok estado-sorteo">
        <strong>{tp.sorteoHecho(ultimo.nombre, fecha(ultimo.creado), !!form?.sorteado)}</strong>
        {#if yaVieron === data.vistos.length}
          {tp.todosVieron}
        {:else}
          {tp.algunosVieron(yaVieron, data.vistos.length)}
        {/if}
        {#if !ultimo.sinRepetir}
          <span class="repeticion">
            {tp.conRepeticion}
          </span>
        {/if}
      </div>
    {/if}
  {/if}

  <!-- Fecha y presupuesto: los ven todos en su link -->
  <div class="card">
    <h2>{tp.detalles}</h2>
    {#if data.grupo.fecha || data.grupo.presupuesto}
      <p class="tenue">
        {tp.asiLoVen}
        {#if data.grupo.fecha}<strong>{formatearFecha(data.grupo.fecha, t)}</strong>{/if}{#if data.grupo.fecha && data.grupo.presupuesto}{' · '}{/if}{#if data.grupo.presupuesto}<strong>{formatearPresupuesto(data.grupo.presupuesto, data.grupo.moneda, t)}</strong> {t.comun.porRegalo}{/if}.
      </p>
    {:else}
      <p class="tenue">{tp.opcionales}</p>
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
          <label for="fecha">{t.comun.fechaIntercambio}</label>
          <Calendario id="fecha" name="fecha" valor={data.grupo.fecha} />
        </div>
        <div class="campo">
          <label for="presupuesto">{tp.presupuesto}</label>
          <div class="con-signo">
            <select name="moneda" class="select moneda" aria-label={tp.moneda} bind:value={moneda}>
              {#each MONEDAS as m (m)}<option value={m}>{m}</option>{/each}
            </select>
            <input
              id="presupuesto"
              name="presupuesto"
              class="input"
              inputmode="numeric"
              placeholder={tp.ejemploPresupuesto}
              maxlength="12"
              autocomplete="off"
              defaultValue={data.grupo.presupuesto ?? ''}
            />
          </div>
        </div>
      </div>
      <button class="btn btn-contorno btn-bloque" type="submit">
        {detallesGuardados ? t.comun.guardado : t.comun.guardar}
      </button>
    </form>
  </div>

  <!-- Participantes -->
  <div class="card">
    <h2>{tp.participantes} <span class="chip chip-marca">{data.miembros.length}</span></h2>
    <p class="tenue">{tp.paraQueLinks}</p>
    {#if form?.error && form?.enParticipantes}
      <div class="aviso aviso-error">{form.error}</div>
    {/if}
    <form
      method="POST"
      action="?/agregar"
      class="fila fila-inline agregar"
      use:enhance={() => {
        agregando = true;
        return async ({ result, update }) => {
          await update();
          agregando = false;
          if (result.type === 'success' || result.type === 'failure') campoAgregar?.focus();
        };
      }}
    >
      <input name="nombre" class="input" placeholder={tp.nombreParticipante} maxlength={MAX_NOMBRE_PERSONA} required autocomplete="off" aria-label={tp.nombre} bind:this={campoAgregar} />
      <button class="btn" type="submit" disabled={agregando}>{t.comun.agregar}</button>
    </form>

    {#if data.miembros.length === 0}
      <p class="tenue">{tp.nadie}</p>
    {:else}
      <ul class="lista">
        {#each data.miembros as m (m.id)}
          <li class:editando={editandoPersona === m.id}>
            <div class="persona">
              <span class="avatar" style="background:{colorAvatar(m.nombre)}">{iniciales(m.nombre)}</span>
              <div class="persona-datos">
                {#if editandoPersona === m.id}
                  <form
                    method="POST"
                    action="?/renombrarMiembro"
                    class="renombrar"
                    use:enhance={() => {
                      const id = m.id;
                      return async ({ result, update }) => {
                        await update({ reset: false });
                        if (result.type === 'success') cerrarPersona(id);
                        else if (result.type === 'failure') errorPersona = String(result.data?.errorPersona ?? '');
                      };
                    }}
                  >
                    <input type="hidden" name="id" value={m.id} />
                    <input
                      name="nombre"
                      class="input"
                      bind:value={nombrePersona}
                      bind:this={campoPersona}
                      maxlength={MAX_NOMBRE_PERSONA}
                      required
                      autocomplete="off"
                      aria-label={tp.nombre}
                      onkeydown={(e) => e.key === 'Escape' && cerrarPersona(m.id)}
                    />
                    {#if errorPersona}
                      <div class="aviso aviso-error">{errorPersona}</div>
                    {/if}
                    <div class="fila">
                      <button class="btn btn-chico" type="submit">{t.comun.guardar}</button>
                      <button class="btn btn-chico btn-contorno" type="button" onclick={() => cerrarPersona(m.id)}>{t.comun.cancelar}</button>
                    </div>
                  </form>
                {:else}
                  <div class="fila nombre-fila">
                    <strong>{m.nombre}</strong>
                    <button
                      class="lapiz lapiz-persona"
                      type="button"
                      bind:this={lapices[m.id]}
                      onclick={() => editarPersona(m.id, m.nombre)}
                      aria-label={tp.cambiarNombreDe(m.nombre)}
                      title={tp.cambiarNombreDe(m.nombre)}
                    >
                      {@render iconoLapiz(16)}
                    </button>
                    {#if ultimo}
                      {#if vistoDe(m.id)}
                        <span class="chip chip-ok">{tp.yaVio}</span>
                      {:else}
                        <span class="chip">{tp.noAbre}</span>
                      {/if}
                    {/if}
                    {#if deseosDe(m.id) > 0}
                      <span class="chip chip-aviso">{tp.deseos(deseosDe(m.id))}</span>
                    {/if}
                  </div>
                {/if}
                {@render link('p', m.token)}
              </div>
            </div>
            <div class="fila acciones">
              <button class="btn btn-chico btn-contorno" type="button" onclick={() => copiar(linkDe(m.token), m.token)}>
                {copiado === m.token ? t.comun.copiado : tp.copiarLink}
              </button>
              <button class="btn btn-chico btn-contorno" type="button" onclick={() => regenerarLink(m.id, m.nombre)}>
                {tp.nuevoLink}
              </button>
              <button class="btn-quitar" type="button" onclick={() => quitarMiembro(m.id, m.nombre)}>
                {t.comun.quitar}
              </button>
            </div>
          </li>
        {/each}
      </ul>
    {/if}
    <!-- Lo que sigue todavía no se ve: se avisa aquí para que no parezca que el panel acaba. -->
    {#if !verSorteo}
      <p class="tenue luego">{tp.luegoSorteo}</p>
    {/if}
  </div>

  <!-- Exclusiones -->
  {#if hayDos}
    <div class="card" in:fly={entrada()}>
      <h2>{tp.exclusiones}</h2>
      <p class="tenue">{tp.exclusionesQue}</p>
      <form method="POST" action="?/excluir" use:enhance class="excl-form">
        <select name="a" class="select" required aria-label={tp.quien}>
          <option value="">{tp.quienOpcion}</option>
          {#each data.miembros as m (m.id)}<option value={m.id}>{m.nombre}</option>{/each}
        </select>
        <span class="excl-texto">{tp.noRegala}</span>
        <select name="b" class="select" required aria-label={tp.aQuien}>
          <option value="">{tp.aQuienOpcion}</option>
          {#each data.miembros as m (m.id)}<option value={m.id}>{m.nombre}</option>{/each}
        </select>
        <label class="casilla"><input type="checkbox" name="mutua" checked /> {tp.ambos}</label>
        <button class="btn" type="submit">{tp.agregarExclusion}</button>
      </form>
      {#if ultimo}
        <p class="tenue pista">
          {tp.yaSorteaste}
        </p>
      {/if}

      {#if data.exclusiones.length === 0}
        <p class="tenue vacio">{tp.sinExclusiones}</p>
      {:else}
        <ul class="lista">
          {#each data.exclusiones as e (e.id)}
            <li>
              <div class="excl-par">
                <span class="avatar avatar-chico" style="background:{colorAvatar(nombreDe(e.miembroId))}">{iniciales(nombreDe(e.miembroId))}</span>
                <strong>{nombreDe(e.miembroId)}</strong>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-label={tp.noRegala}>
                  <circle cx="12" cy="12" r="9" fill="none" stroke="#e7131a" stroke-width="2.4" />
                  <path d="M6 18L18 6" stroke="#e7131a" stroke-width="2.4" stroke-linecap="round" />
                </svg>
                <span class="avatar avatar-chico" style="background:{colorAvatar(nombreDe(e.excluidoId))}">{iniciales(nombreDe(e.excluidoId))}</span>
                <strong>{nombreDe(e.excluidoId)}</strong>
              </div>
              <form method="POST" action="?/quitarExclusion" use:enhance>
                <input type="hidden" name="id" value={e.id} />
                <button class="btn-quitar" type="submit">{t.comun.quitar}</button>
              </form>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  {/if}

  <!-- Sorteo -->
  {#if verSorteo}
    <div class="card" id="sorteo" in:fly={entrada(110)}>
      <h2>{tp.sorteo}</h2>
      {#if form?.error && form?.enSorteo}
        <div class="aviso aviso-error">{form.error}</div>
      {/if}
      {#if !ultimo}
        <p class="tenue">{tp.cuandoEsten}</p>
        <!-- Manda el formulario del nombre, que está arriba. Si el nombre falta, el navegador lleva
             a ese campo en vez de sortear. -->
        <button class="btn btn-primario btn-bloque btn-seguir" type="submit" form="nombrar-sorteo" formaction="?/sortear" disabled={sorteando}>
          {tp.sortear}
        </button>
        {#if escribiendoSorteo && !borradorSorteo.trim()}
          <p class="tenue falta">{tp.faltaNombreArriba}</p>
        {/if}
      {:else}
        <p class="tenue"><Rico texto={tp.vigenteDel(ultimo.nombre, fecha(ultimo.creado))} /></p>
        {#if sinAsignacion.length > 0}
          <button class="btn btn-primario btn-bloque btn-seguir" type="button" onclick={rehacerSorteo}>
            {tp.volverASortearEste(ultimo.nombre)}
          </button>
        {/if}
      {/if}
      <p class="tenue nota">
        {tp.tuParticipas}
      </p>

      <!-- Ya sorteado: lo de volver a sortear queda guardado detrás de un enlace -->
      {#if ultimo}
        {#if !opcionesAbiertas}
          <button class="mas-opciones" type="button" onclick={() => (masOpciones = true)}>
            {sinAsignacion.length > 0 ? tp.empezarOtro : tp.volverOEmpezar}
          </button>
        {:else}
          <div class="opciones">
            {#if sinAsignacion.length === 0}
              <div class="opcion">
                <h3>{tp.volverASortearEste(ultimo.nombre)}</h3>
                <p class="tenue">
                  {tp.volverQue}
                </p>
                <button class="btn btn-contorno btn-bloque" type="button" onclick={rehacerSorteo}>
                  {tp.volverASortear}
                </button>
              </div>
            {/if}
            <div class="opcion">
              <h3>{tp.empezarOtro}</h3>
              <p class="tenue">
                {tp.empezarQue(ultimo.nombre)}
              </p>
              <!-- "Guardar" solo guarda el nombre (formaction). reset:false para que el campo muestre
                   lo guardado en vez de vaciarse. -->
              <form
                method="POST"
                action="?/sortear"
                use:enhance={({ action }) => {
                  const sortea = esSortear(action);
                  if (sortea) sorteando = true;
                  return async ({ result, update }) => {
                    await update({ reset: false });
                    if (sortea) sorteando = false;
                    errorSorteo = result.type === 'failure' ? String(result.data?.errorSorteo ?? '') : '';
                    if (result.type === 'success' && result.data?.nombreGuardado) {
                      nombreGuardado = true;
                      setTimeout(() => (nombreGuardado = false), 1800);
                    }
                    if (result.type === 'success' && result.data?.sorteado) masOpciones = null;
                  };
                }}
              >
                <div class="campo">
                  <label for="nombre-sorteo">{tp.nombreSorteo}</label>
                  <div class="fila fila-inline">
                    <input
                      id="nombre-sorteo"
                      name="nombre"
                      class="input"
                      placeholder={tp.ejemploSorteo(new Date(ultimo.creado).getFullYear() + 1)}
                      defaultValue={data.grupo.proximoSorteo ?? ''}
                      maxlength={MAX_NOMBRE_SORTEO}
                      required
                      autocomplete="off"
                      oninput={() => (errorSorteo = '')}
                    />
                    <button class="btn btn-contorno" type="submit" formaction="?/guardarNombre">
                      {nombreGuardado ? t.comun.guardado : t.comun.guardar}
                    </button>
                  </div>
                  {#if errorSorteo}
                    <div class="aviso aviso-error">{errorSorteo}</div>
                  {/if}
                </div>
                <button class="btn btn-primario btn-bloque btn-seguir" type="submit" disabled={!hayDos || sorteando}>
                  {tp.sortear}
                </button>
                {#if !hayDos}
                  <p class="tenue falta">{tp.faltanPersonas}</p>
                {/if}
              </form>
            </div>
            <button class="mas-opciones" type="button" onclick={() => (masOpciones = false)}>{tp.ocultar}</button>
          </div>
        {/if}
      {/if}
    </div>
  {/if}

  <!-- Historial -->
  {#if data.sorteos.length > 0}
    <div class="card">
      <h2>{tp.historial}</h2>
      <ul class="lista">
        {#each data.sorteos as s, i (s.id)}
          <li>
            <div class="fila">
              <strong>{s.nombre}</strong>
              <span class="tenue">{fecha(s.creado)}</span>
              {#if i === 0}<span class="chip chip-marca">{tp.vigente}</span>{/if}
              {#if !s.sinRepetir}<span class="chip chip-aviso">{tp.repeticiones}</span>{/if}
            </div>
            <button class="btn-quitar" type="button" onclick={() => borrarSorteo(s.id, s.nombre)}>
              {tp.borrar}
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
  /* El nombre del sorteo, bajo el del grupo. */
  .nombre-sorteo {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin: 4px 0 0;
    font: 700 16px/24px var(--font-body);
    color: var(--morado);
  }
  .nombre-sorteo span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  /* Su campo, entre el título y el primer cuadro, alineado con el texto del título (el regalo mide
     64px y lo separan 14). Al cambiar un nombre ya guardado, los botones bajan a otro renglón, como
     en el nombre del grupo. */
  .nombrar-sorteo {
    margin: -8px 0 24px 78px;
  }
  .nombrar-sorteo .campo {
    margin-bottom: 0;
  }
  .nombrar-sorteo .fila:not(.fila-inline) .input {
    flex: 1 1 100%;
    margin-top: 0;
  }
  .campo .fila {
    margin-top: 8px;
  }
  .campo .aviso {
    margin: 8px 0 0;
  }
  .encabezado {
    display: flex;
    gap: 14px;
    align-items: center;
    margin-bottom: 24px;
  }
  /* Mientras se edita el nombre, el regalo se queda arriba, a la altura de la etiqueta y el campo:
     centrado contra un bloque que ahora también trae los botones, brincaría hacia abajo. */
  .encabezado.editando {
    align-items: flex-start;
  }
  .titulo {
    flex: 1;
    min-width: 0;
  }
  .nombre-grupo {
    display: flex;
    align-items: flex-start;
    gap: 4px;
  }
  .encabezado h1 {
    margin: 0;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  /* Lápiz discreto junto al nombre. Mide 36px para que sea fácil tocarlo; el margen negativo lo
     centra en el primer renglón del título (32px). */
  .lapiz {
    flex: none;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    margin: -2px 0;
    padding: 0;
    border: 0;
    border-radius: 10px;
    background: none;
    color: var(--morado);
    cursor: pointer;
  }
  .lapiz:hover {
    background: var(--morado-claro);
  }
  .lapiz:focus-visible {
    outline: 3px solid rgba(var(--morado-rgb), 0.45);
    outline-offset: 2px;
  }
  .renombrar .input {
    margin-top: 0;
  }
  .renombrar .aviso {
    margin: 8px 0 0;
  }
  .renombrar .fila {
    margin-top: 8px;
  }
  .link-admin .tenue {
    margin: -6px 0 10px;
  }
  /* El link del organizador va en una caja punteada, como un cupón que hay que guardar. */
  .link-admin .link-caja {
    background: var(--fondo-suave);
    border: 2px dashed var(--linea-fuerte);
    border-radius: 12px;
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
  .nombre-fila strong {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  /* El lápiz de cada participante: más chico que el del título y con márgenes negativos, para que
     el renglón del nombre conserve su alto y el lápiz quede cerca del nombre. El contorno del foco
     va más pegado al botón para no encimarse con el nombre ni con las etiquetas. */
  .lapiz-persona {
    width: 32px;
    height: 32px;
    margin: -4px;
  }
  .lapiz-persona:focus-visible {
    outline-offset: -1px;
  }
  /* Mientras se corrige un nombre, la persona ocupa todo el ancho del renglón, para que el campo
     tenga espacio, y el avatar se queda a la altura del campo. */
  .lista > li.editando .persona {
    flex: 1 1 100%;
    align-items: flex-start;
  }
  .lista > li.editando .persona-datos {
    flex: 1;
  }
  .lista > li.editando .avatar {
    margin-top: 4px;
  }
  .persona-datos .renombrar {
    margin-bottom: 6px;
  }
  .acciones {
    gap: 8px 6px;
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
    color: var(--tinta-suave);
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
  /* Misma especificidad que .card > .tenue y van después: gana su margen. */
  .card > .nota {
    margin: 14px 0 0;
  }
  .card > .falta {
    margin: 12px 0 0;
  }
  /* Aviso de lo que sigue, al pie del cuadro de participantes: una raya lo separa de la lista. */
  .card > .luego {
    margin: 16px 0 0;
    padding-top: 14px;
    border-top: 2px solid var(--linea);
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
    color: var(--morado);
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
    border-top: 2px solid var(--linea);
  }
  .opciones .mas-opciones {
    margin-top: 0;
    justify-self: start;
  }
  .opcion h3 {
    margin: 0 0 4px;
    font: 650 17px/24px var(--font-headings);
    font-variation-settings: var(--titulos-ajuste);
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
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: 0 12px;
  }
  .con-signo {
    display: flex;
  }
  .con-signo .moneda {
    flex: none;
    width: auto;
    padding: 0 34px 0 14px;
    background-position: right 10px center;
    background-size: 16px;
    border-right: 0;
    border-radius: 12px 0 0 12px;
    font-weight: 600;
  }
  .con-signo .input {
    flex: 1;
    min-width: 0;
    border-radius: 0 12px 12px 0;
  }
  /* Con el foco, la moneda cierra su borde derecho encimándolo al del campo, sin mover nada. */
  .con-signo .moneda:focus {
    position: relative;
    z-index: 1;
    margin-right: -2px;
    border-right: 2px solid var(--morado);
  }
  @media (max-width: 520px) {
    .detalles-form {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .falta {
    margin: 10px 0 0;
    font-size: 14px;
    text-align: center;
  }
  @media (max-width: 560px) {
    .nombrar-sorteo {
      margin-left: 0;
    }
    .excl-form {
      grid-template-columns: 1fr;
    }
    .excl-form .casilla,
    .excl-form .btn {
      grid-column: 1;
    }
  }
</style>
