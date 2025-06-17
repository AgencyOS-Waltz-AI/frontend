import { ChatFlowHandler, Question } from '../types'
import {
  //   generateHeroVariants,
  generateContentForTemplate,
  analyzeQuestionsForTemplate
  //   sectionPrompts
} from './api'

interface UIBuilderState {
  userPrompt: string
  questionsHistory: Question[]
  currentQuestion: string | null
  currentChoices: string[] | null
  conversationComplete: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  analyzedData: any
}

export const templateChatFlow: ChatFlowHandler = {
  getInitialMessages: initialData => {
    return initialData?.user_prompt
      ? [
          { text: initialData.user_prompt, sender: 'user' },
          { text: initialData.appreciation, sender: 'bot' }
        ]
      : [
          {
            text: 'Hi, I’m Walter! I’m here to help you create your email campaign. Just let me know what kind of Email Template you’d like to generate, and I’ll get started for you!',
            sender: 'bot'
          }
        ]
  },

  getInitialState: initialData => {
    return {
      userPrompt: initialData?.user_prompt || '',
      questionsHistory: [],
      currentQuestion: initialData?.question || null,
      currentChoices: initialData?.choices || null,
      conversationComplete: !initialData?.question || false,
      analyzedData: initialData || {}
    } as UIBuilderState
  },

  initialize: async (state: UIBuilderState, sendMessage) => {
    if (state.currentQuestion) {
      await sendMessage(state.currentQuestion)
    }
  },

  analyzePrompt: async (state: UIBuilderState) => {
    // Call analyzeQuestionsForTemplate API to kick off the flow
    const analyzedData = await analyzeQuestionsForTemplate({
      user_prompt: state.userPrompt,
      questions: []
    })

    return analyzedData
  },

  handleUserInput: async (input, state, sendMessage) => {
    const newState = { ...state }

    try {
      // Add answer to question history
      if (newState.currentQuestion) {
        newState.questionsHistory = [
          ...newState.questionsHistory,
          { q: newState.currentQuestion, a: input }
        ]
      }

      // Get next step from API
      const analyzedData = await analyzeQuestionsForTemplate({
        user_prompt: newState.userPrompt,
        questions: newState.questionsHistory
      })

      newState.analyzedData = analyzedData
      newState.currentQuestion = analyzedData.question || null

      // Show appreciation if available
      if (analyzedData.appreciation) {
        await sendMessage(analyzedData.appreciation)
      }

      // Check if we need to ask more questions
      if (analyzedData.question) {
        await sendMessage(analyzedData.question)
        return { newState }
      }

      // If no more questions, generate template
      newState.userPrompt = analyzedData.user_prompt
      newState.conversationComplete = true
      const template = await generateContentForTemplate({
        prompt: newState.userPrompt
        // questions: newState.questionsHistory
      })

      await sendMessage(
        "I've generated the complete content based on your needs. You can now view the full email campaign!",
        { template, sender: 'bot' }
      )

      return {
        newState,
        template
      }
    } catch (error) {
      console.error(error)
      await sendMessage(
        'Sorry, I encountered an error generating your template. Please try again.',
        { sender: 'bot' }
      )
      return { newState }
    }
  },

  //   handleUserInput: async (input, state: UIBuilderState, sendMessage) => {
  //     const newState = { ...state };

  //     if (newState.currentQuestion) {
  //       newState.questionsHistory = [
  //         ...newState.questionsHistory,
  //         { q: newState.currentQuestion, a: input }
  //       ];
  //     }

  //     const analyzedData = await analyzeQuestionsForTemplate({
  //       user_prompt: newState.userPrompt,
  //       questions: newState.questionsHistory
  //     });

  //     newState.analyzedData = analyzedData;

  //     if (analyzedData.appreciation) {
  //       await sendMessage(analyzedData.appreciation);
  //     }

  //     newState.currentQuestion = analyzedData.question || null;
  //     newState.currentChoices = analyzedData.choices || null;

  //     if(analyzedData.question) {
  //       await sendMessage(analyzedData.question);
  //     } else {
  //       newState.conversationComplete = true;
  //       const generatedContent = await generateContentForTemplate({
  //         prompt: analyzedData.user_prompt
  //       })

  //       await sendMessage("I've generated the complete content based on your needs. You can now view the full website!");

  //       return {
  //         newState,
  //         content: generatedContent
  //       };
  //     }

  //     // if (analyzedData.question) {
  //     //   await sendMessage(analyzedData.question);
  //     // } else {
  //     //   newState.conversationComplete = true;

  //     //   await sendMessage('Generating Some Variants about your provided information...');
  //     // //   const { variants } = await generateHeroVariants({ prompt: analyzedData.user_prompt });

  //     //   await sendMessage("I've generated 4 variants. Please select the one you prefer:", { showVariants: true });

  //     //   return {
  //     //     newState,
  //     //     variants
  //     //   };
  //     // }

  //     return { newState };
  //   },

  //   generateVariants: async (state: UIBuilderState) => {
  //     const { variants } = await generateHeroVariants({
  //       prompt: state.analyzedData.user_prompt
  //     });
  //     return { variants };
  //   },

  generateTemplate: async (state: UIBuilderState) => {
    const template = await generateContentForTemplate({
      prompt: state.analyzedData.user_prompt
    })
    return { template }
  }

  //   handleVariantSelection: async (variant, state: UIBuilderState, sendMessage) => {
  //     await sendMessage(`You've selected variant ${variant.id}: ${variant.description}`);
  //     await sendMessage('Generating Sections for your website...');

  //     // const sectionPromptsResponse = await sectionPrompts({
  //     //   user_prompt: state.analyzedData.user_prompt,
  //     //   selected_hero: variant.html
  //     // });

  //     await sendMessage('Generating Content for your website...');

  //     const content = await generateContentForTemplate({
  //       prompt: state.analyzedData.user_prompt,
  //     });

  //     await sendMessage("I've generated the complete content based on your selected variant. You can now view the full website!");

  //     return {
  //       content,
  //       closeChat: true
  //     };
  //   }
}
