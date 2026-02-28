/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'utfs.io',
      'img.clerk.com',
      'subdomain',
    ],
    unoptimized: true,
  },
  reactStrictMode: false,
  output: 'export',
  distDir: 'out',
  trailingSlash: true,
  basePath: '',
  experimental: {
    skipTrailingSlashRedirect: true,
  },
};

export default nextConfig;
