import { ChatFlowHandler, Question } from '../types';
import {
  generateHeroVariants,
  analyzeQuestions,
} from './api';

interface UIBuilderState {
  userPrompt: string;
  questionsHistory: Question[];
  currentQuestion: string | null;
  currentChoices: string[] | null;
  conversationComplete: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  analyzedData: any;
}

export const defaultChatFlow: ChatFlowHandler = {
  getInitialMessages: initialData => {
    return initialData?.user_prompt ? [
      { text: initialData.user_prompt, sender: 'user' },
      { text: initialData.appreciation, sender: 'bot' }
    ] : [];
  },

  getInitialState: initialData => {
    return {
      userPrompt: initialData?.user_prompt || '',
      questionsHistory: [],
      currentQuestion: initialData?.question || null,
      currentChoices: initialData?.choices || null,
      conversationComplete: !initialData?.question || false,
      analyzedData: initialData || {}
    } as UIBuilderState;
  },

  initialize: async (state: UIBuilderState, sendMessage) => {
    if (state.currentQuestion) {
      await sendMessage(state.currentQuestion);
    }
  },

  analyzePrompt: async (state: UIBuilderState) => {
    // Call analyzeQuestions API to kick off the flow
    const analyzedData = await analyzeQuestions({
      user_prompt: state.userPrompt,
      questions: []
    });

    return analyzedData;
  },

  handleUserInput: async (input, state: UIBuilderState, sendMessage) => {
    const newState = { ...state };

    if (newState.currentQuestion) {
      newState.questionsHistory = [
        ...newState.questionsHistory,
        { q: newState.currentQuestion, a: input }
      ];
    }

    const analyzedData = await analyzeQuestions({
      user_prompt: newState.userPrompt,
      questions: newState.questionsHistory
    });

    newState.analyzedData = analyzedData;

    if (analyzedData.appreciation) {
      await sendMessage(analyzedData.appreciation);
    }

    newState.currentQuestion = analyzedData.question || null;
    newState.currentChoices = analyzedData.choices || null;

    if (analyzedData.question) {
      await sendMessage(analyzedData.question);
    } else {
      newState.conversationComplete = true;

      await sendMessage('Generating Some Variants about your provided information...');
      const { variants } = await generateHeroVariants({ prompt: analyzedData.user_prompt });

      await sendMessage("I've generated 4 variants. Please select the one you prefer:", { showVariants: true });

      return {
        newState,
        variants
      };
    }

    return { newState };
  },

  generateVariants: async (state: UIBuilderState) => {
    const { variants } = await generateHeroVariants({
      prompt: state.analyzedData.user_prompt
    });
    return { variants };
  },

  // handleVariantSelection: async (variant, state: UIBuilderState, sendMessage) => {
  //   await sendMessage(`You've selected variant ${variant.id}: ${variant.description}`);
  //   await sendMessage('Generating Sections for your website...');

  //   const sectionPromptsResponse = await sectionPrompts({
  //     user_prompt: state.analyzedData.user_prompt,
  //     selected_hero: variant.html
  //   });

  //   await sendMessage('Generating Content for your website...');

  //   const content = await generateContent({
  //     prompts: sectionPromptsResponse.prompts,
  //     selected_hero: variant.html
  //   });

  //   await sendMessage("I've generated the complete content based on your selected variant. You can now view the full website!");

  //   return {
  //     content,
  //     closeChat: true
  //   };
  // }
};
