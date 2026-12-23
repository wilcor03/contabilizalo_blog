import { getContentRefresh } from '@/lib/contentRefresh';

/**
 * Overlays SEO oleada 2 — se aplican en render sobre posts Sanity/local
 * (útil cuando aún no hay SANITY_API_TOKEN de escritura).
 */
export type GscWaveOverlay = {
  title: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  leadHtml: string;
  faqHtml: string;
};

const MARKER = 'gsc-wave2';

export const GSC_WAVE2_OVERLAYS: Record<string, GscWaveOverlay> = {
  'contabilizacion-de-gastos-por-publicidad-y-propaganda': {
    title: 'Contabilización de gastos de publicidad y propaganda',
    seoTitle: 'Contabilizar publicidad y propaganda — asiento contable',
    seoDescription:
      'Cómo contabilizar gastos de publicidad y propaganda en Colombia: cuenta, asiento ejemplo, IVA y tip práctico Contabilizalo.',
    seoKeywords: [
      'contabilizacion gastos publicidad',
      'propaganda contabilidad',
      'asiento publicidad',
      'gastos de publicidad',
    ],
    leadHtml: `<p><strong>Respuesta rápida:</strong> los gastos de <strong>publicidad y propaganda</strong>
se registran como gasto del período (no como activo), normalmente en una cuenta de
gastos de ventas/administración, con el IVA descontable si aplica y tienes soporte
(factura). Abajo el asiento y el detalle.</p>
<p>Plantillas: <a href="/descargas">/descargas</a> ·
<a href="/herramientas">/herramientas</a>.</p>`,
    faqHtml: `<h2>Preguntas frecuentes</h2>
<h3>¿Publicidad se capitaliza o se gasta?</h3>
<p>En la práctica PyME suele <strong>gastarse</strong> en el período. Solo en casos especiales
(campañas con criterios de activo intangible) conviene revisar con el contador.</p>
<h3>¿Qué documento soporte necesito?</h3>
<p>Factura electrónica o documento equivalente; conserva el medio (pauta, contrato, pantallazo).</p>`,
  },
  '33-como-se-contabilizan-los-sobrantes-en-caja': {
    title: 'Cómo contabilizar sobrantes en caja',
    seoTitle: 'Sobrantes en caja — asiento contable y ejemplo',
    seoDescription:
      'Qué hacer cuando hay sobrante en caja: asiento contable, diferencia de caja y control diario. Guía Contabilizalo con ejemplo.',
    seoKeywords: [
      'sobrantes en caja',
      'contabilizar sobrante caja',
      'diferencia de caja',
      'asiento sobrante',
    ],
    leadHtml: `<p><strong>Respuesta rápida:</strong> un <strong>sobrante en caja</strong> es cuando el
efectivo físico supera el saldo contable. Se registra aumentando el efectivo y acreditando
una cuenta de ingresos/otros (o diferencia de caja) según tu política, con el soporte del
arqueo.</p>
<p>Relacionado: <a href="/30-reembolso-de-caja-menor-y-su-contabilizacion">reembolso de caja menor</a>
y formato en <a href="/descargas">/descargas</a>.</p>`,
    faqHtml: `<h2>Preguntas frecuentes</h2>
<h3>¿Sobrante y faltante se tratan igual?</h3>
<p>No: el sobrante suele ir a ingreso/otro; el faltante a gasto o cuenta por cobrar al
responsable, según el reglamento interno.</p>
<h3>¿Cada cuánto hacer arqueo?</h3>
<p>Diario o al cierre de turno si hay movimiento alto de efectivo.</p>`,
  },
  'sumarsiconjunto-sumar-con-multiples-condiciones-en-excel': {
    title: 'SUMAR.SI.CONJUNTO en Excel: sumar con varias condiciones',
    seoTitle: 'SUMAR.SI.CONJUNTO Excel — varias condiciones (ejemplo)',
    seoDescription:
      'Cómo usar SUMAR.SI.CONJUNTO en Excel para sumar con múltiples criterios. Sintaxis, ejemplo contable y tip Contabilizalo.',
    seoKeywords: [
      'sumar.si.conjunto',
      'sumar si conjunto excel',
      'sumar con varias condiciones excel',
      'sumifs español',
    ],
    leadHtml: `<p><strong>Respuesta rápida:</strong> <strong>SUMAR.SI.CONJUNTO</strong> (SUMIFS) suma
valores que cumplen <em>varias</em> condiciones a la vez. Sintaxis típica:
<code>SUMAR.SI.CONJUNTO(rango_suma; rango1; criterio1; rango2; criterio2…)</code>.</p>
<p>Útil en contabilidad para totales por cuenta + mes. Más:
<a href="/herramientas">herramientas</a> Contabilizalo.</p>`,
    faqHtml: `<h2>Preguntas frecuentes</h2>
<h3>¿Diferencia con SUMAR.SI?</h3>
<p><strong>SUMAR.SI</strong> admite un criterio; <strong>SUMAR.SI.CONJUNTO</strong> admite varios.</p>
<h3>¿Los rangos deben medir lo mismo?</h3>
<p>Sí: cada rango de criterio debe tener el mismo tamaño (mismas filas) que el rango a sumar.</p>`,
  },
  '8-contabilizacion-gastos-del-registro-mercantil': {
    title: 'Contabilización de gastos del registro mercantil',
    seoTitle: 'Gastos registro mercantil — cómo contabilizarlos',
    seoDescription:
      'Cómo contabilizar los gastos de registro mercantil en Colombia: asiento, cuenta sugerida y tip Contabilizalo.',
    seoKeywords: [
      'contabilizacion registro mercantil',
      'gastos registro mercantil',
      'asiento registro mercantil',
      'camara de comercio contabilidad',
    ],
    leadHtml: `<p><strong>Respuesta rápida:</strong> los pagos de <strong>registro mercantil</strong>
(matrícula, renovación, certificados) se registran como <strong>gasto</strong> del período
(administrativos), con el soporte de la factura o recibo de la cámara de comercio. Abajo el
asiento típico.</p>
<p>Más asientos y plantillas: <a href="/descargas">/descargas</a>.</p>`,
    faqHtml: `<h2>Preguntas frecuentes</h2>
<h3>¿Es gasto o activo?</h3>
<p>Para renovación anual y trámites ordinarios: <strong>gasto</strong>. Casos de constitución
pueden ir a gastos de organización según política y NIIF aplicables.</p>
<h3>¿Lleva IVA?</h3>
<p>Depende del concepto y del documento; revisa la factura de la cámara o del tercero.</p>`,
  },
  'como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso': {
    title: 'Formulario 300 de IVA: liquidar y diligenciar paso a paso',
    seoTitle: 'Formulario 300 IVA DIAN — liquidación paso a paso',
    seoDescription:
      'Cómo liquidar y diligenciar el formulario 300 de IVA en Colombia: pasos, bases y tip Contabilizalo. Verifica siempre en DIAN.',
    seoKeywords: [
      'formulario 300',
      'formulario 300 dian',
      'liquidar iva formulario 300',
      'diligenciar formulario 300',
    ],
    leadHtml: `<p><strong>Respuesta rápida:</strong> el <strong>formulario 300</strong> es la declaración
de IVA ante la DIAN. Se liquida con IVA generado, IVA descontable, saldos a favor/pagar y
se presenta en los plazos del calendario tributario. Esta guía orienta el diligenciamiento;
confirma casillas y fechas en la normativa vigente.</p>
<p><a href="/herramientas/calendario-tributario">Calendario tributario</a> ·
<a href="/consultas">/consultas</a>.</p>`,
    faqHtml: `<h2>Preguntas frecuentes</h2>
<h3>¿Quién debe presentar el 300?</h3>
<p>Responsables de IVA según el Estatuto Tributario y su calidad. Si dudas, valida con tu contador o la DIAN.</p>
<h3>¿Sirve un Excel como declaración?</h3>
<p>No: el Excel ayuda a <em>calcular</em>; la declaración oficial se presenta en los canales DIAN.</p>`,
  },
  'que-es-el-rut-registro-unico-tributario': {
    title: 'Qué es el RUT y para qué sirve',
    seoTitle: 'RUT DIAN: qué es, para qué sirve y quién debe inscribirse',
    seoDescription:
      'El RUT es el registro de la DIAN donde quedan el NIT y las obligaciones tributarias. Sirve para declarar, facturar y retener. Consulta vigente 2026.',
    seoKeywords: [
      'qué es el rut',
      'rut dian',
      'registro unico tributario',
      'para qué sirve el rut',
    ],
    leadHtml: `<p><strong>Respuesta rápida:</strong> el <strong>RUT</strong> es el Registro Único Tributario de la DIAN. Allí quedan inscritos el NIT y las responsabilidades: renta, IVA, retención u otras. Sin esa inscripción no puedes cumplir varias obligaciones formales.</p>
<p>El último dígito del NIT, sin el dígito de verificación, define muchas fechas. Vencimientos de enero 2027: <a href="/vencimientos-dian-enero-2027">tabla por NIT</a>.</p>`,
    faqHtml: `<h2>Preguntas frecuentes</h2>
<h3>¿El RUT y el NIT son lo mismo?</h3>
<p>El NIT es el número. El RUT es el registro donde ese número queda asociado a tus datos y responsabilidades.</p>
<h3>¿Toda persona natural debe tener RUT?</h3>
<p>Deben inscribirse quienes la norma obliga, por ejemplo responsables de IVA, declarantes o agentes de retención. Si solo necesitas el número para un trámite, confirma en la DIAN si ya estás inscrito.</p>`,
  },
  '9-contabilizacion-de-gastos-pagados-por-anticipado': {
    title: 'Contabilización de gastos pagados por anticipado',
    seoTitle: 'Gastos pagados por anticipado — asiento y amortización',
    seoDescription:
      'Cómo contabilizar gastos pagados por anticipado: activo, amortización mensual y ejemplo Contabilizalo.',
    seoKeywords: [
      'gastos pagados por anticipado',
      'contabilizacion gastos anticipados',
      'amortizacion gasto anticipado',
      'asiento gasto anticipado',
    ],
    leadHtml: `<p><strong>Respuesta rápida:</strong> un <strong>gasto pagado por anticipado</strong>
(seguros, arriendos, licencias) se registra primero como <strong>activo</strong> y luego se
lleva a gasto mes a mes (amortización) según el tiempo de cobertura.</p>
<p>Más ejemplos en <a href="/descargas">/descargas</a>.</p>`,
    faqHtml: `<h2>Preguntas frecuentes</h2>
<h3>¿Cuándo va directo a gasto?</h3>
<p>Si el beneficio es del mismo período corto y el importe es inmaterial, a veces se gasta de
inmediato; si cubre varios meses, usa anticipado + amortización.</p>
<h3>¿Qué soporte guardar?</h3>
<p>Póliza, contrato o factura y el cálculo de la cuota mensual.</p>`,
  },
};

