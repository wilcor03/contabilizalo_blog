import type { Metadata } from 'next';
import { getAllCategories, getPostsBySlugs } from '@/lib/sanity';
import CategoryNav from '@/components/CategoryNav';
import ExcelGuiasHub, { type ExcelHubGroup, type ExcelHubLink } from '@/components/ExcelGuiasHub';
import { AdSenseBanner, AdSenseMultiplex } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import {
  EXCEL_ADMIX_GUIDES,
  EXCEL_LOOSE_ARTICLES,
  EXCEL_LOOSE_GROUPS,
  EXCEL_MAP_PATH,
  EXCEL_MASTERS_ARTICLES,
} from '@/lib/excelCourses';
import { getSiteUrl } from '@/lib/siteUrl';

export const revalidate = 86400;

const TITLE = 'Aprender Excel: cursos, guías y formatos';
const DESCRIPTION =
  'Cursos gratis de Excel e inventarios, artículos de funciones y macros, y formatos para descargar.';

export function generateMetadata(): Metadata {
  const url = `${getSiteUrl()}${EXCEL_MAP_PATH}`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: {
      title: `${TITLE} | Contabilizalo.com`,
      description: DESCRIPTION,
      type: 'website',
      locale: 'es_CO',
      url,
    },
  };
}

async function titlesBySlug(slugs: readonly string[]): Promise<Map<string, string>> {
  const posts = await getPostsBySlugs([...slugs]);
  return new Map(
    posts
      .filter((post) => post.slug?.current)
      .map((post) => [post.slug!.current as string, post.title])
  );
}

function linksFrom(slugs: readonly string[], titles: Map<string, string>): ExcelHubLink[] {
  return slugs.flatMap((slug) => {
    const title = titles.get(slug);
    return title ? [{ href: `/${slug}`, title }] : [];
  });
}

export default async function ExcelGuiasPage() {
  const [allCategories, looseTitles, admixTitles, mastersTitles] = await Promise.all([
    getAllCategories(),
    titlesBySlug(EXCEL_LOOSE_ARTICLES),
    titlesBySlug(EXCEL_ADMIX_GUIDES),
    titlesBySlug(EXCEL_MASTERS_ARTICLES),
  ]);
  const groups: ExcelHubGroup[] = EXCEL_LOOSE_GROUPS.map((group) => ({
    id: group.id,
    title: group.title,
    items: linksFrom(group.slugs, looseTitles),
  })).filter((group) => group.items.length > 0);
  const admix = linksFrom(EXCEL_ADMIX_GUIDES, admixTitles);
  const masters = linksFrom(EXCEL_MASTERS_ARTICLES, mastersTitles);

  const slotCategoryTop = adsenseSlots.categoryTop();
  const slotCategoryEnd = adsenseSlots.categoryEnd();
  const url = `${getSiteUrl()}${EXCEL_MAP_PATH}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: getSiteUrl() },
              { '@type': 'ListItem', position: 2, name: 'Excel', item: url },
            ],
          }),
        }}
      />
      <div className="container-blog py-6">
        <nav aria-label="Ruta de navegación" className="mb-4 text-sm text-gray-400">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <a href="/" className="hover:text-brand-600">
                Inicio
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="truncate text-gray-600">Excel</li>
          </ol>
        </nav>

        <ExcelGuiasHub groups={groups} admix={admix} masters={masters} />

        <div className="mt-8">
          <CategoryNav categories={allCategories} activeSlug="curso-de-excel-gratis" />
        </div>

        {slotCategoryTop ? (
          <div className="mt-8">
            <AdSenseBanner adSlot={slotCategoryTop} />
          </div>
        ) : null}

        {slotCategoryEnd ? <AdSenseMultiplex adSlot={slotCategoryEnd} /> : null}
      </div>
    </>
  );
}
