<script lang="ts">
  import { enhance } from '$app/forms';
  import Confirmar from '$lib/Confirmar.svelte';
  import Regalo from '$lib/Regalo.svelte';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();

  type Filtro = 'todos' | 'abandonado' | 'sin-sortear' | 'en-curso' | 'completo';
  const FILTROS: { valor: Filtro; texto: string }[] = [
    { valor: 'todos', texto: 'Todos' },
    { valor: 'en-curso', texto: 'En curso' },
    { valor: 'completo', texto: 'Completos' },
    { valor: 'sin-sortear', texto: 'Sin sortear' },
    { valor: 'abandonado', texto: 'Abandonados' }
  ];
  const ESTADO = {
    abandonado: { texto: 'abandonado', clase: 'chip-peligro' },
    'sin-sortear': { texto: 'sin sortear', clase: '' },
    'en-curso': { texto: 'en curso', clase: 'chip-marca' },
    completo: { texto: 'todos vieron', clase: 'chip-ok' }
  } as const;

  let filtro = $state<Filtro>('todos');
  let busqueda = $state('');

  const lista = $derived(data.autenticado ? data.grupos : []);
  const cuantos = (f: Filtro) => (f === 'todos' ? lista.length : lista.filter((g) => g.estado === f).length);
  const visibles = $derived(
    lista.filter(
      (g) =>
        (filtro === 'todos' || g.estado === filtro) &&
        g.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
    )
  );
  const abandonados = $derived(cuantos('abandonado'));

  const fecha = (d: Date) =>
    new Date(d).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });
  const hora = (d: Date) => new Date(d).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  // La pausa por el tope del día puede terminar hasta el día siguiente.
  const hastaCuando = (d: Date) =>
    new Date(d).toDateString() === new Date().toDateString() ? `las ${hora(d)}` : `mañana a las ${hora(d)}`;
  function hace(d: Date) {
    const min = Math.round((Date.now() - new Date(d).getTime()) / 60_000);
    if (min < 2) return 'ahora';
    if (min < 60) return `hace ${min} min`;
    const h = Math.round(min / 60);
    if (h < 24) return `hace ${h} h`;
    const dias = Math.round(h / 24);
    return dias === 1 ? 'ayer' : `hace ${dias} días`;
  }
  const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

  // Confirmaciones con el modal de la app (nunca confirm() nativo)
  let modalAbierto = $state(false);
  let modalTitulo = $state('');
  let modalTexto = $state('');
  let modalConfirmar = $state('');
  let modalAccion = $state<() => void>(() => {});
  let idPendiente = $state(0);
  // $state porque los forms viven dentro del {#if} de la sesión
  let formBorrar = $state<HTMLFormElement>();
  let formAbandonados = $state<HTMLFormElement>();

  function borrarGrupo(g: { id: number; nombre: string; sorteos: number; participantes: number }) {
    modalTitulo = `¿Borrar "${g.nombre}"?`;
    modalTexto =
      (g.sorteos
        ? `Tiene ${plural(g.sorteos, 'sorteo', 'sorteos')}: se pierde el historial y los links de sus ${g.participantes} participantes dejan de funcionar. `
        : `Los links de sus ${g.participantes} participantes dejan de funcionar. `) + 'No se puede deshacer.';
    modalConfirmar = 'Sí, borrar el grupo';
    modalAccion = () => {
      idPendiente = g.id;
      queueMicrotask(() => formBorrar?.requestSubmit());
    };
    modalAbierto = true;
  }
  function borrarAbandonados() {
    modalTitulo = `¿Borrar ${plural(abandonados, 'grupo abandonado', 'grupos abandonados')}?`;
    modalTexto = `Son grupos que nunca sortearon y llevan más de ${data.autenticado ? data.diasAbandono : 30} días sin que nadie abra su link. No se puede deshacer.`;
    modalConfirmar = 'Sí, borrarlos';
    modalAccion = () => queueMicrotask(() => formAbandonados?.requestSubmit());
    modalAbierto = true;
  }
</script>

