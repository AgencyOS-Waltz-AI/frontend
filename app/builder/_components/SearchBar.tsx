import React, { useRef, useEffect } from 'react';
import Image from 'next/image'


interface SearchBarProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
}

export default function SearchBar({ prompt, setPrompt, handleSubmit }: SearchBarProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const placeholders = {
    mobile: "Landing page...",
    desktop: "High-converting landing page with CTA, visuals, and copy"
  };

  // Auto-resize textarea
  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    // Reset height to auto first to get correct scrollHeight
    textarea.style.height = '64px';
    
    // Calculate new height
    const newHeight = Math.min(textarea.scrollHeight, 200);
    textarea.style.height = `${newHeight}px`;

    // Adjust form height to match textarea
    if (formRef.current) {
      formRef.current.style.height = `${newHeight + 32}px`;
    }
  };

  // Handle Enter key press
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  // Initial height setup
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = '64px';
    }
    if (formRef.current) {
      formRef.current.style.height = '96px';
    }
  }, []);

  // Height adjustment on content change
  useEffect(() => {
    adjustTextareaHeight();
  }, [prompt]);

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto relative">
      <div className="relative rounded-xl border border-white/10 shadow-lg overflow-hidden">
        {/* Main input area */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            rows={1}
            placeholder=""
            className="w-full min-h-[64px] pl-6 pr-6 py-[18px] bg-transparent
            text-white focus:outline-none focus:ring-0 focus:border-none resize-none
            text-base font-normal placeholder:text-gray-400 overflow-y-auto
            [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:bg-white/10
            [&::-webkit-scrollbar-thumb]:rounded-full
            [&::-webkit-scrollbar-thumb]:hover:bg-white/20"
            style={{
              height: '64px',
              border: 'none',
              outline: 'none',
              lineHeight: '28px'
            }}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
          />
       
          {!prompt && (
            <>
              <div className="absolute left-6 top-[18px] text-gray-400 pointer-events-none sm:hidden" style={{ lineHeight: '28px' }}>
                {placeholders.mobile}
              </div>
              <div className="absolute left-6 top-[18px] text-gray-400 pointer-events-none hidden sm:block" style={{ lineHeight: '28px' }}>
                {placeholders.desktop}
              </div>
            </>
          )}
        </div>

        {/* Bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-transparent to-transparent h-8 pointer-events-none"></div>
        <div className="p-2 text-white/50 flex items-center justify-end">
          <div className="flex items-center">
            <div className="relative w-[155px] h-[45px] rounded-[40px] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#1E5AFF] via-[#6B5FFF] to-[#3A6FE5] opacity-90"></div>
              <button
                type="submit"
                className="absolute inset-0 flex items-center justify-center text-white font-medium 
                transition-all hover:brightness-110 focus:ring-2 focus:ring-[#5D6BF7] focus:border-transparent
                outline-none z-30 rounded-[40px]"
              >
                <Image src="/images/sprinkles.svg" alt="Sprinkles" className="w-[20px] h-[20px] mr-2" />
                Generate
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
} 