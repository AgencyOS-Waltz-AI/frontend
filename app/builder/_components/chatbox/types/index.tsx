// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface Message {
    text: string;
    sender: 'user' | 'bot';
    showVariants?: boolean;
  }
  
  export interface Question {
    // id: number;
    q: string;
    a: string;
  }
  
  export interface ChatbotProps {
    // userPrompt: string;
    // questions: Question[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    generatedResponse: any;
    setContent: (content: string) => void;
    containerHeight?: number;
    setBlocksAnimationLoading?: (loading: boolean) => void;
  }