<script lang="ts">
  import { enhance } from '$app/forms';
  import Regalo from '$lib/Regalo.svelte';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();

  const beneficios = [
    'Cada quien recibe su propio link: sin cuentas ni contraseñas.',
    'Exclusiones para que no te toque tu pareja, tu roomie o quien tú decidas.',
    'Nadie repite a quien le tocó la vez pasada.',
    'Fecha, presupuesto y lista de deseos a la vista de cada quien.',
    'Preguntas anónimas a quien te tocó, para atinarle al regalo.'
  ];
</script>

<svelte:head>
  <title>Intercambio de regalos · familia, trabajo y amigos</title>
</svelte:head>

<div class="pagina-ancha">
  <section class="hero">
    <div class="hero-texto">
      <Regalo size={96} agitar />
      <h1>¡Organiza tu intercambio de regalos!</h1>
      <p class="lema">Con la familia, en el trabajo o con tu grupo de amigos.</p>
      <ul class="beneficios">
        {#each beneficios as b (b)}
          <li>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill="#287cfb" />
              <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>{b}</span>
          </li>
        {/each}
      </ul>
    </div>

    <div class="card hero-card">
      <h2>Crea tu grupo</h2>
      {#if form?.error}
        <div class="aviso aviso-error">{form.error}</div>
      {/if}
      <form method="POST" action="?/crear" use:enhance>
        <div class="campo">
          <label for="nombre">Nombre del grupo</label>
          <input
            id="nombre"
            name="nombre"
            class="input"
            placeholder={data.ejemplo.grupo}
            value={form?.nombre ?? ''}
            autocomplete="off"
            required
          />
        </div>
        <div class="campo">
          <label for="organizador">Tu nombre</label>
          <input
            id="organizador"
            name="organizador"
            class="input"
            placeholder={data.ejemplo.nombre}
            value={form?.organizador ?? ''}
            autocomplete="off"
            required
          />
        </div>
        <p class="tenue nota">Serás el organizador y también participas en el sorteo.</p>
        <button class="btn btn-primario btn-bloque btn-seguir" type="submit">Comenzar</button>
      </form>
    </div>
  </section>

  <section class="card">
    <h2>¿Cómo funciona?</h2>
    <ol class="pasos">
      <li class="paso">
        <span class="paso-num">1</span>
        <div>
          <h3>Crea el grupo y agrega a todos</h3>
          <p>Tú eres el organizador y recibes un link para volver a tu panel.</p>
        </div>
      </li>
      <li class="paso">
        <span class="paso-num">2</span>
        <div>
          <h3>Define las exclusiones</h3>
          <p>Parejas, hermanos, compañeros de la misma área: quien no deba regalarle a alguien, no le toca.</p>
        </div>
      </li>
      <li class="paso">
        <span class="paso-num">3</span>
        <div>
          <h3>Sortea y manda los links</h3>
          <p>Cada quien abre su link y destapa a quién le regala.</p>
        </div>
      </li>
    </ol>
    <p class="mas"><a href="/como-funciona">Ver todos los detalles</a></p>
  </section>

  <p class="tenue regreso">
    ¿Ya tienes un grupo? Entra con tu link de organizador. Si eres participante, usa el link
    personal que te mandaron.
  </p>
</div>

<style>
  .hero {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 40px;
    align-items: center;
    margin-bottom: 40px;
  }
  .hero-texto h1 {
    font-size: 32px;
    line-height: 40px;
    margin: 18px 0 8px;
  }
  .lema {
    margin: 0 0 20px;
    font-size: 18px;
    line-height: 28px;
    color: var(--dn-gris);
  }
  .beneficios {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 12px;
  }
  .beneficios li {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 17px;
  }
  .beneficios svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
  .hero-card {
    margin-bottom: 0;
  }
  .nota {
    margin: -4px 0 16px;
  }
  .mas {
    margin: 18px 0 0;
  }
  .regreso {
    text-align: center;
    max-width: 520px;
    margin: 0 auto;
  }

  @media (max-width: 800px) {
    .hero {
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .hero-texto h1 {
      font-size: 26px;
      line-height: 34px;
    }
  }
</style>
