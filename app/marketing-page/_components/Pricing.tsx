'use client'

import Link from 'next/link'
import React, { useState } from 'react'

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly')

  // Pricing data
  const plans = [
    {
      title: 'Business',
      description: 'For small business',
      monthlyPrice: 49.99,
      yearlyPrice: 35.99,
      buttonText: 'Try it for free',
      buttonVariant: 'outline',
      features: [
        { name: 'Landingpage builder', included: true },
        { name: 'Website Builder', included: true },
        { name: 'CRM integrated', included: true },
        { name: 'Integraded payment module', included: true },
        { name: 'Image Builder', included: true },
        { name: 'Email Campaign Manager', included: true },
        { name: 'AI Powered Analytics', included: true }
      ]
    },
    {
      title: 'Pro',
      description: 'For medium sized businesses',
      monthlyPrice: 99.99,
      yearlyPrice: 88.99,
      buttonText: 'Sign Up Now',
      buttonVariant: 'outline',
      features: [
        { name: 'Landingpage builder', included: true },
        { name: 'Website Builder', included: true },
        { name: 'CRM integrated', included: true },
        { name: 'Integrated payment module', included: true },
        { name: 'Image/Video Builder', included: true, highlight: true },
        { name: 'Email Campaign Manager', included: true },
        { name: 'AI Powered Analytics', included: true }
      ]
    },
    {
      title: 'Pro Max',
      description: 'For medium sized businesses',
      monthlyPrice: 249.99,
      yearlyPrice: 219.99,
      buttonText: 'Coming Soon',
      buttonVariant: 'outline',
      features: [
        { name: 'Landingpage builder', included: true },
        { name: 'Website Builder', included: true },
        { name: 'CRM + integrated', included: true, highlight: true },
        { name: 'Integrated payment module', included: true },
        { name: 'Image/Video Builder', included: true },
        { name: 'Email Campaign Manager+', included: true, highlight: true },
        { name: 'AI Powered Analytics', included: true },
        { name: 'A/B testing', included: true, highlight: true },
        { name: 'Landing Page Optimisation', included: true, highlight: true }
      ]
    },
    {
      title: 'Enterprise',
      description: 'For corporate businesses',
      price: 'Contact Us',
      buttonText: 'Contact Sales',
      buttonVariant: 'outline',
      features: [
        { name: 'Landingpage builder', included: true },
        { name: 'Website Builder', included: true },
        { name: 'CRM + connect your own', included: true, highlight: true },
        { name: 'Integraded payment module+', included: true, highlight: true },
        { name: 'Image/Video Builder', included: true },
        { name: 'Email Campaign Manager+', included: true },
        { name: 'AI Powered Analytics', included: true },
        { name: 'A/B testing', included: true },
        { name: 'Landing Page Optimisation', included: true },
        { name: 'CRM + connect your own', included: true, highlight: true },
        {
          name: 'Social Media Campaign Manager',
          included: true,
          highlight: true
        }
      ]
    }
  ]

  return (
    <section className='bg-[#000213] py-12 text-white'>
      <div className='max-w-8xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='mb-16 text-center'>
          <h2 className='mb-4 text-5xl font-bold'>Discover our plans</h2>
          <p className='text-xl text-gray-400'>
            Go from idea to design in minutes with the power of AI!
          </p>

          {/* Toggle */}
          <div className='mt-10 inline-flex rounded-full bg-[#161828] p-1'>
            <button
              className={`rounded-full px-8 py-3 ${
                billingPeriod === 'monthly'
                  ? 'bg-[#F27257] text-white'
                  : 'text-gray-400'
              }`}
              onClick={() => setBillingPeriod('monthly')}
            >
              Monthly
            </button>
            <button
              className={`rounded-full px-8 py-3 ${
                billingPeriod === 'yearly'
                  ? 'bg-[#F27257] text-white'
                  : 'text-gray-400'
              }`}
              onClick={() => setBillingPeriod('yearly')}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4'>
          {plans.map((plan, index) => (
            <div key={index} className='rounded-lg bg-[#13141F] p-8'>
              <h3 className='mb-2 text-2xl font-bold'>{plan.title}</h3>
              <p className='mb-6 text-gray-400'>{plan.description}</p>

              {plan.title === 'Enterprise' ? (
                <div className='mb-6 text-4xl font-bold'>Contact Us</div>
              ) : (
                <div className='mb-6 text-4xl font-bold'>
                  $
                  {billingPeriod === 'monthly'
                    ? plan.monthlyPrice
                    : plan.yearlyPrice}
                  <span className='text-xl font-normal text-gray-400'>
                    {' '}
                    / month
                  </span>
                </div>
              )}

              <div className='mb-8'>
                <Link
                  href='/agency/signin?plans=purchase'
                  className='block w-full rounded border border-gray-700 px-4 py-3 text-center text-white transition-colors hover:bg-gray-800'
                >
                  {plan.buttonText}
                </Link>
              </div>

              <div className='space-y-4'>
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className='flex items-start'>
                    <svg
                      className='mt-0.5 h-5 w-5 flex-shrink-0 text-[#F27257]'
                      viewBox='0 0 20 20'
                      fill='currentColor'
                    >
                      <path
                        fillRule='evenodd'
                        d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
                        clipRule='evenodd'
                      />
                    </svg>
                    <span
                      className={`ml-3 ${feature.highlight ? 'text-[#F27257]' : 'text-white'}`}
                    >
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
