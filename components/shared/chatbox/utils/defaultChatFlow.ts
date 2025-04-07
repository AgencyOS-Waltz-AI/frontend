import { ChatFlowHandler, Question } from '../types'
import {
  generateHeroVariants,
  generateContent,
  analyzeQuestions,
  sectionPrompts,
  editSection
} from './api'

interface UIBuilderState {
  userPrompt: string
  questionsHistory: Question[]
  currentQuestion: string | null
  currentChoices: string[] | null
  conversationComplete: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  analyzedData: any
  isEditMode?: boolean
  previousSections: string[]
  editQuestions: Question[]
  currentEditRequest: string | null
  variant: string | null
  currentContent: string | null
  originalPrompt: string | null
}

// Helper function to update section in content
const updateSectionInContent = (fullContent: string, sectionId: string, sectionData: { 
  html: string; 
  styles: string; 
  scripts: string;
}): string => {
  if (!fullContent || !sectionId || !sectionData.html) return fullContent;
  
  try {
    // Create a DOM parser to work with the HTML content
    const parser = new DOMParser();
    const doc = parser.parseFromString(fullContent, 'text/html');
    
    // Find the section by ID
    const sectionToReplace = doc.getElementById(sectionId);
    if (!sectionToReplace) {
      console.warn(`Section with ID "${sectionId}" not found in the content`);
      return fullContent;
    }
    
    // Parse the new section HTML
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = sectionData.html.trim();
    const newSection = tempContainer.firstElementChild;
    
    if (!newSection) {
      console.warn('New section HTML is empty or invalid');
      return fullContent;
    }
    
    // Replace the old section with the new one
    sectionToReplace.parentNode?.replaceChild(
      newSection.cloneNode(true),
      sectionToReplace
    );
    
    // Handle styles - add them to the head if not already present
    if (sectionData.styles && sectionData.styles.trim()) {
      // Check if we already have a style tag with similar content
      let styleExists = false;
      const styleId = `section-${sectionId}-styles`;
      let styleTag = doc.getElementById(styleId);
      
      if (styleTag) {
        // Update existing style tag
        styleTag.textContent = sectionData.styles;
        styleExists = true;
      }
      
      if (!styleExists) {
        // Create a new style tag
        styleTag = doc.createElement('style');
        styleTag.id = styleId;
        styleTag.textContent = sectionData.styles;
        
        // Add it to the head
        const head = doc.querySelector('head');
        if (head) {
          head.appendChild(styleTag);
        }
      }
    }
    
    // Return the updated HTML content
    return new XMLSerializer().serializeToString(doc);
  } catch (error) {
    console.error('Error updating section in content:', error);
    return fullContent;
  }
};

// Helper function to apply section updates and execute scripts
// const executeScripts = (scripts: string): void => {
//   // Execute scripts after a small delay to ensure DOM is updated
//   if (scripts && scripts.trim()) {
//     setTimeout(() => {
//       try {
//         // Create a function from the script content and execute it
//         const scriptFunc = new Function(scripts);
//         scriptFunc();
//       } catch (error) {
//         console.error('Error executing section scripts:', error);
//       }
//     }, 100);
//   }
// };

