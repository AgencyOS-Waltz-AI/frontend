import { Message } from '../types';
import { HeroVariantsGrid } from './HeroVariants';
import CustomTooltip from '@/components/crm/CustomTooltip'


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
        <img 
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

        {message.sender === 'bot' && message.choices && message.choices.length > 0 && (
          <div className="mt-4 flex flex-col gap-2">
            {message.choices.map((choice) => (
              <button
                key={choice.id}
                onClick={() => onChoiceSelect?.(choice)}
                className="w-full py-2 px-4 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors relative flex items-center justify-between"
              >
                {choice.text}
                {choice.description && (
                    <CustomTooltip 
                      tooltipText={choice.description} 
                      style={{ 
                        width: '400px', 
                        maxWidth: '250px',
                        position: 'relative',
                        transform: 'translateX(-50%)',
                        whiteSpace: 'normal',
                        wordBreak: 'break-word',
                        textAlign: 'left',
                        overflow: 'hidden'
                      }}
                    />
                )}
              </button>
            ))}
          </div>
        )}

        
        {/* Images section */}
        {message?.images && message?.images.length > 0 && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {message.images.map((image, index) => (
            <div key={index} className="relative group">
              <div className="relative w-full aspect-square">
                <img
                  src={image.url}
                  alt={`Generated image ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg"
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