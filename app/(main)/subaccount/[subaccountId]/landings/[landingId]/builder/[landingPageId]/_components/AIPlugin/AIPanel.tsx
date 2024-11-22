export const createAIPanel = (
  createEnhancedContent: (prompt: string) => Promise<void>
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
  createEnhancedContent: (prompt: string) => Promise<void>
): HTMLDivElement => {
  const content: HTMLDivElement = document.createElement('div')
  content.className = 'ai-panel-content'

  const description: HTMLParagraphElement = document.createElement('p')
  description.className = 'ai-description'
  description.textContent =
    'Describe how AI can elevate your landing page content, such as by improving text clarity, generating creative ideas, or tailoring content to your audience.'

  const inputContainer: HTMLDivElement = document.createElement('div')
  inputContainer.className = 'w-full max-w-[268px] mx-auto font-inter'

  const label: HTMLLabelElement = document.createElement('label')
  label.className =
    'block font-medium text-sm text-[#DAE5E6] mb-2 text-left xl:text-sm lg:text-xs md:text-[9px] sm:text-[8px] font-semibold'
  label.textContent = 'Enhance Your Content With AI '

  const textarea: HTMLTextAreaElement = createTextarea()

  inputContainer.append(label, textarea)

  const generateBtn: HTMLButtonElement = createButton()
  addButtonListeners(generateBtn, createEnhancedContent, textarea)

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
  createEnhancedContent: (inputValue: string) => Promise<void>,
  textarea: HTMLTextAreaElement
): void => {
  generateBtn.addEventListener('click', async (): Promise<void> => {
    const textareaValue: string = textarea?.value

    const textSpan = generateBtn.querySelector('span')!
    const loadingSpinner = generateBtn.querySelector('div:nth-child(2)')!
    const buttonIcon = generateBtn.querySelector('div:last-child')!

    textSpan.textContent = 'Generating...'
    loadingSpinner.classList.remove('hidden')
    buttonIcon.classList.add('hidden')
    generateBtn.classList.add('opacity-50', 'cursor-not-allowed')
    generateBtn.disabled = true

    try {
      await createEnhancedContent(textareaValue)
    } finally {
      textSpan.textContent = 'Generate AI Content'
      loadingSpinner.classList.add('hidden')
      buttonIcon.classList.remove('hidden')
      generateBtn.classList.remove('opacity-50', 'cursor-not-allowed')
      generateBtn.disabled = false
    }
  })
}
