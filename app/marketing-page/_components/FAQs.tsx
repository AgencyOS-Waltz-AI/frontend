'use client'

import React, { useState } from 'react'

const FAQ = () => {
  // State to track which FAQ items are open
  const [openItems, setOpenItems] = useState<number[]>([])

  // FAQ data
  const faqItems = [
    {
      id: 1,
      question: 'What is Waltz AI?',
      answer: 'Waltz AI is an intelligent marketing platform that combines AI-powered design, analytics, and automation to help businesses create engaging websites, landing pages, and marketing campaigns with minimal effort. Our platform uses advanced AI technology to transform your text prompts into professional-quality designs, giving you more time to focus on growing your business.',
    },
    {
      id: 2,
      question: 'Can I use Waltz AI for my existing business?',
      answer: 'Absolutely! Waltz AI is designed to work for businesses of all sizes and stages. Whether you\'re an established company looking to enhance your digital presence or a small business wanting to streamline your marketing, our platform integrates seamlessly with your existing operations. You can import your brand assets, connect your domain, and customize everything to match your brand identity.',
    },
    {
      id: 3,
      question: 'I want to start a new business, can Waltz AI help me?',
      answer: 'Yes, Waltz AI is the perfect companion for new businesses! Our platform makes it easy to establish a professional online presence from day one, without requiring design or technical expertise. You can quickly create a website, landing pages, and marketing materials that look professional and convert visitors into customers, allowing you to focus on building your business foundations.',
    },
    {
      id: 4,
      question: 'Is there a free trial available?',
      answer: 'Yes, we offer a free trial that gives you full access to our platform\'s core features. This allows you to experience how Waltz AI can transform your marketing efforts before committing to a subscription. The trial includes limited access to AI content generation, website creation, and analytics tools so you can see the value firsthand.',
    },
    {
      id: 5,
      question: 'Can I buy a domain through Waltz AI?',
      answer: 'Yes, you can purchase and manage domains directly through the Waltz AI platform. We offer a streamlined domain registration process with competitive pricing and automatic setup, so your new website can be connected to your domain instantly. We also provide domain management tools and renewal reminders to keep your online presence uninterrupted.',
    },
    {
      id: 6,
      question: 'Does Waltz AI offer customer support?',
      answer: 'Absolutely! We provide comprehensive customer support through multiple channels. Our support team is available via live chat, email, and scheduled calls to help you with any questions or issues. Additionally, we offer an extensive knowledge base, video tutorials, and regular webinars to help you get the most out of Waltz AI.',
    },
    {
      id: 7,
      question: 'What is the Beta launch version?',
      answer: 'The Beta launch version is our early access release that includes our core platform features while we continue to enhance and expand capabilities. Beta users get exclusive access to new features before they\'re widely released, and your feedback directly influences our development roadmap. Beta pricing is also available at a discount compared to our full release pricing.',
    },
    {
      id: 8,
      question: 'What pricing plans does Waltz AI offer?',
      answer: 'Waltz AI offers flexible pricing plans designed to fit different business needs and scales. We have Business, Pro, Pro Max, and Enterprise tiers, with both monthly and annual billing options. Each plan includes varying levels of access to our features, with higher tiers providing more AI-generated content, advanced analytics, and customer support. For detailed pricing information, please visit our pricing section.',
    },
  ]

  // Toggle FAQ item open/closed
  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    )
  }

  return (
    <section className="py-24 bg-[#0D0F1F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row">
          {/* Left column with heading */}
          <div className="lg:w-1/3 mb-12 lg:mb-0">
            <h2 className="text-5xl font-bold">
              Frequently asked questions.
            </h2>
          </div>
          
          {/* Right column with FAQ items */}
          <div className="lg:w-2/3 lg:pl-12">
            <div className="space-y-1">
              {faqItems.map((faq) => (
                <div key={faq.id} className="border-b border-[#1e2133]">
                  <button
                    className="w-full flex items-center justify-between py-6 text-left focus:outline-none"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={openItems.includes(faq.id)}
                  >
                    <span className="text-xl font-medium">{faq.question}</span>
                    <span className="text-[#F27257]">
                      {openItems.includes(faq.id) ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M18 12H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 6V18M18 12H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </span>
                  </button>
                  
                  {/* FAQ answer - animated height transition */}
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openItems.includes(faq.id) ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="pb-6 text-gray-300">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