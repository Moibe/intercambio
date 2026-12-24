<script lang="ts">
  import { textos } from '$lib/i18n/actual';

  // Modal de confirmación con el look de la app: cuadro blanco con canto y botones a todo el
  // ancho; rojo cuando lo que se confirma quita o reemplaza algo. Nunca usar confirm() nativo.
  // Uso: <Confirmar bind:abierto titulo="..." texto="..." onconfirmar={() => ...} />
  let {
    abierto = $bindable(false),
    titulo,
    texto = '',
    confirmar,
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

  const t = $derived(textos());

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
      <h3>{titulo ?? t.comun.seguro}</h3>
      {#if texto}<p>{texto}</p>{/if}
      <div class="modal-acciones">
        <button type="button" class="btn btn-bloque {peligro ? 'btn-rojo' : 'btn-seguir'}" onclick={ok}>
          {confirmar ?? t.comun.continuar}
        </button>
        <button type="button" class="btn btn-contorno btn-bloque" onclick={cerrar}>{t.comun.cancelar}</button>
      </div>
    </div>
  </div>
{/if}
