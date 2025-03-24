import { useState, useEffect, useRef } from 'react';
import { Message, ChatFlowHandler } from '../types';
import { defaultChatFlow } from '../utils/defaultChatFlow';
import { ImageGenerationState } from '../utils/imageGenerationChatFlow';

export const useChatbot = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData: any, 
  onComplete?: (content: string) => void,
  onClose?: (open: boolean) => void,
  flowHandler?: ChatFlowHandler
) => {
  // Use provided flow handler or default to the existing UI builder flow
  const chatFlow = flowHandler || defaultChatFlow;
  
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>(
    chatFlow.getInitialMessages(initialData)
  );
  const [heroVariants, setHeroVariants] = useState<Array<{
    id: number;
    description: string;
    html: string;
  }> | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<number | undefined>();
  const [currentState, setCurrentState] = useState(
    chatFlow.getInitialState(initialData)
  );
  const initialized = useRef(false);

  const sendBotMessage = async (text: string, options = {}) => {
    setIsTyping(true);
    // Simulate typing delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsTyping(false);
    setMessages(prev => [...prev, { text, sender: 'bot', ...options }]);
  };

  const handleVariantSelect = async (variant: { id: number; description: string; html: string }) => {
    setSelectedVariantId(variant.id);
    
    try {
      setIsTyping(true);
      
      // Use the flow handler to process the variant selection
      const result = await chatFlow.handleVariantSelection(
        variant, 
        currentState, 
        sendBotMessage
      );
      
      if (result.content && onComplete) {
        onComplete(result.content);
      }
      
      if (result.closeChat && onClose) {
        onClose(false);
      }
      
      setIsTyping(false);
    } catch (error) {
      console.error("Error processing variant selection:", error);
      setIsTyping(false);
      await sendBotMessage("I apologize, but I encountered an error. Please try again.");
    }
  };

  const handleUserInput = async (input: string) => {
    if (!input.trim()) return;

    // Add user message to chat
    setMessages(prev => [...prev, { text: input, sender: 'user' }]);
    
    try {
      setIsTyping(true);
      
      // Use the flow handler to process the user input
      const result = await chatFlow.handleUserInput(
        input, 
        currentState, 
        sendBotMessage
      );
      
      // Update the current state with the result
      setCurrentState(result.newState);
      
      // If variants were generated, update them
      if (result.variants) {
        setHeroVariants(result.variants);
      }
      
      setIsTyping(false);
    } catch (error) {
      console.error("Error processing user input:", error);
      setIsTyping(false);
      await sendBotMessage("I apologize, but I encountered an error. Please try again.");
    }
  };

  const handleImageSelect = async (imageUrl: string) => {
    // Download the image
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'generated-image.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Initialize the chat
  useEffect(() => {
    const initializeChat = async () => {
      if (initialized.current) return;
      initialized.current = true;
      
      setIsTyping(true);
      // Use the flow handler to initialize the chat
      await chatFlow.initialize(currentState, sendBotMessage);
      setIsTyping(false);
    };
    
    initializeChat();
  }, []);

  useEffect(() => {
    if (initialData.selectedFolderName) {
      setCurrentState((prev: ImageGenerationState) => ({
        ...prev,
        selectedFolderName: initialData.selectedFolderName
      }));
    }
  }, [initialData.selectedFolderName]);

  return {
    isTyping,
    messages,
    handleUserInput,
    heroVariants,
    handleVariantSelect,
    selectedVariantId,
    handleImageSelect
  };
};
