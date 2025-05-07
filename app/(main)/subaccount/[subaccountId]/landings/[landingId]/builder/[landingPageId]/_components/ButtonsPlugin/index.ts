import type { Plugin, Component } from 'grapesjs'
import loadBlocks from './blocks'

export const BUTTONS_PLUGIN_ID = 'gjs-blocks-buttons'

export interface ButtonsPluginOptions {
  /**
   * Which blocks to add.
   * @default ['link-button', 'social-button', 'modal-button', 'accordion-button']
   */
  blocks?: string[]

  /**
   * Blocks category name
   * @default 'Basic'
   */
  category?: string

  /**
   * Classes prefix
   * @default 'gjs-'
   */
  stylePrefix?: string

  /**
   * Link Button label
   * @default 'Link Button'
   */
  labelLinkButton?: string

  /**
   * Social Button label
   * @default 'Social Button'
   */
  labelSocialButton?: string

  /**
   * Modal Button label
   * @default 'Modal Button'
   */
  labelModalButton?: string

  /**
   * Accordion Button label
   * @default 'Accordion Button'
   */
  labelAccordionButton?: string
}

const plugin: Plugin<ButtonsPluginOptions> = (editor, opts = {}) => {
  const config: Required<ButtonsPluginOptions> = {
    blocks: ['link-button', 'social-button', 'modal-button', 'accordion-button'],
    category: 'Basic',
    stylePrefix: 'gjs-',
    labelLinkButton: 'Link Button',
    labelSocialButton: 'Social Button',
    labelModalButton: 'Modal Button',
    labelAccordionButton: 'Accordion Button',
    ...opts
  }

  // Load blocks and register components
  loadBlocks(editor, config)

  // Handle block add event to ensure proper selection
  editor.on('block:add', block => {
    // Set select property to true for all blocks
    block.set('select', true)
  })

  // Handle canvas drop event to ensure proper selection
  editor.on('canvas:drop', () => {
    // After a short delay, find the component at the drop position and select it
    setTimeout(() => {
      const wrapper = editor.getWrapper()
      if (!wrapper) return

      // Find the button component at the drop position
      const component = wrapper
        .find(`[data-gjs-type="link-button"], [data-gjs-type="social-button"], [data-gjs-type="modal-button"], [data-gjs-type="accordion-button"]`)
        .pop()
      if (component) {
        editor.select(component)
      }
    }, 100)
  })

  // Handle component copy/paste to ensure proper styling
  editor.on('component:clone', (component: Component) => {
    const type = component.get('type')
    if (type === 'link-button' || type === 'social-button' || type === 'modal-button' || type === 'accordion-button') {
      // Ensure cloned button maintains its styling
      const style = component.getStyle()
      component.setStyle(style)
    }
  })
}

export default plugin