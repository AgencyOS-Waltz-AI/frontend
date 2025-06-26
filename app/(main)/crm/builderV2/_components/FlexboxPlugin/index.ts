import type { Plugin, Component } from 'grapesjs'
import loadBlocks from './blocks'

export const FLEXBOX_PLUGIN_ID = 'gjs-blocks-flexbox'

export type PluginOptions = {
  /**
   * Which blocks to add.
   * @default ['column1', 'column2', 'column3', 'column3-7', 'text', 'link', 'image', 'video', 'map']
   */
  blocks?: string[]

  /**
   * Make use of flexbox for the grid
   * @default false
   */
  flexGrid?: boolean

  /**
   * Classes prefix
   * @default 'gjs-'
   */
  stylePrefix?: string

  /**
   * Use basic CSS for blocks
   * @default true
   */
  addBasicStyle?: boolean

  /**
   * Blocks category name
   * @default 'Basic'
   */
  category?: string

  /**
   * 1 Column label
   * @default '1 Column'
   */
  labelColumn1?: string

  /**
   * 2 Columns label
   * @default '2 Columns'
   */
  labelColumn2?: string

  /**
   * 3 Columns label
   * @default '3 Columns'
   */
  labelColumn3?: string

  /**
   * 3/7 Columns label
   * @default '2 Columns 3/7'
   */
  labelColumn37?: string

  // /**
  //  * Text label
  //  * @default 'Text'
  //  */
  // labelText?: string

  // /**
  //  * Link label
  //  * @default 'Link'
  //  */
  // labelLink?: string

  // /**
  //  * Image label
  //  * @default 'Image'
  //  */
  // labelImage?: string

  // /**
  //  * Video label
  //  * @default 'Video'
  //  */
  // labelVideo?: string

  // /**
  //  * Map label
  //  * @default 'Map'
  //  */
  // labelMap?: string

  /**
   * Initial row height
   * @default 75
   */
  rowHeight?: number
}

