import { toast } from '@/components/ui/use-toast'
import {
  UTM_VALIDATION,
  validateUtmValue,
  formatUtmValueForPrompt
} from './AIConstants'

export const createAIPanel = (
  createEnhancedContent: (
    prompt: string,
    utmParams?: Record<string, string>
  ) => Promise<void>
): HTMLDivElement => {
  const aiPanel: HTMLDivElement = document.createElement('div')
  aiPanel.className = 'ai-panel'

  const header: HTMLDivElement = createPanelHeader()
  const content: HTMLDivElement = createPanelContent(createEnhancedContent)

  aiPanel.append(header, content)
  return aiPanel
}

const createPanelHeader: () => HTMLDivElement = (): HTMLDivElement => {
  const header: HTMLDivElement = document.createElement('div')
  header.className = 'ai-panel-header'

  const title: HTMLHeadingElement = document.createElement('h2')
  title.textContent = 'AI Generation Content'

  header.appendChild(title)
  return header
}

const createPanelContent = (
  createEnhancedContent: (
    prompt: string,
    utmParams?: Record<string, string>
  ) => Promise<void>
): HTMLDivElement => {
  const content: HTMLDivElement = document.createElement('div')
  content.className = 'ai-panel-content'

  const description: HTMLParagraphElement = document.createElement('p')
  description.className = 'ai-description'
  description.textContent =
    'Describe how you want to enhance your landing page content, or use UTM parameters for targeted optimization.'

  const inputContainer: HTMLDivElement = document.createElement('div')
  inputContainer.className = 'w-full max-w-[268px] mx-auto font-inter'

  const label: HTMLLabelElement = document.createElement('label')
  label.className =
    'block font-medium text-sm text-[#DAE5E6] mb-2 text-left xl:text-sm lg:text-xs md:text-[9px] sm:text-[8px] font-semibold'
  label.textContent = 'Enhance Your Content With AI'

  const textarea = createTextarea()

  // Create collapsible UTM section
  const utmToggle = document.createElement('button')
  utmToggle.className =
    'utm-toggle flex items-center gap-2 text-sm text-[#DAE5E6] mt-4 mb-2 hover:text-[#2e6cff] transition-colors'
  utmToggle.innerHTML = `
    <svg class="w-5 h-5 transition-transform" viewBox="0 0 24 24">
      <path fill="currentColor" d="M7 9.5l5 5 5-5H7z"/>
    </svg>
    <span>Add UTM Parameters (All fields required)</span>
  `

  const utmSection = createUTMSection()
  utmSection.style.display = 'none'

  utmToggle.addEventListener('click', () => {
    const isExpanded = utmSection.style.display === 'block'
    utmSection.style.display = isExpanded ? 'none' : 'block'
    const svg = utmToggle.querySelector('svg')
    if (svg) {
      svg.style.transform = isExpanded ? '' : 'rotate(180deg)'
    }
  })

  inputContainer.append(label, textarea, utmToggle, utmSection)

  const generateBtn = createButton()
  addButtonListeners(generateBtn, createEnhancedContent, textarea, utmSection)

  content.append(description, inputContainer, generateBtn)
  return content
}

const createTextarea: () => HTMLTextAreaElement = (): HTMLTextAreaElement => {
  const textarea: HTMLTextAreaElement = document.createElement('textarea')

  textarea.className = `
    w-full
    px-3
    py-2
    bg-background
    border
    border-input
    rounded-md
    text-[#646363]
    font-inter
    text-sm
    leading-6
    placeholder:text-[#646363]
    focus:outline-none
    focus:ring-2
    focus:ring-[#646363]
    xl:text-sm
    lg:text-xs
    md:text-[12px]
    sm:text-[10px]
  `
  textarea.placeholder = 'Enter your prompt here...'
  textarea.rows = 4
  textarea.minLength = 0
  textarea.maxLength = 2000

  return textarea
}

