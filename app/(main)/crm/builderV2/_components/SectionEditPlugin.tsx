import {
  CREDIT_COSTS,
  Feature
} from '@/app/(main)/ai-design-center/lib/constants'
import {
  editSection,
  getSectionContext
} from '@/components/shared/chatbox/utils/api'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default (editor: any) => {
  editor.Commands.add('section-edit', {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    run: function (editor: any) {
      const modal = document.createElement('div')
      modal.className =
        'section-edit-modal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]'
      modal.innerHTML = `
        <div class="bg-white rounded-lg p-6 w-full max-w-md">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-semibold">Edit Section</h3>
            <button id="close-modal" class="text-gray-500 hover:text-gray-700">×</button>
          </div>
          <div id="response-message" class="hidden mb-4 text-gray-700 text-sm p-3 bg-blue-50 rounded-md"></div>
          <div id="edit-prompt-container" class="mb-4">
            <textarea
              id="edit-prompt"
              rows="4"
              class="w-full border border-gray-300 rounded-md p-2"
              placeholder="Describe your changes for this section..."
            ></textarea>
          </div>
          <div id="question-container" class="mb-4 hidden">
            <p id="current-question" class="mb-2 font-medium"></p>
            <textarea
              id="question-answer"
              rows="3"
              class="w-full border border-gray-300 rounded-md p-2"
              placeholder="Your answer..."
            ></textarea>
          </div>
          <div id="choices-container" class="mb-4 hidden flex-col gap-2">
            <!-- Choice buttons will be inserted here dynamically -->
          </div>
          <div id="edit-status" class="mb-4 text-gray-600 text-sm hidden">
            <div class="flex items-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span id="status-text">Updating your section...</span>
            </div>
          </div>
          <div id="error-message" class="hidden mb-4 text-red-500 text-sm"></div>
          <div class="flex justify-end gap-2">
            <button id="cancel-edit" class="px-4 py-2 bg-gray-200 text-gray-800 rounded-md">Cancel</button>
            <button id="submit-edit" class="px-4 py-2 bg-blue-600 text-white rounded-md">Submit for 30 credits</button>
          </div>
        </div>
      `

      document.body.appendChild(modal)

      // State management for questions - now with contextPrompts
      const state = {
        currentEditRequest: '',
        questions: [] as Array<{ q: string; a: string }>,
        sectionId: '',
        sectionHtml: '',
        isInQuestionFlow: false,
        contextPrompts: [] as string[] // Add context prompts array
      }

      const closeModal = () => document.body.removeChild(modal)
      document
        .getElementById('close-modal')
        ?.addEventListener('click', closeModal)
      document
        .getElementById('cancel-edit')
        ?.addEventListener('click', closeModal)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const showQuestion = (question: any) => {
        const promptContainer = document.getElementById('edit-prompt-container')
        const questionContainer = document.getElementById('question-container')
        const currentQuestionEl = document.getElementById('current-question')
        const submitBtn = document.getElementById('submit-edit')

        if (promptContainer) promptContainer.classList.add('hidden')
        if (questionContainer) questionContainer.classList.remove('hidden')
        if (currentQuestionEl) currentQuestionEl.textContent = question
        if (submitBtn) submitBtn.textContent = 'Continue'

        state.isInQuestionFlow = true
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const showResponseMessage = (message: any) => {
        const responseEl = document.getElementById('response-message')
        if (responseEl) {
          responseEl.textContent = message
          responseEl.classList.remove('hidden')
        }
      }

      // Add a function to show choices
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const showChoices = (question: any, choices: any) => {
        const promptContainer = document.getElementById('edit-prompt-container')
        const questionContainer = document.getElementById('question-container')
        const choicesContainer = document.getElementById('choices-container')
        const submitBtn = document.getElementById('submit-edit')

        if (promptContainer) promptContainer.classList.add('hidden')
        if (questionContainer) questionContainer.classList.add('hidden')
        if (choicesContainer) {
          // Clear previous choices
          choicesContainer.innerHTML = ''

          // Add the question above the choices
          const questionEl = document.createElement('p')
          questionEl.className = 'mb-3 font-medium'
          questionEl.textContent = question
          choicesContainer.appendChild(questionEl)

          // Add each choice as a button
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          choices.forEach((choice: any) => {
            const choiceBtn = document.createElement('button')
            choiceBtn.className =
              'w-full py-2 px-4 border border-gray-300 rounded-md text-left hover:bg-gray-50 transition-colors'
            choiceBtn.textContent = choice.text
            choiceBtn.dataset.choiceId = choice.id
            choiceBtn.dataset.choiceText = choice.text

            choiceBtn.addEventListener('click', () => {
              // Submit this choice as the answer
              handleChoiceSelection(choice.text)
            })

            choicesContainer.appendChild(choiceBtn)
          })

          choicesContainer.classList.remove('hidden')
        }

        if (submitBtn) submitBtn.classList.add('hidden')

        state.isInQuestionFlow = true
      }

      // Function to handle when a choice is selected
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const handleChoiceSelection = async (choiceText: any) => {
        // Save the question and answer
        state.questions.push({
          q: document.querySelector('#choices-container p')?.textContent || '',
          a: choiceText
        })

        // Hide the choices and show loading
        const choicesContainer = document.getElementById('choices-container')
        if (choicesContainer) choicesContainer.classList.add('hidden')

        const statusEl = document.getElementById('edit-status')
        const statusTextEl = document.getElementById('status-text')
        if (statusEl) statusEl.classList.remove('hidden')
        if (statusTextEl) statusTextEl.textContent = 'Processing your choice...'

        try {
          const response = await editSection({
            edit_request: `${state.currentEditRequest} in ${state.sectionId} section.`,
            previous_sections: state.contextPrompts, // Pass context prompts as previous_sections
            questions: state.questions,
            section_html: state.sectionHtml
          })

          await handleAPIResponse(response)

          // Show the submit button again if we're not in choice mode anymore
          const submitBtn = document.getElementById('submit-edit')
          if (submitBtn && !response.choices)
            submitBtn.classList.remove('hidden')
        } catch (error) {
          console.error('Error processing choice:', error)
          const errorMessageEl = document.getElementById('error-message')
          if (errorMessageEl) {
            errorMessageEl.textContent =
              error instanceof Error ? error.message : 'Unknown error occurred'
            errorMessageEl.classList.remove('hidden')
          }

          const submitBtn = document.getElementById('submit-edit')
          if (submitBtn) submitBtn.classList.remove('hidden')
        } finally {
          const statusEl = document.getElementById('edit-status')
          if (statusEl) statusEl.classList.add('hidden')
        }
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const handleAPIResponse = async (response: any) => {
        const statusEl = document.getElementById('edit-status')
        if (statusEl) statusEl.classList.add('hidden')

        // Clear any previous response message
        const responseEl = document.getElementById('response-message')
        if (responseEl) responseEl.classList.add('hidden')

        // Show appreciation message if provided
        if (response.appreciation) {
          showResponseMessage(response.appreciation)
        }

        // If we have choices, show them instead of a regular question
        if (response.next_question && response.choices) {
          showChoices(response.next_question, response.choices)
          return false // Not complete yet
        }
        // If we have a next question but no choices, show the regular question input
        else if (response.next_question) {
          showQuestion(response.next_question)
          return false // Not complete yet
        }

        // If edits are complete and we have section HTML
        if (response.complete && response.section_html) {
          const selectedComponent = editor.getSelected()

          // First update the HTML content
          selectedComponent.replaceWith(response.section_html.html)

          // Handle styles - add them to the editor's CSS manager instead of document head
          if (response.section_html.styles) {
            // Remove any existing styles for this section
            const styleId = `section-${state.sectionId}-styles`
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const existingRules = editor.Css.getAll().filter((rule: any) =>
              rule.get('selectorsAdd')?.includes(styleId)
            )
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            existingRules.forEach((rule: any) => editor.Css.remove(rule))

            // Add the new styles to the editor's CSS manager
            editor.Css.addRules(response.section_html.styles)

            // Force editor to re-render styles
            editor.refresh()
          }

          // Execute scripts after a short delay
          if (response.section_html.scripts) {
            setTimeout(() => {
              try {
                const scriptFunc = new Function(response.section_html.scripts)
                scriptFunc()
              } catch (error) {
                console.error('Error executing section scripts:', error)
              }
            }, 300)
          }

          closeModal()
          return true // Complete
        }

        return false
      }

      // Helper function to get the complete project data
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const getCompleteProjectData = () => {
        if (!editor) return null

        const baseProjectData = editor.getProjectData()

        // Get CSS with specific options
        const css = editor.getCss({
          avoidProtected: true,
          keepUnusedStyles: false,
          clearStyles: true
        })

        // Get clean HTML
        const html = editor.getHtml({
          cleanId: true
        })

        return {
          ...baseProjectData,
          css: css || '',
          html: html || ''
        }
      }

      document
        .getElementById('submit-edit')
        ?.addEventListener('click', async () => {
          const editPromptEl = document.getElementById(
            'edit-prompt'
          ) as HTMLTextAreaElement
          const questionAnswerEl = document.getElementById(
            'question-answer'
          ) as HTMLTextAreaElement
          const errorMessageEl = document.getElementById('error-message')
          const statusEl = document.getElementById('edit-status')
          const statusTextEl = document.getElementById('status-text')
          const responseEl = document.getElementById('response-message')

          if (responseEl) responseEl.classList.add('hidden')

          // Get the current input based on whether we're in the initial prompt or question flow
          let currentInput = ''
          if (state.isInQuestionFlow) {
            if (!questionAnswerEl || !questionAnswerEl.value.trim()) return
            currentInput = questionAnswerEl.value.trim()
            questionAnswerEl.value = ''
          } else {
            if (!editPromptEl || !editPromptEl.value.trim()) return
            currentInput = editPromptEl.value.trim()
            state.currentEditRequest = currentInput
          }

          if (errorMessageEl) {
            errorMessageEl.textContent = ''
            errorMessageEl.classList.add('hidden')
          }

          if (statusEl) {
            statusEl.classList.remove('hidden')
            if (statusTextEl) {
              statusTextEl.textContent = state.isInQuestionFlow
                ? 'Processing your answer...'
                : 'Analyzing your request...'
            }
          }

          const submitBtn = document.getElementById(
            'submit-edit'
          ) as HTMLButtonElement
          if (submitBtn) {
            submitBtn.classList.add('opacity-50')
            submitBtn.disabled = true
          }

          try {
            // If this is the first submission, get the section details
            if (!state.sectionHtml) {
              const selectedComponent = editor.getSelected()
              // console.log("SELECTED COMPONENT", selectedComponent);
              if (!selectedComponent) throw new Error('No section selected')

              // Get the HTML content
              const sectionHtml = selectedComponent.toHTML()

              // Extract section ID
              const sectionIdMatch = sectionHtml.match(/id=['"](.*?)['"]/)
              state.sectionId = sectionIdMatch ? sectionIdMatch[1] : ''

              // Get CSS rules
              const cssRules = new Set()
              // Keep track of processed classes to avoid duplicates
              const processedClasses = new Set()

              // Function to get component CSS rules
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const getComponentCSSRules = (component: any) => {
                // Get component styles
                const styles = {
                  ...component.getStyle(), // Direct styles
                  ...component.get('style') // Style attribute
                }

                // Get classes from the component
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const classes = component
                  .getClasses()
                  .filter(
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    (cls: any) =>
                      typeof cls === 'string' ? true : !cls.private
                  )
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  .map((cls: any) => (typeof cls === 'string' ? cls : cls.name))

                // Process each class
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                classes.forEach((className: any) => {
                  if (className && !processedClasses.has(className)) {
                    processedClasses.add(className)
                    // Get styles for this class from the editor's CSS rules
                    const rule = editor.Css.getRule(`.${className}`)
                    if (rule) {
                      cssRules.add(rule.toCSS())
                    }
                  }
                })

                // Add component-specific styles
                if (Object.keys(styles).length) {
                  const selectors = []

                  // Add ID selector if exists
                  const id = component.get('id')
                  if (id) selectors.push(`#${id}`)

                  // Add class selectors
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  classes.forEach((className: any) => {
                    if (className) selectors.push(`.${className}`)
                  })

                  // Add tag selector as fallback
                  const tagName = component.get('tagName')
                  if (tagName) selectors.push(tagName.toLowerCase())

                  if (selectors.length) {
                    const styleStr = Object.entries(styles)
                      .map(([prop, value]) => `${prop}: ${value};`)
                      .join(' ')
                    cssRules.add(`${selectors.join(', ')} { ${styleStr} }`)
                  }
                }

                // Get any custom CSS
                const customCSS = component.get('custom-css')
                if (customCSS) {
                  cssRules.add(customCSS)
                }

                // Process child components recursively
                const children = component.components()
                if (children && children.length) {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  children.forEach((child: any) => getComponentCSSRules(child))
                }
              }

              // Get CSS rules for the selected component and its children
              getComponentCSSRules(selectedComponent)

              // Get any component-type default styles
              const componentType = selectedComponent.get('type')
              const defaultStyles =
                editor.DomComponents.getType(componentType)?.model?.prototype
                  ?.defaults?.style
              if (defaultStyles) {
                Object.entries(defaultStyles).forEach(
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  ([selector, styles]: any) => {
                    const styleStr = Object.entries(styles)
                      .map(([prop, value]) => `${prop}: ${value};`)
                      .join(' ')
                    cssRules.add(`${selector} { ${styleStr} }`)
                  }
                )
              }

              // Combine HTML and CSS
              state.sectionHtml = `
                <style>
                  ${Array.from(cssRules).join('\n')}
                </style>
                ${sectionHtml}
              `

              // console.log('Processed Classes:', Array.from(processedClasses));
              // console.log('Collected CSS Rules:', Array.from(cssRules));
              // console.log('Final sectionHtml:', state.sectionHtml);

              // Get context for the section edit
              try {
                if (statusTextEl) {
                  statusTextEl.textContent = 'Analyzing page context...'
                }

                const projectData = getCompleteProjectData()

                if (projectData) {
                  const contextResponse = await getSectionContext({
                    projectData,
                    sectionId: state.sectionId,
                    editRequest: state.currentEditRequest
                  })

                  if (contextResponse.success) {
                    // Save the context prompts for later use
                    state.contextPrompts = contextResponse.contextPrompts

                    // Show a message about the section being analyzed
                    if (contextResponse.sectionDescription) {
                      showResponseMessage(
                        `I understand this is a ${contextResponse.sectionDescription}. I'll help you make the changes you requested.`
                      )
                    }
                  }
                }
              } catch (error) {
                console.error('Error getting section context:', error)
                // Continue without context if there was an error
              }
            }

            // Handle question flow
            if (state.isInQuestionFlow) {
              state.questions.push({
                q:
                  document.getElementById('current-question')?.textContent ||
                  '',
                a: currentInput
              })
            }

            if (statusTextEl) {
              statusTextEl.textContent = 'Updating section...'
            }

            const response = await editSection({
              edit_request: `${state.currentEditRequest} in ${state.sectionId} section.`,
              previous_sections: state.contextPrompts,
              questions: state.questions,
              section_html: state.sectionHtml
            })

            const isComplete = await handleAPIResponse(response)

            if (isComplete) {
              // Reset state for next time
              state.questions = []
              state.currentEditRequest = ''
              state.isInQuestionFlow = false
              state.contextPrompts = []
            }
          } catch (error) {
            console.error('Error updating section:', error)

            if (errorMessageEl) {
              errorMessageEl.textContent =
                error instanceof Error
                  ? error.message
                  : 'Unknown error occurred'
              errorMessageEl.classList.remove('hidden')
            }

            if (statusEl) {
              statusEl.classList.add('hidden')
            }
          } finally {
            if (submitBtn) {
              submitBtn.classList.remove('opacity-50')
              submitBtn.disabled = false
              if (!state.isInQuestionFlow) {
                submitBtn.textContent = 'Submit'
              }
            }
          }
        })
    }
  })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  editor.on('component:selected', (component: any) => {
    const tagName = component.get('tagName')
    const parent = component.parent()
    const parentTagName = parent ? parent.get('tagName') : null
    if (
      tagName === 'section' ||
      tagName === 'header' ||
      parentTagName === 'section'
    ) {
      const toolbar = component.get('toolbar') || []
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (!toolbar.some((item: any) => item.command === 'section-edit')) {
        component.set('toolbar', [
          ...toolbar,
          {
            command: 'section-edit',
            label: 'AI+',
            tooltip: 'Edit with AI'
          },
          {
            id: 'ai-credits',
            command: () => {},
            label: `
     
                <div class="inline-flex items-center gap-1.5 bg-transparent border border-white/50 rounded-[8px] h-5 min-w-[44px] justify-center">
                   <img 
                                    src="/images/buildericon.png" 
                                    alt="credits" 
                                    className="w-[16px] h-[16px]"
                                  />
                  <span class="text-xs text-white font-medium leading-none">${CREDIT_COSTS[Feature.WEB_PAGE_EDITING]}</span>
             
              </div>
            `,
            tooltip: 'AI Credits Left',
            attributes: {
              class: 'ai-credit-badge gjs-toolbar-item'
            }
          }
        ])
      }
    }
  })
}
