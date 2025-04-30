import type { Editor, BlockProperties } from 'grapesjs'
import { HeadingPluginOptions } from '.'

export const HEADER_BLOCK_ID = 'heading'

export interface HeadingBlockOptions {
  category?: string
  select?: boolean
  labelBlock?: string
  placeholder?: string
}

export default function loadBlocks(
  editor: Editor,
  opts: Required<HeadingPluginOptions>
) {
  const bm = editor.BlockManager
  const { category = 'Basic' } = opts

  // Define the heading block
  const block: BlockProperties = {
    id: HEADER_BLOCK_ID,
    label: opts.labelBlock,
    media: `
        <svg viewBox="0 0 24 24">
            <path fill="currentColor" d="M4,4 H8 V20 H4 Z M16,4 H20 V20 H16 Z M4,10 H20 V14 H4 Z" />
        </svg>
    `,
    content: {
      type: 'heading',
      content: opts.placeholder,
      attributes: {
        'data-gjs-type': 'heading',
        'data-is-section': 'true',
        'data-section-name': 'Heading',
        'data-section-type': 'heading',
        'data-block-id': 'heading'
      },
      activeOnRender: true
    },
    category,
    select: true
  }

  // Add the block to the block manager
  bm.add(HEADER_BLOCK_ID, block)

  // Add event listener to ensure heading components are properly styled when rendered
  editor.on('component:selected', component => {
    if (component.get('type') === 'heading') {
      // Make sure heading has proper styling
      const tagName = component.get('tagName')
      const sizeMappings = {
        'h1': { 'font-size': '2.5rem', 'margin': '20px 0 10px' },
        'h2': { 'font-size': '2rem', 'margin': '18px 0 8px' },
        'h3': { 'font-size': '1.75rem', 'margin': '16px 0 8px' },
        'h4': { 'font-size': '1.5rem', 'margin': '14px 0 8px' },
        'h5': { 'font-size': '1.25rem', 'margin': '12px 0 8px' },
        'h6': { 'font-size': '1rem', 'margin': '10px 0 8px' }
      }
      
      // Get the appropriate style for the current heading size
      const headingType = tagName as keyof typeof sizeMappings
      const sizeStyle = sizeMappings[headingType] || sizeMappings.h1
      
      // Apply basic heading styles plus size-specific styles
      const currentStyle = component.getStyle()
      component.setStyle({
        ...currentStyle,
        'font-weight': '700',
        color: '#333333',
        ...sizeStyle
      })
    }
  })
}