const createButton: () => HTMLButtonElement = (): HTMLButtonElement => {
  const button: HTMLButtonElement = document.createElement('button')
  button.className = 'generate-button flex items-center justify-center gap-2'
  button.dataset.state = 'enabled'

  const textSpan: HTMLSpanElement = document.createElement('span')
  textSpan.textContent = 'Generate AI Content'

  const loadingSpinner: HTMLDivElement = document.createElement('div')
  loadingSpinner.className = 'hidden ml-2'
  loadingSpinner.innerHTML = `
    <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  `

  const svgContainer: HTMLDivElement = document.createElement('div')
  svgContainer.className = 'flex items-center justify-center'

  svgContainer.innerHTML = `
    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.47878 2.68146C8.14256 1.77285 6.85744 1.77285 6.52122 2.68146L6.05581 3.93921C5.95011 4.22488 5.72488 4.45011 5.43921 4.55581L4.18146 5.02122C3.27285 5.35744 3.27285 6.64256 4.18146 6.97878L5.43921 7.44419C5.72488 7.54989 5.95011 7.77512 6.05581 8.06079L6.52122 9.31854C6.85744 10.2272 8.14256 10.2272 8.47878 9.31854L8.94419 8.06079C9.04989 7.77512 9.27512 7.54989 9.56079 7.44419L10.8185 6.97878C11.7272 6.64256 11.7272 5.35744 10.8185 5.02122L9.56079 4.55581C9.27512 4.45011 9.04989 4.22488 8.94419 3.93921L8.47878 2.68146Z" fill="white"/>
      <path d="M16.8352 8.27773C16.2048 6.57409 13.7952 6.57409 13.1648 8.27773L12.2921 10.636C12.0939 11.1716 11.6716 11.5939 11.136 11.7921L8.77773 12.6648C7.07409 13.2952 7.07409 15.7048 8.77773 16.3352L11.136 17.2079C11.6716 17.4061 12.0939 17.8284 12.2921 18.364L13.1648 20.7223C13.7952 22.4259 16.2048 22.4259 16.8352 20.7223L17.7079 18.364C17.9061 17.8284 18.3284 17.4061 18.864 17.2079L21.2223 16.3352C22.9259 15.7048 22.9259 13.2952 21.2223 12.6648L18.864 11.7921C18.3284 11.5939 17.9061 11.1716 17.7079 10.636L16.8352 8.27773Z" fill="white"/>
    </svg>
  `

  button.append(textSpan, loadingSpinner, svgContainer)
  return button
}

const addButtonListeners = (
  generateBtn: HTMLButtonElement,
  createEnhancedContent: (
    inputValue: string,
    utmParams?: Record<string, string>
  ) => Promise<void>,
  textarea: HTMLTextAreaElement,
  utmSection: HTMLDivElement
): void => {
  generateBtn.addEventListener('click', async (): Promise<void> => {
    const textareaValue: string = textarea?.value?.trim()
    const utmParams: Record<string, string> = {}
    let hasUtmParams = false
    const utmValidationErrors: string[] = []

    // Check UTM parameters if section is visible
    if (utmSection.style.display === 'block') {
      const form = utmSection.querySelector('form')
      if (form) {
        const formData = new FormData(form)
        let allUtmFieldsFilled = true
        const requiredParams = [
          'utm_campaign',
          'utm_content',
          'utm_medium',
          'utm_source',
          'utm_term'
        ]

        // Create a map to store field-specific errors
        const fieldErrors = new Map<string, string>()
        // Create sets for tracking unique values
        const utmValues = new Set<string>()
        const lowerCaseValues = new Set<string>()

        // First check for test values and empty fields
        requiredParams.forEach(param => {
          const value = formData.get(param)?.toString().trim() || ''
          const input = form.querySelector(
            `[name="${param}"]`
          ) as HTMLInputElement
          const errorContainer = form.querySelector(
            `#${param}-error`
          ) as HTMLDivElement
          const fieldName = param.replace('utm_', '').replace('_', ' ')
          const lowerValue = value.toLowerCase()

          // Reset error state
          input?.classList.remove('border-red-500')
          if (errorContainer) {
            errorContainer.textContent = ''
            errorContainer.style.display = 'none'
          }

          // Check for empty fields
          if (!value) {
            const emptyError = `${fieldName} cannot be empty`
            utmValidationErrors.push(emptyError)
            fieldErrors.set(param, emptyError)
            input?.classList.add('border-red-500')
            if (errorContainer) {
              errorContainer.textContent = emptyError
              errorContainer.style.display = 'block'
            }
            allUtmFieldsFilled = false
          } else {
            // Check for test values
            if (UTM_VALIDATION.COMMON_VALUES.includes(lowerValue)) {
              const testError = `${fieldName} cannot be a test or placeholder value`
              utmValidationErrors.push(testError)
              fieldErrors.set(param, testError)
              input?.classList.add('border-red-500')
              if (errorContainer) {
                errorContainer.textContent = testError
                errorContainer.style.display = 'block'
              }
              allUtmFieldsFilled = false
            } else {
              // Check for duplicates
              if (lowerCaseValues.has(lowerValue)) {
                const duplicateError = `"${value}" is already used in another field`
                utmValidationErrors.push(duplicateError)
                fieldErrors.set(param, duplicateError)
                input?.classList.add('border-red-500')
                if (errorContainer) {
                  errorContainer.textContent = duplicateError
                  errorContainer.style.display = 'block'
                }
                allUtmFieldsFilled = false
              } else {
                // Check pattern and length
                const validation = validateUtmValue(value, fieldName)
                if (!validation.isValid) {
                  utmValidationErrors.push(validation.error!)
                  fieldErrors.set(param, validation.error!)
                  input?.classList.add('border-red-500')
                  if (errorContainer) {
                    errorContainer.textContent = validation.error || ''
                    errorContainer.style.display = 'block'
                  }
                  allUtmFieldsFilled = false
                } else {
                  // All validations passed for this field
                  utmValues.add(value)
                  lowerCaseValues.add(lowerValue)
                  utmParams[param] = formatUtmValueForPrompt(value)
                }
              }
            }
          }
        })

        if (!allUtmFieldsFilled) {
          // Show first error in toast
          const firstError = utmValidationErrors[0]
          toast({
            variant: 'destructive',
            description: firstError,
            duration: 3000
          })
          return
        }

        // Clear error messages if validation passes
        requiredParams.forEach(param => {
          const errorContainer = form.querySelector(
            `#${param}-error`
          ) as HTMLDivElement
          if (errorContainer) {
            const errorText = errorContainer.querySelector('span')
            if (errorText) {
              errorText.textContent = ''
              errorContainer.style.display = 'none'
            }
          }
        })

        hasUtmParams = allUtmFieldsFilled
      }
    }

    // Validate that at least one type of input is provided
    if (!textareaValue && !hasUtmParams) {
      textarea.classList.add('border-red-500')
      toast({
        variant: 'destructive',
        description:
          'Please provide either a prompt or complete UTM parameters',
        duration: 3000
      })
      return
    }

    textarea.classList.remove('border-red-500')

    try {
      setButtonLoading(generateBtn, true)
      await createEnhancedContent(
        textareaValue,
        hasUtmParams ? utmParams : undefined
      )

      // Clear form fields after successful generation
      const clearForms = () => {
        // Clear textarea
        textarea.value = ''
        textarea.classList.remove('border-red-500')

        // Clear UTM fields if they were used
        if (hasUtmParams) {
          const form = utmSection.querySelector('form')
          if (form) {
            const inputs = form.querySelectorAll('input')
            inputs.forEach(input => {
              input.value = ''
              input.classList.remove('border-red-500')
            })
          }
        }
      }

      clearForms()
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setButtonLoading(generateBtn, false)
    }
  })
}

