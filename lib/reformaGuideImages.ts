export interface ReformaGuideImage {
  src: string;
  alt: string;
  photographer: string;
  page: string;
  width: 1200;
  height: 630;
}

const LICENSE_PAGE = 'https://www.pexels.com/license/';

function photo(
  file: string,
  alt: string,
  photographer: string,
  page: string,
): ReformaGuideImage {
  return {
    src: `/covers/${file}`,
    alt,
    photographer,
    page,
    width: 1200,
    height: 630,
  };
}

/** Una foto de Pexels por guía. La licencia permite uso comercial en el blog. */
export const REFORMA_GUIDE_IMAGES: Record<string, ReformaGuideImage> = {
  '/tabla-renta-personas': photo(
    'reforma-tabla-renta-1200x630.jpg',
    'Calculadora sobre documentos y gráficas en un escritorio de trabajo',
    'Jakub Zerdzicki',
    'https://www.pexels.com/photo/a-calculator-on-a-desk-20552572/',
  ),
  '/dividendos-personas-naturales': photo(
    'reforma-dividendos-1200x630.jpg',
    'Frasco de vidrio lleno de monedas con una planta pequeña encima',
    'Towfiqu barbhuiya',
    'https://www.pexels.com/photo/close-up-shot-of-a-jar-with-coins-9755390/',
  ),
  '/iva-licores': photo(
    'reforma-iva-licores-1200x630.jpg',
    'Botellas de vino acostadas en estantes de una tienda',
    'Joel Zar',
    'https://www.pexels.com/photo/bottles-of-wine-lying-on-shelves-in-wine-store-15527037/',
  ),
  '/iva-celulares-computadores': photo(
    'reforma-iva-celulares-1200x630.jpg',
    'Celular con pantalla en blanco junto a papeles sobre un escritorio de madera',
    'Jakub Zerdzicki',
    'https://www.pexels.com/photo/minimalist-wooden-desk-with-smartphone-and-papers-36658027/',
  ),
  '/impuesto-al-patrimonio': photo(
    'reforma-patrimonio-1200x630.jpg',
    'Casa de madera en miniatura, llaves y un contrato sobre la mesa',
    'Atlantic Ambience',
    'https://www.pexels.com/photo/wooden-house-moder-keys-and-contract-on-table-12955837/',
  ),
  '/4x1000-cuentas-propias': photo(
    'reforma-4x1000-1200x630.jpg',
    'Persona que sostiene una tarjeta bancaria junto a un celular',
    'Phasha 360',
    'https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-bank-card-5063497/',
  ),
  '/sobretasa-renta-empresas': photo(
    'reforma-sobretasa-1200x630.jpg',
    'Documentos financieros, gráficas y una calculadora sobre una mesa',
    'RDNE Stock project',
    'https://www.pexels.com/photo/marketing-exit-desk-notebook-7414218/',
  ),
  '/seguridad-social-contratistas': photo(
    'reforma-contratistas-1200x630.jpg',
    'Mano que firma un contrato con un bolígrafo',
    'Cytonn Photography',
    'https://www.pexels.com/photo/person-signing-paper-955393/',
  ),
  '/normalizacion-tributaria-2027': photo(
    'reforma-normalizacion-1200x630.jpg',
    'Monedas que caen dentro de un frasco de vidrio',
    'Nataliya Vaitkevich',
    'https://www.pexels.com/photo/coins-in-a-jar-6863252/',
  ),
  '/mutuo-acuerdo-dian-2027': photo(
    'reforma-mutuo-acuerdo-1200x630.jpg',
    'Dos personas revisan un documento en una mesa',
    'Mikhail Nilov',
    'https://www.pexels.com/photo/man-and-woman-sitting-at-table-with-documents-6963057/',
  ),
  '/tabla-retencion-laboral': photo(
    'reforma-retencion-laboral-1200x630.jpg',
    'Calculadora negra, lapicero rojo y papeles sobre una mesa blanca',
    'Tara Winstead',
    'https://www.pexels.com/photo/a-black-calculator-beside-a-ball-pen-7111552/',
  ),
  '/alivio-sanciones-dian-2027': photo(
    'reforma-alivio-sanciones-1200x630.jpg',
    'Mazo de madera y un libro jurídico sobre una mesa',
    'Towfiqu barbhuiya',
    'https://www.pexels.com/photo/brown-gavel-8693379/',
  ),
  '/aportes-salud-trabajador': photo(
    'reforma-aportes-salud-1200x630.jpg',
    'Estetoscopio, hoja en blanco y bolígrafo sobre una superficie azul',
    'Tara Winstead',
    'https://www.pexels.com/photo/black-stethoscope-near-the-blank-paper-7722680/',
  ),
  '/exoneracion-parafiscales': photo(
    'reforma-parafiscales-1200x630.jpg',
    'Dos personas revisan documentos de trabajo en una oficina',
    'Pavel Danilyuk',
    'https://www.pexels.com/photo/people-working-at-the-office-together-7654129/',
  ),
  '/reforma-tributaria-2027': photo(
    'reforma-2027-1200x630.jpg',
    'Libro de derecho sobre un escritorio junto a papeles',
    'Mikhail Nilov',
    'https://www.pexels.com/photo/a-law-book-on-a-wooden-desk-beside-papers-8731036/',
  ),
  '/reforma-tributaria-colombia': photo(
    'reforma-2026-1200x630.jpg',
    'Pilas de documentos archivados en un sistema de carpetas',
    'Antoni Shkraba',
    'https://www.pexels.com/photo/pile-of-documents-in-close-up-photography-6620969/',
  ),
  '/quien-declara-renta-colombia': photo(
    'reforma-quien-declara-1200x630.jpg',
    'Persona que revisa documentos con una calculadora en la mano',
    'Mikhail Nilov',
    'https://www.pexels.com/photo/person-holding-calculator-checking-on-documents-8297030/',
  ),
  '/nuevos-obligados-declarar-renta': photo(
    'reforma-nuevos-obligados-1200x630.jpg',
    'Persona que lee un documento junto a un computador portátil',
    'Michael Burrows',
    'https://www.pexels.com/photo/ethnic-man-reading-document-and-working-on-laptop-7128952/',
  ),
};

