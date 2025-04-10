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
  onComplete?: (content: string, pageName?: string) => void,
  onClose?: (open: boolean) => void,
  flowHandler?: ChatFlowHandler,
  setBlocksAnimationLoading?: (loading: boolean) => void
) => {
  const chatFlow = flowHandler || defaultChatFlow

  const [isTyping, setIsTyping] = useState(false)
  const [messages, setMessages] = useState<Message[]>(
    chatFlow.getInitialMessages(initialData)
  )
  const [heroVariants, setHeroVariants] = useState<Array<{
    id: number
    description: string
    html: string
  }> | null>(null)
  const [selectedVariantId, setSelectedVariantId] = useState<
    number | undefined
  >()
  const [isGeneratingContent, setIsGeneratingContent] = useState(false)
  const [currentState, setCurrentState] = useState(
    chatFlow.getInitialState(initialData)
  )
  // Track when a new page is being generated
  const [isGeneratingPage, setIsGeneratingPage] = useState(false)
  // Track available pages for the website
  const [availablePages, setAvailablePages] = useState<string[]>([])

  const initialized = useRef(false)

  const handleChoiceSelect = async (choice: { id: number; text: string }) => {
    // Add the selected choice as a user message
    // setMessages(prev => [...prev, { text: choice.text, sender: 'user' }]);
    
    // Process the choice as user input
    await handleUserInput(choice.text);
  };

  const sendBotMessage = async (text: string, options: { choices?: Array<{ id: number; text: string }> } = {}) => {
    setIsTyping(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsTyping(false)
    setMessages(prev => [...prev, { text, sender: 'bot', ...options }])
  }

  const handleVariantSelect = async (variant: {
    id: number
    description: string
    html: string
  }) => {
    setSelectedVariantId(variant.id)

    try {
      setIsTyping(true)
      setIsGeneratingContent(true)
      setBlocksAnimationLoading?.(true)

      const result = await chatFlow.handleVariantSelection(
        variant,
        currentState,
        sendBotMessage
      )

      if (result.newState) {
        setCurrentState(result.newState)
      }

      // Update available pages based on the API response
      if (result.newState?.availablePages) {
        setAvailablePages(result.newState.availablePages)
      }

      if (result.newState) {
        setCurrentState(result.newState)
      }

      if (result.content && onComplete) {
        // Pass the home page content to parent component
        onComplete(result.content, 'home')
      }
      
      // Update the current state with the new one that includes generated pages
      setCurrentState(result.newState || currentState)
      
      if (result.closeChat && onClose) {
        onClose(false)
      }

      setIsTyping(false)
      setIsGeneratingContent(false)
      setBlocksAnimationLoading?.(false)
    } catch (error) {
      console.error('Error processing variant selection:', error)
      setIsTyping(false)
      setIsGeneratingContent(false)
      setBlocksAnimationLoading?.(false)
      await sendBotMessage(
        'I apologize, but I encountered an error. Please try again.'
      )
    }
  }

  const handleUserInput = async (input: string) => {
    if (!input.trim()) return

    // Add user message to chat
    setMessages(prev => [...prev, { text: input, sender: 'user' }])

    try {
      setIsTyping(true)

      // Check if this is a request to generate an additional page
      const lowerInput = input.toLowerCase().trim()
      const isPossiblePageRequest = currentState.conversationComplete && 
                                    availablePages.length > 0
      
      if (isPossiblePageRequest) {
        // Check if the user is requesting to generate a specific page
        const requestedPage = availablePages.find(page => 
          lowerInput === page.toLowerCase() || 
          lowerInput === `generate ${page} page`.toLowerCase() ||
          lowerInput === `create ${page} page`.toLowerCase()
        )
        
        if (requestedPage && chatFlow.generateAdditionalPage) {
          setIsGeneratingPage(true)
          setBlocksAnimationLoading?.(true)
          
          const result = await chatFlow.generateAdditionalPage(
            requestedPage,
            currentState,
            sendBotMessage
          )
          
          // Update state with the new content
          if (result.content && onComplete) {
            onComplete(result.content, requestedPage)
          }
          
          // Update current state
          if (result.newState) {
            setCurrentState(result.newState)
            
            // Update available pages
            if (result.newState.availablePages) {
              setAvailablePages(result.newState.availablePages)
            }
          }
          
          setIsGeneratingPage(false)
          setBlocksAnimationLoading?.(false)
          setIsTyping(false)
          return
        }
      }

      // New flow: If there's no userPrompt, treat this as the first user input and kick off analyzeQuestions
      // if (!currentState.userPrompt) {
      //   initialized.current = true
      //   const newState = { ...currentState, userPrompt: input }

      //   if (chatFlow.analyzePrompt) {
      //     // Analyze with the new user prompt
      //     const analyzedData = await chatFlow.analyzePrompt(
      //       newState,
      //       sendBotMessage
      //     )
      //     // Update the current state with the analysis result
      //     newState.analyzedData = analyzedData
      //     newState.currentQuestion = analyzedData.question || null
      //     newState.currentChoices = analyzedData.choices || null

      //     // Show appreciation message
      //     if (analyzedData.appreciation) {
      //       await sendBotMessage(analyzedData.appreciation)
      //     }

      //     // Ask the first question if any
      //     if (analyzedData.question) {
      //       await sendBotMessage(analyzedData.question)
      //     } else {
      //       // If no questions, move to generate variants
      //       newState.conversationComplete = true

      //       await sendBotMessage(
      //         'Generating Some Variants about your provided information...'
      //       )
      //       if (chatFlow.generateVariants) {
      //         const result = await chatFlow.generateVariants(
      //           newState,
      //           sendBotMessage
      //         )

      //         // Check if result is not null and has variants
      //         if (result && result.variants) {
      //           const { variants } = result // Now you can safely destructure variants
      //           await sendBotMessage(
      //             "I've generated 4 variants. Please select the one you prefer:",
      //             { showVariants: true }
      //           )
      //           setHeroVariants(variants) // Assuming you want to set the variants here
      //         } else {
      //           await sendBotMessage('No variants were generated.')
      //         }
      //       } else {
      //         console.error('generateVariants is not defined')
      //       }
      //     }

      //     setCurrentState(newState)
      //     setIsTyping(false)
      //     return
      //   } else {
      //     console.error('analyzePrompt is not defined')
      //     // Handle the case where analyzePrompt is not available
      //   }
      // }
      // Regular flow (after initial prompt is set)
      const result = await chatFlow.handleUserInput(
        input,
        currentState,
        sendBotMessage
      )
      setCurrentState(result.newState)

      if (result.variants) {
        setHeroVariants(result.variants)
      }

      // Check for available pages in the response
      if (result.newState?.availablePages) {
        setAvailablePages(result.newState.availablePages)
      }

      if (result.content && onComplete) {
        onComplete(result.content)
        
        // Execute any scripts after a small delay to ensure DOM is updated
        if (result.sectionScripts) {
          setTimeout(() => {
            try {
              // Create a function from the script content and execute it
              const scriptFunc = new Function(result.sectionScripts ? result.sectionScripts : "");
              scriptFunc();
            } catch (error) {
              console.error('Error executing section scripts:', error);
            }
          }, 300); // A bit longer delay to ensure DOM has updated
        }
      }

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
    handleChoiceSelect,
    heroVariants,
    handleVariantSelect,
    selectedVariantId,
    isGeneratingContent,
    handleImageSelect,
    isGeneratingPage,
    availablePages,
    currentState
  }
}