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
}) => (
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