export function reformaGuideImage(path: string): ReformaGuideImage | undefined {
  return REFORMA_GUIDE_IMAGES[path];
}

const DOWNLOAD_COVER_CREDITS: Record<string, { photographer: string; page: string }> = {
  '/covers/reforma-tabla-renta-excel-1200x630.jpg': {
    photographer: 'Jakub Zerdzicki',
    page: 'https://www.pexels.com/photo/counting-bills-accountant-table-with-glasses-and-calculator-16098005/',
  },
  '/covers/reforma-iva-licores-excel-1200x630.jpg': {
    photographer: 'Cup of Couple',
    page: 'https://www.pexels.com/photo/a-bottle-and-a-glass-of-wine-on-a-wooden-bench-8473209/',
  },
  '/covers/reforma-patrimonio-excel-1200x630.jpg': {
    photographer: 'Jakub Zerdzicki',
    page: 'https://www.pexels.com/photo/new-home-keys-27641056/',
  },
  '/covers/reforma-contratistas-excel-1200x630.jpg': {
    photographer: 'Mikhail Nilov',
    page: 'https://www.pexels.com/photo/a-person-signing-a-document-in-close-up-shot-8730987/',
  },
  '/covers/reforma-normalizacion-excel-1200x630.jpg': {
    photographer: 'Adil Khan Marwat',
    page: 'https://www.pexels.com/photo/a-pile-of-old-paper-files-17846111/',
  },
  '/covers/reforma-cierre-dian-excel-1200x630.jpg': {
    photographer: 'Pavel Danilyuk',
    page: 'https://www.pexels.com/photo/close-up-shot-of-document-folders-on-wooden-surface-7654130/',
  },
};

export function reformaCoverCredit(src: string | undefined) {
  if (!src) return undefined;
  const guide = Object.values(REFORMA_GUIDE_IMAGES).find((image) => image.src === src);
  if (guide) return { photographer: guide.photographer, page: guide.page };
  return DOWNLOAD_COVER_CREDITS[src];
}

export function reformaGuideOgImages(path: string) {
  const image = reformaGuideImage(path);
  if (!image) {
    return [{ url: '/og-default.jpg', width: 1200, height: 630, alt: 'Contabilizalo.com' }];
  }
  return [{ url: image.src, width: image.width, height: image.height, alt: image.alt }];
}

export function reformaGuideTwitterImages(path: string) {
  const image = reformaGuideImage(path);
  return image ? [image.src] : ['/og-default.jpg'];
}

export function reformaGuideImageJsonLd(path: string, base: string) {
  const image = reformaGuideImage(path);
  if (!image) return undefined;
  const url = `${base.replace(/\/$/, '')}${image.src}`;
  return {
    '@type': 'ImageObject',
    url,
    contentUrl: url,
    width: image.width,
    height: image.height,
    encodingFormat: 'image/jpeg',
    caption: image.alt,
    description: image.alt,
    creditText: `${image.photographer} / Pexels`,
    copyrightNotice: `Pexels License. Photo by ${image.photographer}`,
    acquireLicensePage: LICENSE_PAGE,
    creator: { '@type': 'Person', name: image.photographer },
  };
}
