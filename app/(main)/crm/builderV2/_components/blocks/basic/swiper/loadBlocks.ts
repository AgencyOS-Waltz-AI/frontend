import type { Editor } from 'grapesjs'
import type { SwiperPluginOptions } from '.'
import type { BlockProperties } from 'grapesjs'

export default function loadBlocks(editor: Editor, opts: SwiperPluginOptions) {
  const blockManager = editor.BlockManager

  const blockProperties: BlockProperties = {
    label: opts.label || 'Slider',
    media: `
      <div class="gjs-block__media">
        <svg viewBox="0 0 24 24">
          <path fill="currentColor" d="M20 8H4V6h16v2m-2-6H6v2h12V2m4 10v8c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-8c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2m-2 0l-8 5-8-5h16z"/>
        </svg>
      </div>
    `,
    //if not using label - can use this above:  <div class="gjs-block-label">Slider</div>
    category: opts.category,
    content: {
      type: 'swiper-container',
      attributes: {
        'data-is-section': 'true',
        'data-section-type': 'swiper',
        tagName: 'Slider Section'
      }
    }
  }

  blockManager.add('swiper', blockProperties)
}