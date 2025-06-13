'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'

const Features = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)

  // Feature cards data
  const featureCards = [
    {
      id: 1,
      label: 'Design',
      title: 'Let AI build high-converting landing pages and websites instantly.',
      description: 'With Waltz AI, simply describe what you need in a text prompt, and our AI does the rest, designing single or multi-page websites in minutes. Create engaging landing pages to grow your audience, capture leads, and showcase your offerings. Plus, Waltz AI continuously tracks performance and analyzes visitor behavior to automatically optimize for higher conversion rates.',
      imageSrc: '/images/builder-img.avif',
    },
    {
      id: 2,
      label: 'AI Creation',
      title: 'Bring Your Ideas to Life with the AI Image Design Center',
      description: 'Describe it, design it, and make it yours. Instantly generate stunning visuals from simple text prompts, enhance existing photos, and store everything in your personal media library, ready to drop into any project. Start creating standout images with the power of AI at your fingertips.',
      imageSrc: '/images/builder-img.avif',
    },
    {
      id: 3,
      label: 'Email Campaigns',
      title: 'Create personalized, professional emails effortlessly.',
      description: 'With Waltz AI intuitive email designer and ready-to-use templates, crafting stunning emails is a breeze. Send them directly through the built-in Email Campaign Manager, and use advanced segmentation to ensure your messages reach the right audience for maximum impact.',
      imageSrc: '/images/builder-img.avif',
    },
    {
      id: 4,
      label: 'Analytics',
      title: 'Unlock Real-Time Insights with Waltz AI Analytics',
      description: 'Track customer behavior across all modules in real-time and watch your results improve. Waltz AI analytics module continuously learns from your data, adapting to consumer behavior and offering actionable insights to optimize your strategies. Dont just use tools, harness the power of data to drive better decisions and better outcomes.',
      imageSrc: '/images/builder-img.avif',
    },
    {
      id: 5,
      label: 'A/B Testing',
      title: 'A/B Testing with Waltz AI: Optimize for Higher Conversions.',
      description: 'A/B testing allows you to compare two versions of a landing page, email, or other content to see which performs better. With Waltz AI, easily test different headlines, designs, and layouts to determine what resonates most with your audience. By analyzing real-time results, Waltz AI helps you make data-driven decisions to continuously improve your conversion rates across all modules.',
      imageSrc: '/images/builder-img.avif',
    },
    {
      id: 6,
      label: 'CRM',
      title: 'Secure, Smart CRM at the Core of Waltz AI.',
      description: 'Waltz AI safely stores your valuable customer data within a fully connected ecosystem. The built-in CRM seamlessly manages every contact from lead to loyal customer, while linking all interactions to real-time analytics. This unified, data-driven approach isnt just efficient, its futureproof and built to transform how you grow your business.',
      imageSrc: '/images/builder-img.avif',
    },
  ]

  const nextSlide = () => {
    if (currentSlide < featureCards.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({
        left: currentSlide * sliderRef.current.offsetWidth,
        behavior: 'smooth'
      })
    }
  }, [currentSlide])

  return (
    <section className="py-24 bg-[#0D0F1F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-20">
          <h2 className="text-5xl font-bold mb-6">
            Introducing Waltz AI where intelligence meets automation
          </h2>
        </div>

        <div className="relative">
          {/* Previous button */}
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`absolute left-0 top-1/2 z-10 -translate-y-1/2 bg-black bg-opacity-20 p-3 rounded-full ${currentSlide === 0 ? 'opacity-50 cursor-not-allowed' : 'opacity-100'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {/* Carousel container */}
          <div 
            ref={sliderRef} 
            className="overflow-hidden"
          >
            <div className="flex transition-transform duration-300 ease-in-out">
              {featureCards.map((card, index) => (
                <div 
                  key={card.id}
                  className="min-w-full px-4"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {/* Card with gradient background matching the image */}
                  <div className="bg-gradient-to-r from-[#050614] to-[#111636] rounded-2xl overflow-hidden border border-[#1a1f38] shadow-xl">
                    {/* Text content container */}
                    <div className="p-10 flex flex-col lg:flex-row">
                      <div className="lg:w-1/2 pr-8">
                        <span className="text-gray-400 text-sm mb-2 block">{card.label}</span>
                        <h3 className="text-4xl font-bold mb-6 leading-tight">{card.title}</h3>
                      </div>
                      <div className="lg:w-1/2">
                        <p className="text-gray-300 leading-relaxed text-base">{card.description}</p>
                      </div>
                    </div>
                    
                    {/* Image container with border - exactly matching the image */}
                    <div className="mx-10 mb-10 rounded-lg overflow-hidden border border-[#1a1f38] bg-[#0a0d1a]">
                      <div className="h-[400px] relative">
                        <Image
                          src="/images/builder-img.avif"
                          alt="Feature screenshot"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next button */}
          <button 
            onClick={nextSlide}
            disabled={currentSlide === featureCards.length - 1}
            className={`absolute right-0 top-1/2 z-10 -translate-y-1/2 bg-black bg-opacity-20 p-3 rounded-full ${currentSlide === featureCards.length - 1 ? 'opacity-50 cursor-not-allowed' : 'opacity-100'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          {/* Pagination dots */}
          <div className="flex justify-center mt-8">
            {featureCards.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-3 w-3 mx-1 rounded-full ${
                  currentSlide === index ? 'bg-blue-500' : 'bg-gray-600'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features