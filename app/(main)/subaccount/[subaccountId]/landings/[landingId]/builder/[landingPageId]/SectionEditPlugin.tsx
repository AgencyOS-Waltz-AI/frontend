import { editSection } from '@/components/shared/chatbox/utils/api'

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
          <div id="choices-container" class="mb-4 hidden flex flex-col gap-2">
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
            <button id="submit-edit" class="px-4 py-2 bg-blue-600 text-white rounded-md">Submit</button>
          </div>
        </div>
      `

      document.body.appendChild(modal)

      // State management for questions
      const state = {
        currentEditRequest: '',
        questions: [] as Array<{ q: string; a: string }>, // Add type annotation here
        sectionId: '',
        sectionHtml: '',
        isInQuestionFlow: false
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
            // original_prompt: 'Create a professional website',
            edit_request: `${state.currentEditRequest} in ${state.sectionId} section.`,
            // previous_sections: [],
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

          if (response.section_html.styles) {
            const styleId = `section-${state.sectionId}-styles`
            const existingStyleEl = document.getElementById(styleId)

            if (existingStyleEl) {
              existingStyleEl.textContent = response.section_html.styles
            } else {
              const styleTag = document.createElement('style')
              styleTag.id = styleId
              styleTag.textContent = response.section_html.styles
              document.head.appendChild(styleTag)
            }
          }

          // Replace the component with updated HTML
          selectedComponent.replaceWith(response.section_html.html)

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

          const submitBtn = document.getElementById('submit-edit') as HTMLButtonElement;
          if (submitBtn) {
            submitBtn.classList.add('opacity-50')
            submitBtn.disabled = true
          }

          try {
            // If this is the first submission, get the section details
            if (!state.sectionHtml) {
              const selectedComponent = editor.getSelected();
              if (!selectedComponent) throw new Error('No section selected');
            
              // Get the HTML content
              const sectionHtml = selectedComponent.toHTML();
              
              // Extract section ID
              const sectionIdMatch = sectionHtml.match(/id=['"](.*?)['"]/)
              state.sectionId = sectionIdMatch ? sectionIdMatch[1] : '';
            
              // Get CSS rules
              const cssRules = [];
              
              // Function to get component CSS rules
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const getComponentCSSRules = (component: any) => {
                // Get component styles
                const styles = component.getStyle();
                const classes = component.getClasses();
                const id = component.getId();
                
                // Add styles for classes
                if (classes.length && Object.keys(styles).length) {
                  const selector = `.${classes.join('.')}`;
                  const styleStr = Object.entries(styles)
                    .map(([prop, value]) => `${prop}: ${value};`)
                    .join(' ');
                  cssRules.push(`${selector} { ${styleStr} }`);
                }
            
                // Add styles for custom ID
                if (id && Object.keys(styles).length) {
                  const styleStr = Object.entries(styles)
                    .map(([prop, value]) => `${prop}: ${value};`)
                    .join(' ');
                  cssRules.push(`#${id} { ${styleStr} }`);
                }
            
                // Get CSS rules from the component's CSS property
                const css = component.get('css');
                if (css) {
                  cssRules.push(css);
                }
            
                // Process child components recursively
                const children = component.components();
                if (children && children.length) {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  children.forEach((child: any) => getComponentCSSRules(child));
                }
              };
            
              // Get CSS rules for the selected component and its children
              getComponentCSSRules(selectedComponent);
            
              // Get any additional styles from the editor's CSS rules
              const styles = editor.getCss();
              if (styles) {
                cssRules.push(styles);
              }
            
              // Combine HTML and CSS
              state.sectionHtml = `
                <style>
                  ${cssRules.join('\n')}
                </style>
                ${sectionHtml}
              `;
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

            const response = await editSection({
              original_prompt: 'Create a professional website',
              edit_request: `${state.currentEditRequest} in ${state.sectionId} section.`,
              previous_sections: [],
              questions: state.questions,
              section_html: state.sectionHtml
            })

            const isComplete = await handleAPIResponse(
              response
            )

            if (isComplete) {
              // Reset state for next time
              state.questions = []
              state.currentEditRequest = ''
              state.isInQuestionFlow = false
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
    if (tagName === 'section') {
      const toolbar = component.get('toolbar') || []
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (!toolbar.some((item: any) => item.command === 'section-edit')) {
        component.set('toolbar', [
          ...toolbar,
          {
            command: 'section-edit',
            label: '✏️',
            tooltip: 'Edit with AI'
          }
        ])
      }
    }
  })
}
