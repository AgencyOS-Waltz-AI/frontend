'use client'

import React from 'react'
import Header from './_components/Header'
import Hero from './_components/Hero'
import Pricing from './_components/Pricing'
import Features from './_components/Features'
import FAQ from './_components/FAQs'
import WhyWaltz from './_components/WhyWaltz'
import AnimatedTextSection from './_components/AnimatedTextSection'
import TestimonialSection from './_components/TestimonialSection'
import LogoMarquee from './_components/LogosMarquee'
import RecognitionSection from './_components/RecognitionSection'
import FeatureSection from './_components/FeatureSection'
import VideoSection from './_components/VideoSection'
import CTASection from './_components/CTASection'
import WaltzIntroSection from "./_components/WaltzIntroSection"

export default function FramerPage() {
  return (
    <>
    <div className="min-h-screen bg-[#0D0F1F] text-white pt-4">
      <Header />
      <Hero />
    </div>
      <main className='relative w-full overflow-auto bg-black'>
  
        <WhyWaltz />
        <AnimatedTextSection />
        {/* <VideoSection /> */}
        <LogoMarquee />
        <RecognitionSection />
        <TestimonialSection />
         <WaltzIntroSection />
        <FeatureSection />
        <CTASection />
    </main>
      <Pricing />
      <Features />
      <FAQ />

    </>
  )
}