export function getGscWaveOverlay(slug: string): GscWaveOverlay | undefined {
  return GSC_WAVE2_OVERLAYS[slug];
}

/** Inyecta lead+FAQ si el HTML aún no trae el marcador de oleada. */
export function applyGscWaveBodyHtml(slug: string, bodyHtml: string | undefined): string {
  const refresh = getContentRefresh(slug);
  if (refresh) return refresh.bodyHtml;
  const overlay = getGscWaveOverlay(slug);
  const body = bodyHtml || '';
  if (!overlay) return body;
  if (body.includes(`<!-- ${MARKER} -->`)) return body;
  return (
    `<!-- ${MARKER} -->\n${overlay.leadHtml}\n<!-- /${MARKER}-lead -->\n` +
    `${body}\n` +
    `<!-- ${MARKER}-faq -->\n${overlay.faqHtml}\n`
  );
}

/** Copia superficial del post con SEO + body de oleada 2. */
export function applyGscWaveToPost<T extends {
  slug?: { current?: string };
  title?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  bodyHtml?: string;
}>(post: T): T {
  const slug = post.slug?.current;
  if (!slug) return post;
  const refresh = getContentRefresh(slug);
  if (refresh) {
    return {
      ...post,
      title: refresh.title,
      seoTitle: refresh.seoTitle,
      seoDescription: refresh.seoDescription,
      seoKeywords: refresh.seoKeywords,
      bodyHtml: refresh.bodyHtml,
    };
  }
  const overlay = getGscWaveOverlay(slug);
  if (!overlay) return post;
  return {
    ...post,
    title: overlay.title,
    seoTitle: overlay.seoTitle,
    seoDescription: overlay.seoDescription,
    seoKeywords: overlay.seoKeywords,
    bodyHtml: applyGscWaveBodyHtml(slug, post.bodyHtml),
  };
}
