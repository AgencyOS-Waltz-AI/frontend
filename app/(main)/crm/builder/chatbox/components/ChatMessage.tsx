import { Message } from '../types';
import { HeroVariantsGrid } from './HeroVariants';
import Image from 'next/image'


interface ChatMessageProps {
  message: Message;
  heroVariants?: Array<{
    id: number;
    description: string;
    html: string;
  }> | null;
  onVariantSelect?: (variant: { id: number; description: string; html: string }) => void;
  selectedVariantId?: number;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ 
  message, 
  heroVariants, 
  onVariantSelect,
  selectedVariantId
}) => {
  
  return (
    <div
      className={`mb-4 flex items-start gap-2 ${
        message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      <div className={`flex-shrink-0 rounded-full p-1.5 flex items-center justify-center ${
        message.sender === 'user' ? 'bg-[#EAF0FF]' : 'bg-[#2E6CFF]'
      }`}>
        <Image 
          src={message.sender === 'user' ? '/images/user.svg' : '/images/AI.svg'} 
          alt={message.sender === 'user' ? 'User' : 'AI'}
          width={25}
          height={25}
          className="flex-shrink-0"
        />
      </div>
      <div
        className={`max-w-[80%] rounded-lg px-4 py-2 ${
          message.sender === 'user'
            ? 'bg-[#2E6CFF] text-white'
            : 'border border-gray-200 bg-white text-gray-800'
        }`}
      >
        {message.text}

        
        {/* Images section */}
        {message?.images && message?.images.length > 0 && (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {message.images.map((image, index) => (
              <div key={index} className="relative">
                <Image
                  src={image.url}
                  alt={`Generated image ${index + 1}`}
                  className="w-full h-auto rounded-lg"
                />
                {image.actionButton && (
                  <button
                    onClick={image.actionButton.onClick}
                    className="absolute bottom-2 right-2 bg-[#2E6CFF] text-white px-3 py-1 rounded-full text-sm hover:bg-blue-600 transition-colors"
                  >
                    {image.actionButton.text}
                  </button>
                )}
                
                                    
              </div>
            ))}
          </div>
        )}

        {/* Existing hero variants section */}
        {message.sender === 'bot' && heroVariants && (
          <div className="mt-4">
            <HeroVariantsGrid 
              variants={message.showVariants ? heroVariants : null} 
              onSelect={onVariantSelect!}
              selectedId={selectedVariantId}
            />
          </div>
        )}
      </div>
    </div>
  );
};
