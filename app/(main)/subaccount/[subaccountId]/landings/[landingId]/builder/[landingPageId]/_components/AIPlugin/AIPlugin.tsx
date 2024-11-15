import type { Plugin } from 'grapesjs'
import { setupAIButton } from './AIButton'
import './AIPlugin.css'

const AIPlugin: Plugin = (
  editor,
  opts: { createEnhancedContent: () => Promise<void> }
): void => {
  const { createEnhancedContent } = opts

  const cleanup = setupAIButton(editor, createEnhancedContent)

  editor.on('destroy', cleanup)
}

export default AIPlugin
