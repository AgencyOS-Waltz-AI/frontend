/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  webpack: config => {
    // Ensure web workers work properly
    config.resolve.fallback = {
      ...config.resolve.fallback,
      'web-worker': false
    }
    return config
  },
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
      },
      {
        protocol: 'https',
        hostname: 'haocactueuxhmmbytiov.supabase.co'
      },
      {
        protocol: 'https',
        hostname: 'tmwofaiymmrwzljuwzhg.supabase.co'
      }
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384]
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '100mb'
    }
  }
}

export default nextConfig
