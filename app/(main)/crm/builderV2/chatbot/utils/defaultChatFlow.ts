import { ChatFlowHandler, Question } from '../types'
import { generateContentForTemplate, analyzeQuestionsForTemplate } from './api'
import { BrandRepositoryResponse, fetchBrandRepositories } from "@/lib/brand-repo-services"

interface UIBuilderState {
  userPrompt: string
  questionsHistory: Question[]
  currentQuestion: string | null
  currentChoices: string[] | null
  conversationComplete: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  analyzedData: any
  isFirstMessage: boolean
  selectedRepo: { id: string; name: string } | null
}

export const extractMaxThreeColors = (repo: BrandRepositoryResponse) => {
  const primary = (repo.styleAssets?.colors?.primary as string[]) ?? []
  const secondary = (repo.styleAssets?.colors?.secondary as string[]) ?? []

  const combined = [...primary, ...secondary]
  return combined
}

export const defaultChatFlow: ChatFlowHandler = {
  getInitialMessages: initialData => {
    return initialData?.user_prompt
      ? [
          { text: initialData.user_prompt, sender: 'user' },
          { text: initialData.appreciation, sender: 'bot' }
        ]
      : [
          {
            text: 'Hey, I am Walter. I am here to help you. What email would you like to create?',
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
      analyzedData: initialData || {},
      isFirstMessage: true,
      selectedRepo: null,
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
      questions: [],
      brandkit_id: state.selectedRepo?.id ?? ''
    })

    return analyzedData
  },

  handleUserInput: async (input, state: UIBuilderState, sendMessage) => {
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
        questions: newState.questionsHistory,
        brandkit_id: newState.selectedRepo?.id ?? ''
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

  handleRepoSelection: async (repo, state: UIBuilderState, sendMessage) => {
    const newState = { ...state }
    if (repo) {
      newState.selectedRepo = repo
      await sendMessage(`You've selected repo: ${repo.name}`)
    } else {
      await sendMessage(
        `No repository selected. Proceeding without brand context.`
      )
    }

    await sendMessage(
      'Great! Now, tell me about your business or project - what would you like to create? Feel free to share your vision and goals.'
    )

    return {
      closeChat: false,
      newState
    }
  },

  
  generateTemplate: async (state: UIBuilderState) => {
    const template = await generateContentForTemplate({
      prompt: state.analyzedData.user_prompt
    })
    return { template }
  }
}
