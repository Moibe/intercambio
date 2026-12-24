<script lang="ts">
  import { ruta } from '$lib/i18n/idiomas';
  import Regalo from '$lib/Regalo.svelte';
  import Rico from '$lib/Rico.svelte';
  import Seo from '$lib/Seo.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const t = $derived(data.t);
</script>

<Seo pagina="como" titulo={t.seo.comoTitulo} descripcion={t.seo.comoDescripcion} />

<div class="pagina">
  <div class="encabezado">
    <Regalo size={72} />
    <div>
      <h1>{t.como.titulo}</h1>
      <p class="sub">{t.como.sub}</p>
    </div>
  </div>

  <div class="card">
    <ol class="pasos">
      {#each t.como.pasos as [titulo, texto], i (i)}
        <li class="paso">
          <span class="paso-num">{i + 1}</span>
          <div>
            <h3>{titulo}</h3>
            <p><Rico {texto} /></p>
          </div>
        </li>
      {/each}
    </ol>
  </div>

  <a class="btn btn-primario btn-bloque btn-seguir" href={ruta(data.idioma, 'inicio')}>{t.como.crear}</a>
</div>

<style>
  .encabezado {
    display: flex;
    gap: 16px;
    align-items: center;
    margin-bottom: 20px;
  }
  .encabezado .sub {
    margin-bottom: 0;
  }
</style>
