<script lang="ts">
  import Regalo from '$lib/Regalo.svelte';
</script>

<svelte:head>
  <title>Cómo funciona · Intercambio</title>
</svelte:head>

<div class="pagina">
  <div class="encabezado">
    <Regalo size={72} />
    <div>
      <h1>¿Cómo funciona?</h1>
      <p class="sub">Cuatro pasos, sin cuentas ni contraseñas. Igual para la familia, la oficina o los amigos.</p>
    </div>
  </div>

  <div class="card">
    <ol class="pasos">
      <li class="paso">
        <span class="paso-num">1</span>
        <div>
          <h3>El organizador crea el grupo</h3>
          <p>
            Pone el nombre del grupo y el suyo. Recibe un <strong>link de organizador</strong> que debe
            guardar: es la única forma de volver al panel. Ahí puede poner la
            <strong>fecha del intercambio y el presupuesto</strong>, que todos verán en su link.
          </p>
        </div>
      </li>
      <li class="paso">
        <span class="paso-num">2</span>
        <div>
          <h3>Agrega a los participantes y las exclusiones</h3>
          <p>
            Cada persona agregada obtiene su <strong>link personal</strong>. Las exclusiones definen quién
            no puede regalarle a quién, en un sentido o en ambos.
          </p>
        </div>
      </li>
      <li class="paso">
        <span class="paso-num">3</span>
        <div>
          <h3>Sortea y reparte los links</h3>
          <p>
            El sorteo respeta las exclusiones y, si el grupo ya tuvo un intercambio antes,
            <strong>evita que te toque la misma persona que la vez pasada</strong>.
          </p>
        </div>
      </li>
      <li class="paso">
        <span class="paso-num">4</span>
        <div>
          <h3>Cada quien destapa su regalo</h3>
          <p>
            Al abrir su link, cada quien ve a quién le regala y su <strong>lista de deseos</strong>. Cada quien
            anota la suya para ayudar a quien le regala, y le puede hacer <strong>preguntas anónimas</strong>
            a quien le tocó ("¿qué talla eres?") sin que sepa quién pregunta. El organizador sabe quién ya lo abrió, pero no a
            quién le tocó a nadie.
          </p>
        </div>
      </li>
    </ol>
  </div>

  <a class="btn btn-primario btn-bloque btn-seguir" href="/">Crear un grupo</a>
</div>

<style>
  .encabezado {
    display: flex;
    gap: 16px;
    align-items: center;
    margin-bottom: 8px;
  }
  .encabezado .sub {
    margin-bottom: 0;
  }
</style>
