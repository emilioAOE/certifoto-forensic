"use client";

import Link from "next/link";
import { Fingerprint, Mail, MapPin, MessageCircle } from "lucide-react";
import { INSTAGRAM_URL, INSTAGRAM_USUARIO } from "@/lib/redes";
import { WhatsAppFlotanteDelPie, WhatsAppLink } from "@/components/marketing/WhatsApp";
import { WHATSAPP_VISIBLE } from "@/lib/whatsapp";

/** Glifo de Instagram (lucide 1.x ya no trae íconos de marcas). */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LandingFooter() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="rounded-lg bg-accent text-white p-1.5">
                <Fingerprint className="h-5 w-5" />
              </div>
              <span className="text-base font-bold text-gray-900">
                CertiFoto
              </span>
            </Link>
            <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
              Actas digitales para arriendos en Chile, con respaldo forense de
              evidencia y firma digital de las partes.
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-gray-500">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" /> Santiago, Chile
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" />
                <a href="/contacto" className="hover:text-gray-700 transition-colors">Contáctanos</a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5" />
                <WhatsAppLink posicion="pie" className="hover:text-gray-700 transition-colors">
                  WhatsApp {WHATSAPP_VISIBLE}
                </WhatsAppLink>
              </p>
              <p className="flex items-center gap-2">
                <InstagramIcon className="h-3.5 w-3.5" />
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="hover:text-gray-700 transition-colors"
                  aria-label={`CertiFoto en Instagram (${INSTAGRAM_USUARIO})`}
                >
                  {INSTAGRAM_USUARIO}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Plataforma
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/certificar" className="hover:text-accent-dark">
                  Certificar sin cuenta ($2.000)
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-accent-dark">
                  Ingresar
                </Link>
              </li>
              <li>
                <Link href="/forensic" className="hover:text-accent-dark">
                  Verificar evidencia
                </Link>
              </li>
              <li>
                <Link href="/precios" className="hover:text-accent-dark">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="/corredores" className="hover:text-accent-dark">
                  Para corredores
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Recursos
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/blog" className="hover:text-accent-dark">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/plantilla" className="hover:text-accent-dark">
                  Plantilla gratis (PDF)
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-accent-dark">
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-accent-dark">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-accent-dark">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/terminos" className="hover:text-accent-dark">
                  Términos de uso
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="hover:text-accent-dark">
                  Privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} CertiFoto · Hecho en Chile
          </p>
          <p className="text-xs text-gray-500 max-w-2xl text-right">
            CertiFoto es un registro digital con respaldo técnico. Las
            descripciones generadas con inteligencia artificial son referenciales
            y deben ser revisadas por las partes antes de firmar.
          </p>
        </div>
      </div>
      <WhatsAppFlotanteDelPie />
    </footer>
  );
}
