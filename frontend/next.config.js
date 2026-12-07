/** @type {import('next').NextConfig} */
if (
  process.env.NODE_ENV === "production" &&
  (Boolean(process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST) ||
    Boolean(process.env.FIREBASE_AUTH_EMULATOR_HOST) ||
    process.env.NEXT_PUBLIC_DEV_AUTH_MODE === "true" ||
    process.env.DEV_AUTH_MODE === "true" ||
    process.env.LEXI_MOCK_MODE === "true")
) {
  throw new Error(
    "SECURITY BLOCK: Production builds cannot run with Firebase Auth Emulator, DEV_AUTH_MODE, or LEXI_MOCK_MODE enabled."
  );
}

const nextConfig = {
  output: 'standalone',
  reactStrictMode: false,
  turbopack: {},
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || '/api/v1',
    NEXT_PUBLIC_FIREBASE_API_KEY:
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
      process.env.FIREBASE_API_KEY ||
      'AIzaSyDummyKeyForStaticPrerenderingBuild123',
    NEXT_PUBLIC_FIREBASE_PROJECT_ID:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
      process.env.FIREBASE_PROJECT_ID ||
      'medimage-build',
  },
  async headers() {
    const devEmulatorConnect =
      process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST
        ? ' http://127.0.0.1:9099 http://localhost:9099 http://127.0.0.1:8000 http://localhost:8000 http://localhost:8079 http://127.0.0.1:8079'
        : '';
    const securityHeaders = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
      {
        key: 'Content-Security-Policy',
        value:
          `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://apis.google.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net; font-src 'self' data: https://fonts.gstatic.com https://cdn.jsdelivr.net; img-src 'self' data: blob: https:; media-src 'self' blob: https://res.cloudinary.com https://*.supabase.co; frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com; connect-src 'self' https: wss:${devEmulatorConnect}; frame-ancestors 'none'; base-uri 'self'; form-action 'self';`,
      },
    ];
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  async rewrites() {
    const backendOrigin = (process.env.BACKEND_ORIGIN || 'http://127.0.0.1:8000').replace(/\/$/, '');
    return [
      {
        source: '/health',
        destination: `${backendOrigin}/health`,
      },
    ];
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Disable persistent pack file cache to prevent OneDrive file-locking ENOENT errors on *.pack.gz
      config.cache = false;
    }
    return config;
  },
};

module.exports = nextConfig;

if (process.env.NODE_ENV === 'development' && !process.env.RENDER) {
  import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev()).catch(() => {});
}
