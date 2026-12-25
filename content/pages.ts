import type { Lang } from "@/lib/routes";
import { EMAIL, LEGAL, WHATSAPP_DISPLAY } from "@/lib/site";
import { PRIVACY_DATE } from "./privacy-date";

type T = Record<Lang, string>;

/** Título y descripción para buscadores de las páginas fijas. */
export const META: Record<string, { title: T; description: T }> = {
  home: {
    title: { es: "Ludoia | Desarrollo de software a la medida en Colombia", en: "Ludoia | Senior nearshore software engineers in Colombia" },
    description: {
      es: "Tu operación ya no cabe en Excel. Construimos el software que sí: a la medida, por etapas y con el código 100% tuyo. Calcula un rango en un minuto.",
      en: "Senior software engineers in Colombia (UTC-5), working in your hours. Custom software, 100% code ownership and staged delivery. Get a range in a minute.",
    },
  },
  services: {
    title: { es: "Servicios de ingeniería de software | Ludoia", en: "Software engineering services | Ludoia" },
    description: {
      es: "Software a la medida, discovery, auditoría, integraciones, cloud, IA y soporte. Elige por el problema que tienes, no por la tecnología.",
      en: "Custom software, discovery, audits, integrations, cloud, AI and support. Choose by the problem you have, not by the technology.",
    },
  },
  cases: {
    title: { es: "Casos: software en producción | Ludoia", en: "Case studies: software in production | Ludoia" },
    description: {
      es: "SystemTravels y Agendador, en uso por clientes reales, y StockIA, nuestra demo de inventario. Reto, solución y operación, sin cifras infladas.",
      en: "SystemTravels and Agendador, used by real customers, and StockIA, our inventory demo. Challenge, solution and operation, with no inflated figures.",
    },
  },
  about: {
    title: { es: "Nosotros: la historia detrás de Ludoia", en: "About Ludoia: the story behind the name" },
    description: {
      es: "Ludoia lleva el nombre de Luis Dorney. Quiénes somos, cómo trabajamos y por qué respondemos por cada entrega.",
      en: "Ludoia is named after Luis Dorney. Who we are, how we work, and why we stand behind every delivery.",
    },
  },
  security: {
    title: { es: "Seguridad, propiedad del código y datos | Ludoia", en: "Security, IP ownership and data protection | Ludoia" },
    description: {
      es: "NDA antes de empezar, 100% del código a tu nombre, trabajo en tus cuentas y acuerdo de tratamiento de datos. También lo que aún no tenemos.",
      en: "NDA before we start, 100% IP assignment, work in your own accounts, and a DPA. Also what we don't have yet.",
    },
  },
  estimator: {
    title: { es: "Cotizador de software a la medida con IA | Ludoia", en: "Custom software cost estimator | Ludoia" },
    description: {
      es: "Describe tu proyecto y recibe un rango de inversión y tiempo en un minuto, gratis y sin dejar tus datos.",
      en: "Describe your project and get an investment and timeline range in a minute. Free, with no contact details required.",
    },
  },
  resources: {
    title: { es: "Recursos para decidir sobre software | Ludoia", en: "Insights for buying and building software | Ludoia" },
    description: {
      es: "Guías claras sobre costos, cuándo dejar Excel y cómo elegir proveedor de software en Colombia.",
      en: "Plain guides on cost, when to leave Excel, and how to choose a software development company.",
    },
  },
  contact: {
    title: { es: "Contacto | Ludoia", en: "Book a call | Ludoia" },
    description: {
      es: "Escríbenos por WhatsApp o pide una llamada de 15 minutos sin costo para contarnos tu proyecto.",
      en: "Request a free 15-minute call with an engineer to talk through your project.",
    },
  },
  privacy: {
    title: { es: "Política de tratamiento de datos personales | Ludoia", en: "Privacy policy | Ludoia" },
    description: {
      es: "Qué datos recoge ludoia.com, para qué, con quién se comparten y cómo ejercer tus derechos según la Ley 1581 de 2012.",
      en: "What data ludoia.com collects, why, who it's shared with, and how to exercise your rights under GDPR and Colombian law.",
    },
  },
  terms: {
    title: { es: "Términos de uso | Ludoia", en: "Terms of use | Ludoia" },
    description: {
      es: "Condiciones de uso del sitio, del cotizador y del asistente de Ludoia.",
      en: "Terms for using the Ludoia website, estimator and assistant.",
    },
  },
};

