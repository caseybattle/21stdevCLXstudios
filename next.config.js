/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'assets.aceternity.com' },
      { protocol: 'https', hostname: 'gomoonbeam.com' },
      { protocol: 'https', hostname: 'userogue.com' },
      { protocol: 'https', hostname: 'tailwindmasterkit.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'cdn.coverr.co' }
    ],
  },
};

module.exports = nextConfig;
