import type { Plugin } from 'grapesjs'
import { setupAIButton } from './AIButton'
import './AIPlugin.css'

interface AIPluginConfig {
  createEnhancedContent: () => Promise<void>
  switchToAiContent: () => Promise<void>
}

const defaultConfig: AIPluginConfig = {
  createEnhancedContent: async () => {},
  switchToAiContent: async () => {}
}

const AIPlugin: Plugin<AIPluginConfig> = (editor, opts = defaultConfig) => {
  const { createEnhancedContent, switchToAiContent } = opts

  const cleanup = setupAIButton(
    editor,
    createEnhancedContent,
    switchToAiContent
  )

  editor.on('destroy', cleanup)
}

export default AIPlugin
