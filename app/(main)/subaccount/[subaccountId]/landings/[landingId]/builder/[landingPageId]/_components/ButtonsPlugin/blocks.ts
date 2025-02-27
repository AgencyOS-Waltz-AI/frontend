import type { Editor } from 'grapesjs'
import { ButtonsPluginOptions } from '.'

export default function loadBlocks(
  editor: Editor,
  opts: Required<ButtonsPluginOptions>
) {
  const bm = editor.BlockManager

  // Link Button Block
  bm.add('link-button', {
    label: 'Link Button',
    category: opts.category,
    attributes: {
      tagName: 'Link Button'
    },
    content: `<a class="link-button" data-gjs-type="link-button">
      <span data-gjs-type="text">Click Me</span>
    </a>`,
    media: `<svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M20 20.5C20 21.3 19.3 22 18.5 22H13C12.6 22 12.3 21.9 12 21.6L8 17.4L8.7 16.6C8.9 16.4 9.2 16.3 9.5 16.3H9.7L12 18V9C12 8.4 12.4 8 13 8S14 8.4 14 9V13.5L15.2 13.6L19.1 15.8C19.6 16 20 16.6 20 17.1V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.1 2.9 14 4 14H8V12H4V4H20V12H18V14H20C21.1 14 22 13.1 22 12V4C22 2.9 21.1 2 20 2Z" />
    </svg>`
  })

  // Image Button Block
  bm.add('image-button', {
    label: 'Image Button',
    category: opts.category,
    attributes: {
      tagName: 'Image Button'
    },
    content: `<button class="image-button" data-gjs-type="image-button">
      <img src="/images/homeIcon.svg" class="button-icon template-image" data-gjs-type="image" alt="Button icon">
      <span data-gjs-type="text">Click me</span>
    </button>`,
    media: `<svg viewBox="0 0 24 24">
      <path fill="currentColor" d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z"/>
      <path fill="currentColor" d="M12 7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
    </svg>`
  })
}
