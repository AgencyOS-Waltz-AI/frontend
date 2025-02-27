import type { Editor, BlockProperties } from 'grapesjs'
import { FlexboxPluginOptions } from '.'
import {
  sectionStyle,
  cell100Style,
  cell50Style,
  cell33Style,
  cell30Style,
  cell70Style
} from './defaultStyles'

// Name the function before exporting
function initializeBlocks(
  editor: Editor,
  opts: Required<FlexboxPluginOptions>
) {
  const bm = editor.BlockManager

  const blocks: Record<string, BlockProperties> = {
    // Single column 100% width section
    sect100: {
      label: '1 Section',
      category: 'Basic',
      attributes: {
        order: 1,
        tagName: 'Column 1'
      },
      media: `<svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M2 20h20V4H2v16Zm-1 0V4a1 1 0 0 1 1-1h20a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1Z"/>
      </svg>`,
      content: `
        <div class="flex-section" data-gjs-droppable="true" 
      data-gjs-custom-name="1 Section" style="${styleToString(sectionStyle)}">
          <div class="flex-col flex-basis-100" data-gjs-draggable=".flex-section" data-gjs-custom-name="Cell 100%" style="${styleToString(cell100Style)}"></div>
        </div>
      `,
      select: true
    },
    // Two equal columns 50% width each
    sect50: {
      label: '1/2 Section',
      category: 'Basic',
      attributes: {
        order: 1,
        tagName: 'Column 1/2'
      },
      media: `<svg viewBox="0 0 23 24">
        <path fill="currentColor" d="M2 20h8V4H2v16Zm-1 0V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1ZM13 20h8V4h-8v16Zm-1 0V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1Z"/>
      </svg>`,
      content: `
        <div class="flex-section" data-gjs-droppable="true" 
      data-gjs-custom-name="1/2 Section" style="${styleToString(sectionStyle)}">
          <div class="flex-col flex-basis-50" data-gjs-draggable=".flex-section" data-gjs-custom-name="Cell 50%" style="${styleToString(cell50Style)}"></div>
          <div class="flex-col flex-basis-50" data-gjs-draggable=".flex-section" data-gjs-custom-name="Cell 50%" style="${styleToString(cell50Style)}"></div>
        </div>
      `,

      select: true
    },
    // Three equal columns 33.3333% width each
    sect30: {
      label: '1/3 Section',
      category: 'Basic',
      attributes: {
        order: 1,
        tagName: 'Column 1/3'
      },
      media: `<svg viewBox="0 0 23 24">
        <path fill="currentColor" d="M2 20h4V4H2v16Zm-1 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1ZM17 20h4V4h-4v16Zm-1 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1ZM9.5 20h4V4h-4v16Zm-1 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1Z"/>
      </svg>`,
      content: `
        <div class="flex-section" data-gjs-droppable="true" 
      data-gjs-custom-name="1/3 Section" style="${styleToString(sectionStyle)}">
          <div class="flex-col flex-basis-33" data-gjs-draggable=".flex-section" data-gjs-custom-name="Cell 33.33%" style="${styleToString(cell33Style)}"></div>
          <div class="flex-col flex-basis-33" data-gjs-draggable=".flex-section" data-gjs-custom-name="Cell 33.33%" style="${styleToString(cell33Style)}"></div>
          <div class="flex-col flex-basis-33" data-gjs-draggable=".flex-section" data-gjs-custom-name="Cell 33.33%" style="${styleToString(cell33Style)}"></div>
        </div>

      `,
      select: true
    },
    // Two unequal columns: 30% and 70%
    sect37: {
      label: '3/7 Section',
      category: 'Basic',
      attributes: {
        order: 1,
        tagName: 'Column 3/7'
      },
      media: `<svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M2 20h5V4H2v16Zm-1 0V4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1ZM10 20h12V4H10v16Zm-1 0V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1Z"></path>
      </svg>`,
      content: `
        <div class="flex-section" data-gjs-droppable="true" 
      data-gjs-custom-name="3/7 Section" style="${styleToString(sectionStyle)}">
          <div class="flex-col flex-basis-30" data-gjs-draggable=".flex-section" data-gjs-custom-name="Cell 30%" style="${styleToString(cell30Style)}"></div>
          <div class="flex-col flex-basis-70" data-gjs-draggable=".flex-section" data-gjs-custom-name="Cell 70%" style="${styleToString(cell70Style)}"></div>
        </div>
      `,
      select: true
    }
  }

  // Add blocks
  Object.entries(blocks).forEach(([id, block]) => {
    if (opts.blocks.indexOf(id) >= 0) {
      bm.add(id, {
        ...block,
        ...opts.flexboxBlock
      })
    }
  })
}

export default initializeBlocks

// Helper function to convert style object to string
function styleToString(style: Record<string, string>): string {
  return Object.entries(style)
    .map(([key, value]) => `${key}:${value}`)
    .join(';')
}
