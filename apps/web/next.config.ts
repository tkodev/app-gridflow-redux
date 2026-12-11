import type { NextConfig } from 'next'
import path from 'node:path'

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: path.join(process.cwd(), '../..'),
  transpilePackages: ['@gridflow/domain'],
  async redirects() {
    return [
      { source: '/profiles', destination: '/plan', permanent: true },
      { source: '/auth/login', destination: '/auth/sign-in', permanent: true }
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**'
      }
    ]
  }
}

export default nextConfig
