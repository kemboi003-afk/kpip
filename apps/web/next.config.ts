import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@civicwatch/contracts'],
};

export default nextConfig;
