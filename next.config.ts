import type { NextConfig } from "next";
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
});

const nextConfig: NextConfig = {
  /* config options here */
};

const finalConfig = withPWA(nextConfig);
finalConfig.turbopack = {}; // Silence the error as suggested

export default finalConfig;
