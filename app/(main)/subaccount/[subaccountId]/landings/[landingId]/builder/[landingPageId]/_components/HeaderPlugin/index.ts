import type { Plugin } from 'grapesjs'
import loadComponents from './components'
import loadBlocks from './blocks'

export const HEADING_PLUGIN_ID = 'gjs-blocks-heading'

export interface HeadingPluginOptions {
  /**
   * Blocks category name
   * @default 'Basic'
   */
  category?: string

  /**
   * Default tag name for headings
   * @default 'h1'
   */
  defaultTagName?: string

  /**
   * Label for Heading size option 1
   * @default 'One (largest)'
   */
  labelN1?: string

  /**
   * Label for Heading size option 2
   * @default 'Two'
   */
  labelN2?: string

  /**
   * Label for Heading size option 3
   * @default 'Three'
   */
  labelN3?: string

  /**
   * Label for Heading size option 4
   * @default 'Four'
   */
  labelN4?: string

  /**
   * Label for Heading size option 5
   * @default 'Five'
   */
  labelN5?: string

  /**
   * Label for Heading size option 6
   * @default 'Six (smallest)'
   */
  labelN6?: string

  /**
   * Block label
   * @default 'Heading'
   */
  labelBlock?: string

  /**
   * Trait label for size selector
   * @default 'Size'
   */
  labelTrait?: string

  /**
   * Placeholder text for heading content
   * @default 'Insert your heading text here'
   */
  placeholder?: string

  /**
   * Whether to select the block after it's added
   * @default true
   */
  select?: boolean
}

const plugin: Plugin<HeadingPluginOptions> = (editor, opts = {}) => {
  const config: Required<HeadingPluginOptions> = {
    category: 'Basic',
    defaultTagName: 'h1',
    labelN1: 'One (largest)',
    labelN2: 'Two',
    labelN3: 'Three',
    labelN4: 'Four',
    labelN5: 'Five',
    labelN6: 'Six (smallest)',
    labelBlock: 'Heading',
    labelTrait: 'Size',
    placeholder: 'Insert your heading text here',
    select: true,
    ...opts
  }

  // Add components
  loadComponents(editor, config)
  
  // Add blocks
  loadBlocks(editor, config)

  // Handle block add event to ensure proper selection
  editor.on('block:add', block => {
    // Set select property to true for heading blocks
    if (block.get('id') === 'heading') {
      block.set('select', true)
    }
  })

  // Handle canvas drop event to ensure proper selection
  editor.on('canvas:drop', () => {
    // After a short delay, find the component at the drop position and select it
    setTimeout(() => {
      const wrapper = editor.getWrapper()
      if (!wrapper) return

      // Find the heading component at the drop position
      const component = wrapper.find(`[data-gjs-type="heading"]`).pop()
      if (component) {
        editor.select(component)
      }
    }, 100)
  })

  // Make classes private
  const makePrivate = (className: string) => {
    const selector = editor.SelectorManager.get(className)
    if (selector) {
      selector.set('private', true)
    }
  }

  // Set     component as private in selector manager
  editor.on('selector:add', selector => {
    const fullName = selector.getFullName()
    if (fullName.includes('heading')) {
      selector.set('private', true)
    }
  })
}

export default plugin