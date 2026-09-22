import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* izinkan IP lokal dan localhost */
  allowedDevOrigins: ['192.168.1.8', '192.168.1.8:3000', 'localhost:3000'],
};

export default nextConfig;