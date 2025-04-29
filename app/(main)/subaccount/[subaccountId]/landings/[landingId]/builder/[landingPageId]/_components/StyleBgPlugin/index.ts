import type { Editor, Plugin, Component } from 'grapesjs'

// Type definitions
interface StyleBgOptions {
  styleGradientOpts?: Record<string, unknown>;
  propExtender?: (prop: StyleProperty) => StyleProperty;
}

// Style Manager types
interface StyleProperty {
  property: string;
  name: string;
  type: string;
  [key: string]: unknown;
}

interface ModelAttributes {
  property: string;
  value: unknown;
  [key: string]: unknown;
}

// Define our component style interface
interface ComponentStyle {
  [key: string]: string;
}

// GrapesJS editor asset type
interface EditorAsset {
  get: (key: string) => string;
}

// Define constants for property names
const PROPERTY_BG = 'background'
const PROPERTY_BG_COLOR = 'background-color'
const PROPERTY_BG_IMAGE = 'background-image'
const PROPERTY_BG_REPEAT = 'background-repeat'
const PROPERTY_BG_POSITION = 'background-position'
const PROPERTY_BG_ATTACHMENT = 'background-attachment'
const PROPERTY_BG_SIZE = 'background-size'
const PROPERTY_BG_GRAD_TYPE = '_gjs-gradient-type'
const PROPERTY_BG_GRAD_DIR = '_gjs-gradient-dir'
const PROPERTY_BG_GRAD_COLOR = '_gjs-gradient-color'

// Border properties
const PROPERTY_BORDER = 'border'
const PROPERTY_BORDER_WIDTH = 'border-width'
const PROPERTY_BORDER_STYLE = 'border-style'
const PROPERTY_BORDER_COLOR = 'border-color'
const PROPERTY_BORDER_RADIUS = 'border-radius'
const PROPERTY_BORDER_TOP_LEFT_RADIUS = 'border-top-left-radius'
const PROPERTY_BORDER_TOP_RIGHT_RADIUS = 'border-top-right-radius'
const PROPERTY_BORDER_BOTTOM_LEFT_RADIUS = 'border-bottom-left-radius'
const PROPERTY_BORDER_BOTTOM_RIGHT_RADIUS = 'border-bottom-right-radius'
const PROPERTY_BORDER_COLLAPSE = 'border-collapse'

// Gradient directions
const GRAD_DIRS = [
  { id: 'top', label: 'Top' },
  { id: 'right', label: 'Right' },
  { id: 'bottom', label: 'Bottom' },
  { id: 'left', label: 'Left' },
]

// Gradient types
const GRAD_TYPES = [
  { id: 'linear', label: 'Linear' },
  { id: 'radial', label: 'Radial' },
]

// Border style options
const borderStyleOptions = [
  { id: 'none', label: 'None' },
  { id: 'solid', label: 'Solid' },
  { id: 'dashed', label: 'Dashed' },
  { id: 'dotted', label: 'Dotted' },
  { id: 'double', label: 'Double' },
  { id: 'groove', label: 'Groove' },
  { id: 'ridge', label: 'Ridge' },
  { id: 'inset', label: 'Inset' },
  { id: 'outset', label: 'Outset' },
]

// Helper to transform objects to options array
const getOptions = (arr: Array<{ id: string; label: string }>) =>
  arr.map((item) => ({ id: item.id, label: item.label }))

// Background property types
const bgTypeColor: StyleProperty = {
  property: PROPERTY_BG_COLOR,
  name: 'Color',
  type: 'color',
}

const bgTypeImage: StyleProperty = {
  property: PROPERTY_BG_IMAGE,
  name: 'Image',
  type: 'file',
  functionName: 'url',
}

// Background repeat options
const repeatOptions = [
  { id: 'repeat', label: 'Repeat' },
  { id: 'repeat-x', label: 'Repeat-x' },
  { id: 'repeat-y', label: 'Repeat-y' },
  { id: 'no-repeat', label: 'No-repeat' },
  { id: 'space', label: 'Space' },
  { id: 'round', label: 'Round' },
]

