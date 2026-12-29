# ludoia.com

Sitio bilingüe de Ludoia. Next.js (App Router), React, TypeScript y Tailwind CSS.

```bash
npm ci
cp .env.example .env.local   # y completa ANTHROPIC_API_KEY
npm run dev
```

`npm test` corre las pruebas y `npm run build` compila. Para publicar, ver [DEPLOY.md](DEPLOY.md).

## Dónde está cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Servicios, casos o artículos | `content/services.ts`, `content/cases.ts`, `content/articles.ts` |
| Textos legales, títulos y descripciones de buscadores | `content/pages.ts` |
| Portada y demás páginas | `components/pages/` |
| Correo, WhatsApp, NIT y dirección | `lib/site.ts` |
| URLs | `lib/routes.ts` |
| Niveles y precios del cotizador, tasa en pesos | `lib/estimate.ts` |

Agregar un elemento a `content/` crea sus dos páginas, su `hreflang` y su entrada en el sitemap. `public/llms.txt` se edita a mano.

Al cambiar la política de datos o el texto de la autorización, actualiza `PRIVACY_VERSION` en `lib/leads.ts` y la fecha en `content/privacy-date.ts`.

## Interesados

Cada envío de formulario queda en un archivo JSON dentro de `LEADS_DIR`, con la prueba de su autorización. Son datos personales: no los subas al repositorio e inclúyelos en los respaldos del servidor. Para atender una solicitud de supresión, borra el archivo de esa persona, y también su copia en el sistema conectado a `LEADS_WEBHOOK_URL`.
