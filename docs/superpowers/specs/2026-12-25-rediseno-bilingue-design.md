# Rediseño bilingüe de Ludoia

Aprobado el 2026-12-25.

**Propósito.** Que el sitio atraiga clientes desde buscadores en Colombia, EE. UU. y Europa, y los lleve a WhatsApp (es) o a una llamada (en).

**No se hace.** Inventar cifras, testimonios, clientes o certificaciones. Generar páginas en masa para posicionar.

## Enfoques considerados
1. **Tabla de rutas única + una página comodín por idioma (elegido).** Cada página existe una vez en `lib/routes.ts`; de ahí salen URL, `hreflang`, canónicas y sitemap, así que no pueden desincronizarse.
2. Dos árboles `app/es` y `app/en`: más explícito, pero duplica unos 30 archivos.
3. Librería de i18n: resuelve mensajes, no URLs traducidas con contenido largo; agrega dependencia y JS.

## Decisiones
- Paleta tomada del logo: azul noche `#142342`, crema `#F7F5E6`; acento azafrán `#FFB21A`. Un solo tema (se retira el modo oscuro).
- Tipografías alojadas en el sitio: Gabarito (títulos) y Atkinson Hyperlegible Next (texto).
- Motivo: los cuatro cuadros del logo salen de su arco y ordenan una hoja de cálculo desbordada (`#####`). Es la única animación automática; respeta "reducir movimiento".
- `/` redirige según idioma del navegador; `x-default` es la versión en inglés.
- Cotizador: la IA propone, el código limita cada cifra al rango de su nivel. Si la IA falla, reglas deterministas; sin señales claras devuelve un rango amplio, nunca "sitio informativo".
- Interesados: un archivo JSON por persona en `LEADS_DIR`, con prueba del consentimiento; aviso opcional a `LEADS_WEBHOOK_URL`. Borrar un interesado es borrar su archivo.
- Un solo botón flotante. El asistente de IA vive dentro de la página de contacto.
