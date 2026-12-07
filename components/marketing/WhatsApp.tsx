"use client";

/**
 * Botones de WhatsApp del sitio público (ver lib/whatsapp.ts).
 *
 * El clic lo cuenta solo el Analytics Hub (evento `whatsapp_click` de
 * lib/expansiel-analytics.ts, que lee `data-wa-pos` y `data-wa-articulo`);
 * acá solo se suma el evento Contact del píxel de Meta.
 */

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { pixel } from "@/lib/meta-pixel";
import { enlaceWhatsApp } from "@/lib/whatsapp";

type Posicion = "flotante" | "articulo" | "sticky" | "contacto" | "pie";

/** Enlace a WhatsApp con la etiqueta de CertiFoto y la medición puesta. */
export function WhatsAppLink({
  mensaje,
  posicion,
  articulo,
  className,
  children,
  ariaLabel,
}: {
  mensaje?: string;
  posicion: Posicion;
  articulo?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={enlaceWhatsApp(mensaje)}
      target="_blank"
      rel="noopener"
      data-wa-pos={posicion}
      data-wa-articulo={articulo}
      aria-label={ariaLabel}
      onClick={() => pixel("Contact", { content_name: `whatsapp_${posicion}` })}
      className={className}
    >
      {children}
    </a>
  );
}

/**
 * Botón flotante. En los artículos lo monta la página del artículo (con el
 * mensaje de ese artículo y solo desde `sm`, porque en el celular ya está la
 * barra fija); en el resto del sitio público lo monta el pie.
 */
export function WhatsAppFlotante({
  mensaje,
  articulo,
  soloEscritorio = false,
}: {
  mensaje?: string;
  articulo?: string;
  soloEscritorio?: boolean;
}) {
  return (
    <WhatsAppLink
      mensaje={mensaje}
      articulo={articulo}
      posicion="flotante"
      ariaLabel="Escríbenos por WhatsApp"
      className={`${soloEscritorio ? "hidden sm:inline-flex" : "inline-flex"} fixed bottom-4 right-4 z-40 items-center gap-2 rounded-full bg-[#128C7E] text-white pl-3.5 pr-4 py-3 text-sm font-semibold shadow-lg shadow-black/15 hover:bg-[#0e7468] transition-colors`}
    >
      <MessageCircle className="h-5 w-5" />
      <span>WhatsApp</span>
    </WhatsAppLink>
  );
}

/**
 * El flotante del pie: en todo el sitio público menos el flujo de pago
 * (/certificar, donde distrae) y los artículos (que montan el suyo).
 */
export function WhatsAppFlotanteDelPie() {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/certificar")) return null;
  if (/^\/blog\/[^/]+/.test(pathname)) return null;
  return <WhatsAppFlotante />;
}

/** Caja al final del artículo: la salida para quien tiene el problema hoy. */
export function BlogWhatsApp({
  titulo,
  mensaje,
  slug,
}: {
  titulo: string;
  mensaje: string;
  slug: string;
}) {
  return (
    <aside className="mt-10 rounded-2xl border border-[#128C7E]/25 bg-[#128C7E]/5 p-6 sm:p-7">
      <h2 className="text-lg font-bold text-gray-900 tracking-tight">{titulo}</h2>
      <p className="text-sm text-gray-700 leading-relaxed mt-2">
        Escríbele a nuestro asistente por WhatsApp. Es una inteligencia
        artificial y responde al tiro: te orienta gratis y, si lo necesitas, te
        deja lista una carta o un contrato de arriendo a precio fijo, o te
        prepara un reporte de tu caso con tus opciones. Si quieres, después lo
        revisas con un abogado por videollamada.
      </p>
      <WhatsAppLink
        mensaje={mensaje}
        articulo={slug}
        posicion="articulo"
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-[#128C7E] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#0e7468] transition-colors w-full sm:w-auto"
      >
        <MessageCircle className="h-4 w-4" />
        Escribir por WhatsApp
      </WhatsAppLink>
      <p className="text-xs text-gray-500 mt-3">
        Preguntar no cuesta nada. Solo pagas si eliges un documento o la
        videollamada.
      </p>
    </aside>
  );
}