// Add this interface for UTM parameters
interface UTMParams {
  utm_campaign: string
  utm_content: string
  utm_medium: string
  utm_source: string
  utm_term: string
}

// Add the createUTMSection function
const createUTMSection = (): HTMLDivElement => {
  const section = document.createElement('div')
  section.className = 'utm-section'

  const form = document.createElement('form')
  form.className = 'utm-form'

  const fields: Array<{
    id: keyof UTMParams
    label: string
    placeholder: string
  }> = [
    {
      id: 'utm_campaign',
      label: 'Campaign Name',
      placeholder: 'e.g., summer_sale'
    },
    { id: 'utm_content', label: 'Content', placeholder: 'e.g., banner_1' },
    { id: 'utm_medium', label: 'Medium', placeholder: 'e.g., email' },
    { id: 'utm_source', label: 'Source', placeholder: 'e.g., newsletter' },
    { id: 'utm_term', label: 'Term', placeholder: 'e.g., running_shoes' }
  ]

  fields.forEach(field => {
    const fieldContainer = createInputField(field)
    form.appendChild(fieldContainer)
  })

  section.appendChild(form)
  return section
}

// Add the setButtonLoading helper function
const setButtonLoading = (
  button: HTMLButtonElement,
  loading: boolean
): void => {
  const textSpan = button.querySelector('span')
  const loadingSpinner = button.querySelector('div:nth-child(2)')
  const buttonIcon = button.querySelector('div:last-child')

  if (loading) {
    textSpan!.textContent = 'Generating...'
    loadingSpinner!.classList.remove('hidden')
    buttonIcon!.classList.add('hidden')
    button.classList.add('opacity-50', 'cursor-not-allowed')
    button.disabled = true
  } else {
    textSpan!.textContent = 'Generate AI Content'
    loadingSpinner!.classList.add('hidden')
    buttonIcon!.classList.remove('hidden')
    button.classList.remove('opacity-50', 'cursor-not-allowed')
    button.disabled = false
  }
}

