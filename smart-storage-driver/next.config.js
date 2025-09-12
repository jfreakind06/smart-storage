/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Basic image optimization
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://smartstorage-alb-dev-1068122753.us-east-1.elb.amazonaws.com',
  },
  // Disable SWC minification for Docker builds
  swcMinify: false,
};

module.exports = nextConfig;
