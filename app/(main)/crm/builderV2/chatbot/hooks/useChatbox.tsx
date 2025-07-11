import { useState, useEffect, useRef } from 'react'
import { Message, ChatFlowHandler, Question } from '../types'
import { defaultChatFlow, extractMaxThreeColors } from '../utils/defaultChatFlow'
import {
  imageGenerationChatFlow,
  ImageGenerationState
} from '../utils/imageGenerationChatFlow'
import { editTemplateSection } from '../utils/api'
import { Repo } from '@/components/shared/chatbox/types'
import { BrandRepositoryResponse, fetchBrandRepositories } from '@/lib/brand-repo-services'

export const useChatbot = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData: any,
  setContent: (content: string) => void,
  flowHandler?: ChatFlowHandler,
  isEditRequest?: boolean
) => {
  const chatFlow = flowHandler || defaultChatFlow

  const [isTyping, setIsTyping] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [currentHtml, setCurrentHtml] = useState('')

  const [editQuestions, setEditQuestions] = useState<Question[]>([])
  const [previousSections, setPreviousSections] = useState<string[]>([])
  const [originalPrompt, setOriginalPrompt] = useState('')
  const [currentEditRequest, setCurrentEditRequest] = useState('')
  const [currentContent, setCurrentContent] = useState<string>('')
  const [isGeneratingContent, setIsGeneratingContent] = useState(false)
  const [currentSectionId, setCurrentSectionId] = useState<string>('')
  const [currentQuestions, setCurrentQuestions] = useState<{
    question: string | null
    choices: string[] | null
  }>({
    question: null,
    choices: null
  })
  const [messages, setMessages] = useState<Message[]>(
    chatFlow.getInitialMessages(initialData)
  )
  const [heroVariants] = useState<Array<{
    id: number
    description: string
    html: string
  }> | null>(null)
  const [selectedVariantId] = useState<number | undefined>()
  // const [isGeneratingContent] = useState(false)
  const [currentState, setCurrentState] = useState(
    chatFlow.getInitialState(initialData)
  )

  const [selectedRepoId, setSelectedRepoId] = useState<string>()


  const initialized = useRef(false)

  const sendBotMessage = async (text: string, options = {}) => {
    setIsTyping(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    // setIsTyping(false)
    setMessages(prev => [...prev, { text, sender: 'bot', ...options }])
  }

  const updateTableSectionById = (
    fullHtml: string,
    tableId: string,
    newTableHtml: string
  ): string => {
    if (!fullHtml || !tableId || !newTableHtml) return fullHtml

    try {
      const parser = new DOMParser()
      const doc = parser.parseFromString(fullHtml, 'text/html')

      const tableToReplace = doc.getElementById(tableId)
      if (!tableToReplace || tableToReplace.tagName.toLowerCase() !== 'table') {
        console.warn(`Table with ID "${tableId}" not found`)
        return fullHtml
      }

      // Create a temporary container for new table HTML
      const tempContainer = document.createElement('div')
      tempContainer.innerHTML = newTableHtml.trim()

      const newTable = tempContainer.querySelector('table')
      if (!newTable) {
        console.warn('Replacement HTML does not contain a <table> element')
        return fullHtml
      }

      tableToReplace.parentNode?.replaceChild(newTable, tableToReplace)

      return new XMLSerializer().serializeToString(doc)
    } catch (error) {
      console.error('Failed to update table section:', error)
      return fullHtml
    }
  }

  const handleEditRequest = async (input: string, customHtml: string) => {
    if (!input.trim()) return

    // Add user message to chat
    setMessages(prev => [...prev, { text: input, sender: 'user' }])

    try {
      setIsTyping(true)

      if (!isEditing) {
        setIsEditing(true)
        setCurrentEditRequest(input) // Set only if starting edit mode
        setEditQuestions([])
      } else if (!currentEditRequest) {
        setCurrentEditRequest(input) // Set only once if somehow editing started before setting this
      }

      // Add the user's edit request to editQuestions
      const currentEditQuestions = [...editQuestions]
      if (isEditing && currentQuestions.question) {
        currentEditQuestions.push({
          q: currentQuestions.question,
          a: input
        })
        setEditQuestions(currentEditQuestions)
      }

      const editResponse = await editTemplateSection({
        current_html: currentHtml || customHtml, // This will contain the HTML generated first
        section_html: '',
        section_id: currentSectionId, // ✅ Always send the stored section ID
        original_prompt: originalPrompt || currentState.userPrompt, // Store the original prompt
        edit_request: currentEditRequest || input, // Store the edit request here
        previous_sections: [],
        questions: currentEditQuestions
      })

      setIsTyping(false)

      if (editResponse.message) {
        await sendBotMessage(editResponse.message)
        setIsTyping(false)
      }

      if (editResponse.complete && editResponse.section_id) {
        setIsTyping(true)
        setIsGeneratingContent(true)
        setCurrentSectionId(editResponse.section_id) // ✅ Store the section ID

        // Update the section prompt in our stored prompts
        const updatedSectionPrompts = [...previousSections]
        const sectionIndex = previousSections.findIndex(section =>
          section
            .toLowerCase()
            .includes(editResponse.section_id?.toLowerCase() || '')
        )

        if (sectionIndex >= 0 && editResponse.enhanced_prompt) {
          updatedSectionPrompts[sectionIndex] = editResponse.enhanced_prompt
        } else if (editResponse.enhanced_prompt) {
          updatedSectionPrompts.push(editResponse.enhanced_prompt)
        }

        setPreviousSections(updatedSectionPrompts)

        if (editResponse.updated_section_html) {
          // Construct the complete section HTML from the components
          const cleanHtml = editResponse.updated_section_html.replace(
            /^\s*[\r\n]/gm,
            ''
          )

          // Update only this section in the current content
          const updatedContent = updateTableSectionById(
            currentContent,
            editResponse.section_id,
            cleanHtml
          )

          setContent(updatedContent)
        }
        setIsGeneratingContent(false)

        setIsEditing(false)
        setCurrentEditRequest('')
        setCurrentSectionId('') // ✅ Clear it
        setEditQuestions([])
        setCurrentQuestions({
          question: null,
          choices: null
        })

        await sendBotMessage(
          "I've updated the content based on your edit request. You can now view the revised email campaign!"
        )
      } else if (editResponse.question) {
        if (editResponse.section_id) {
          setCurrentSectionId(editResponse.section_id) // ✅ Set if provided during follow-up
        }
        setCurrentQuestions({
          question: editResponse.question || null,
          choices: editResponse.choices?.map(choice => choice.text) || null
        })

        await sendBotMessage(editResponse.question)
        setIsTyping(false)
      }
      setIsTyping(false)
    } catch (error) {
      console.error('Error processing edit request:', error)
      setIsTyping(false)
      await sendBotMessage(
        'I apologize, but I encountered an error processing your edit request. Please try again.'
      )
    }
  }

  const handleChoiceSelect = async (choice: { id: number; text: string }) => {
    // Add the selected choice as a user message
    // setMessages(prev => [...prev, { text: choice.text, sender: 'user' }]);

    // Process the choice as user input
    await handleUserInput(choice.text)
  }

  const handleUserInput = async (input: string) => {
    if (!input.trim()) return

    if (isEditRequest && initialData.content) {
      // setCurrentHtml(initialData.content);
      // return handleEditRequest(input);
      return handleEditRequest(input, initialData.content) // pass content directly
    }

    if (previousSections.length > 0 && !isEditing) {
      setCurrentEditRequest('')
      setEditQuestions([])
      return handleEditRequest(input, '')
    }

    if (isEditing) {
      return handleEditRequest(input, '')
    }

    // Add user message to chat
    setMessages(prev => [...prev, { text: input, sender: 'user' }])

    try {
      setIsTyping(true)

      // New flow: If there's no userPrompt, treat this as the first user input and kick off analyzeQuestions
      if (!currentState.userPrompt) {
        initialized.current = true
        const newState = { ...currentState, userPrompt: input }

        console.log({newState, repo: newState.selectedRepo?.id})

     

        

        if (chatFlow.analyzePrompt) {
          // Analyze with the new user prompt
          const analyzedData = await chatFlow.analyzePrompt(
            newState,
            sendBotMessage,
            newState.selectedRepo?.id ?? ''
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

            if (chatFlow.generateTemplate) {
              const generatedContent = await chatFlow.generateTemplate(
                newState,
                sendBotMessage
              )
              if (generatedContent && generatedContent.template) {
                setContent(generatedContent.template)
                setCurrentContent(generatedContent.template)

                // ✅ Set isEditing to true after the first template is generated
                setIsEditing(true) // Allow the user to start editing the generated template
                setCurrentHtml(generatedContent.template) // Store the generated HTML
                setPreviousSections([generatedContent.template]) // Save as the first section
                setOriginalPrompt(newState.userPrompt) // Store the first user prompt here
              } else {
                console.error('No content generated')
              }

              if (generatedContent) {
                await sendBotMessage(
                  "I've generated the content for you. Please select the one you prefer:",
                  { showVariants: true }
                )
              }
            }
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
        setContent(result?.template)
        setCurrentContent(result.template)
        setCurrentHtml(result.template)

        setIsEditing(true)

        setPreviousSections([result.template])
        setOriginalPrompt(currentState.userPrompt)
      } else {
        console.error('No content generated')
      }
      setCurrentState(result.newState)

      setIsTyping(false)
    } catch (error) {
      console.error('Error processing user input:', error)
      setIsTyping(false)
      await sendBotMessage(
        'I apologize, but I encountered an error. Please try again.'
      )
    }
  }


  
  const handleRepoSelect = async (repo: Repo) => {
    setSelectedRepoId(repo.id)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let result: any
    try {
      if (chatFlow.handleRepoSelection) {
        result = await chatFlow.handleRepoSelection(
          repo,
          currentState,
          sendBotMessage
        )

        console.log({result}, 'respo selection ')

        if (result?.newState) {
          setCurrentState(result.newState)
        }
      }

    } catch (err) {
      console.error(err)
    } finally {
      setIsTyping(false)
    }
  }

  const handleRepoIgnore = async () => {
    setSelectedRepoId('')

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let result: any
    try {
      if (chatFlow.handleRepoSelection) {
        result = await chatFlow.handleRepoSelection(
          undefined,
          currentState,
          sendBotMessage
        )

        if (result?.newState) {
          setCurrentState(result.newState)
        }
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsTyping(false)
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
        // Load user's brand repositories here.
        try {
          setIsTyping(true)
          const repositroies = await fetchBrandRepositories()
          console.log({repositroies}, 'inside first message')
          if (repositroies?.length > 0) {
            const repoChoices = repositroies.map((repo: BrandRepositoryResponse) => ({
              id: repo.id,
              name: repo?.brandName,
              colors: extractMaxThreeColors(repo)
            }))
  
            
            await sendBotMessage(
              'We found these brand kit repositories. Please select one if you want to use its data to create your email template:',
              { repos: repoChoices, sender: 'bot' }
            )
          } 

        } catch (err) {
          console.error(err)
        } finally {
          setIsTyping(false)
        }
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
    handleImageSelect,
    isEditing,
    setIsTyping,
    handleRepoSelect,
    handleRepoIgnore,
    selectedRepoId,
    handleChoiceSelect

  }
}
