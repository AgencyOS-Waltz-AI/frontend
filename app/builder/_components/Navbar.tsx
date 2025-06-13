import { Menu, X } from 'lucide-react';
import Image from 'next/image'


interface NavbarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export default function Navbar({ mobileMenuOpen, setMobileMenuOpen }: NavbarProps) {
  const navLinks = ['Platform', 'Solutions', 'Pricing', 'Enterprise'];
  const mobileLinks = [...navLinks, 'Contact Sales', 'Log In'];
  
  return (
    <>
      <nav className="px-10 py-4 flex items-center justify-between max-w-8xl mx-auto w-full border-b border-gray-800/30 backdrop-blur-sm bg-black/10">
        {/* Logo */}
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <Image src="/images/AiLogo.svg" alt="AI Logo" className="h-[32px] w-[64px]" />
            <Image src="/images/AiWaltz.svg" alt="AI Waltz" className="h-[15px] w-[129px]" />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex space-x-6">
            {navLinks.map(item => (
              <a key={item} href="#" className="text-gray-300 hover:text-white transition duration-300">{item}</a>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="hidden lg:flex items-center space-x-4">
          <a href="#" className="text-gray-300 hover:text-white transition duration-300">Contact Sales</a>
          <a href="#" className="text-gray-300 hover:text-white transition duration-300">Log In</a>
          {/* <a href="#" className="px-4 py-2 rounded-full text-white font-medium shadow-lg transition-all  hover:brightness-110">Sign Up</a> */}
          <a href="#" className="bg-blue-600 px-4 py-2 rounded-full hover:bg-blue-700 transition">Sign Up</a>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 text-gray-300" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex flex-col items-center justify-center space-y-6 transition-opacity duration-300">
          <button className="absolute top-4 right-4 text-white p-2" onClick={() => setMobileMenuOpen(false)}>
            <X className="h-8 w-8" />
          </button>
          
          {mobileLinks.map(item => (
            <a key={item} href="#" className="text-white text-lg font-semibold hover:text-gray-300 transition duration-300" onClick={() => setMobileMenuOpen(false)}>{item}</a>
          ))}
          
          <a href="#" className="px-8 py-3 bg-blue-600 rounded-full hover:bg-blue-700 transition hover:brightness-110" onClick={() => setMobileMenuOpen(false)}>Sign Up</a>
        </div>
      )}
    </>
  );
} 