export const defaultChatFlow: ChatFlowHandler = {
  getInitialMessages: initialData => {
    return initialData?.user_prompt
      ? [
          { text: initialData.user_prompt, sender: 'user' },
          { text: initialData.appreciation, sender: 'bot' }
        ]
      : []
  },

  getInitialState: initialData => {
    return {
      userPrompt: initialData?.user_prompt || '',
      questionsHistory: [],
      currentQuestion: initialData?.question || null,
      currentChoices: initialData?.choices || null,
      conversationComplete: !initialData?.question || false,
      analyzedData: initialData || {},
      previousSections: [],
      editQuestions: [],
      currentEditRequest: null,
      variant: null,
      currentContent: null,
      originalPrompt: null
    } as UIBuilderState
  },

  initialize: async (state: UIBuilderState, sendMessage) => {
    if (state.currentQuestion) {
      await sendMessage(state.currentQuestion)
    }
  },

  analyzePrompt: async (state: UIBuilderState) => {
    // Call analyzeQuestions API to kick off the flow
    const analyzedData = await analyzeQuestions({
      user_prompt: state.userPrompt,
      questions: []
    })

    return analyzedData
  },

  handleUserInput: async (input, state: UIBuilderState, sendMessage) => {
    const newState = { ...state }

    if (newState.isEditMode) {
      // Handle edit mode input
      if (!newState.currentEditRequest) {
        newState.currentEditRequest = input
        await sendMessage(`I'll help you with your edit request.`)
      } else if (newState.currentQuestion) {
        // Save the current question and answer
        newState.editQuestions.push({
          q: newState.currentQuestion,
          a: input
        })
      }
      
      const response = await editSection({
        original_prompt: newState.originalPrompt || newState.analyzedData.user_prompt,
        edit_request: newState.currentEditRequest || input,
        previous_sections: newState.previousSections,
        questions: newState.editQuestions
      })

      if (response.appreciation) {
        await sendMessage(response.appreciation)
      }

      if (response.complete && response.section_identified) {
        await sendMessage('Processing your edit request...')
        
        // Update the section prompt in our stored prompts
        const updatedSectionPrompts = [...newState.previousSections]
        const sectionIndex = newState.previousSections.findIndex(
          section => section.toLowerCase().includes(response.section_identified?.toLowerCase() || '')
        )
        
        if (sectionIndex >= 0 && response.enhanced_prompt) {
          updatedSectionPrompts[sectionIndex] = response.enhanced_prompt
        } else if (response.enhanced_prompt) {
          updatedSectionPrompts.push(response.enhanced_prompt)
        }
        
        newState.previousSections = updatedSectionPrompts
        
        let updatedContent = newState.currentContent || ''
        
        // Check if we received the section HTML directly from the backend
        if (response.section_html && response.section_identified) {
          // Construct the complete section HTML from the components
          const cleanHtml = response.section_html.html.replace(/^\s*[\r\n]/gm, '')
          
          // Update only this section in the current content
          updatedContent = updateSectionInContent(
            newState.currentContent || '', 
            response.section_identified,
            {
              html: cleanHtml,
              styles: response.section_html.styles || '',
              scripts: response.section_html.scripts || ''
            }
          )
          
          // Execute any scripts after DOM update
          // executeScripts(response.section_html.scripts || '')
        } else {
          // Fallback to regenerating the entire content if no section_html provided
          updatedContent = await generateContent({
            prompts: updatedSectionPrompts,
            selected_hero: newState.variant || ''
          })
        }
        
        // Reset edit state
        newState.currentQuestion = null
        newState.currentEditRequest = null
        newState.editQuestions = []
        newState.currentContent = updatedContent
        
        await sendMessage("I've updated the content based on your edit request. You can now view the revised website!")
        
        return { 
          newState, 
          content: updatedContent,
          sectionScripts: response.section_html?.scripts || '' 
        }
      } 
      else if (response.next_question) {
        newState.currentQuestion = response.next_question
        newState.currentChoices = response.choices || null
        await sendMessage(response.next_question)
      }
      
      return { newState }
    }
    
    // Handle normal question flow
    if (newState.currentQuestion) {
      newState.questionsHistory = [
        ...newState.questionsHistory,
        { q: newState.currentQuestion, a: input }
      ]
    }

    const analyzedData = await analyzeQuestions({
      user_prompt: newState.userPrompt,
      questions: newState.questionsHistory
    })

    newState.analyzedData = analyzedData

    if (analyzedData.appreciation) {
      await sendMessage(analyzedData.appreciation)
    }

    newState.currentQuestion = analyzedData.question || null
    newState.currentChoices = analyzedData.choices || null

    if (analyzedData.question) {
      await sendMessage(analyzedData.question)
    } else {
      newState.conversationComplete = true

      await sendMessage(
        'Generating some variants based on your provided information...'
      )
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

  generateVariants: async (state: UIBuilderState) => {
    const { variants } = await generateHeroVariants({
      prompt: state.analyzedData.user_prompt
    })
    return { variants }
  },

  handleVariantSelection: async (
    variant,
    state: UIBuilderState,
    sendMessage
  ) => {
    const newState = { ...state }
    
    await sendMessage(
      `You've selected variant ${variant.id}: ${variant.description}`
    )
    await sendMessage('Generating sections for your website...')
    
    newState.variant = variant.html
    newState.originalPrompt = newState.analyzedData.user_prompt
    
    const sectionPromptsResponse = await sectionPrompts({
      user_prompt: newState.analyzedData.user_prompt,
      selected_hero: variant.html
    })

    newState.previousSections = sectionPromptsResponse.prompts
    await sendMessage('Generating content for your website...')

    const content = await generateContent({
      prompts: sectionPromptsResponse.prompts,
      selected_hero: variant.html
    })

    newState.currentContent = content
    newState.isEditMode = true
    
    await sendMessage(
      "I've generated the complete content based on your selected variant. You can now view the full website!"
    )

    return {
      newState,
      content,
      closeChat: true
    }
  }
}