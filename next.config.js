/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@libsql/client', 'libsql'],
    serverActions: { bodySizeLimit: '25mb' },
  },
  poweredByHeader: false,
};

module.exports = nextConfig;
