"use client";

/**
 * Barra fija inferior en los artículos (solo móvil): aparece cuando el lector
 * lleva un tercio del artículo y se puede cerrar.
 *
 * Desde 2026-12-07 lleva a WhatsApp y no al certificado: en un mes, de 117
 * lectores en celular solo 3 tocaron la barra del certificado y nadie pagó.
 * Quien lee viene con un problema de arriendo; por WhatsApp el asistente le
 * ofrece lo que calza (carta, contrato, certificado o un reporte de su caso).
 * El certificado sigue en las cajas del medio y del final del artículo.
 */

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { WhatsAppLink } from "@/components/marketing/WhatsApp";

const LS_KEY = "cf_blog_sticky_cerrado";

export function BlogStickyCta({ slug, mensaje }: { slug: string; mensaje: string }) {
  const [visible, setVisible] = useState(false);
  const [cerrado, setCerrado] = useState(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(LS_KEY)) return;
    } catch {
      /* sin storage: se muestra igual */
    }
    setCerrado(false);
    const onScroll = () => {
      const doc = document.documentElement;
      const avance = (window.scrollY + window.innerHeight) / doc.scrollHeight;
      setVisible(avance > 0.33);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (cerrado || !visible) return null;

  const cerrar = () => {
    setCerrado(true);
    try {
      sessionStorage.setItem(LS_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="sm:hidden fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur px-3 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-900 leading-tight">
            ¿Te está pasando esto?
          </p>
          <p className="text-[11px] text-gray-500 leading-tight">
            Te ayudamos al tiro · preguntar es gratis
          </p>
        </div>
        <WhatsAppLink
          mensaje={mensaje}
          articulo={slug}
          posicion="sticky"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#128C7E] text-white px-3 py-2 text-xs font-semibold whitespace-nowrap"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </WhatsAppLink>
        <button
          type="button"
          onClick={cerrar}
          aria-label="Cerrar"
          className="p-1.5 text-gray-400 hover:text-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
