import type { Plugin } from 'grapesjs'
import { setupAIButton } from './AIButton'
import './AIPlugin.css'

const AIPlugin: Plugin = (editor, opts: { createEnhancedContent: () => Promise<void>,switchToAiContent: () => Promise<void> }) => {
  
  const { createEnhancedContent,switchToAiContent } = opts;

  const cleanup = setupAIButton(editor,createEnhancedContent,switchToAiContent)
  
  editor.on('destroy', cleanup)
}

export default AIPlugin
