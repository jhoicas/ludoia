import type { Lang } from "./routes";

export const SITE_URL = "https://ludoia.com";
export const EMAIL = "sales@ludoia.com";
export const WHATSAPP_NUMBER = "573225525998";
export const WHATSAPP_DISPLAY = "+57 322 552 5998";

/** Enlace de Cal.com, Calendly o Google Calendar. Sin él, el botón lleva al formulario de llamada. */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";

/**
 * Datos del responsable del tratamiento (Ley 1581, art. 12; Decreto 1377, art. 13).
 * Se muestran en las páginas legales solo cuando están completos aquí.
 */
// TODO antes de publicar: razón social, NIT y dirección.
export const LEGAL = {
  name: "Ludoia",
  taxId: "",
  address: "",
};

export const whatsapp = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const WHATSAPP_GREETING: Record<Lang, string> = {
  es: "Hola, vengo de ludoia.com y quiero contarles sobre un proyecto.",
  en: "Hi, I found you at ludoia.com and I'd like to talk about a project.",
};
