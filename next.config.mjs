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
        source: '/sitemap/xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/conta/blog',
        destination: '/',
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
      // URLs antiguas en descripciones de YouTube / Excel → landing ADMIX
      {
        source: '/descarga-gratis-plantilla-excel-avanzada-control-inventario',
        destination: '/admix',
        permanent: true,
      },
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