// Background position options
const positionOptions = [
  { id: 'left top', label: 'Left Top' },
  { id: 'left center', label: 'Left Center' },
  { id: 'left bottom', label: 'Left Bottom' },
  { id: 'right top', label: 'Right Top' },
  { id: 'right center', label: 'Right Center' },
  { id: 'right bottom', label: 'Right Bottom' },
  { id: 'center top', label: 'Center Top' },
  { id: 'center center', label: 'Center Center' },
  { id: 'center bottom', label: 'Center Bottom' },
]

// Background attachment options
const attachmentOptions = [
  { id: 'scroll', label: 'Scroll' },
  { id: 'fixed', label: 'Fixed' },
  { id: 'local', label: 'Local' },
]

// Background size options
const sizeOptions = [
  { id: 'auto', label: 'Auto' },
  { id: 'cover', label: 'Cover' },
  { id: 'contain', label: 'Contain' },
]

const plugin: Plugin<StyleBgOptions> = (editor, options = {}) => {
  options = {
    styleGradientOpts: {},
    propExtender: (prop) => prop,
    ...options,
  }

  const sm = editor.StyleManager
  
  // First, ensure the background-image property works correctly with the asset manager
  // Register background-image property type
  sm.addType('bg-image', {
    // Create UI
    createInput({ model }: { model: { getValue: () => string; setValue: (value: string) => void } }) {
      const pfx = 'gjs-sm-'
      const inputHtml = `
        <div class="${pfx}field ${pfx}field-bg-image">
          <div class="${pfx}preview-wrapper">
            <div class="${pfx}preview" style="background-size: cover; background-position: center center; height: 60px; border-radius: 4px; margin-bottom: 8px;"></div>
          </div>
          <div class="${pfx}upload-wrapper">
            <button class="${pfx}btn-upload">Change Image</button>
            <button class="${pfx}btn-clear">Clear</button>
          </div>
        </div>
      `
      const el = document.createElement('div')
      el.innerHTML = inputHtml
      el.className = `${pfx}bg-image-prop`
      
      // Get elements
      const preview = el.querySelector(`.${pfx}preview`) as HTMLElement
      const btnUpload = el.querySelector(`.${pfx}btn-upload`) as HTMLElement
      const btnClear = el.querySelector(`.${pfx}btn-clear`) as HTMLElement
      
      // Set up event listeners
      btnUpload.addEventListener('click', () => {
        editor.AssetManager.open({
          types: ['image'],
          select: (asset: EditorAsset) => {
            const url = asset.get('src')
            model.setValue(`url("${url}")`)
            preview.style.backgroundImage = `url("${url}")`
            editor.AssetManager.close()
          }
        })
      })
      
      btnClear.addEventListener('click', () => {
        model.setValue('')
        preview.style.backgroundImage = 'none'
      })
      
      // Initial setup
      const value = model.getValue()
      if (value) {
        // Extract URL from background-image value (url('...'))
        const urlMatch = value.match(/url\(['"]?(.*?)['"]?\)/)
        if (urlMatch && urlMatch[1]) {
          preview.style.backgroundImage = `url("${urlMatch[1]}")`
        }
      }
      
      return el
    },
    
    // Update UI when value changes
    onUpdate({ elInput, model }: { elInput: HTMLElement, model: { getValue: () => string } }) {
      const pfx = 'gjs-sm-'
      const preview = elInput.querySelector(`.${pfx}preview`) as HTMLElement
      
      if (preview) {
        const value = model.getValue()
        const urlMatch = value.match(/url\(['"]?(.*?)['"]?\)/)
        if (urlMatch && urlMatch[1]) {
          preview.style.backgroundImage = `url("${urlMatch[1]}")`
        } else {
          preview.style.backgroundImage = 'none'
        }
      }
    }
  })
  
  // Remove the existing background sector if it exists
  const existingBgSector = sm.getSector('background')
  if (existingBgSector) {
    sm.removeSector('background')
  }

  // Remove decorations sector if it exists (to replace it)
  const existingDecorSector = sm.getSector('decorations')
  if (existingDecorSector) {
    sm.removeSector('decorations')
  }

  // Get all existing sectors to determine the right position
  const sectors = sm.getSectors()
  const sectorsCount = sectors.length
  
  // Create the Decorations sector and place it as the last sector
  sm.addSector('decorations', {
    name: 'Decorations',
    open: false,
    properties: [],
  }, { at: sectorsCount }) // Place at the end
  
  // Define the background properties
  // Add them to the decorations sector
  sm.addProperty('decorations', {
    property: PROPERTY_BG_COLOR,
    name: 'Background',
    type: 'color',
  })
  
  sm.addProperty('decorations', {
    property: PROPERTY_BG_IMAGE,
    name: 'Background Image',
    type: 'bg-image', // Use our custom bg-image type
  })
  
  sm.addProperty('decorations', {
    property: PROPERTY_BG_REPEAT,
    name: 'Repeat',
    type: 'select',
    default: 'repeat',
    options: getOptions(repeatOptions),
  })
  
  sm.addProperty('decorations', {
    property: PROPERTY_BG_POSITION,
    name: 'Position',
    type: 'select',
    default: 'left top',
    options: getOptions(positionOptions),
  })
  
  sm.addProperty('decorations', {
    property: PROPERTY_BG_ATTACHMENT,
    name: 'Attachment',
    type: 'select',
    default: 'scroll',
    options: getOptions(attachmentOptions),
  })
  
  sm.addProperty('decorations', {
    property: PROPERTY_BG_SIZE,
    name: 'Size',
    type: 'select',
    default: 'auto',
    options: getOptions(sizeOptions),
  })

  // Add border collapse
  sm.addProperty('decorations', {
    property: PROPERTY_BORDER_COLLAPSE,
    name: 'Border collapse',
    type: 'radio',
    default: 'separate',
    options: [
      { id: 'separate', label: 'No' },
      { id: 'collapse', label: 'Yes' }
    ]
  })

  // Add border radius
  sm.addProperty('decorations', {
    property: PROPERTY_BORDER_RADIUS,
    name: 'Border Radius',
    type: 'composite',
    properties: [
      {
        name: 'Top Left',
        property: PROPERTY_BORDER_TOP_LEFT_RADIUS,
        type: 'number',
        units: ['px', '%', 'em', 'rem'],
        default: '0'
      },
      {
        name: 'Top Right',
        property: PROPERTY_BORDER_TOP_RIGHT_RADIUS,
        type: 'number',
        units: ['px', '%', 'em', 'rem'],
        default: '0'
      },
      {
        name: 'Bottom Left',
        property: PROPERTY_BORDER_BOTTOM_LEFT_RADIUS,
        type: 'number',
        units: ['px', '%', 'em', 'rem'],
        default: '0'
      },
      {
        name: 'Bottom Right',
        property: PROPERTY_BORDER_BOTTOM_RIGHT_RADIUS,
        type: 'number',
        units: ['px', '%', 'em', 'rem'],
        default: '0'
      }
    ]
  })

  // Add border
  sm.addProperty('decorations', {
    property: PROPERTY_BORDER,
    name: 'Border',
    type: 'composite',
    properties: [
      {
        name: 'Width',
        property: PROPERTY_BORDER_WIDTH,
        type: 'number',
        units: ['px', 'em', 'rem'],
        default: '0'
      },
      {
        name: 'Style',
        property: PROPERTY_BORDER_STYLE,
        type: 'select',
        options: getOptions(borderStyleOptions),
        default: 'solid'
      },
      {
        name: 'Color',
        property: PROPERTY_BORDER_COLOR,
        type: 'color',
        default: 'black'
      }
    ]
  })

  // Listen for component:selected to update background properties
  editor.on('component:selected', (component: Component) => {
    if (!component) return
    
    const styles = component.getStyle() as ComponentStyle
    const backgroundImage = styles[PROPERTY_BG_IMAGE]
    
    // If a background image is set on the component, update the preview
    if (backgroundImage) {
      // Wait for style manager to render
      setTimeout(() => {
        // Get the property's element using DOM instead of accessing 'view'
        const propWrapper = document.querySelector(`[data-property="${PROPERTY_BG_IMAGE}"]`)
        if (propWrapper) {
          const pfx = 'gjs-sm-'
          const preview = propWrapper.querySelector(`.${pfx}preview`) as HTMLElement
          if (preview) {
            preview.style.backgroundImage = backgroundImage
          }
        }
      }, 100)
    }
  })

  // Add custom command to clear background image
  editor.Commands.add('clear-background-image', {
    run: (editor) => {
      const selectedComponent = editor.getSelected()
      if (selectedComponent) {
        selectedComponent.removeStyle(PROPERTY_BG_IMAGE)
      }
    }
  })
}

export default plugin