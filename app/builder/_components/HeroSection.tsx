import React, { useEffect } from 'react';
import SearchBar from './SearchBar';
import Image from 'next/image'


interface HeroSectionProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
}

export default function HeroSection({ prompt, setPrompt, handleSubmit }: HeroSectionProps) {
  // Preload the image
  useEffect(() => {
    const img = document.createElement('img');
    img.src = '/images/AiPrompt.png';
  }, []);

  return (
    <main className="w-full min-h-full flex flex-col items-center justify-start">
      <div className="flex flex-col items-center justify-start w-full max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col items-center space-y-4 w-full">
          <h1 className="text-4xl sm:text-5xl font-bold text-white max-w-3xl text-center">
            Unlock Your Business Potential with Waltz AI
          </h1>
          <p className="text-gray-400 text-lg sm:text-xl max-w-3xl text-center">
            The All-in-One Platform That Gives Your Business the Online Visibility It Deserves. Simple, Smart, and Just a Single Prompt Away.
          </p>
        </div>

        <div className="w-full flex justify-center mt-6">
          <SearchBar 
            prompt={prompt} 
            setPrompt={setPrompt} 
            handleSubmit={handleSubmit} 
          />
        </div>

        <div className="w-full max-w-2xl mx-auto mt-16 mb-8">
          <div 
            className="relative rounded-xl overflow-hidden shadow-2xl border border-white/10 w-full"
            style={{ 
              height: '380px',
              minHeight: '380px'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none z-10"></div>
            <Image 
              src="/images/AiPrompt.png" 
              alt="AI Prompt Showcase" 
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transform hover:scale-[1.02] transition-transform duration-300"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </main>
  );
} 