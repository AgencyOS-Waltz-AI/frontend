import { Message } from '../types';
import { HeroVariantsGrid } from './HeroVariants';
import { InfoIcon } from 'lucide-react'
import Image from 'next/image';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'

interface ChatMessageProps {
  message: Message;
  heroVariants?: Array<{
    id: number;
    description: string;
    html: string;
  }> | null;
  onVariantSelect?: (variant: { id: number; description: string; html: string }) => void;
  selectedVariantId?: number;
  onChoiceSelect?: (choice: { id: number; text: string }) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ 
  message, 
  heroVariants, 
  onVariantSelect,
  selectedVariantId,
  onChoiceSelect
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
        className={`max-w-[90%] rounded-lg px-4 py-2 ${
          message.sender === 'user'
            ? 'bg-[#2E6CFF] text-white'
            : 'bg-[#F3F4F6] text-gray-900'
        }`}
      >
        <p className="text-[16px] font-normal mb-4">{message.text}</p>

        {message.sender === 'bot' && message.choices && message.choices.length > 0 && (
          <div className="flex flex-col gap-2">
            {message.choices.map((choice) => (
              <div key={choice.id} className="relative">
                <button
                  onClick={() => onChoiceSelect?.(choice)}
                  className="w-full h-[40px] py-2 px-4 text-left bg-white rounded-lg  relative flex items-center justify-between group shadow-sm hover:shadow-md cursor-pointer "
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[16px] mx-2 font-semibold text-gray-900">{choice.text}</span>
                  
                       {choice.tooltip && (
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="flex items-center gap-1 px-1  rounded-[8px] border border-[#E8B1A4]  transition-colors">
                                  <Image 
                                    src="/images/chatM.png" 
                                    alt="credits" 
                                    width={16}
                                    height={16}
                                    className="w-[16px] h-[16px]"
                                  />
                                  <span className="text-[#C1665E] text-[14px] font-medium">
                                    {choice.tooltip.split(":")[1].trim().split(" ")[0]}
                                  </span>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent 
                                side="bottom"
                                align="center"
                                className="bg-[#1E1E1E] text-white px-4 py-2 text-sm rounded-lg"
                              >
                                <div className="text-center whitespace-nowrap">
                                  <p className="font-medium">{choice.text}</p>
                                  <p>{choice.tooltip}</p>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        )}
                  </div>
                   {choice.description && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="ml-2">
                              <InfoIcon className="w-4 h-4 text-gray-400" />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent 
                            side="right"
                            className="max-w-[300px] p-2 text-sm bg-white border border-gray-200 rounded-md shadow-lg"
                          >
                            <p>{choice.description || choice.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                </button>
              </div>
            ))}
          </div>
        )}

        {message?.images && message?.images.length > 0 && (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {message.images.map((image, index) => (
              <div key={index} className="relative group">
                <div className="relative w-full aspect-square">
                  <Image
                    src={image.url}
                    alt={`Generated image ${index + 1}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                  {image.actionButton && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 bg-black/20 rounded-lg">
                      <button
                        onClick={image.actionButton.onClick}
                        className="bg-white text-[#2E6CFF] w-[65px] h-[44px] rounded-[8px] p-[10px] flex items-center justify-center gap-[10px] shadow-md hover:bg-gray-100 transition-colors"
                      >
                        {image.actionButton.text}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Existing hero variants section */}
        {/* {message.sender === 'bot' && heroVariants && (
          <div className="mt-4">
            <HeroVariantsGrid 
              variants={message.showVariants ? heroVariants : null} 
              onSelect={onVariantSelect!}
              selectedId={selectedVariantId}
            />
          </div>
        )} */}


        {message.sender === 'bot' ? heroVariants ? (
          <div className="mt-4">
            <HeroVariantsGrid 
              variants={message.showVariants ? heroVariants : null} 
              onSelect={onVariantSelect!}
              selectedId={selectedVariantId}
            />
          </div>
        ) : message.variants ? (
          <HeroVariantsGrid 
            variants={message.variants} 
            onSelect={onVariantSelect!}
            selectedId={selectedVariantId}
          />
        ) : '' : ''
      }
      </div>
    </div>
  );
};