/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Card photos are copied from Google Drive into Vercel Blob by /api/refresh.
    remotePatterns: [new URL('https://*.public.blob.vercel-storage.com/**')],
    formats: ['image/avif', 'image/webp'],
    // Photo URLs are versioned, so an optimized copy never goes stale. Keep it
    // 31 days so the optimizer rarely re-downloads the original from Blob.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
