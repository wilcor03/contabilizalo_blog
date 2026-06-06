import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // ---------------------------------------------------------------------------
  // Imágenes
  // ---------------------------------------------------------------------------
  images: {
    remotePatterns: [
      // Dominio actual del blog (imágenes migradas que siguen en el servidor Laravel)
      {
        protocol: 'https',
        hostname: 'contabilizalo.com',
        pathname: '/storage/**',
      },
      // Archivos e imágenes migrados a public/media/ (mismo dominio en prod)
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
      // CDN de Sanity para imágenes subidas al CMS nuevo
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      },
      // Cloudflare R2 (si se usa para migrar imágenes al CDN)
      {
        protocol: 'https',
        hostname: '*.r2.cloudflarestorage.com',
      },
    ],
    // Formatos modernos para máxima compresión
    formats: ['image/avif', 'image/webp'],
    // Tamaños de breakpoints para srcset responsivo
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Minimizar tamaño de imágenes con calidad alta pero no máxima
    minimumCacheTTL: 86400, // 24 horas de caché en Vercel
  },

  // ---------------------------------------------------------------------------
  // Headers de seguridad y SEO
  // ---------------------------------------------------------------------------
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Previene clickjacking
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Evita MIME-type sniffing
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Referrer para analytics
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Permissions policy (desactivar APIs no usadas)
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        // Cachear assets estáticos agresivamente
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // ---------------------------------------------------------------------------
  // Redirects 301 para preservar SEO de la migración
  // ---------------------------------------------------------------------------
  async redirects() {
    return [
      // El sitemap antiguo de Laravel
      {
        source: '/sitemap/xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      // El blog landing del sitio anterior
      {
        source: '/conta/blog',
        destination: '/',
        permanent: true,
      },
      // Categorías: Laravel usaba /{category-slug}/c, ahora /categoria/{slug}
      // Agregar aquí los slugs reales de las 13 categorías
      {
        source: '/:slug/c',
        destination: '/categoria/:slug',
        permanent: true,
      },
      // Descarga de archivos: redirigir al nuevo storage
      // {
      //   source: '/file-download/:id',
      //   destination: '/api/download/:id',
      //   permanent: false,
      // },
    ];
  },

  // ---------------------------------------------------------------------------
  // Otras optimizaciones
  // ---------------------------------------------------------------------------
  compress: true,
  poweredByHeader: false, // Elimina el header X-Powered-By: Next.js

  // Habilitar React strict mode para detectar problemas en desarrollo
  reactStrictMode: true,

  // Logging en desarrollo
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default nextConfig;