const identity: T = {
  es: [`- **Responsable:** ${LEGAL.name}`, LEGAL.taxId && `- **NIT:** ${LEGAL.taxId}`, LEGAL.address && `- **Domicilio:** ${LEGAL.address}`, `- **Correo:** [${EMAIL}](mailto:${EMAIL})`, `- **Teléfono y WhatsApp:** ${WHATSAPP_DISPLAY}`].filter(Boolean).join("\n"),
  en: [`- **Controller:** ${LEGAL.name}, Colombia`, LEGAL.taxId && `- **Tax ID (NIT):** ${LEGAL.taxId}`, LEGAL.address && `- **Address:** ${LEGAL.address}`, `- **Email:** [${EMAIL}](mailto:${EMAIL})`, `- **Phone and WhatsApp:** ${WHATSAPP_DISPLAY}`].filter(Boolean).join("\n"),
};

export const PRIVACY: T = {
  es: `Versión del ${PRIVACY_DATE.es}. Esta política se rige por la Ley 1581 de 2012 y sus decretos reglamentarios.

## Quién responde por tus datos

${identity.es}

## Qué datos recogemos y para qué

- **Formularios de contacto y cotización:** nombre, correo y, si quieres darlos, teléfono, empresa y mensaje. Los usamos para responderte, preparar una propuesta y hacer seguimiento a esa conversación.
- **Descripción de tu proyecto en el cotizador:** la usamos para calcular la estimación. Solo la guardamos si después nos dejas tus datos y autorizas su tratamiento.
- **Mensajes al asistente:** los usamos para responderte. No los guardamos en nuestros sistemas.
- **Dirección IP:** la usamos en memoria, durante un minuto, para limitar abusos.

No usamos cookies de seguimiento ni de publicidad. No pedimos datos sensibles ni de menores de edad: por favor no los incluyas.

## Con quién se comparten

- **Anthropic (Estados Unidos):** procesa el texto que escribes en el cotizador y en el asistente para generar la respuesta. No le enviamos los datos del formulario de contacto.
- **WhatsApp (Meta):** solo si decides escribirnos por ese canal.
- **Proveedor de alojamiento:** guarda los datos en el servidor del sitio.

Esto puede implicar transmisión internacional de datos. Al autorizar el tratamiento aceptas que ocurra para las finalidades descritas. No vendemos tus datos.

## Tus derechos

Puedes conocer, actualizar, rectificar y suprimir tus datos, pedir prueba de la autorización, revocarla y presentar quejas ante la Superintendencia de Industria y Comercio.

Para ejercerlos escribe a [${EMAIL}](mailto:${EMAIL}) con tu nombre, tu solicitud y un medio de respuesta. Atendemos las consultas en máximo 10 días hábiles y los reclamos en máximo 15 días hábiles, prorrogables en los términos de la ley.

## Cuánto tiempo los conservamos

Mientras exista una conversación comercial o un contrato, y hasta 24 meses después del último contacto, salvo que pidas borrarlos antes o que una ley obligue a conservarlos.

## Cambios

Si esta política cambia de forma importante, publicaremos la nueva versión aquí con su fecha. Guardamos qué versión aceptaste.`,
  en: `Version of ${PRIVACY_DATE.en}. This policy follows Colombian Law 1581 of 2012 and, for visitors in the European Economic Area and the UK, the GDPR.

## Who is responsible for your data

${identity.en}

## What we collect, why, and on what basis

- **Contact and estimate forms:** name, email and, if you choose to give them, phone, company and message. We use them to reply, prepare a proposal and follow up on that conversation. Legal basis: your consent.
- **Your project description in the estimator:** used to calculate the estimate. We keep it only if you then leave your details and consent.
- **Messages to the assistant:** used to answer you. We don't store them in our systems. Legal basis for both tools: our legitimate interest in answering your request.
- **IP address:** held in memory for one minute to limit abuse. Legal basis: our legitimate interest in security.

We use no tracking or advertising cookies. We don't ask for sensitive data or data about children; please don't include any.

## Who we share it with

- **Anthropic (United States):** processes the text you type in the estimator and the assistant to generate a response. We don't send it your contact form details.
- **WhatsApp (Meta):** only if you choose to message us there.
- **Our hosting provider:** stores data on the site's server.

Your data is processed in Colombia and the United States. We don't sell it.

## Your rights

You can ask to access, correct, delete, restrict or receive a copy of your data, object to its use, and withdraw consent at any time. Withdrawing consent doesn't affect what was done before.

Write to [${EMAIL}](mailto:${EMAIL}). We reply within one month at most. You can also complain to your local data protection authority or to Colombia's Superintendencia de Industria y Comercio.

## How long we keep it

While there's an active conversation or contract, and up to 24 months after our last contact, unless you ask us to delete it sooner or the law requires us to keep it.

## Changes

If this policy changes in a significant way, we'll publish the new version here with its date. We record which version you accepted.`,
};

