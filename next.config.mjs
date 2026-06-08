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
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400,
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
            value: 'public, max-age=31536000, immutable',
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
