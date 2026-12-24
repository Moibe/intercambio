# intercambio

App de intercambio de regalos para la familia, el trabajo y los amigos, hecha a la medida y con look propio (papel de regalo y listón: morado, dorado y el regalo rojo).

- Grupos con link de organizador; cada participante tiene su propio link (sin cuentas).
- Exclusiones (quién no puede regalarle a quién, en uno o ambos sentidos).
- Historial de sorteos: el siguiente evita repetir a quien te tocó la vez anterior.
- El organizador ve quién ya abrió su resultado, pero no a quién le tocó.

Stack: SvelteKit 2 + Svelte 5 + Tailwind v4 + shadcn-svelte + Drizzle + SQLite. Puerto 5000.

```
npm install
npm run db:migrate   # crea local.db (necesita .env, ver .env.example)
npm run dev          # http://localhost:5000
```

Idiomas: español, inglés, francés, portugués y alemán. Los textos están en `src/lib/i18n/` (`es.ts` define la
forma de los demás y `npm run check` avisa si falta alguno); `idiomas.ts` explica cómo agregar otro. Las imágenes
para compartir (`static/og/`) se regeneran con `node scripts/og.mjs`.

## Google Analytics y Google Ads

Los dos van por Tag Manager. El contenedor es `GTM_ID`, en `src/lib/analitica.ts`; vacío, no se carga nada de Google ni
sale el aviso de cookies.

- **Solo en las páginas públicas** (inicio, cómo funciona, privacidad). En los links personales y en el panel nunca: ahí
  la dirección es la llave y el título lleva nombres, y Google recibe las dos cosas de cada página donde está. Por eso
  entre unas y otras se carga la página completa (`+layout.svelte`).
- **Qué se mide:** las visitas y un evento, `grupo_creado`, que es la conversión que Google Ads importa de Analytics. Para
  medir algo más: `medir('nombre')` en una página pública y, en Tag Manager, un activador y una etiqueta como los de
  `grupo_creado`.
- **Permiso:** en la Unión Europea, el Reino Unido y Suiza (según la zona horaria) nada se carga hasta que la persona lo
  permite en el aviso (`Cookies.svelte`, con las reglas en `consentimiento.ts`). En los demás países se carga de entrada.
  En todos se puede cambiar desde el pie.
- **Contenedor:** `docs/tag-manager.json` se importa en Tag Manager (Administrador → Importar contenedor) y se
  publica. Ya trae el `G-…` de la propiedad, en la variable "ID de Analytics".
- **Política de privacidad:** una por idioma en `src/lib/server/privacidad/`. Existe solo si el `.env` tiene
  `PRIVACY_CONTACT_EMAIL`. Si cambia lo que se guarda o las cookies que hay, se corrige ahí.
- En local el aviso funciona igual, pero Google solo se carga en `intercamb.io`.

Deploy: push a `main` → GitHub Action → droplet (pm2 `intercambio`, nginx `intercamb.io`; `intercambio.moibe.me` redirige ahí).
