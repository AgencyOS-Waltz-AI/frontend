import type { Plugin, Component } from 'grapesjs'
import loadBlocks from './blocks'

// Defines a unique identifier for the buttons plugin to avoid naming conflicts
export const BUTTONS_PLUGIN_ID = 'gjs-blocks-buttons'

// Describes the configuration options available for customizing the buttons plugin
export interface ButtonsPluginOptions {
  /**
   * Specifies the list of button block types to include in the editor
   * @default ['link-button', 'social-button', 'modal-button', 'accordion-button']
   */
  blocks?: string[]

  /**
   * Sets the category name under which the blocks appear in the block manager
   * @default 'Basic'
   */
  category?: string

  /**
   * Defines a prefix for CSS classes to ensure unique styling within the editor
   * @default 'gjs-'
   */
  stylePrefix?: string

  /**
   * Customizes the display label for the link button block in the UI
   * @default 'Link Button'
   */
  labelLinkButton?: string

  /**
   * Customizes the display label for the social button block in the UI
   * @default 'Social Button'
   */
  labelSocialButton?: string

  /**
   * Customizes the display label for the modal button block in the UI
   * @default 'Modal Button'
   */
  labelModalButton?: string

  /**
   * Customizes the display label for the accordion button block in the UI
   * @default 'Accordion Button'
   */
  labelAccordionButton?: string
}

// Initializes the GrapesJS plugin to integrate custom button blocks into the editor
const plugin: Plugin<ButtonsPluginOptions> = (editor, opts = {}) => {
  // Combines default configuration with user-provided options, ensuring all properties are defined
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

  // Registers the custom button blocks and their components within the GrapesJS editor
  loadBlocks(editor, config)

  // Listens for the 'block:add' event to automatically select a block when it’s added
  editor.on('block:add', block => {
    // Enables immediate selection of the newly added block for user convenience
    block.set('select', true)
  })

  // Listens for the 'canvas:drop' event to select a dropped button component
  editor.on('canvas:drop', () => {
    // Introduces a brief delay to ensure the component is fully rendered before selection
    setTimeout(() => {
      const wrapper = editor.getWrapper()
      if (!wrapper) return // Exits early if the editor’s wrapper isn’t available

      // Searches for the most recently added button component and selects it
      const component = wrapper
        .find(`[data-gjs-type="link-button"], [data-gjs-type="social-button"], [data-gjs-type="modal-button"], [data-gjs-type="accordion-button"]`)
        .pop()
      if (component) {
        editor.select(component) // Highlights the dropped component for editing
      }
    }, 100) // 100ms delay ensures DOM updates are complete
  })

  // Listens for the 'component:clone' event to preserve styling on cloned button components
  editor.on('component:clone', (component: Component) => {
    const type = component.get('type')
    // Checks if the cloned component is one of the custom button types
    if (type === 'link-button' || type === 'social-button' || type === 'modal-button' || type === 'accordion-button') {
      // Retrieves and reapplies the original styles to maintain visual consistency
      const style = component.getStyle()
      component.setStyle(style)
    }
  })
}

export default plugin