'use client'

import React from 'react'

const Hero = () => {
  return (
    <main className="px-4 pt-7 md:px-10 lg:px-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Waltz AI the Future<br />
          of Intelligent Marketing.
        </h1>
        <p className="mt-6 text-lg text-gray-300">
          Generate websites, landingpages, images, and email campaigns with just a simple text input.
        </p>
        <div className="mt-10">
          <a 
            href="/agency/signup?plans=purchase" 
            className="inline-flex items-center px-8 py-3 bg-[#e87049] text-white font-medium rounded-full hover:bg-[#d96540] transition-colors"
          >
            Try it for free <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </main>
  )
}

export default Hero;