export const TERMS: T = {
  es: `Versión del ${PRIVACY_DATE.es}.

## Uso del sitio

Puedes usar ludoia.com para conocer nuestros servicios, calcular estimaciones y contactarnos. No está permitido intentar dañar el sitio, sobrecargarlo ni extraer datos de otras personas.

## El cotizador

El resultado es un rango preliminar calculado de forma automática. No es una oferta comercial ni obliga a ninguna de las partes. El valor en pesos usa una tasa de referencia fija, no la tasa del día. El precio definitivo se acuerda por escrito después de revisar el alcance.

## El asistente

Las respuestas las genera un modelo de inteligencia artificial y pueden contener errores. No constituyen un compromiso de Ludoia. Si algo es importante para tu decisión, confírmalo con una persona.

## Diagnóstico de arquitectura

El diagnóstico cuesta US$60. Si contratas el proyecto con Ludoia, ese valor se descuenta del total. El documento que recibes es tuyo, contrates o no.

## Propiedad intelectual

Los textos, el diseño y la marca de este sitio pertenecen a Ludoia. La propiedad del software que construimos para cada cliente se rige por su contrato.

## Ley aplicable

Estos términos se rigen por las leyes de la República de Colombia, sin perjuicio de los derechos que la ley de tu país te reconozca como consumidor.

## Contacto

${identity.es}`,
  en: `Version of ${PRIVACY_DATE.en}.

## Using the site

You may use ludoia.com to learn about our services, get estimates and contact us. You may not try to damage the site, overload it, or extract other people's data.

## The estimator

The result is a preliminary range calculated automatically. It isn't a commercial offer and binds neither party. The final price is agreed in writing after the scope has been reviewed.

## The assistant

An AI model generates the answers, and they may contain errors. They are not a commitment by Ludoia. If something matters to your decision, confirm it with a person.

## Architecture diagnosis

The diagnosis costs US$60. If you hire Ludoia for the project, that amount is deducted from the total. The document you receive is yours whether or not you hire us.

## Intellectual property

The text, design and brand of this site belong to Ludoia. Ownership of the software we build for each client is governed by that client's contract.

## Governing law

These terms are governed by the laws of the Republic of Colombia, without affecting any consumer rights you have under your own country's law.

## Contact

${identity.en}`,
};
