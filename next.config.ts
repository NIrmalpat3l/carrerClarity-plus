import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The report PDF reads its fonts and logo from disk at runtime.
  outputFileTracingIncludes: {
    '/counsellor/**': ['./src/report/assets/**'],
    '/test/**': ['./src/report/assets/**'],
  },
};

export default nextConfig;
