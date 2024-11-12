

export const createAIPanel = (createEnhancedContent: () => Promise<void>,switchToAiContent: () => Promise<void>) => {
  const aiPanel = document.createElement('div')
  aiPanel.className = 'ai-panel'

  const header = createPanelHeader()
  const content = createPanelContent(createEnhancedContent,switchToAiContent)
  
  aiPanel.append(header, content)
  return aiPanel
}

const createPanelHeader = () => {
  const header = document.createElement('div')
  header.className = 'ai-panel-header'
  
  const title = document.createElement('h2')
  title.textContent = 'AI Generation Content'
  
  header.appendChild(title)
  return header
}

const createPanelContent = (createEnhancedContent: () => Promise<void>,switchToAiContent: () => Promise<void>) => {
  const content = document.createElement('div')
  content.className = 'ai-panel-content'

  const description = document.createElement('p')
  description.className = 'ai-description'
  description.textContent = 'Once you will apply AI content it will change across all page, you can enhance it with button below'

  const enhancedBtn = createButton('Enhanced Content', '×', 'enhanced-button', 'backspace-icon')
  const generateBtn = createButton('Generate AI Content', '✨', 'generate-button', 'ai-icon')

  addButtonListeners(enhancedBtn, generateBtn,createEnhancedContent,switchToAiContent)
  content.append(description, enhancedBtn, generateBtn)
  return content
}

const createButton = (text: string, icon: string, btnClass: string, iconClass: string) => {
  const button = document.createElement('button')
  button.className = btnClass
  
  const textSpan = document.createElement('span')
  textSpan.textContent = text
  
  const iconSpan = document.createElement('span')
  iconSpan.className = iconClass
  iconSpan.textContent = icon
  
  button.append(textSpan, iconSpan)
  return button
}


const addButtonListeners = (enhancedBtn: HTMLButtonElement, generateBtn: HTMLButtonElement,createEnhancedContent: () => Promise<void>,switchToAiContent: () => Promise<void>) => {
  enhancedBtn.addEventListener('click', () => {
    createEnhancedContent()
    
  })

  generateBtn.addEventListener('click', () => {
    switchToAiContent()
  })
}