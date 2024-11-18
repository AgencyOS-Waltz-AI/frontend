import type { Editor, Plugin, PluginOptions } from 'grapesjs'
import { setupAIButton } from './AIButton'
import './AIPlugin.css'

interface AIPluginOptions extends PluginOptions {
  createEnhancedContent: (prompt: string) => Promise<void>
}

const AIPlugin: Plugin<AIPluginOptions> = (
  editor: Editor,
  opts: AIPluginOptions
): void => {
  const { createEnhancedContent }: AIPluginOptions = opts

  const cleanup: () => void = setupAIButton(editor, createEnhancedContent)

  editor.on('destroy', cleanup)
}

export default AIPlugin