// Add the createInputField function
const createInputField = (field: {
  id: string
  label: string
  placeholder: string
}): HTMLDivElement => {
  const container = document.createElement('div')
  container.className = 'input-field mb-2'

  const labelContainer = document.createElement('div')
  labelContainer.className = 'flex items-center gap-1 mb-1'

  const label = document.createElement('label')
  label.htmlFor = field.id
  label.textContent = field.label
  label.className = 'text-sm text-[#DAE5E6]'

  const requiredIndicator = document.createElement('span')
  requiredIndicator.textContent = '*'
  requiredIndicator.className = 'text-red-500'

  labelContainer.append(label, requiredIndicator)

  const input = document.createElement('input')
  input.type = 'text'
  input.id = field.id
  input.name = field.id
  input.required = true
  input.placeholder = field.placeholder
  input.maxLength = UTM_VALIDATION.MAX_LENGTH
  input.pattern = UTM_VALIDATION.PATTERN.source
  input.className = `
    w-full
    px-3
    py-2
    bg-background
    border
    border-input
    rounded-md
    text-[#DAE5E6]
    text-sm
    placeholder:text-[#646363]
    focus:outline-none
    focus:ring-2
    focus:ring-[#2e6cff]
  `

  // Add error message container
  const errorContainer = document.createElement('div')
  errorContainer.className =
    'text-xs text-red-500 mt-0.5 min-h-[16px] text-left'
  errorContainer.id = `${field.id}-error`
  errorContainer.style.display = 'none'

  // Add real-time validation
  input.addEventListener('input', e => {
    const target = e.target as HTMLInputElement
    const value = target.value.trim()
    const fieldName = field.id.replace('utm_', '').replace('_', ' ')

    // Get all UTM inputs for duplicate check
    const form = target.closest('form')
    const allUtmInputs = form?.querySelectorAll('input') || []

    // Clear all duplicate errors first
    allUtmInputs.forEach(input => {
      const inputErrorContainer = form?.querySelector(
        `#${input.id}-error`
      ) as HTMLDivElement
      if (
        inputErrorContainer?.textContent?.includes(
          'already used in another field'
        )
      ) {
        input.classList.remove('border-red-500')
        inputErrorContainer.style.display = 'none'
        inputErrorContainer.textContent = ''
      }
    })

    // Reset current field's error state
    target.classList.remove('border-red-500')
    errorContainer.style.display = 'none'
    errorContainer.textContent = ''

    // Check for test values first
    if (UTM_VALIDATION.COMMON_VALUES.includes(value.toLowerCase())) {
      target.classList.add('border-red-500')
      errorContainer.textContent = `${fieldName} cannot be a test or placeholder value`
      errorContainer.style.display = 'block'
      return
    }

    // First collect all current values
    const currentValues = new Map<HTMLInputElement, string>()
    allUtmInputs.forEach(input => {
      const inputValue = input.value.trim().toLowerCase()
      if (inputValue) {
        currentValues.set(input, inputValue)
      }
    })

    let hasDuplicates = false

    // Check for duplicates and show errors on both fields
    currentValues.forEach((value1, input1) => {
      currentValues.forEach((value2, input2) => {
        if (input1 !== input2 && value1 === value2) {
          hasDuplicates = true
          const duplicateError = `"${input1.value}" is already used in another field`

          // Show error on both fields involved in the duplication
          input1.classList.add('border-red-500')
          input2.classList.add('border-red-500')

          const error1 = form?.querySelector(
            `#${input1.id}-error`
          ) as HTMLDivElement
          const error2 = form?.querySelector(
            `#${input2.id}-error`
          ) as HTMLDivElement

          if (error1) {
            error1.textContent = duplicateError
            error1.style.display = 'block'
          }
          if (error2) {
            error2.textContent = duplicateError
            error2.style.display = 'block'
          }
        }
      })
    })

    // If no duplicates, check other validations
    if (!hasDuplicates) {
      // Check for empty value
      if (!value) {
        target.classList.add('border-red-500')
        errorContainer.textContent = `${fieldName} cannot be empty`
        errorContainer.style.display = 'block'
        return
      }

      // Check pattern and length
      const validation = validateUtmValue(value, fieldName)
      if (!validation.isValid) {
        target.classList.add('border-red-500')
        errorContainer.textContent = validation.error || ''
        errorContainer.style.display = 'block'
        return
      }
    }
  })

  // Also add blur event for validation when leaving the field
  input.addEventListener('blur', e => {
    const target = e.target as HTMLInputElement
    const value = target.value.trim()
    const fieldName = field.id.replace('utm_', '').replace('_', ' ')

    if (!value) {
      target.classList.add('border-red-500')
      errorContainer.textContent = `${fieldName} cannot be empty`
      errorContainer.style.display = 'block'
    }
  })

  container.append(labelContainer, input, errorContainer)
  return container
}
