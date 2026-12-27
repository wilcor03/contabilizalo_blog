import type { MetadataRoute } from 'next';
import {
  getAllPostsForSitemap,
  getAllCategories,
  getCategoryPaginatedSitemapPages,
} from '@/lib/sanity';
import { getSiteUrl } from '@/lib/siteUrl';
import {
  CONTABILIDAD_BASICA_MAP_PATH,
  CONTABILIDAD_BASICA_SLUG,
  courseLessonOrder,
  courseLessonPath,
} from '@/lib/contabilidadBasicaCourse';
import {
  NOMINA_LABORAL_COURSE_PATH,
  nominaLaboralLessonOrder,
  nominaLaboralLessonPath,
} from '@/lib/nominaLaboralCourse';
import {
  EXCEL_MAP_PATH,
  excelCategoryRedirect,
  isExcelCategorySlug,
} from '@/lib/excelCourses';

/**
 * Sitemap automático (Next.js MetadataRoute).
 * Incluye: inicio, categorías, páginas paginadas de categoría (`/pagina/n`), y posts.
 */
export const revalidate = false;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();

  const [posts, categories, categoryPages] = await Promise.all([
    getAllPostsForSitemap(),
    getAllCategories(),
    getCategoryPaginatedSitemapPages(),
  ]);

  const safePosts = posts ?? [];
  const safeCategories = categories ?? [];

  const postUrls: MetadataRoute.Sitemap = safePosts.map((post) => ({
    url: `${siteUrl}/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const categoryUrls: MetadataRoute.Sitemap = safeCategories
    .filter(
      (cat) =>
        cat.slug.current !== 'guias-contabilidad' &&
        cat.slug.current !== 'curso-contabilidad-avanzada-gratis-colombia' &&
        !excelCategoryRedirect(cat.slug.current)
    )
    .map((cat) => ({
      url:
        cat.slug.current === CONTABILIDAD_BASICA_SLUG
          ? `${siteUrl}${CONTABILIDAD_BASICA_MAP_PATH}`
          : `${siteUrl}/categoria/${cat.slug.current}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

  const categoryPagedUrls: MetadataRoute.Sitemap = categoryPages
    .filter(
      ({ slug }) =>
        slug !== 'guias-contabilidad' &&
        slug !== 'curso-contabilidad-avanzada-gratis-colombia' &&
        slug !== 'curso-nomina-y-laboral-gratis-en-video-online' &&
        slug !== CONTABILIDAD_BASICA_SLUG &&
        !isExcelCategorySlug(slug) &&
        !excelCategoryRedirect(slug)
    )
    .map(({ slug, page }) => ({
      url: `${siteUrl}/categoria/${slug}/pagina/${page}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.55,
    }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteUrl}/descargas`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/admix`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}${EXCEL_MAP_PATH}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/curso-gratis/contabilidad-basica`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...courseLessonOrder().map((slug) => ({
      url: `${siteUrl}${courseLessonPath(slug)}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${siteUrl}${NOMINA_LABORAL_COURSE_PATH}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...nominaLaboralLessonOrder().map((slug) => ({
      url: `${siteUrl}${nominaLaboralLessonPath(slug)}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${siteUrl}/cursos/certificados`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/cursos/contabilidad-excel-macros`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/cursos/power-pivot-dax-gratis`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/cursos/macros-vba-excel`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/cursos/grabadora-macros-excel`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/cursos/web-scraping-excel`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/cursos/excel-power-query-power-pivot`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/consultas`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/herramientas`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/herramientas/digito-verificacion-nit`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/herramientas/convertidor-uvt`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/herramientas/sancion-minima-uvt`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/herramientas/calculadora-4x1000`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/herramientas/calculadora-prima-servicios`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/herramientas/calculadora-soat-moto`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/herramientas/impuesto-vehicular`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/herramientas/topes-renta-uvt`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/herramientas/calendario-tributario`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/herramientas/puc`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/herramientas/retencion-fuente-asientos`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/trm-dolar-hoy`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/salario-minimo-colombia`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/salario-minimo-2027`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/auxilio-transporte-2027`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${siteUrl}/prima-servicios-diciembre-2026`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/costo-empleado-salario-minimo-2027`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${siteUrl}/salario-minimo-2027-neto`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${siteUrl}/intereses-cesantias-2027`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.87,
    },
    {
      url: `${siteUrl}/cesantias-2026-consignacion`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.87,
    },
    {
      url: `${siteUrl}/quien-declara-renta-colombia`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${siteUrl}/nuevos-obligados-declarar-renta`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/valor-uvt-colombia`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/vencimientos-dian-enero-2027`,
      lastModified: new Date('2026-12-22'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/nomina-electronica-plazos`,
      lastModified: new Date('2026-12-22'),
      changeFrequency: 'monthly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/reforma-tributaria-colombia`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${siteUrl}/reforma-tributaria-2027`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${siteUrl}/tabla-retencion-laboral`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.87,
    },
    {
      url: `${siteUrl}/alivio-sanciones-dian-2027`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.87,
    },
    {
      url: `${siteUrl}/aportes-salud-trabajador`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.87,
    },
    {
      url: `${siteUrl}/exoneracion-parafiscales`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.87,
    },
    {
      url: `${siteUrl}/iva-compras-shein-temu-colombia`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/documento-soporte-dian`,
      lastModified: new Date('2026-12-22'),
      changeFrequency: 'monthly',
      priority: 0.84,
    },
    {
      url: `${siteUrl}/formulario-220-certificado-ingresos-retenciones`,
      lastModified: new Date('2026-12-22'),
      changeFrequency: 'monthly',
      priority: 0.84,
    },
    {
      url: `${siteUrl}/iva-licores`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/iva-celulares-computadores`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/impuesto-al-patrimonio`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/4x1000-cuentas-propias`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/tabla-renta-personas`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/dividendos-personas-naturales`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/sobretasa-renta-empresas`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/seguridad-social-contratistas`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/normalizacion-tributaria-2027`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      url: `${siteUrl}/mutuo-acuerdo-dian-2027`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    ...categoryUrls,
    ...categoryPagedUrls,
    ...postUrls,
  ];
}
