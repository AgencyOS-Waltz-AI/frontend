'use client'

import React from 'react'
import Header from './_components/Header'
import Hero from './_components/Hero'
import Pricing from './_components/Pricing'
import Features from './_components/Features'
import FAQs from './_components/FAQs'
import AnimatedTextSection from './_components/AnimatedTextSection'
import Testimonials from './_components/Testimonials'
import ScrollingBanner from './_components/ScrollingBanner'
import CoreFeatures from './_components/CoreFeatures'
import WaltzJoin from './_components/WaltzJoin'
import EarlyAdopters from './_components/EarlyAdopters'
import Footer from './_components/Footer'
import WaltzFeatureSection from "./_components/WaltzFeatureSection"
import CustomerFeedback from "./_components/CustomerFeedback"
export default function MarketingPageV2() {
  return (
    <>
      <div className="min-h-screen bg-[#0D0F1F] text-white pt-4">
        <Header />
        <Hero />
        <ScrollingBanner />
      </div>
      <Testimonials />
      <main className='relative w-full overflow-auto bg-black'>
        <AnimatedTextSection />
      </main>
      <Features />
      <Pricing />
      <EarlyAdopters />
      <WaltzJoin />
      <WaltzFeatureSection />
      <CoreFeatures />
      <CustomerFeedback />
      <FAQs />
      <Footer />
    </>
  )
}