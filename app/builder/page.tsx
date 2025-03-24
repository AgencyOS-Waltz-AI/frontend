'use client'

import { useState, useEffect } from 'react';
// import GrapesEditor from './_components/GrapesEditor';
import GrapesEditor from '../(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/GrapesEditor';
import Navbar from './_components/Navbar';
import HeroSection from './_components/HeroSection';
import Chatbot from './_components/chatbox/Chatbot';
import BuildingBlocksAnimation from './_components/BuildingBlocksAnimation';

export default function BuilderPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [generatedResponse, setGeneratedResponse] = useState<any>(null);
  const [content, setContent] = useState('');
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [viewportHeight, setViewportHeight] = useState<number>(0);
  const [blocksAnimationLoading, setBlocksAnimationLoading] = useState(false);

  // Handle initial layout and viewport height
  useEffect(() => {
    // Set initial height immediately to prevent flicker
    setViewportHeight(window.innerHeight);

    const setInitialLayout = () => {
      setViewportHeight(window.innerHeight);
    };

    window.addEventListener('resize', setInitialLayout);
    return () => window.removeEventListener('resize', setInitialLayout);
  }, []);

  // Handle keyboard visibility
  useEffect(() => {
    const handleResize = () => {
      if (window.visualViewport) {
        setIsKeyboardVisible(window.visualViewport.height < window.innerHeight * 0.75);
        setViewportHeight(window.visualViewport.height);
      }
    };

    window.visualViewport?.addEventListener('resize', handleResize);
    return () => window.visualViewport?.removeEventListener('resize', handleResize);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/ui-builder/analyze`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            user_prompt: prompt.trim(),
            questions: [] // Initial call has no previous questions
          }),
        }
      );
      
      if (!response.ok) {
        throw new Error('API request failed');
      }
      
      const apiResponse = await response.json();
      apiResponse.user_prompt = prompt.trim();
      setGeneratedResponse(apiResponse);
    } catch (error) {
      console.error('Error fetching questions:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="w-full overflow-y-auto"
      style={{
        height: isKeyboardVisible ? `${viewportHeight}px` : '100vh'
      }}
    >
      {generatedResponse ? (
        <div className="relative w-full h-full">
          <div className="h-full w-full">
            <GrapesEditor html={content} />
          </div>
          {blocksAnimationLoading && !content && (
            <BuildingBlocksAnimation />
          )}
          <Chatbot 
            generatedResponse={generatedResponse}
            setContent={setContent}
            setBlocksAnimationLoading={setBlocksAnimationLoading}
          />
        </div>
      ) : (
        <div
          className="relative min-h-full w-full flex flex-col items-center justify-start text-white"
          style={{
            background: `
              linear-gradient(180deg, #040F24 0%, #071530 20%, #0A1B3C 40%, #0D2148 60%, #102754 80%, #132E60 100%),
              url('/images/grad1.svg') bottom left / 40% no-repeat,
              url('/images/grad2.svg') bottom right / 40% no-repeat`,
            backgroundBlendMode: 'normal, soft-light, soft-light',
            backgroundSize: '100% 100%, 40%, 40%',
            backgroundPosition: 'center, bottom left, bottom right',
            backgroundAttachment: 'fixed'
          }}
        >
          <Navbar
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />

          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <img
                src="/images/loaderPrompt.png"
                alt="Loading..."
                className="h-auto w-auto max-w-md animate-pulse"
              />
            </div>
          ) : (
            <div className="flex-1 w-full">
              <HeroSection
                prompt={prompt}
                setPrompt={setPrompt}
                handleSubmit={handleSubmit}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
