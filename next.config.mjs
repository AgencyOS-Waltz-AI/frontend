/** @type {import('next').NextConfig} */

import {withSentryConfig} from '@sentry/nextjs';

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
        hostname: 'qnlfwcbalqwzofdzdpuz.supabase.co'
      },
      {
        protocol: 'https',
        hostname: 'replicate.delivery'
      },
      {
        protocol: 'https',
        hostname: 'd1ci08qrudwjrc.cloudfront.net'
      },
      {
        protocol: 'https',
        hostname: 'd1ci08qrudwjrc.cloudfront.netcategories',
      },
      {
        protocol: 'https',
        hostname: 'qkocvncegegafiwqhbkr.supabase.co'
      },
      {
        protocol: 'https',
        hostname: 'tmwofaiymmrwzljuwzhg.supabase.co'
      },
      {
        protocol: 'https',
        hostname: 'mhtatcfslzjikjgqrvxg.supabase.co'
      },
      {
        protocol: 'https',
        hostname: 'd1u969hsesdgxr.cloudfront.net'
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

export default withSentryConfig(withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "waltz-ai",
  project: "frontend-l7",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  // tunnelRoute: "/monitoring",

  // Automatically tree-shake Sentry logger statements to reduce bundle size
  disableLogger: true,

  // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
  // See the following for more information:
  // https://docs.sentry.io/product/crons/
  // https://vercel.com/docs/cron-jobs
  automaticVercelMonitors: true,
}));