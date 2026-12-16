# intercambio

App de intercambio de regalos para la familia (estilo Drawnames, hecho a la medida).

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

Deploy: push a `main` → GitHub Action → droplet (pm2 `intercambio`, nginx `intercamb.io`; `intercambio.moibe.me` redirige ahí).
