import React from 'react'
import Link from 'next/link'
import { CookieSettingsFooterLink } from '@/components/cookie-consent'

const Footer = () => {
  return (
    <footer className='border-t border-gray-800 bg-black py-12 text-white'>
      <div className='mx-auto w-full max-w-7xl px-4 md:px-6'>
        {/* Main Footer Content */}
        <div className='flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-48'>
          {/* Logo and CTA section - Always at top on medium screens */}
          <div className='w-full space-y-6 lg:max-w-xs'>
            {/* Logo */}
            <div className='relative h-8'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='194'
                height='32'
                fill='none'
              >
                <path
                  d='M 29.135 3.838 C 31.172 1.406 34.191 0 37.373 0 L 45.22 0 L 21.624 28.162 C 19.587 30.594 16.568 32 13.386 32 L 5.539 32 Z M 47.366 3.838 C 49.404 1.406 52.422 0 55.605 0 L 63.451 0 L 39.856 28.162 C 37.818 30.594 34.8 32 31.617 32 L 23.771 32 Z M 7.053 1.376 L 4.591 5.144 C 4.509 5.269 4.402 5.375 4.276 5.457 L 0.488 7.906 C -0.163 8.326 -0.163 9.274 0.488 9.694 L 4.276 12.143 C 4.402 12.225 4.509 12.331 4.591 12.456 L 7.053 16.224 C 7.476 16.871 8.429 16.871 8.851 16.224 L 11.314 12.456 C 11.396 12.331 11.503 12.225 11.628 12.143 L 15.416 9.694 C 16.067 9.274 16.067 8.326 15.416 7.906 L 11.628 5.457 C 11.503 5.375 11.396 5.269 11.314 5.144 L 8.851 1.376 C 8.429 0.729 7.476 0.729 7.053 1.376 Z'
                  fill='rgb(254,100,52)'
                ></path>
                <path
                  d='M 95.058 8.728 L 90.457 8.728 L 85.71 18.737 L 82.774 8.728 L 77.611 8.728 L 74.654 18.737 L 69.907 8.728 L 64.91 8.728 L 71.635 23.252 L 77.069 23.252 L 80.005 13.639 L 82.962 23.252 L 88.458 23.252 Z M 98.33 20.734 L 97.206 23.252 L 92.542 23.252 L 99.142 8.728 L 105.305 8.728 L 112.134 23.273 L 107.137 23.273 L 106.013 20.734 Z M 102.14 12.099 L 99.746 17.53 L 104.576 17.53 Z M 127.597 19.465 L 118.79 19.465 L 118.79 8.728 L 114.126 8.728 L 114.126 23.252 L 127.597 23.252 Z M 132.406 12.39 L 126.056 12.39 L 126.056 8.728 L 143.42 8.728 L 143.42 12.39 L 137.049 12.39 L 137.049 23.273 L 132.406 23.273 Z M 145.038 20.193 L 145.038 23.252 L 160.55 23.252 L 160.55 19.569 L 151.43 19.569 L 160.487 11.766 L 160.487 8.728 L 145.08 8.728 L 145.08 12.369 L 153.72 12.369 Z M 173.52 20.734 L 172.395 23.252 L 167.731 23.252 L 174.332 8.728 L 180.494 8.728 L 187.323 23.273 L 182.327 23.273 L 181.202 20.734 Z M 177.33 12.099 L 174.935 17.53 L 179.766 17.53 Z M 189.337 23.273 L 189.337 8.728 L 194 8.728 L 194 23.273 Z'
                  fill='rgb(242,242,242)'
                ></path>
              </svg>
            </div>

            <p className='text-xl font-semibold'>
              The Future of Intelligent Marketing
            </p>

            <div>
              <Link
                href='#'
                className='inline-flex items-center gap-2 rounded-full bg-[#F94A29] px-6 py-3 font-medium text-white transition-all hover:bg-opacity-90'
              >
                Try it for free
                <svg
                  width='20'
                  height='8'
                  viewBox='0 0 20 8'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M19.3536 4.35355C19.5488 4.15829 19.5488 3.84171 19.3536 3.64645L16.1716 0.464466C15.9763 0.269204 15.6597 0.269204 15.4645 0.464466C15.2692 0.659728 15.2692 0.976311 15.4645 1.17157L18.2929 4L15.4645 6.82843C15.2692 7.02369 15.2692 7.34027 15.4645 7.53553C15.6597 7.7308 15.9763 7.7308 16.1716 7.53553L19.3536 4.35355ZM0 4.5H19V3.5H0V4.5Z'
                    fill='white'
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Navigation - Three columns on large, one column on medium */}
          <div className='flex w-full flex-row gap-10 md:gap-16 lg:flex-row lg:gap-20'>
            {/* Product Links */}
            <div className='space-y-4'>
              <h3 className='text-lg font-medium'>Product</h3>
              <ul className='space-y-3'>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    New Features
                  </Link>
                </li>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    Coins
                  </Link>
                </li>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    A/B Tests
                  </Link>
                </li>
              </ul>
            </div>

            {/* About Us Links */}
            <div className='space-y-4'>
              <h3 className='text-lg font-medium'>About Us</h3>
              <ul className='space-y-3'>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    Mission & Vision
                  </Link>
                </li>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    Press
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support Links */}
            <div className='space-y-4'>
              <h3 className='text-lg font-medium'>Support</h3>
              <ul className='space-y-3'>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    Chatbot
                  </Link>
                </li>
                <li>
                  <Link
                    href='#'
                    className='text-gray-400 transition-colors hover:text-white'
                  >
                    Find a Partner
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className='my-10 h-px w-full bg-gray-800'></div>

        {/* Bottom Footer - Stack on medium/mobile, row on large */}
        <div className='flex flex-col items-start gap-8 md:flex-col md:items-start lg:flex-row lg:items-center lg:justify-between'>
          {/* Social Links */}
          <div className='flex flex-wrap gap-6'>
            <Link
              href='#'
              className='text-sm text-gray-400 transition-colors hover:text-white'
            >
              Instagram
            </Link>
            <Link
              href='#'
              className='text-sm text-gray-400 transition-colors hover:text-white'
            >
              Youtube
            </Link>
            <Link
              href='#'
              className='text-sm text-gray-400 transition-colors hover:text-white'
            >
              Facebook
            </Link>
            <Link
              href='#'
              className='text-sm text-gray-400 transition-colors hover:text-white'
            >
              Linkedin
            </Link>
          </div>

          {/* Legal Links */}
          <div className='flex flex-wrap gap-6'>
            <Link
              href='/privacy-policy'
              className='text-sm text-gray-400 transition-colors hover:text-white'
            >
              Privacy Policy
            </Link>
            <Link
              href='#'
              className='text-sm text-gray-400 transition-colors hover:text-white'
            >
              Terms & Conditions
            </Link>
            {/* Navigates to the full cookie policy page with detailed information */}
            <Link
              href='/cookie-policy'
              className='text-sm text-gray-400 transition-colors hover:text-white'
            >
              Cookie Policy
            </Link>
            {/* Opens the cookie preferences modal for users to manage their settings */}
            <CookieSettingsFooterLink className='text-sm text-gray-400 transition-colors hover:text-white' />
          </div>

          {/* Language Selector */}
          <div className='text-sm text-gray-400'>
            <span className='cursor-pointer transition-colors hover:text-white'>
              NL
            </span>{' '}
            |
            <span className='cursor-pointer transition-colors hover:text-white'>
              {' '}
              ENG
            </span>{' '}
            |
            <span className='cursor-pointer transition-colors hover:text-white'>
              {' '}
              ES
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer