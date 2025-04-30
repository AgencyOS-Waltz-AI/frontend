import type { Editor } from 'grapesjs'
import { HeadingPluginOptions } from '.'

export default function loadComponents(
  editor: Editor, 
  opts: Required<HeadingPluginOptions>
) {
  const domc = editor.DomComponents

  domc.addType('heading', {
    isComponent: (el) => {
      if (!el || !el.tagName) return false
      return ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(el.tagName.toLowerCase())
    },
    extend: 'text',
    model: {
      defaults: {
        'custom-name': 'Heading',
        tagName: opts.defaultTagName,
        attributes: {
          'data-gjs-type': 'heading'
        },
        content: opts.placeholder,
        traits: [
          {
            type: 'select',
            options: [
              { value: 'h1', name: opts.labelN1 },
              { value: 'h2', name: opts.labelN2 },
              { value: 'h3', name: opts.labelN3 },
              { value: 'h4', name: opts.labelN4 },
              { value: 'h5', name: opts.labelN5 },
              { value: 'h6', name: opts.labelN6 },
            ],
            label: opts.labelTrait,
            name: 'tagName',
            changeProp: true,
          },
        ],
        style: {
          margin: '10px 0',
          padding: '0',
          'font-weight': '700',
          color: '#333333'
        }
      },
      init() {
        this.on('change:tagName', this.updateHeaderSize)
        this.updateHeaderSize()
      },
      updateHeaderSize() {
        const tagName = this.get('tagName')
        const sizeMappings = {
          'h1': { 'font-size': '2.5rem', 'margin': '20px 0 10px' },
          'h2': { 'font-size': '2rem', 'margin': '18px 0 8px' },
          'h3': { 'font-size': '1.75rem', 'margin': '16px 0 8px' },
          'h4': { 'font-size': '1.5rem', 'margin': '14px 0 8px' },
          'h5': { 'font-size': '1.25rem', 'margin': '12px 0 8px' },
          'h6': { 'font-size': '1rem', 'margin': '10px 0 8px' }
        }
        
        // Apply style based on heading size
        const sizeStyle = sizeMappings[tagName as keyof typeof sizeMappings] || sizeMappings.h1
        const currentStyle = this.getStyle()
        
        this.setStyle({
          ...currentStyle,
          ...sizeStyle
        })
      }
    }
  })
}