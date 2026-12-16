<script lang="ts">
  import Rico from '$lib/Rico.svelte';
  import Seo from '$lib/Seo.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const p = $derived(data.politica);
</script>

<Seo pagina="privacidad" titulo="{p.titulo} · {data.t.marca}" descripcion={p.descripcion} />

<div class="pagina">
  <h1>{p.titulo}</h1>
  <p class="tenue fecha">{p.actualizada}</p>

  <div class="card">
    {#each p.secciones as s (s.titulo)}
      <section>
        <h2>{s.titulo}</h2>
        {#each s.texto as bloque, i (i)}
          {#if typeof bloque === 'string'}
            <p><Rico texto={bloque} /></p>
          {:else}
            <ul>
              {#each bloque as punto (punto)}<li><Rico texto={punto} /></li>{/each}
            </ul>
          {/if}
        {/each}
      </section>
    {/each}

    <p class="contacto">
      {#if data.contacto.responsable}{p.responsable} {data.contacto.responsable}<br />{/if}
      {p.contacto} <a href="mailto:{data.contacto.correo}">{data.contacto.correo}</a>
    </p>
  </div>
</div>

<style>
  .fecha {
    margin: 0 0 20px;
  }
  section {
    margin-bottom: 26px;
  }
  section h2 {
    margin-bottom: 8px;
  }
  section p,
  ul {
    margin: 0 0 10px;
    font-size: 15px;
    line-height: 24px;
  }
  ul {
    padding-left: 20px;
    list-style: disc;
  }
  li + li {
    margin-top: 6px;
  }
  .contacto {
    margin: 0;
    padding-top: 16px;
    border-top: 1px solid var(--dn-gris-claro);
    overflow-wrap: anywhere;
  }
</style>
