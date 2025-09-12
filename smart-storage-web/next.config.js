/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Disable SWC minification for better Docker compatibility
  swcMinify: false,
  // Basic image optimization
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://smartstorage-alb-dev-1068122753.us-east-1.elb.amazonaws.com',
  },
};

module.exports = nextConfig;
