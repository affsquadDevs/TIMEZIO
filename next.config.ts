import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { locales } from "./i18n/routing";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  /* config options here */
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      // Canonicalize apex -> www with a permanent (301) redirect.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'timezio.com' }],
        destination: 'https://www.timezio.com/:path*',
        permanent: true,
      },
      // GMT and UTC use the same source zone in the converter.
      { source: '/convert/gmt-to-est', destination: '/convert/utc-to-est', permanent: true },
      { source: `/:locale(${locales.join('|')})/convert/gmt-to-est`, destination: '/:locale/convert/utc-to-est', permanent: true },
      // The about-timezio post duplicated /about — consolidate.
      { source: '/blog/about-timezio', destination: '/about', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/ads.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
