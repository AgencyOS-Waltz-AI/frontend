import React, { useState } from 'react';
import Image from 'next/image'


interface ChatInputProps {
  onSend: (input: string) => Promise<void>;
  className?: string;
  disabled?: boolean;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({ 
  onSend, 
  className, 
  disabled = false,
  placeholder = "Type a message..." 
}) => {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !disabled) {
      handleSend();
    }
  };

  return (
    <div className={`border-t bg-white p-4 ${className || ''}`}>
      <div className='flex gap-2'>
        <input
          type='text'
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder={disabled ? 'Please wait...' : placeholder}
          className={`flex-1 rounded-lg border-none px-4 py-2 focus:outline-none placeholder-black ${disabled ? 'opacity-70' : ''}`}
          disabled={disabled}
        />
        <button
          onClick={handleSend}
          className={`flex items-center justify-center ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={disabled}
        >
          <Image
            src="/images/send-button.svg" 
            alt="Send"
            width={24}
            height={24}
          />
        </button>
      </div>
    </div>
  );
};