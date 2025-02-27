import type { Plugin, BlockProperties, Editor } from 'grapesjs'
import loadBlocks from './blocks'
import loadStyles from './styles'

// Define plugin name as a constant
export const FLEXBOX_PLUGIN_NAME = 'flexbox-plugin'

// Define specific types for the flexbox block options
export interface FlexboxBlockOptions extends BlockProperties {
  category: string
  select: boolean
}

export interface FlexboxPluginOptions {
  blocks?: string[]
  flexboxBlock?: Partial<FlexboxBlockOptions>
}

// Replace anonymous plugin function with named function
const initializeFlexboxPlugin: Plugin<FlexboxPluginOptions> = function (
  editor: Editor,
  opts = {}
) {
  const options: Required<FlexboxPluginOptions> = {
    blocks: ['sect100', 'sect50', 'sect30', 'sect37'],
    flexboxBlock: {
      category: 'Basic',
      select: true
    },
    ...opts
  }

  // Load blocks
  loadBlocks(editor, options)

  // Load style manager configurations
  loadStyles(editor)
}

// Add name property to the function
initializeFlexboxPlugin.prototype.name = FLEXBOX_PLUGIN_NAME

export default initializeFlexboxPlugin
