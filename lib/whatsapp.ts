/**
 * WhatsApp de CertiFoto (decisión 2026-12-07): el lector del blog llega con un
 * problema de arriendo, no buscando la app. Por WhatsApp lo atiende un
 * asistente de inteligencia artificial que le ofrece, contra pago por enlace:
 * cartas y contratos de arriendo, el certificado de entrega ($2.000) y, si
 * tiene un conflicto, un reporte gratis y una videollamada con un abogado.
 *
 * El número es el compartido de la red (+56 9 5702 2390). La etiqueta
 * "(ref: certifoto)" del mensaje prellenado es la que asigna la conversación
 * a CertiFoto: sin ella, el mensaje cae en la recepción general. El asistente
 * corre en la infraestructura de Cun Cun Legal (sitio `certifoto`); sus
 * instrucciones y precios viven allá, no en este repo, por eso acá no se
 * escriben precios de documentos.
 */

export const WHATSAPP_NUMERO = "56957022390";
export const WHATSAPP_VISIBLE = "+56 9 5702 2390";
const REF = "certifoto";

/**
 * Mensaje genérico: es solo un saludo a propósito. Con un saludo, el asistente
 * se presenta y pregunta qué necesita; con un mensaje concreto, responde eso.
 */
export const MENSAJE_GENERICO = "Hola, quiero consultar";

export function enlaceWhatsApp(mensaje: string = MENSAJE_GENERICO): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(`(ref: ${REF}) ${mensaje}`)}`;
}

export type WhatsAppArticulo = {
  /** Título de la caja que va al final del artículo. */
  titulo: string;
  /** Mensaje prellenado: dice qué necesita, así el asistente parte por ahí. */
  mensaje: string;
};

/**
 * Artículos donde se sabe qué viene a buscar el lector (los de más tráfico de
 * buscadores): el mensaje ya pide eso. El resto usa el título del artículo.
 */
const POR_SLUG: Record<string, WhatsAppArticulo> = {
  "aviso-termino-contrato-arriendo-carta-modelo": {
    titulo: "¿Necesitas la carta de aviso lista para enviar?",
    mensaje: "Hola, necesito una carta de aviso de término de contrato de arriendo.",
  },
  "terminar-contrato-arriendo-antes-de-tiempo": {
    titulo: "¿Quieres terminar tu contrato antes de tiempo?",
    mensaje: "Hola, quiero terminar mi contrato de arriendo antes de tiempo y necesito ayuda.",
  },
  "renovacion-automatica-contrato-arriendo": {
    titulo: "¿No quieres que tu contrato se renueve solo?",
    mensaje: "Hola, tengo una duda sobre la renovación de mi contrato de arriendo.",
  },
  "contrato-arriendo-que-incluir-modelo": {
    titulo: "¿Necesitas el contrato de arriendo listo para firmar?",
    mensaje: "Hola, necesito un contrato de arriendo.",
  },
  "contrato-arriendo-plazo-fijo-vs-indefinido": {
    titulo: "¿Necesitas el contrato de arriendo listo para firmar?",
    mensaje: "Hola, necesito un contrato de arriendo y no sé si me conviene a plazo fijo o indefinido.",
  },
  "arrendatario-no-paga-que-hacer": {
    titulo: "¿Tu arrendatario no te paga?",
    mensaje: "Hola, mi arrendatario no me paga el arriendo y necesito ayuda.",
  },
  "como-recuperar-garantia-arriendo-chile": {
    titulo: "¿No te devuelven la garantía?",
    mensaje: "Hola, no me devuelven la garantía del arriendo y necesito ayuda.",
  },
  "garantia-arriendo-cuanto-es-como-funciona": {
    titulo: "¿Tienes un problema con la garantía?",
    mensaje: "Hola, tengo una duda sobre la garantía de mi arriendo.",
  },
  "garantia-arriendo-discusion": {
    titulo: "¿Tienes un problema con la garantía?",
    mensaje: "Hola, tengo una duda sobre la garantía de mi arriendo.",
  },
  "devolver-departamento-sin-perder-garantia": {
    titulo: "¿Vas a devolver el departamento?",
    mensaje: "Hola, voy a devolver un departamento arrendado y quiero recuperar mi garantía.",
  },
  "mantenciones-arrendatario-arrendador-ley-chile": {
    titulo: "¿No se ponen de acuerdo en quién paga el arreglo?",
    mensaje: "Hola, tengo una duda sobre quién paga una reparación en mi arriendo.",
  },
  "cuanto-puedo-subir-el-arriendo": {
    titulo: "¿Tienes una duda con el alza del arriendo?",
    mensaje: "Hola, tengo una duda sobre el alza de mi arriendo.",
  },
  "reajuste-arriendo-ipc-como-se-calcula": {
    titulo: "¿Tienes una duda con el reajuste del arriendo?",
    mensaje: "Hola, tengo una duda sobre el reajuste de mi arriendo.",
  },
  "ley-devuelveme-mi-casa-21461-desalojo": {
    titulo: "¿Necesitas recuperar tu propiedad?",
    mensaje: "Hola, necesito ayuda para recuperar una propiedad que tengo arrendada.",
  },
  "que-hacer-si-arrendatario-niega-danos": {
    titulo: "¿Te dejaron daños y no los reconocen?",
    mensaje: "Hola, mi arrendatario dejó daños en la propiedad y no los reconoce.",
  },
};

/** "Aviso de término de contrato de arriendo: plazos y carta modelo" → lo que va antes de los dos puntos. */
function tituloCorto(titulo: string): string {
  const i = titulo.indexOf(":");
  return (i > 15 ? titulo.slice(0, i) : titulo).trim();
}

export function whatsappDeArticulo(slug: string, titulo: string): WhatsAppArticulo {
  return (
    POR_SLUG[slug] ?? {
      titulo: "¿Te está pasando esto? Cuéntanos por WhatsApp",
      mensaje: `Hola, leí "${tituloCorto(titulo)}" en CertiFoto y necesito ayuda con mi caso.`,
    }
  );
}
