import { useState, useEffect, useRef } from 'react';
import { Message, Question } from '../types';
import { generateHeroVariants, generateContent, analyzeQuestions, sectionPrompts, editSection } from '../utils/api';

export const useChatbot = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  generatedResponse: any, 
  setContent: (content: string) => void,
  setIsOpen: (open: boolean) => void,
  setBlocksAnimationLoading?: (loading: boolean) => void
) => {
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: generatedResponse.user_prompt, sender: 'user' },
    { text: generatedResponse.appreciation, sender: 'bot' },
  ]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [heroVariants, setHeroVariants] = useState<Array<{
    id: number;
    description: string;
    html: string;
  }> | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<number | undefined>();
  const [currentQuestions, setCurrentQuestions] = useState<{
    question: string | null;
    choices: string[] | null;
  }>({
    question: generatedResponse.question || null,
    choices: generatedResponse.choices || null
  });
  const [questionsHistory, setQuestionsHistory] = useState<Question[]>([]);
  const [conversationComplete, setConversationComplete] = useState(false);
  const [analyzedData, setAnalyzedData] = useState(generatedResponse);
  const [isGeneratingContent, setIsGeneratingContent] = useState(false);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editQuestions, setEditQuestions] = useState<Question[]>([]);
  const [previousSections, setPreviousSections] = useState<string[]>([]);
  const [originalPrompt, setOriginalPrompt] = useState('');
  const [currentEditRequest, setCurrentEditRequest] = useState('');
  
  const initialized = useRef(false);

  const sendBotMessage = async (text: string) => {
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsTyping(false);
    setMessages(prev => [...prev, { text, sender: 'bot' }]);
  };

  const handleVariantSelect = async (variant: { id: number; description: string; html: string }) => {
    setSelectedVariantId(variant.id);
    await sendBotMessage(`You've selected variant ${variant.id}: ${variant.description}`);
    
    try {
      setIsTyping(true);
      setIsGeneratingContent(true);
      setBlocksAnimationLoading?.(true);
      setIsOpen(false);
      
      const sectionPromptsResponse = await sectionPrompts({
        user_prompt: analyzedData.user_prompt,
        selected_hero: variant.html
      });
      
      // Store section prompts for potential editing later
      setPreviousSections(sectionPromptsResponse.prompts);
      setOriginalPrompt(analyzedData.user_prompt);
            
      const content = await generateContent({
        prompts: sectionPromptsResponse.prompts,
        selected_hero: variant.html
      });

      await sendBotMessage("I've generated the complete content based on your selected variant. You can now view the full website!");
      
      if (!content || content.trim().length === 0) {
        throw new Error("Empty content received from API");
      }
      
      setContent(content);
      setIsOpen(false);
      setIsTyping(false);
      setIsGeneratingContent(false);
      setBlocksAnimationLoading?.(false);
    } catch (error) {
      console.error("Error generating content:", error);
      setIsTyping(false);
      setIsGeneratingContent(false);
      setBlocksAnimationLoading?.(false);
      await sendBotMessage("I apologize, but I encountered an error while generating the content. Please try again.");
    }
  };

  const handleEditRequest = async (input: string) => {
    if (!input.trim()) return;
    
    // Add user message to chat
    setMessages(prev => [...prev, { text: input, sender: 'user' }]);
    
    try {
      setIsTyping(true);
      
      if (!isEditing) {
        setIsEditing(true);
        setCurrentEditRequest(input);
        setEditQuestions([]);
        
        if (previousSections.length === 0 && heroVariants) {
          const variant = heroVariants.find(v => v.id === selectedVariantId);
          if (variant) {
            const sectionPromptsResponse = await sectionPrompts({
              user_prompt: originalPrompt || analyzedData.user_prompt,
              selected_hero: variant.html
            });
            setPreviousSections(sectionPromptsResponse.prompts);
          }
        }
      }
      
      const currentEditQuestions = [...editQuestions];
      if (isEditing && currentQuestions.question) {
        currentEditQuestions.push({
          q: currentQuestions.question,
          a: input
        });
        setEditQuestions(currentEditQuestions);
      }
      
      const editResponse = await editSection({
        original_prompt: originalPrompt || analyzedData.user_prompt,
        edit_request: currentEditRequest || input,
        previous_sections: previousSections,
        questions: currentEditQuestions
      });
      
      setIsTyping(false);
      
      if (editResponse.appreciation) {
        await sendBotMessage(editResponse.appreciation);
      }
      
      if (editResponse.complete && editResponse.enhanced_prompt) {
        setIsTyping(true);
        setIsGeneratingContent(true);
        setBlocksAnimationLoading?.(true);
        
        const updatedSectionPrompts = [...previousSections];
        const sectionIndex = previousSections.findIndex(
          section => section.toLowerCase().includes(editResponse.section_identified?.toLowerCase() || '')
        );
        
        if (sectionIndex >= 0) {
          updatedSectionPrompts[sectionIndex] = editResponse.enhanced_prompt;
        } else {
          updatedSectionPrompts.push(editResponse.enhanced_prompt);
        }
        
        const variant = heroVariants?.find(v => v.id === selectedVariantId);
        const content = await generateContent({
          prompts: updatedSectionPrompts,
          selected_hero: variant?.html || ''
        });
        
        setContent(content);
        setIsTyping(false);
        setIsGeneratingContent(false);
        setBlocksAnimationLoading?.(false);
        setPreviousSections(updatedSectionPrompts);
        
        setIsEditing(false);
        setCurrentEditRequest('');
        setEditQuestions([]);
        setCurrentQuestions({
          question: null,
          choices: null
        });
        
        await sendBotMessage("I've updated the content based on your edit request. You can now view the revised website!");
      } 
      else if (editResponse.next_question) {
        setCurrentQuestions({
          question: editResponse.next_question || null,
          choices: editResponse.choices || null
        });
        
        await sendBotMessage(editResponse.next_question);
      }
      
    } catch (error) {
      console.error("Error processing edit request:", error);
      setIsTyping(false);
      await sendBotMessage("I apologize, but I encountered an error processing your edit request. Please try again.");
    }
  };

  const handleUserInput = async (input: string) => {
    if (!input.trim()) return;
    if (previousSections.length > 0 && !isEditing) {
      setCurrentEditRequest('');
      setEditQuestions([]);
      return handleEditRequest(input);
    }
    
    if (isEditing) {
      return handleEditRequest(input);
    }

    setMessages(prev => [...prev, { text: input, sender: 'user' }]);
    
    try {
      setIsTyping(true);
      
      // Save the current question and user's answer
      if (currentQuestions.question) {
        setQuestionsHistory(prev => [
          ...prev, 
          { q: currentQuestions.question || "", a: input }
        ]);
      }
      
      // Call the API with the updated questions history
      const analyzedData = await analyzeQuestions({
        user_prompt: generatedResponse.user_prompt,
        questions: [
          ...questionsHistory,
          { q: currentQuestions.question || "", a: input }
        ]
      });

      setAnalyzedData(analyzedData);
      
      setIsTyping(false);
      
      // Show the appreciation message
      if (analyzedData.appreciation) {
        await sendBotMessage(analyzedData.appreciation);
      }
      
      // Update current questions
      setCurrentQuestions({
        question: analyzedData.question || null,
        choices: analyzedData.choices || null
      });
      
      // If there's a new question, ask it
      if (analyzedData.question) {
        await sendBotMessage(analyzedData.question);
      } else {
        // No more questions, conversation is complete
        setConversationComplete(true);
      }
    } catch (error) {
      console.error("Error analyzing questions:", error);
      setIsTyping(false);
      await sendBotMessage("I apologize, but I encountered an error. Please try again.");
    }
  };

  // Initialize the chat and handle the conversation flow
  useEffect(() => {
    const initializeChat = async () => {
      if (initialized.current) return;
      initialized.current = true;
      
      // If there's a question in the initial response, ask it
      if (currentQuestions.question) {
        await sendBotMessage(currentQuestions.question);
      } else {
        // No questions, proceed to generate hero variants
        setConversationComplete(true);
      }
    };
    
    initializeChat();
  }, []);
  
  // Generate hero variants when conversation is complete
  useEffect(() => {
    const generateVariants = async () => {
      if (!conversationComplete) return;
      
      try {
        setIsTyping(true);
        
        const {variants} = await generateHeroVariants({
          prompt: analyzedData.user_prompt
        });
        
        setHeroVariants(variants);
        setIsTyping(false);
        setMessages(prev => [...prev, { 
          text: "I've generated 4 variants. Please select the one you prefer:", 
          sender: 'bot',
          showVariants: true 
        }]);
      } catch (error) {
        console.error("Error generating hero variants:", error);
        setIsTyping(false);
        await sendBotMessage("I apologize, but I encountered an error while generating the variants.");
      }
    };
    
    if (conversationComplete && !heroVariants) {
      generateVariants();
    }
  }, [conversationComplete]);

  return {
    isTyping,
    messages,
    handleUserInput,
    heroVariants,
    handleVariantSelect,
    selectedVariantId,
    isGeneratingContent,
    isEditing
  };
};