<svelte:head>
  <title>Superadmin · Intercambio</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if !data.autenticado}
  <div class="pagina">
    <div class="card entrar">
      <Regalo size={72} />
      <span class="etiqueta">Superadmin</span>
      <h1>Entrar</h1>
      {#if form?.error}
        <div class="aviso aviso-error">{form.error}</div>
      {/if}
      <form method="POST" action="?/entrar" use:enhance>
        <div class="campo">
          <label for="password">Contraseña</label>
          <input id="password" name="password" type="password" class="input" required autocomplete="current-password" />
        </div>
        <button class="btn btn-primario btn-bloque btn-seguir" type="submit">Entrar</button>
      </form>
    </div>
  </div>
{:else}
  <div class="pagina-ancha">
    <div class="encabezado">
      <Regalo size={64} />
      <div class="titulo">
        <span class="etiqueta">Superadmin</span>
        <h1>Todos los intercambios</h1>
      </div>
      <form method="POST" action="?/salir" use:enhance>
        <button class="btn btn-chico btn-contorno" type="submit">Salir</button>
      </form>
    </div>

    {#if form && 'borrados' in form && form.borrados !== undefined}
      <div class="aviso aviso-ok">
        {form.borrados === 0 ? 'No había grupos abandonados.' : `Listo: ${plural(form.borrados, 'grupo borrado', 'grupos borrados')}.`}
      </div>
    {/if}

    <div class="totales">
      <div class="total"><strong>{data.totales.grupos}</strong><span>grupos</span></div>
      <div class="total"><strong>{data.totales.participantes}</strong><span>participantes</span></div>
      <div class="total"><strong>{data.totales.sorteos}</strong><span>sorteos hechos</span></div>
      <div class="total"><strong>{data.totales.vistos}</strong><span>resultados vistos</span></div>
      <div class="total"><strong>{data.totales.porVer}</strong><span>por ver</span></div>
      <div class="total"><strong>{data.totales.nuevosSemana}</strong><span>nuevos esta semana</span></div>
      <div class="total"><strong>{data.totales.deseos}</strong><span>deseos anotados</span></div>
      <div class="total">
        <strong>{data.totales.preguntas}</strong><span>preguntas · {plural(data.totales.respondidas, 'respondida', 'respondidas')}</span>
      </div>
    </div>

    <div class="card">
      <h2>Grupos</h2>
      <p class="tenue">
        Por privacidad aquí no se ve quién le regala a quién. "Abandonado" = nunca sorteó y lleva más de
        {data.diasAbandono} días sin que nadie abra su link; los que ya sortearon nunca cuentan como abandonados
        porque guardan el historial para no repetir.
      </p>

      <div class="controles">
        <div class="filtros" role="group" aria-label="Filtrar por estado">
          {#each FILTROS as f (f.valor)}
            <button type="button" class="filtro" class:activo={filtro === f.valor} onclick={() => (filtro = f.valor)}>
              {f.texto} <span class="cuenta">{cuantos(f.valor)}</span>
            </button>
          {/each}
        </div>
        <input class="input buscar" placeholder="Buscar por nombre" bind:value={busqueda} autocomplete="off" aria-label="Buscar grupo" />
      </div>

      {#if filtro === 'abandonado' && abandonados > 0}
        <button class="btn btn-peligro btn-bloque borrar-todos" type="button" onclick={borrarAbandonados}>
          {abandonados === 1 ? 'Borrar el grupo abandonado' : `Borrar los ${abandonados} grupos abandonados`}
        </button>
      {/if}

      {#if visibles.length === 0}
        <p class="tenue vacio">{lista.length === 0 ? 'Todavía no hay grupos.' : 'Ningún grupo con ese filtro.'}</p>
      {:else}
        <ul class="lista">
          {#each visibles as g (g.id)}
            <li>
              <div class="grupo">
                <div class="fila">
                  <strong class="nombre">{g.nombre}</strong>
                  <span class="chip {ESTADO[g.estado].clase}">{ESTADO[g.estado].texto}</span>
                </div>
                <p class="datos">
                  {plural(g.participantes, 'participante', 'participantes')} · {plural(g.exclusiones, 'exclusión', 'exclusiones')}
                  · {plural(g.sorteos, 'sorteo', 'sorteos')}
                  {#if g.ultimoSorteo}
                    · último: <em>{g.ultimoSorteo.nombre}</em>, {g.ultimoSorteo.vistos}/{g.ultimoSorteo.total} lo vieron
                  {/if}
                  {#if g.deseos}· {plural(g.deseos, 'deseo', 'deseos')}{/if}
                  {#if g.preguntas}· {plural(g.preguntas, 'pregunta', 'preguntas')} ({plural(g.respondidas, 'respondida', 'respondidas')}){/if}
                </p>
                <p class="datos tenue">Creado el {fecha(g.creado)} · actividad {hace(g.actividad)}</p>
              </div>
              <div class="fila acciones">
                <a class="btn btn-chico btn-contorno" href="/g/{g.adminToken}" target="_blank" rel="noopener">Abrir panel</a>
                <button class="btn-quitar" type="button" onclick={() => borrarGrupo(g)}>Borrar</button>
              </div>
            </li>
          {/each}
        </ul>
      {/if}
    </div>

    <div class="card">
      <h2>Conexiones bloqueadas</h2>
      <p class="tenue">
        IPs que probaron links que no existen (o contraseñas de superadmin incorrectas). Con 10 fallos en 15
        minutos quedan bloqueadas 1 hora. Se limpia sola con cada deploy.
      </p>
      {#if data.bloqueos.length === 0}
        <p class="tenue vacio">Ninguna por ahora.</p>
      {:else}
        <ul class="lista">
          {#each data.bloqueos as b (b.ip)}
            <li>
              <div class="fila">
                <code>{b.ip}</code>
                {#if b.bloqueadaHasta}
                  <span class="chip chip-peligro">bloqueada hasta las {hora(b.bloqueadaHasta)}</span>
                {:else}
                  <span class="chip chip-aviso">{plural(b.fallos, 'intento fallido', 'intentos fallidos')}</span>
                {/if}
              </div>
              <form method="POST" action="?/desbloquear" use:enhance>
                <input type="hidden" name="ip" value={b.ip} />
                <button class="btn btn-chico btn-contorno" type="submit">Desbloquear</button>
              </form>
            </li>
          {/each}
        </ul>
      {/if}
    </div>

    <div class="card">
      <h2>Grupos creados por conexión</h2>
      <p class="tenue">
        Cada IP puede crear {data.topes.porHora} grupos en una hora y {data.topes.porDia} en un día; al llegar al
        tope se le pide esperar. Aquí salen las que están en pausa y las que llevan {data.topes.avisarDesde} o más
        en las últimas 24 horas. Se limpia sola con cada deploy.
      </p>
      {#if data.creaciones.length === 0}
        <p class="tenue vacio">Ninguna por ahora.</p>
      {:else}
        <ul class="lista">
          {#each data.creaciones as c (c.ip)}
            <li>
              <div class="fila">
                <code>{c.ip}</code>
                <span class="chip chip-aviso">{plural(c.grupos, 'grupo', 'grupos')}</span>
                {#if c.pausadaHasta}
                  <span class="chip chip-peligro">en pausa hasta {hastaCuando(c.pausadaHasta)}</span>
                {/if}
              </div>
              <form method="POST" action="?/liberar" use:enhance>
                <input type="hidden" name="ip" value={c.ip} />
                <button class="btn btn-chico btn-contorno" type="submit">Liberar</button>
              </form>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  </div>

  <form method="POST" action="?/borrar" use:enhance bind:this={formBorrar} hidden>
    <input type="hidden" name="id" value={idPendiente} />
  </form>
  <form method="POST" action="?/borrarAbandonados" use:enhance bind:this={formAbandonados} hidden></form>

  <Confirmar
    bind:abierto={modalAbierto}
    titulo={modalTitulo}
    texto={modalTexto}
    confirmar={modalConfirmar}
    onconfirmar={modalAccion}
  />
{/if}

<style>
  .card > .tenue {
    margin: -6px 0 16px;
  }
  .entrar {
    text-align: center;
  }
  .entrar :global(.regalo) {
    margin: 0 auto 8px;
  }
  .entrar h1 {
    margin: 4px 0 18px;
  }
  .entrar form {
    text-align: left;
  }

  .encabezado {
    display: flex;
    gap: 14px;
    align-items: center;
    margin-bottom: 24px;
  }
  .encabezado .titulo {
    flex: 1;
  }
  .encabezado h1 {
    margin: 0;
  }

  .totales {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-bottom: 28px;
  }
  .total {
    background: #fff;
    border: 2px solid var(--linea);
    border-radius: 16px;
    padding: 14px 12px;
    text-align: center;
  }
  .total strong {
    display: block;
    font: 700 30px/34px var(--font-headings);
    font-variation-settings: var(--titulos-ajuste);
    color: var(--tinta);
  }
  .total span {
    font-size: 13px;
    color: var(--tinta-suave);
  }

  .controles {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }
  .filtros {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .filtro {
    border: 2px solid var(--linea);
    background: #fff;
    border-radius: 999px;
    padding: 3px 12px;
    font: 600 14px var(--font-body);
    color: var(--tinta);
    cursor: pointer;
  }
  .filtro.activo {
    background: var(--morado-claro);
    border-color: var(--morado);
    color: var(--morado);
  }
  .cuenta {
    color: var(--tinta-suave);
    font-weight: 400;
  }
  .buscar {
    max-width: 240px;
    margin-top: 0;
  }
  .borrar-todos {
    margin-bottom: 12px;
  }
  .vacio {
    margin: 8px 0 0;
  }

  /* Base de 320px: en pantallas angostas los botones bajan a su propio renglón */
  .grupo {
    min-width: 0;
    flex: 1 1 320px;
  }
  .nombre {
    font-size: 17px;
  }
  .datos {
    margin: 4px 0 0;
    font-size: 14px;
    line-height: 22px;
  }
  .acciones {
    gap: 14px;
  }
  :global(.chip-peligro) {
    background: var(--regalo-claro);
    color: var(--regalo-fuerte);
  }
  code {
    font-size: 14px;
  }

  @media (max-width: 860px) {
    .totales {
      grid-template-columns: repeat(4, 1fr);
    }
  }
  @media (max-width: 520px) {
    .totales {
      grid-template-columns: repeat(2, 1fr);
    }
    .buscar {
      max-width: none;
      width: 100%;
    }
  }
</style>
