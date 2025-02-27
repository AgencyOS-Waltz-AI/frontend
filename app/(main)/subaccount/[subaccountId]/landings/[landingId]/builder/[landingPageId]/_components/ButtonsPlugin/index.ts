import type { Plugin, Editor } from 'grapesjs'
import loadBlocks from './blocks'
import loadComponents from './components'

export const BUTTONS_PLUGIN_NAME = 'buttons-plugin'

export interface ButtonsPluginOptions {
  blocks?: string[]
  category?: string
}

const buttonsPlugin: Plugin<ButtonsPluginOptions> = (
  editor: Editor,
  opts = {}
) => {
  const options: Required<ButtonsPluginOptions> = {
    blocks: ['link-button', 'image-button'],
    category: 'Basic',
    ...opts
  }

  // Load components
  loadComponents(editor)

  // Load blocks
  loadBlocks(editor, options)
}

buttonsPlugin.prototype.name = BUTTONS_PLUGIN_NAME

export default buttonsPlugin
