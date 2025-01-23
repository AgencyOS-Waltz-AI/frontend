/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.simpsonswiki.com',
        pathname: '/images/**' // Matches any images under the /images directory
      },
      {
        protocol: 'https',
        hostname: 'subdomain'
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos'
      },
      {
        protocol: 'https',
        hostname: 'ogynjtpkjmuesfhvzluk.supabase.co'
      }
    ]
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '15mb'
    }
  }
}

export default nextConfig
