/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useRef } from 'react'
import { Message, ChatFlowHandler } from '../types'
import { defaultChatFlow } from '../utils/defaultChatFlow'
import { useRouter } from 'next/navigation';
import {
  imageGenerationChatFlow,
  ImageGenerationState
} from '../utils/imageGenerationChatFlow'
import { getPageMessages,updatePageContext,savePageMessage } from '@/lib/message-service'

export const useChatbot = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData: any,
  onComplete?: (content: string, pageName?: string) => void,
  onClose?: (open: boolean) => void,
  flowHandler?: ChatFlowHandler,
  setBlocksAnimationLoading?: (loading: boolean) => void,
  setStreamingProgress?: (progress: number) => void,
  setIsStreaming?: (isStreaming: boolean) => void
) => {
  const chatFlow = flowHandler || defaultChatFlow
  const router = useRouter()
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
  const [isLoadingMessages, setIsLoadingMessages] = useState(!flowHandler)
  // Track when a new page is being generated
  const [isGeneratingPage, setIsGeneratingPage] = useState(false)
  // Track available pages for the website
  const [availablePages, setAvailablePages] = useState<string[]>([])

  const initialized = useRef(false)

  const handleChoiceSelect = async (choice: { id: number; text: string }) => {
    // Add the selected choice as a user message
    // setMessages(prev => [...prev, { text: choice.text, sender: 'user' }]);

    // Process the choice as user input
    await handleUserInput(choice.text)
  }

  const resetChat = () => {
    // Reset messages to initial state based on current mode
    setMessages(chatFlow.getInitialMessages(initialData))
    // // Reset other relevant state
    setCurrentState(chatFlow.getInitialState(initialData))
  }

  const sendBotMessage = async (
    text: string,
    options: {
      choices?: Array<{ id: number; text: string }>;
      variants?: Array<{ id: number; description: string; html: string }>;
    } = {}
  ) => {
    setIsTyping(true);
  
    try {
      // Save bot message to DB
      if (!flowHandler && initialData.pageDetails?.landingPageId) {
        await savePageMessage(
          initialData.pageDetails.landingPageId,
          'bot',
          text,
          initialData.isEditModeEnabled,
          options?.choices,
          options?.variants
        );
      }
    } catch (error: any) {
      console.error('Failed to send bot message:', error);
      // Optionally show error to user or track it
    } finally {
      setIsTyping(false);
      setMessages(prev => [...prev, { text, sender: 'bot', ...options }]);
    }
  };
  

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
      
     let result:any

     if(chatFlow.handleVariantSelection){
        result = await chatFlow.handleVariantSelection(
        variant,
        currentState,
        sendBotMessage,
        (progress) => {
          setStreamingProgress?.(progress)
          setCurrentState((prevState: any) => ({
            ...prevState,
            streamingProgress: progress
          }))
        },
        setIsStreaming
      )
     }

      if (result?.newState) {
        setCurrentState(result.newState)
      }

      // Update available pages based on the API response
      if (result?.newState?.availablePages) {
        setAvailablePages(result.newState.availablePages)
      }

      if (result?.content && onComplete) {
        // Pass the home page content to parent component
        onComplete(result.content, 'home')
      }

      // Update the current state with the new one that includes generated pages
      setCurrentState(result.newState || currentState)

      if (result?.closeChat && onClose) {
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
      if (!flowHandler && initialData.pageDetails?.landingPageId) {
        await savePageMessage(
          initialData.pageDetails.landingPageId,
          'user',
          input,
          initialData.isEditModeEnabled
        )
      }

      // Check if this is a request to generate an additional page
      const lowerInput = input.toLowerCase().trim()
      const isPossiblePageRequest =
        currentState.conversationComplete && availablePages.length > 0

      if (isPossiblePageRequest) {
        // Check if the user is requesting to generate a specific page
        const requestedPage = availablePages.find(
          page =>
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
            sendBotMessage,
            (progress) => {
              setStreamingProgress?.(progress)
              setCurrentState((prevState: any) => ({
                ...prevState,
                streamingProgress: progress
              }))
            },
            setIsStreaming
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

      if (result.navigateTo) {
        router.push(result.navigateTo)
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
              const scriptFunc = new Function(
                result.sectionScripts ? result.sectionScripts : ''
              )
              scriptFunc()
            } catch (error) {
              console.error('Error executing section scripts:', error)
            }
          }, 300) // A bit longer delay to ensure DOM has updated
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
    // Check if there's a prompt from URL in the initial data
    if (initialData?.promptFromUrl && !flowHandler) {
      // Process it automatically after a short delay to allow the UI to render
      setTimeout(() => {
        // This will trigger the flow to analyze this prompt
        handleUserInput(initialData.promptFromUrl);
      }, 500);
    }
  }, []); 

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

  // In useChatbox.tsx
  // In useChatbox.tsx
  useEffect(() => {
    const updatePageData = async () => {
      // Only proceed if we have page details and are in a multi-page website context
      if (initialData.pageDetails && currentState.websiteType === 'multi') {
        // Get the current page name from the page details
        const currentPageName = initialData.pageDetails.pageName?.toLowerCase()

        // Check if this is not the home page and we have the necessary data
        if (currentPageName && currentPageName !== 'home') {
          // Get the prompt either from analyzedData or from userPrompt
          const prompt =
            currentState.analyzedData?.user_prompt ||
            currentState.userPrompt ||
            initialData.pageDetails?.pageContext?.originalPrompt

          // Get the sections either from current state or from page context
          const sections =
            currentState.previousSections ||
            initialData.pageDetails?.pageContext?.sectionPrompts

          // Get the content either from current state or from page context
          const content =
            currentState.currentContent ||
            initialData.pageDetails?.pageContext?.pageContent

          // Only update if we have all necessary data
          if (prompt && sections && content) {
            try {
              // Update the page context for the new page
              const updateContext = await updatePageContext(
                initialData.pageDetails.pageId,
                prompt,
                sections,
                content
              );
            const pageContextResult = await initialData.pageDetails.pageId

          
              if (updateContext.success && pageContextResult.data) {
                // Update the current state with fresh data
                setCurrentState((prev: any) => ({
                  ...prev,
                  pageDetails: {
                    ...prev.pageDetails,
                    ...initialData.pageDetails,
                    pageContext: pageContextResult.data.pageContext || {}
                  },
                  // Preserve other important state properties
                  websiteType: prev.websiteType,
                  conversationComplete: prev.conversationComplete,
                  generatedPages: prev.generatedPages,
                  availablePages: prev.availablePages,
                  currentPage: currentPageName,
                  // Update content-related properties with fresh data
                  userPrompt: prompt,
                  previousSections: sections,
                  currentContent: content,
                  originalPrompt: prompt
                }));
              } else {
                console.error(
                  'Failed to fetch updated page context:',
                  pageContextResult.error
                );
              }
            } catch (error: any) {
              console.error('Error during page context update:', error.message || error);
            }
          }
          
          // if (prompt && sections && content) {
          //   // Update the page context for the new page
          //   await updatePageContext(
          //     initialData.pageDetails.pageId,
          //     prompt,
          //     sections,
          //     content
          //   )
          //   const pageContextResult = await initialData.pageDetails.pageId

          //   if (pageContextResult.success && pageContextResult.data) {
          //     // Update the current state with fresh data
          //     setCurrentState((prev: any) => ({
          //       ...prev,
          //       pageDetails: {
          //         ...prev.pageDetails,
          //         ...initialData.pageDetails,
          //         pageContext: pageContextResult.data.pageContext || {}
          //       },
          //       // Preserve other important state properties
          //       websiteType: prev.websiteType,
          //       conversationComplete: prev.conversationComplete,
          //       generatedPages: prev.generatedPages,
          //       availablePages: prev.availablePages,
          //       currentPage: currentPageName,
          //       // Update content-related properties with fresh data
          //       userPrompt: prompt,
          //       previousSections: sections,
          //       currentContent: content,
          //       originalPrompt: prompt
          //     }))
          //   } else {
          //     console.error(
          //       'Failed to fetch updated page context:',
          //       pageContextResult.error
          //     )
          //   }
          // }
        }
      }
    }

    // First update the state with new page details
    setCurrentState((prev: any) => ({
      ...prev,
      pageDetails: initialData.pageDetails
    }))
    // Then handle page context update if needed
    if (!flowHandler && initialData?.pageDetails?.pageId) {
      updatePageData()
    }
  }, [initialData.pageDetails])

  useEffect(() => {
    const loadMessages = async () => {
      setIsLoadingMessages(true)
      try {
        const result = await getPageMessages(
          initialData.pageDetails.landingPageId
        )
        if (result.success) {
          const filteredMessages = Array.isArray(result.data)
            ? result.data.filter(
                (msg: any) => msg.editMode === initialData.isEditModeEnabled
              )
            : []

          if (filteredMessages.length > 0) {
            const formattedMessages = filteredMessages.map((msg: any) => ({
              text: msg.message,
              sender: msg.sender,
              timestamp: msg.timestamp,
              choices: msg.choices,
              variants: msg.variants,
              showVariants: !!msg.variants
            }))

            // const newState = { ...currentState }

            // Start with current state and immediately set pageDetails
            const newState = {
              ...currentState,
              pageDetails: {
                ...currentState.pageDetails,
                ...initialData.pageDetails,
                pageContext: initialData.pageDetails?.pageContext || {}
              }
            }

            // 1. First check if this is a multi-page website
            const websiteTypeMessage = filteredMessages.find((msg: any) =>
              msg.message.toLowerCase().includes('multi page')
            )

            if (websiteTypeMessage) {
              // Set website type
              newState.websiteType = 'multi'

              // 2. Initialize tracking of generated pages
              newState.generatedPages = {}

              // 3. Check for home page generation
              const homePageMessage = filteredMessages.find((msg: any) =>
                msg.message.includes("I've generated the home page")
              )

              if (homePageMessage) {
                // Mark home as generated and conversation as complete
                newState.generatedPages['home'] = true
                newState.conversationComplete = true

                // 4. Get available pages list
                const availablePagesMessage = filteredMessages.find(
                  (msg: any) =>
                    msg.message.includes(
                      'I can also create these additional pages'
                    )
                )
                
                if (availablePagesMessage) {
                  const pagesMatch =
                    typeof availablePagesMessage === 'object' &&
                    availablePagesMessage !== null &&
                    'message' in availablePagesMessage
                      ? typeof availablePagesMessage.message === 'string'
                        ? availablePagesMessage.message.match(
                            /additional pages for your website: ([^.]+)/
                          )
                        : null
                      : null

                  if (pagesMatch && pagesMatch[1]) {
                    // Get all possible pages
                    const allPages = pagesMatch[1]
                      .split(', ')
                      .map((page: any) => page.trim().toLowerCase())

                    // 5. Check which pages have been generated
                    allPages.forEach((page: any) => {
                      const pageGenerated = filteredMessages.some((msg: any) =>
                        msg.message
                          .toLowerCase()
                          .includes(`generated the ${page} page`)
                      )
                      if (pageGenerated) {
                        newState.generatedPages[page] = true
                      }
                    })

                    // 6. Set available pages (not yet generated)
                    const availablePages = allPages.filter(
                      (page: any) => !newState.generatedPages[page]
                    )
                    newState.availablePages = availablePages
                    setAvailablePages(availablePages)
                  }
                }

                // 7. Set variant information if available
                const variantMessage = filteredMessages.find(
                  (msg: any) => msg.variants
                )
                if (
                  variantMessage &&
                  typeof variantMessage === 'object' &&
                  'variants' in variantMessage
                ) {
                  setHeroVariants(
                    Array.isArray(variantMessage?.variants)
                      ? (variantMessage.variants as any)
                      : null
                  )
                  const variantSelectionMessage = filteredMessages.find(
                    (msg: any) =>
                      msg.message.includes("You've selected variant")
                  )

                  if (variantSelectionMessage && variantMessage.variants) {
                    const variantId = parseInt(
                      typeof variantSelectionMessage === 'object' &&
                        variantSelectionMessage !== null &&
                        'message' in variantSelectionMessage &&
                        typeof variantSelectionMessage.message === 'string'
                        ? variantSelectionMessage.message.match(
                            /variant (\d+)/
                          )?.[1] || '0'
                        : '0'
                    )
                    setSelectedVariantId(variantId)
                    const selectedVariant = Array.isArray(
                      variantMessage.variants
                    )
                      ? variantMessage.variants.find(
                          (v: any) => v.id === variantId
                        )
                      : null
                    if (
                      selectedVariant &&
                      typeof selectedVariant === 'object' &&
                      'html' in selectedVariant
                    ) {
                      newState.selectedHero = selectedVariant.html
                    }
                  }
                }

                // 8. Set user prompt and page context
                if (initialData.pageDetails?.pageContext) {
                  newState.originalPrompt =
                    initialData.pageDetails.pageContext.originalPrompt
                  newState.userPrompt =
                    initialData.pageDetails.pageContext.originalPrompt
                  newState.previousSections =
                    initialData.pageDetails.pageContext.sectionPrompts
                  newState.currentContent =
                    initialData.pageDetails.pageContext.pageContent
                }

                // 9. Set current page
                if (initialData.pageDetails?.pageName) {
                  newState.currentPage =
                    initialData.pageDetails.pageName.toLowerCase()
                }

                // 10. Reset edit mode state to ensure pills show
                newState.currentEditRequest = null
              }
            }

            setCurrentState(newState)
            setMessages(formattedMessages)
          }
        }
      } catch (error) {
        console.error('Error loading messages:', error)
      }
      setIsLoadingMessages(false)
    }

    if (!flowHandler && initialData.pageDetails?.pageId) {
      loadMessages()
    }
  }, [initialData.pageDetails?.pageId, initialData.isEditModeEnabled])

  useEffect(() => {
    // If using a custom flow handler (not the default flow), don't show loading state
    if (flowHandler || initialData?.promptFromUrl) {
      setIsLoadingMessages(false)
    }
  }, [flowHandler])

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
    currentState,
    resetChat,
    isLoadingMessages
  }
}
