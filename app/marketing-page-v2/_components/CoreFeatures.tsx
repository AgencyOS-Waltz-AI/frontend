import React from 'react'

const CoreFeatures = () => {
  return (
    <div className='min-h-screen bg-black text-white'>
      <div className='mx-auto w-full max-w-7xl px-4 py-16 md:py-24 lg:py-32'>
        {/* AI Design Centre */}
        <div className='mb-24 flex flex-col-reverse items-center gap-8 md:mb-32 lg:flex-row lg:gap-12'>
          <div className='w-full space-y-6 lg:w-1/2'>
            <h1 className='text-4xl font-bold md:text-5xl lg:text-6xl'>
              AI Design Centre
            </h1>
            <p className='text-sm text-gray-400 md:text-base'>
              The Waltz AI Design Centre lets you effortlessly create, enhance,
              and reimagine images using powerful generative AI. From fresh
              concepts to refined visuals, bring your creative vision to life
              fast, flexible, and fully AI-driven.
            </p>
          </div>

          <div className='relative w-full lg:w-1/2'>
            <div className='aspect-square w-full overflow-hidden rounded-md'>
              <div className='h-full w-full bg-[#030712]'></div>
            </div>
          </div>
        </div>

        {/* Email Campaign manager */}
        <div className='mb-24 flex flex-col-reverse items-center gap-8 md:mb-32 lg:flex-row-reverse lg:gap-12'>
          <div className='w-full space-y-6 lg:w-1/2'>
            <h1 className='text-4xl font-bold md:text-5xl lg:text-6xl'>
              Email Campaign manager
            </h1>
            <p className='text-sm text-gray-400 md:text-base'>
              Waltz AI&apos;s Email Campaign Manager empowers you to launch
              high-performing campaigns with ease. Choose from smart templates
              or generate entire emails with AI personalized, optimized, and
              ready to drive results in minutes.
            </p>
          </div>

          <div className='relative w-full lg:w-1/2'>
            <div className='aspect-square w-full overflow-hidden rounded-md'>
              <div className='h-full w-full bg-[#030712]'></div>
            </div>
          </div>
        </div>

        {/* CRM basic */}
        <div className='mb-24 flex flex-col-reverse items-center gap-8 md:mb-32 lg:flex-row lg:gap-12'>
          <div className='w-full space-y-6 lg:w-1/2'>
            <h1 className='text-4xl font-bold md:text-5xl lg:text-6xl'>
              CRM basic
            </h1>
            <p className='text-sm text-gray-400 md:text-base'>
              Waltz AI&apos;s CRM stores all your contacts, leads, and customers
              along with rich algorithm-driven insights. All data feeds into the
              CRM Analytics section and powers intelligent actions across the
              entire Waltz AI Ecosystem.
            </p>
          </div>

          <div className='relative w-full lg:w-1/2'>
            <div className='aspect-square w-full overflow-hidden rounded-md'>
              <div className='h-full w-full bg-[#030712]'></div>
            </div>
          </div>
        </div>

        {/* Webpage Builder */}
        <div className='mb-24 flex flex-col-reverse items-center gap-8 md:mb-32 lg:flex-row-reverse lg:gap-12'>
          <div className='w-full space-y-6 lg:w-1/2'>
            <h1 className='text-4xl font-bold md:text-5xl lg:text-6xl'>
              Webpage Builder
            </h1>
            <p className='text-sm text-gray-400 md:text-base'>
              Create stunning landing pages or full websites single or
              multi-page with just one text prompt. Waltz AI&apos;s Webpage
              Builder uses advanced AI to instantly generate, design, and
              structure your site from scratch.
            </p>
          </div>

          <div className='relative w-full lg:w-1/2'>
            <div className='aspect-square w-full overflow-hidden rounded-md'>
              <div className='h-full w-full bg-[#030712]'></div>
            </div>
          </div>
        </div>

        {/* AI Analytics */}
        <div className='flex flex-col-reverse items-center gap-8 lg:flex-row lg:gap-12'>
          <div className='w-full space-y-6 lg:w-1/2'>
            <h1 className='text-4xl font-bold md:text-5xl lg:text-6xl'>
              AI Analytics
            </h1>
            <p className='text-sm text-gray-400 md:text-base'>
              The core of Waltz AI, this powerful Analytics module tracks user
              behavior across Waltz AI created websites, landing pages, and
              emails delivering real-time insights like heatmaps, performance
              speed, drop-offs, open rates, clicks, and bounce metrics.
            </p>
          </div>

          <div className='relative w-full lg:w-1/2'>
            <div className='aspect-square w-full overflow-hidden rounded-md'>
              <div className='h-full w-full bg-[#030712]'></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoreFeatures;