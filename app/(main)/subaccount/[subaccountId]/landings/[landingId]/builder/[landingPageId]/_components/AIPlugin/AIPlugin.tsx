import type { Plugin } from 'grapesjs'
import { setupAIButton } from './AIButton'
import './AIPlugin.css'

const AIPlugin: Plugin = (editor) => {
  
  const cleanup = setupAIButton(editor)
  
  editor.on('destroy', cleanup)
}

export default AIPlugin
