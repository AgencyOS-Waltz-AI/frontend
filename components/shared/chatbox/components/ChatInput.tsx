import React, { useState } from 'react';

interface ChatInputProps {
  onSend: (input: string) => Promise<void>;
  className?: string;
  disabled?: boolean;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, className }) => {
  const [input, setInput] = useState('');
  const [textareaHeight, setTextareaHeight] = useState('h-10');

  const handleSend = () => {
    if (input.trim()) {
      onSend(input);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const rows = e.target.value.split('\n').length;
    const height = rows * 30; 
    const maxHeight = 120; 

    if (height > maxHeight) {
      setTextareaHeight('h-auto max-h-40 overflow-y-auto');
    } else {
      setTextareaHeight('h-10');
    }
  };

  return (
    <div className={`border-t bg-white p-4 ${className || ''}`}>
      <div className='flex gap-2'>
      <textarea
          value={input}
          onChange={handleInput}
          onKeyDown={handleKeyPress}
          placeholder='Type a message...'
          className={`flex-1 rounded-lg border-none px-4 py-2 focus:outline-none placeholder-black ${textareaHeight}`}
        />
        <button
          onClick={handleSend}
          className='flex items-center justify-center'
        >
          <img 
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
