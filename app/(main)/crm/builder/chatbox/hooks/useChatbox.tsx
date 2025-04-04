import { useState, useEffect, useRef } from 'react'
import { Message, ChatFlowHandler } from '../types'
import { defaultChatFlow } from '../utils/defaultChatFlow'
import {
  imageGenerationChatFlow,
  ImageGenerationState
} from '../utils/imageGenerationChatFlow'

export const useChatbot = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData: any,
  setContent: (content: string) => void,
  setIsOpen: (open: boolean) => void,
  // onComplete?: (content: string) => void,
  // onClose?: (open: boolean) => void,
  flowHandler?: ChatFlowHandler,
) => {

  const chatFlow = flowHandler || defaultChatFlow

  const [isTyping, setIsTyping] = useState(false)
  const [messages, setMessages] = useState<Message[]>(
    chatFlow.getInitialMessages(initialData)
  )
  const [heroVariants] = useState<Array<{
    id: number
    description: string
    html: string
  }> | null>(null)
  const [selectedVariantId] = useState<
    number | undefined
  >()
  const [isGeneratingContent] = useState(false)
  const [currentState, setCurrentState] = useState(
    chatFlow.getInitialState(initialData)
  )

  const initialized = useRef(false)

  const sendBotMessage = async (text: string, options = {}) => {
    setIsTyping(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    // setIsTyping(false)
    setMessages(prev => [...prev, { text, sender: 'bot', ...options }])
  }

  // const handleVariantSelect = async (variant: {
  //   id: number
  //   description: string
  //   html: string
  // }) => {
  //   setSelectedVariantId(variant.id)

  //   try {
  //     setIsTyping(true)
  //     setIsGeneratingContent(true)
  //     setBlocksAnimationLoading?.(true)

  //     const result = await chatFlow.handleVariantSelection(
  //       variant,
  //       currentState,
  //       sendBotMessage
  //     )

  //     if (result.content && onComplete) {
  //       onComplete(result.content)
  //     }
  //     if (result.closeChat && onClose) {
  //       onClose(false)
  //     }

  //     setIsTyping(false)
  //   } catch (error) {
  //     console.error('Error processing variant selection:', error)
  //     setIsTyping(false)
  //     setIsGeneratingContent(false)
  //     setBlocksAnimationLoading?.(false)
  //     await sendBotMessage(
  //       'I apologize, but I encountered an error. Please try again.'
  //     )
  //   }
  // }

  const handleUserInput = async (input: string) => {

    if (!input.trim()) return

    // Add user message to chat
    setMessages(prev => [...prev, { text: input, sender: 'user' }])

    try {
      setIsTyping(true)

      // New flow: If there's no userPrompt, treat this as the first user input and kick off analyzeQuestions
      if (!currentState.userPrompt) {
        initialized.current = true
        const newState = { ...currentState, userPrompt: input }

        if (chatFlow.analyzePrompt) {
          // Analyze with the new user prompt
          const analyzedData = await chatFlow.analyzePrompt(
            newState,
            sendBotMessage
          )
          // Update the current state with the analysis result
          newState.analyzedData = analyzedData
          newState.currentQuestion = analyzedData.question || null
          newState.currentChoices = analyzedData.choices || null

          // Show appreciation message
          if (analyzedData.appreciation) {
            await sendBotMessage(analyzedData.appreciation)
          }

          // Ask the first question if any
          if (analyzedData.question) {
            await sendBotMessage(analyzedData.question)
          } else {
            // If no questions, move to generate variants
            newState.conversationComplete = true

            // await sendBotMessage(
            //   'I have generated some variants about your provided information. Please select the one you prefer:',
            //   { showVariants: true }
            // )

            if (chatFlow.generateTemplate) {
              const generatedContent = await chatFlow.generateTemplate(
                newState,
                sendBotMessage
              )
              if (generatedContent && generatedContent.template) {
                setContent(generatedContent.template);
              } else {
                console.error('No content generated');
              }


              if (generatedContent) {
                await sendBotMessage("I've generated the content for you. Please select the one you prefer:", { showVariants: true })
              }
            }

            // await sendBotMessage(
            //   'Generating Some Variants about your provided information...'
            // )
            // if (chatFlow.generateVariants) {
            //   const result = await chatFlow.generateVariants(
            //     newState,
            //     sendBotMessage
            //   )

            //   // Check if result is not null and has variants
            //   if (result && result.variants) {
            //     const { variants } = result // Now you can safely destructure variants
            //     await sendBotMessage(
            //       "I've generated 4 variants. Please select the one you prefer:",
            //       { showVariants: true }
            //     )
            //     setHeroVariants(variants) // Assuming you want to set the variants here
            //   } else {
            //     await sendBotMessage('No variants were generated.')
            //   }
            // } else {
            //   console.error('generateVariants is not defined')
            // }

          }
          setCurrentState(newState)
          setIsTyping(false)
          return
        } else {
          console.error('analyzePrompt is not defined')
          // Handle the case where analyzePrompt is not available
        }
      }
      // Regular flow (after initial prompt is set)
      const result = await chatFlow.handleUserInput(
        input,
        currentState,
        sendBotMessage
      )

      if (result && result?.template) {
        setContent(result?.template);
      } else {
        console.error('No content generated');
      }
      setCurrentState(result.newState)

      // if (result.variants) {
      //   setHeroVariants(result.variants)
      // }

      setIsTyping(false)
    } catch (error) {
      console.error('Error processing user input:', error)
      setIsTyping(false)
      await sendBotMessage(
        'I apologize, but I encountered an error. Please try again.'
      )
    }
  }

  const handleImageSelect = async (imageUrl: string) => {
    // Download the image
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = 'generated-image.png'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  useEffect(() => {
    const initializeChat = async () => {
      if (initialized.current) return
      // if (!currentState.userPrompt) return // ❗ Wait for user to enter their prompt

      initialized.current = true
      // Check if the flowHandler is imageGenerationChatFlow
      const isImageGeneration = flowHandler === imageGenerationChatFlow
      if (isImageGeneration) {
        setIsTyping(true)
        await chatFlow.initialize(currentState, sendBotMessage)
        setIsTyping(false)
      } else {
        // For other flows, wait for user prompt
        if (!currentState.userPrompt) return
        setIsTyping(true)
        await chatFlow.initialize(currentState, sendBotMessage)
        setIsTyping(false)
      }
    }

    initializeChat()
  }, [])

  useEffect(() => {
    if (initialData.selectedFolderName) {
      setCurrentState((prev: ImageGenerationState) => ({
        ...prev,
        selectedFolderName: initialData.selectedFolderName
      }))
    }
  }, [initialData.selectedFolderName])

  return {
    isTyping,
    messages,
    handleUserInput,
    heroVariants,
    // handleVariantSelect,
    selectedVariantId,
    isGeneratingContent,
    handleImageSelect
  }
}
