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

  bm.add(HEADER_BLOCK_ID, block)

  // Optionally, remove or adjust this listener - no need for this
  // editor.on('component:selected', component => {
  //   if (component.get('type') === 'heading') {
  //     // Removed inline style setting
  //   }
  // })
}