export const createAIPanel = (createEnhancedContent: () => Promise<void>, switchToAiContent: () => Promise<void>) => {
  const aiPanel = document.createElement('div')
  aiPanel.className = 'ai-panel'

  const header = createPanelHeader()
  const content = createPanelContent(createEnhancedContent, switchToAiContent)
  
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

const createPanelContent = (createEnhancedContent: () => Promise<void>, switchToAiContent: () => Promise<void>) => {
  const content = document.createElement('div')
  content.className = 'ai-panel-content'

  const description = document.createElement('p')
  description.className = 'ai-description'
  description.textContent = 'Once you will apply AI content it will change across all page, you can enhance it with button below'

  const enhancedBtn = createButton('Enhanced Content', '', 'enhanced-button', '')
  const generateBtn = createButton('Generate AI Content', '', 'generate-button', '')

  addButtonListeners(enhancedBtn, generateBtn, createEnhancedContent, switchToAiContent)
  content.append(description, enhancedBtn, generateBtn)
  return content
}

const createButton = (text: string, icon: string, btnClass: string, iconClass: string) => {
  const button = document.createElement('button')
  button.className = btnClass
  
  const textSpan = document.createElement('span')
  textSpan.textContent = text
  
  
  if (btnClass === 'enhanced-button') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('width', '20')
    svg.setAttribute('height', '16')
    svg.setAttribute('viewBox', '0 0 20 16')
    svg.setAttribute('fill', 'none')

    const path1 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path1.setAttribute('d', 'M9.8703 5.46967C9.5774 5.17678 9.10253 5.17678 8.80964 5.46967C8.51674 5.76256 8.51674 6.23744 8.80964 6.53033L10.2793 8L8.80964 9.46967C8.51674 9.76256 8.51674 10.2374 8.80964 10.5303C9.10253 10.8232 9.5774 10.8232 9.8703 10.5303L11.34 9.06066L12.8096 10.5303C13.1025 10.8232 13.5774 10.8232 13.8703 10.5303C14.1632 10.2374 14.1632 9.76256 13.8703 9.46967L12.4006 8L13.8703 6.53033C14.1632 6.23744 14.1632 5.76256 13.8703 5.46967C13.5774 5.17678 13.1025 5.17678 12.8096 5.46967L11.34 6.93934L9.8703 5.46967Z')
    path1.setAttribute('fill', '#363538')

    const path2 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path2.setAttribute('fill-rule', 'evenodd')
    path2.setAttribute('clip-rule', 'evenodd')
    path2.setAttribute('d', 'M5.14472 1.36598C5.90428 0.49792 7.00158 0 8.15503 0H15.34C17.5491 0 19.34 1.79086 19.34 4V12C19.34 14.2091 17.5491 16 15.34 16H8.15503C7.00158 16 5.90428 15.5021 5.14472 14.634L1.64472 10.634C0.32513 9.12591 0.325133 6.87408 1.64472 5.36598L5.14472 1.36598ZM6.27359 2.35374C6.74831 1.8112 7.43412 1.5 8.15503 1.5H15.34C16.7207 1.5 17.84 2.61929 17.84 4V12C17.84 13.3807 16.7207 14.5 15.34 14.5H8.15503C7.43412 14.5 6.74831 14.1888 6.27359 13.6463L2.77359 9.64626C1.94884 8.7037 1.94884 7.2963 2.77359 6.35374L6.27359 2.35374Z')
    path2.setAttribute('fill', '#363538')

    svg.appendChild(path1)
    svg.appendChild(path2)
    button.append(textSpan, svg)
  }
  else if (btnClass === 'generate-button') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('width', '25')
    svg.setAttribute('height', '24')
    svg.setAttribute('viewBox', '0 0 25 24')
    svg.setAttribute('fill', 'none')

    const path1 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path1.setAttribute('d', 'M8.47878 2.68146C8.14256 1.77285 6.85744 1.77285 6.52122 2.68146L6.05581 3.93921C5.95011 4.22488 5.72488 4.45011 5.43921 4.55581L4.18146 5.02122C3.27285 5.35744 3.27285 6.64256 4.18146 6.97878L5.43921 7.44419C5.72488 7.54989 5.95011 7.77512 6.05581 8.06079L6.52122 9.31854C6.85744 10.2272 8.14256 10.2272 8.47878 9.31854L8.94419 8.06079C9.04989 7.77512 9.27512 7.54989 9.56079 7.44419L10.8185 6.97878C11.7272 6.64256 11.7272 5.35744 10.8185 5.02122L9.56079 4.55581C9.27512 4.45011 9.04989 4.22488 8.94419 3.93921L8.47878 2.68146Z')
    path1.setAttribute('fill', 'white')

    const path2 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path2.setAttribute('d', 'M16.8352 8.27773C16.2048 6.57409 13.7952 6.57409 13.1648 8.27773L12.2921 10.636C12.0939 11.1716 11.6716 11.5939 11.136 11.7921L8.77773 12.6648C7.07409 13.2952 7.07409 15.7048 8.77773 16.3352L11.136 17.2079C11.6716 17.4061 12.0939 17.8284 12.2921 18.364L13.1648 20.7223C13.7952 22.4259 16.2048 22.4259 16.8352 20.7223L17.7079 18.364C17.9061 17.8284 18.3284 17.4061 18.864 17.2079L21.2223 16.3352C22.9259 15.7048 22.9259 13.2952 21.2223 12.6648L18.864 11.7921C18.3284 11.5939 17.9061 11.1716 17.7079 10.636L16.8352 8.27773Z')
    path2.setAttribute('fill', 'white')

    svg.appendChild(path1)
    svg.appendChild(path2)
    button.append(textSpan, svg)
  }
  
  
  return button
}

const addButtonListeners = (enhancedBtn: HTMLButtonElement, generateBtn: HTMLButtonElement, createEnhancedContent: () => Promise<void>, switchToAiContent: () => Promise<void>) => {
  enhancedBtn.addEventListener('click', () => {
    createEnhancedContent()
  })

  generateBtn.addEventListener('click', () => {
    switchToAiContent()
  })
}