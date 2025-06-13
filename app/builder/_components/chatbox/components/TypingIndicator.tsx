import Image from 'next/image'

export const TypingIndicator = () => (
  <div className="flex items-start gap-2">
    <div className="flex-shrink-0 rounded-full p-1.5 flex items-center justify-center bg-[#2E6CFF]">
      <Image
        src="/images/AI.svg" 
        alt="AI"
        width={25}
        height={25}
        className="flex-shrink-0"
      />
    </div>
    <div className="border border-gray-200 bg-white text-gray-800 rounded-lg px-4 py-2">
      <div className="flex items-center gap-1">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" 
             style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" 
             style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" 
             style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  </div>
);
