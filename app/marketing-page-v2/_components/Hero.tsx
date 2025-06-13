'use client'

import React from 'react'
import Image from 'next/image'

const Hero = () => {
  return (
    <main className="px-4 pt-7 md:px-10 lg:px-20 pb-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Waltz AI the Future<br />
          of Intelligent Marketing.
        </h1>
        <p className="mt-6 text-lg text-gray-300">
          Generate websites, landingpages, images, and email campaigns with just a simple text input.
        </p>
        
        {/* Try it for free section with blue icon */}
        <div className="mt-12 flex justify-center items-center">
          <div className="flex items-center bg-black bg-opacity-30 rounded-full pr-6 py-2 mb-6">
            <div className="bg-blue-600 rounded-full p-1 mr-3">
            <Image src="/images/AI.svg" alt="AI" className="h-8" width={8}
            height={8}/>
            </div>
            <div className="text-white">
              <span className="font-bold">TRY IT FOR FREE:</span> JUST ASK WALTER IN THE TEXT BOX
            </div>
          </div>
        </div>
        
        {/* Button */}
        <div className="mt-6">
          <a 
            href="/agency/signup?plans=purchase" 
            className="inline-flex items-center px-8 py-3 bg-[#e87049] text-white font-medium rounded-full hover:bg-[#d96540] transition-colors"
          >
            Try it Now <span className="ml-2">→</span>
          </a>
        </div>
        
        {/* AI Image */}
        <div className="mt-16 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <Image 
              src="/images/AI-loading.avif" 
              alt="AI Visualization" 
              fill
              className="object-contain"
            />
          </div>
        </div>
        
        {/* Early adopter pricing */}
        <div className="mt-12">
        <p className="text-[#e87049] font-medium text-[18px]">BE AN EARLY ADOPTER FOR</p>
          <h2 className="text-[32px] font-bold text-white mt-2">JUST $ 9.99/MONTH</h2>
          <p className="text-[#e87049] mt-1 text-[16px]">*3 months subscription</p>
        </div>
      </div>
    </main>
  )
}

export default Hero;