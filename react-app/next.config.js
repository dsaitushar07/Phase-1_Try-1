/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['images.unsplash.com', 'assets.lottiefiles.com'],
  },
  experimental: {
    optimizePackageImports: ['@iconify/react', 'framer-motion'],
  },
}

module.exports = nextConfig
