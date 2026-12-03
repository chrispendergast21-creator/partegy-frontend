/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Consolidate the bare domain onto www so search engines see one copy of the site.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'partegy.co' }],
        destination: 'https://www.partegy.co/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
