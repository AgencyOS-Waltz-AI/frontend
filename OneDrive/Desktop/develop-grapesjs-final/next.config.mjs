// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     domains: [
//       'subdomain',
//       'picsum.photos',
//       'ogynjtpkjmuesfhvzluk.supabase.co'
//       //   'files.stripe.com'
//     ]
//   }
//   //   reactStrictMode: false
// }

// export default nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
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
      bodySizeLimit: '4mb'
    }
  }
}

export default nextConfig
