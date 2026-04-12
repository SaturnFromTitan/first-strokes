/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import './src/env.ts';

import type { NextConfig } from 'next';

const config: NextConfig = {
  experimental: {
    reactCompiler: true,
  },
  images: {
    formats: ['image/webp'],
  },
  // these are validated as separate CI checks
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default config;
