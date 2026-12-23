import type { MetadataRoute } from 'next';
import {
  getAllPostsForSitemap,
  getAllCategories,
  getCategoryPaginatedSitemapPages,
} from '@/lib/sanity';
import { getSiteUrl } from '@/lib/siteUrl';

/**
 * Sitemap automático (Next.js MetadataRoute).
 * Incluye: inicio, categorías, páginas paginadas de categoría (`?page=n`), y posts.
 */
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

  const categoryUrls: MetadataRoute.Sitemap = safeCategories.map((cat) => ({
    url: `${siteUrl}/categoria/${cat.slug.current}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const categoryPagedUrls: MetadataRoute.Sitemap = categoryPages.map(({ slug, page }) => ({
    url: `${siteUrl}/categoria/${slug}?page=${page}`,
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
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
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
      lastModified: new Date('2026-12-22'),
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${siteUrl}/iva-compras-shein-temu-colombia`,
      lastModified: new Date('2026-12-22'),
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
    ...categoryUrls,
    ...categoryPagedUrls,
    ...postUrls,
  ];
}
