import { ChatFlowHandler, Question } from '../types'
import {
  generateHeroVariants,
  generateContent,
  analyzeQuestions,
  sectionPrompts
} from './api'

// Define the state type for the UI builder flow
interface UIBuilderState {
  userPrompt: string
  questionsHistory: Question[]
  currentQuestion: string | null
  currentChoices: string[] | null
  conversationComplete: boolean
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  analyzedData: any
}

export const defaultChatFlow: ChatFlowHandler = {
  // Get initial messages based on the initial data
  getInitialMessages: initialData => {
    return [
      { text: initialData.user_prompt, sender: 'user' },
      { text: initialData.appreciation, sender: 'bot' }
    ]
  },

  // Get initial state based on the initial data
  getInitialState: initialData => {
    return {
      userPrompt: initialData.user_prompt,
      questionsHistory: [],
      currentQuestion: initialData.question || null,
      currentChoices: initialData.choices || null,
      conversationComplete: !initialData.question,
      analyzedData: initialData
    } as UIBuilderState
  },

  // Initialize the chat flow
  initialize: async (state: UIBuilderState, sendMessage) => {
    // If there's a question in the initial response, ask it
    if (state.currentQuestion) {
      await sendMessage(state.currentQuestion)
    } else {
      // No questions, proceed to generate hero variants
      // This will be handled in the useEffect for conversationComplete
    }
  },

  // Handle user input
  handleUserInput: async (input, state: UIBuilderState, sendMessage) => {
    const newState = { ...state }

    // Save the current question and user's answer
    if (newState.currentQuestion) {
      newState.questionsHistory = [
        ...newState.questionsHistory,
        { q: newState.currentQuestion || '', a: input }
      ]
    }

    // Call the API with the updated questions history
    const analyzedData = await analyzeQuestions({
      user_prompt: newState.userPrompt,
      questions: [
        ...newState.questionsHistory,
        { q: newState.currentQuestion || '', a: input }
      ]
    })

    newState.analyzedData = analyzedData

    // Show the appreciation message
    if (analyzedData.appreciation) {
      await sendMessage(analyzedData.appreciation)
    }

    // Update current questions
    newState.currentQuestion = analyzedData.question || null
    newState.currentChoices = analyzedData.choices || null

    // If there's a new question, ask it
    if (analyzedData.question) {
      await sendMessage(analyzedData.question)
    } else {
      // No more questions, conversation is complete
      newState.conversationComplete = true

      // Generate hero variants
      sendMessage('Generating Some Variants about your provided information...')
      const { variants } = await generateHeroVariants({
        prompt: analyzedData.user_prompt
      })

      await sendMessage(
        "I've generated 4 variants. Please select the one you prefer:",
        { showVariants: true }
      )

      return {
        newState,
        variants
      }
    }

    return { newState }
  },

  // Handle variant selection
  handleVariantSelection: async (
    variant,
    state: UIBuilderState,
    sendMessage
  ) => {
    await sendMessage(
      `You've selected variant ${variant.id}: ${variant.description}`
    )
    sendMessage('Generating Sections for your website...')
    const sectionPromptsResponse = await sectionPrompts({
      user_prompt: state.analyzedData.user_prompt,
      selected_hero: variant.html
    })
    sendMessage('Generating Content for your website...')
    const content = await generateContent({
      prompts: sectionPromptsResponse.prompts,
      selected_hero: variant.html
    })

    await sendMessage(
      "I've generated the complete content based on your selected variant. You can now view the full website!"
    )

    return {
      content,
      closeChat: true
    }
  }
}
