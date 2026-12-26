import { getContentRefresh } from '@/lib/contentRefresh';
import { withExcelClassCourseLinks } from '@/lib/excelClassCourseLinks';
import { withReformaNotice, withReformaSeo } from '@/lib/reformaNotices';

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
};

export function getGscWaveOverlay(slug: string): GscWaveOverlay | undefined {
  return GSC_WAVE2_OVERLAYS[slug];
}

/** Inyecta lead+FAQ si el HTML aún no trae el marcador de oleada. */
export function applyGscWaveBodyHtml(slug: string, bodyHtml: string | undefined): string {
  const refresh = getContentRefresh(slug);
  if (refresh) return withReformaNotice(slug, withExcelClassCourseLinks(slug, refresh.bodyHtml));
  const overlay = getGscWaveOverlay(slug);
  const body = bodyHtml || '';
  if (!overlay) return withReformaNotice(slug, withExcelClassCourseLinks(slug, body));
  if (body.includes(`<!-- ${MARKER} -->`)) {
    return withReformaNotice(slug, withExcelClassCourseLinks(slug, body));
  }
  return withReformaNotice(
    slug,
    withExcelClassCourseLinks(
      slug,
      `<!-- ${MARKER} -->\n${overlay.leadHtml}\n<!-- /${MARKER}-lead -->\n` +
        `${body}\n` +
        `<!-- ${MARKER}-faq -->\n${overlay.faqHtml}\n`
    )
  );
}

/** Título visible cuando un overlay o refresh ya reemplazó el del CMS. */
export function overlayPostTitle(slug: string | undefined, title: string): string {
  if (!slug) return title;
  return getContentRefresh(slug)?.title || getGscWaveOverlay(slug)?.title || title;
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
    return withReformaSeo(slug, {
      ...post,
      title: refresh.title,
      seoTitle: refresh.seoTitle,
      seoDescription: refresh.seoDescription,
      seoKeywords: refresh.seoKeywords,
      bodyHtml: withReformaNotice(slug, withExcelClassCourseLinks(slug, refresh.bodyHtml)),
    });
  }
  const overlay = getGscWaveOverlay(slug);
  if (!overlay) {
    return withReformaSeo(slug, {
      ...post,
      bodyHtml: withReformaNotice(slug, withExcelClassCourseLinks(slug, post.bodyHtml)),
    });
  }
  return withReformaSeo(slug, {
    ...post,
    title: overlay.title,
    seoTitle: overlay.seoTitle,
    seoDescription: overlay.seoDescription,
    seoKeywords: overlay.seoKeywords,
    bodyHtml: applyGscWaveBodyHtml(slug, post.bodyHtml),
  });
}
