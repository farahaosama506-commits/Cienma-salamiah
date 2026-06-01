/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  // إزالة swcMinify لأنها غير مدعومة في Turbopack
  
  // تحديث images.domains إلى remotePatterns
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        pathname: '/t/p/**',
      },
      {
        protocol: 'https',
        hostname: 'www.themoviedb.org',
        pathname: '/t/p/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  
  httpAgentOptions: {
    keepAlive: true,
  },
  
  // إعدادات Turbopack (بدلاً من webpack)
  turbopack: {
    // قواعد معالجة الملفات
    rules: {
      // تحسين معالجة الصور
      '*.{jpg,jpeg,png,gif,webp,avif}': {
        type: 'asset',
      },
      // تحسين معالجة SVG
      '*.svg': {
        type: 'asset',
      },
    },
    // تحسين دقة imports
    resolveExtensions: ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'],
    // إضافة Debug IDs للتطوير
    debugIds: process.env.NODE_ENV === 'development',
  },
  
  // تحسين الأداء
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
  
  // ميزات تجريبية محسنة
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['react', 'react-dom', 'framer-motion'],
  },
}

module.exports = nextConfig