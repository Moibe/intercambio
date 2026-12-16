<script lang="ts">
  import { enhance } from '$app/forms';
  import { medir } from '$lib/analitica';
  import { ruta } from '$lib/i18n/idiomas';
  import Regalo from '$lib/Regalo.svelte';
  import Seo from '$lib/Seo.svelte';
  import type { ActionData, PageData } from './$types';

  let { data, form }: { data: PageData; form: ActionData } = $props();

  const t = $derived(data.t);

  // El botón se apaga mientras se crea, para que un doble clic no haga dos grupos. Si después
  // alguien regresa con "atrás", el navegador puede traer esta página tal como se quedó: se prende.
  let creando = $state(false);
</script>

<svelte:window onpageshow={() => (creando = false)} />

<Seo pagina="inicio" titulo={t.seo.inicioTitulo} descripcion={t.seo.inicioDescripcion} />

<div class="pagina-ancha">
  <section class="hero">
    <div class="hero-texto">
      <Regalo size={96} agitar />
      <h1>{t.inicio.titulo}</h1>
      <p class="lema">{t.inicio.lema}</p>
      <ul class="beneficios">
        {#each t.inicio.beneficios as b (b)}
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
      <h2>{t.inicio.crea}</h2>
      {#if form?.error}
        <div class="aviso aviso-error">{form.error}</div>
      {/if}
      <form
        method="POST"
        action="?/crear"
        use:enhance={() => {
          creando = true;
          return async ({ result, update }) => {
            if (result.type === 'redirect') await medir('grupo_creado');
            else creando = false;
            await update();
          };
        }}
      >
        <div class="campo">
          <label for="nombre">{t.inicio.nombreGrupo}</label>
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
          <label for="organizador">{t.inicio.tuNombre}</label>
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
        <p class="tenue nota">{t.inicio.nota}</p>
        <button class="btn btn-primario btn-bloque btn-seguir" type="submit" disabled={creando}>
          {t.inicio.comenzar}
        </button>
      </form>
    </div>
  </section>

  <section class="card">
    <h2>{t.inicio.como}</h2>
    <ol class="pasos">
      {#each t.inicio.pasos as [titulo, texto], i (i)}
        <li class="paso">
          <span class="paso-num">{i + 1}</span>
          <div>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </div>
        </li>
      {/each}
    </ol>
    <p class="mas"><a href={ruta(data.idioma, 'como')}>{t.inicio.detalles}</a></p>
  </section>

  <p class="tenue regreso">{t.inicio.regreso}</p>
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
