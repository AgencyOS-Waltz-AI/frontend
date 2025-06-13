'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const router = useRouter()

  // Toggle menu function
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }
  
  // Set loaded state after component mounts to trigger animation
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Handle input change
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleInputChange = (e: any) => {
    setInputValue(e.target.value)
  }

  // Handle form submission
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (e: any) => {
    e.preventDefault()
    if (inputValue.trim()) {
      router.push(`/builder?prompt=${encodeURIComponent(inputValue)}`)
    }
  }

  return (
    <div 
      className={`bg-[#1D1F33] pt-8 pb-8 w-full max-w-4xl m-auto rounded-xl relative transition-all duration-1000 ease-out ${
        isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
    >
      <div className="rounded-lg px-6 py-4 mx-auto max-w-5xl flex justify-between items-center">
        {/* Menu toggle button */}
        <button className="text-white" onClick={toggleMenu}>
          {isMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 6H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 18H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
        
        {/* Logo */}
        <div className="flex items-center">
          <Image src="/images/AiLogo.svg" alt="Waltz AI" className="h-8" />
          <h2 className='font-extrabold text-3xl ml-1'>WALTZ AI</h2>
        </div>
        
        {/* Login button */}
        <Link href="/agency/signin" className="text-blue-400 hover:text-blue-300 transition-colors">
          Login
        </Link>
      </div>
      
      
      {/* Search input section */}
      <div className="mx-auto max-w-3xl mt-4">
        <form onSubmit={handleSubmit} className="relative">
          <input 
            type="text" 
            placeholder="What's your business about? Type it here and watch your website come to life."
            className="w-full py-3 px-6 bg-[#1e1e2e] text-white rounded-full border border-gray-700 focus:outline-none focus:border-blue-500"
            value={inputValue}
            onChange={handleInputChange}
          />
          <button 
            type="submit"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 p-1 rounded-full transition-colors"
          >
            <Image src="/images/AI.svg" alt="AI" className="h-8"   width={8}
            height={8} />
          </button>
        </form>
      </div>
      
      {/* Mobile menu with transition */}
      <div 
        className={`absolute left-0 w-full bg-[#1D1F33] z-50 px-10 text-white text-md overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? "max-h-[500px] opacity-100 py-4" 
            : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="transform transition-transform duration-300 ease-in-out origin-top">
          <div className="py-2">
            <Link href="/" className="block hover:text-gray-300">Home</Link>
          </div>
          <div className="py-2">
            <Link href="/features" className="block hover:text-gray-300">Features</Link>
          </div>
          <div className="py-2">
            <Link href="/pricing" className="block hover:text-gray-300">Pricing</Link>
          </div>
          <div className="py-2">
            <Link href="/about" className="block hover:text-gray-300">About Us</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header