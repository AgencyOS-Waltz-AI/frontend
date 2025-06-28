import type { Editor, BlockProperties } from 'grapesjs';
import presetNewsletter from 'grapesjs-preset-newsletter';

export const getPresetNewsLetter = (editor: Editor) => {
  const category = 'Basic'
  const bm = editor.BlockManager

  // Store original add method with binding
  const originalAdd = bm.add.bind(bm)

  // Override add method to add blocks after flexbox blocks
  bm.add = (id: string, opts: BlockProperties) => {
    return originalAdd(id, {
      ...opts,
      category,
      attributes: {
        ...opts.attributes,
        order: 2
      }
    })
  }

  presetNewsletter(editor, {
    blocks: [
      'divider',
      'text',
      'text-sect',
      'image',
      'link',
      'link-block',
      'quote',
      'grid-items',
      'list-items'
    ],
    useCustomTheme: true,
    showBlocksOnLoad: true
  })

  // Restore original add method
  const style = document.createElement('style')
  style.innerHTML = `
    span.gjs-pn-btn[title="View code"],
    span[title="View code"].gjs-pn-btn {
      display: none !important;
    }
  `
  document.head.appendChild(style)
  bm.add = originalAdd
} 