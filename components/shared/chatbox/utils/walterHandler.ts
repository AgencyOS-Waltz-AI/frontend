import { ChatFlowHandler } from '../types'
import { callWalterAPI } from './api'

export interface WalterState {
  userPrompt: string
  currentQuestion: string | null
  conversationId: string | null
  contextHistory: Array<{role: string, content: string}>
  isGenerating: boolean
}

export const walterHandler: ChatFlowHandler = {
  getInitialMessages: () => {
    return [
        { 
            text: "Hello! I'm Walter AI. How can I help you today?", 
            sender: 'bot' 
          }
    ]
  },

  getInitialState: () => {
    return {
      userPrompt: '',
      currentQuestion: '',
      conversationId: null,
      contextHistory: [],
      isGenerating: false
    } as WalterState
  },

  initialize: async (state: WalterState, sendMessage) => {
    if (state.currentQuestion) {
      await sendMessage(state.currentQuestion)
    }
  },

  handleUserInput: async (
    input: string,
    state: WalterState,
    sendMessage
  ) => {
    const newState = { ...state }
    newState.isGenerating = true
    newState.userPrompt = input
    
    // Add user message to context history
    newState.contextHistory.push({
      role: 'user',
      content: input
    })

    try {
      // await sendMessage('Processing your request...', {
        // isGenerating: true
      // })

      // Make API call to Walter AI
      const response = await callWalterAPI({
        query: input,
        // k: 3
      })

      newState.isGenerating = false

      // Add assistant response to context history
      newState.contextHistory.push({
        role: 'assistant',
        content: response.answer
      })

      if (response.type === 'QnA' && response.status === 200) {
        await sendMessage(response?.result)
      }

      

      if (response.type === 'navigation' && response.status === 200) {
        await sendMessage(response.message)
        return { newState, navigateTo: response.result }
        
      }
      if (response.type === 'navigation' && response.status === 404) {
        await sendMessage(response.result || 'No route found')
      }

      return { newState }
    } catch (error) {
      newState.isGenerating = false
      console.error('Error with Walter AI:', error)
      await sendMessage(
        'I apologize, but I encountered an error processing your request. Please try again.'
      )
      return { newState }
    }
  },
}