const plugin: Plugin<PluginOptions> = (editor, opts = {}) => {
  const config: Required<PluginOptions> = {
    blocks: [
      'column1',
      'column2',
      'column3',
      'column3-7'
      // 'text',
      // 'link',
      // 'image',
      // 'video',
      // 'map'
    ],
    flexGrid: true,
    stylePrefix: 'gjs-',
    addBasicStyle: true,
    category: 'Basic',
    labelColumn1: '1 Column',
    labelColumn2: '2 Columns',
    labelColumn3: '3 Columns',
    labelColumn37: '2 Columns 3/7',
    // labelText: 'Text',
    // labelLink: 'Link',
    // labelImage: 'Image',
    // labelVideo: 'Video',
    // labelMap: 'Map',
    rowHeight: 75,
    ...opts
  }

  // First load blocks to register components and styles
  loadBlocks(editor, config)

  // Select the outer container when a block is dropped
  editor.on('block:drag:stop', (component: Component | undefined) => {
    if (!component) return

    // For flexbox components, we want to select the row (parent container)
    // instead of the individual cell that might be initially selected
    if (typeof component.getClasses !== 'function') {
      // Skip processing for components without getClasses method
      return
    }
    
    const classes = component.getClasses()
    const isFlexCell =
      classes.includes(`${config.stylePrefix}cell`) ||
      classes.includes(`${config.stylePrefix}cell30`) ||
      classes.includes(`${config.stylePrefix}cell70`)

    if (isFlexCell) {
      const parent = component.parent()
      if (parent) {
        // Select the parent (row) instead of the cell
        editor.select(parent)
      }
    } else {
      // For other components, select the component itself
      editor.select(component)
    }
  })

  // Also handle component selection when added via the block manager
  editor.on('component:add', (component: Component) => {
    // Skip processing for components without getClasses method
    if (typeof component.getClasses !== 'function') {
      return
    }
    
    // Check if this is a flex row or cell component
    const classes = component.getClasses()
    const isFlexRow = classes.includes(`${config.stylePrefix}row`)
    const isFlexCell =
      classes.includes(`${config.stylePrefix}cell`) ||
      classes.includes(`${config.stylePrefix}cell30`) ||
      classes.includes(`${config.stylePrefix}cell70`)

    // For flex rows, select the row itself
    if (isFlexRow) {
      setTimeout(() => editor.select(component), 0)
    }
    // For flex cells, select their parent row
    else if (isFlexCell) {
      const parent = component.parent()
      if (parent) {
        setTimeout(() => editor.select(parent), 0)
      }
    }
  })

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

      // Find the component at the drop position
      const component = wrapper.find(`[data-gjs-type="row"]`).pop()
      if (component) {
        editor.select(component)
      }
    }, 100)
  })

  // Handle component copy/paste
  editor.on('component:clone', (component: Component) => {
    const parent = component.parent()
    if (parent) {
      const siblings = parent.components()
      const widthPerChild = 100 / siblings.length
      siblings.each((sibling: Component) => {
        sibling.addStyle({ 'flex-basis': `${widthPerChild}%` })
      })
    }
  })

  // Handle resized components to maintain proportions
  let resizeTimeout: NodeJS.Timeout | null = null
  editor.on('component:resize', (component: Component | undefined) => {
    if (!component) return

    // Clear any existing timeout
    if (resizeTimeout) {
      clearTimeout(resizeTimeout)
    }

    // Set a new timeout to throttle the resize handling
    resizeTimeout = setTimeout(() => {
      try {
        // Make sure parent exists before accessing it
        const parent = component.parent()
        if (!parent) return

        // Get all siblings
        const siblings = parent
          .components()
          .filter((sibling: Component) => sibling !== component)

        if (siblings.length === 0) return

        // Get the component's flex-basis percentage
        const style = component.getStyle()
        const flexBasis = style['flex-basis'] || ''

        if (flexBasis && flexBasis.endsWith('%')) {
          const percentage = parseFloat(flexBasis)
          if (!isNaN(percentage)) {
            // Calculate the remaining percentage
            const remainingPercentage = 100 - percentage

            // For better performance, only update siblings if the change is significant
            const perSiblingPercentage = remainingPercentage / siblings.length

            // Round to 2 decimal places for better performance
            const roundedPercentage =
              Math.round(perSiblingPercentage * 100) / 100

            // Update all siblings at once
            siblings.forEach((sibling: Component) => {
              sibling.setStyle({ 'flex-basis': `${roundedPercentage}%` })
            })
          }
        }
      } catch (error) {
        console.error('Error in component:resize event handler:', error)
      }
    }, 50) // 50ms throttle time
  })

  // Make row and column classes private to prevent them from showing in the Selector Manager
  const { stylePrefix } = config
  const clsRow = `${stylePrefix}row`
  const clsCell = `${stylePrefix}cell`
  const privateCls = [
    `.${clsRow}`,
    `.${clsCell}`,
    `.${stylePrefix}cell30`,
    `.${stylePrefix}cell70`
  ]

  editor.on('selector:add', selector => {
    const fullName = selector.getFullName()
    if (
      privateCls.indexOf(fullName) >= 0 ||
      fullName.includes('custom-class-')
    ) {
      selector.set('private', 1)
    }
  })

  // Add this to your plugin initialization
  editor.on('component:selected', (component: Component) => {
    // Skip processing for components without getClasses method
    if (typeof component.getClasses !== 'function') {
      return
    }
    
    // Check if it's one of our flexbox cells
    const classes = component.getClasses()
    const isFlexCell =
      classes.includes(clsCell) ||
      classes.includes(`${stylePrefix}cell30`) ||
      classes.includes(`${stylePrefix}cell70`)

    if (isFlexCell) {
      // When a flex cell is selected, ensure the proper style property is available
      if (config.flexGrid) {
        component.set({
          'stylable-require': ['flex-basis'],
          unstylable: ['width']
        })
      } else {
        component.set({
          'stylable-require': ['width'],
          unstylable: []
        })
      }
    }
  })
}

// Export the plugin properly
export default plugin
