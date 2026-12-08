<script lang="ts">
  // Modal de confirmación al estilo Drawnames: tarjeta gris claro con franja amarilla arriba y
  // botones a todo el ancho. Nunca usar confirm() nativo.
  // Uso: <Confirmar bind:abierto titulo="..." texto="..." onconfirmar={() => ...} />
  let {
    abierto = $bindable(false),
    titulo = '¿Seguro?',
    texto = '',
    confirmar = 'Sí, continuar',
    peligro = true,
    onconfirmar
  }: {
    abierto?: boolean;
    titulo?: string;
    texto?: string;
    confirmar?: string;
    peligro?: boolean;
    onconfirmar: () => void;
  } = $props();

  function cerrar() {
    abierto = false;
  }
  function ok() {
    abierto = false;
    onconfirmar();
  }
  function tecla(e: KeyboardEvent) {
    if (e.key === 'Escape') cerrar();
  }
</script>

<svelte:window onkeydown={abierto ? tecla : undefined} />

{#if abierto}
  <!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
  <div class="modal-fondo" onclick={cerrar}>
    <div class="modal" role="dialog" aria-modal="true" tabindex="-1" onclick={(e) => e.stopPropagation()}>
      <h3>{titulo}</h3>
      {#if texto}<p>{texto}</p>{/if}
      <div class="modal-acciones">
        <button type="button" class="btn btn-bloque btn-seguir {peligro ? 'btn-primario' : ''}" onclick={ok}>
          {confirmar}
        </button>
        <button type="button" class="btn btn-contorno btn-bloque" onclick={cerrar}>Cancelar</button>
      </div>
    </div>
  </div>
{/if}
