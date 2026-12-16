<script lang="ts">
  // Título, descripción y vista previa (la tarjeta que sale al pegar el link en WhatsApp, etc.).
  // Con `pagina` es una página pública: agrega la dirección oficial y las de los otros idiomas.
  import { page } from '$app/state';
  import { idiomaActual, textos } from '$lib/i18n/actual';
  import { IDIOMAS, ruta, type Pagina } from '$lib/i18n/idiomas';

  let {
    titulo,
    descripcion,
    pagina
  }: { titulo: string; descripcion: string; pagina?: Pagina } = $props();

  const t = $derived(textos());
  const origen = $derived(page.url.origin);
  const imagen = $derived(`${origen}/og/${idiomaActual()}.png`);
</script>

<svelte:head>
  <title>{titulo}</title>
  <meta name="description" content={descripcion} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={t.marca} />
  <meta property="og:title" content={titulo} />
  <meta property="og:description" content={descripcion} />
  <meta property="og:image" content={imagen} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={t.seo.imagenAlt} />
  <meta property="og:locale" content={t.ogLocale} />
  <meta name="twitter:card" content="summary_large_image" />
  {#if pagina}
    {@const canonica = origen + ruta(idiomaActual(), pagina)}
    <meta property="og:url" content={canonica} />
    <link rel="canonical" href={canonica} />
    {#each IDIOMAS as i (i)}
      <link rel="alternate" hreflang={i} href={origen + ruta(i, pagina)} />
    {/each}
    <link rel="alternate" hreflang="x-default" href={origen + ruta('es', pagina)} />
  {/if}
</svelte:head>
