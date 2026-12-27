/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'contabilizalo.com',
        pathname: '/storage/**',
      },
      {
        protocol: 'https',
        hostname: 'contabilizalo.com',
        pathname: '/media/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: '*.r2.cloudflarestorage.com',
      },
      {
        // R2 public URL (pub-*.r2.dev) — se activa al habilitar acceso público en el bucket
        protocol: 'https',
        hostname: '*.r2.dev',
      },
      {
        // Custom domain para media (ej: media.contabilizalo.com → apunta al bucket R2)
        protocol: 'https',
        hostname: 'media.contabilizalo.com',
      },
    ],
    // El navegador recibe AVIF/WebP; el JPG fuente (1200×630) queda para OG/crawlers.
    formats: ['image/avif', 'image/webp'],
    // Sin 1920: portadas y cards no se muestran a ese tamaño → menos variantes en el optimizador.
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 días
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            // En desarrollo los chunks no llevan hash: un immutable deja scripts viejos.
            value:
              process.env.NODE_ENV === 'production'
                ? 'public, max-age=31536000, immutable'
                : 'no-store, must-revalidate',
          },
        ],
      },
      {
        // Portadas SEO: inmutables por hash en el nombre → cache largo
        source: '/media/images/covers/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400',
          },
        ],
      },
      {
        // Imágenes y archivos copiados desde el legado — cambian raramente
        source: '/media/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=604800, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.contabilizalo.com' }],
        destination: 'https://contabilizalo.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?<vercelHost>.+\\.vercel\\.app)' }],
        destination: 'https://contabilizalo.com/:path*',
        permanent: true,
      },
      {
        source: '/sitemap/xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      // Guías de la Ley 2646 publicadas primero con año en el slug. Nunca salieron a producción.
      {
        source: '/tabla-retencion-fuente-2027',
        destination: '/tabla-retencion-laboral',
        permanent: true,
      },
      {
        source: '/quien-declara-renta-2027',
        destination: '/quien-declara-renta-colombia',
        permanent: true,
      },
      {
        source: '/aportes-salud-2027',
        destination: '/aportes-salud-trabajador',
        permanent: true,
      },
      {
        source: '/exoneracion-parafiscales-2027',
        destination: '/exoneracion-parafiscales',
        permanent: true,
      },
      {
        source: '/conta/blog',
        destination: '/',
        permanent: true,
      },
      {
        source: '/categoria/contabilidad-basica',
        destination: '/guias/contabilidad-excel-tributaria',
        permanent: true,
      },
      {
        source: '/contabilidad-basica/c',
        destination: '/guias/contabilidad-excel-tributaria',
        permanent: true,
      },
      {
        source: '/:slug/c',
        destination: '/categoria/:slug',
        permanent: true,
      },
      // Categoría en JSON local; en Sanity prod aún no existe → hub /consultas
      {
        source: '/categoria/informacion-util',
        destination: '/consultas',
        permanent: true,
      },
      {
        source: '/categoria/curso-contabilidad-avanzada-gratis-colombia',
        destination: '/guias/contabilidad-excel-tributaria',
        permanent: true,
      },
      {
        source: '/curso-de-excel-gratis/c',
        destination: '/categoria/curso-de-excel-gratis',
        permanent: true,
      },
      {
        source: '/curso-de-excel-avanzado-gratis/c',
        destination: '/categoria/curso-de-excel-avanzado-gratis',
        permanent: true,
      },
      {
        source: '/excel-macros-relax-online/c',
        destination: '/categoria/excel-macros-relax-online',
        permanent: true,
      },
      {
        source: '/envivo-excel-masters-pro-01/c',
        destination: '/categoria/envivo-excel-masters-pro-01',
        permanent: true,
      },
      {
        source: '/curso-control-inventarios-en-excel/c',
        destination: '/categoria/curso-control-inventarios-en-excel',
        permanent: true,
      },
      // URL antigua de la app PRO en descripciones de YouTube / Excel → landing ADMIX
      {
        source: '/apps/plantilla-excel-inventarios-pro',
        destination: '/admix',
        permanent: true,
      },
      // Enlace antiguo y mal escrito en descripciones de YouTube
      {
        source: '/cursos/certficados',
        destination: '/cursos/certificados',
        permanent: true,
      },
    ];
  },

  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,

  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default nextConfig;
