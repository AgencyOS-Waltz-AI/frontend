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
        // Remove inline styles from defaults
      },
      init() {
        this.on('change:tagName', this.updateHeaderSize)
        this.updateHeaderSize()
        
        // Mark all classes as private when they're added
        this.on('change:classes', () => {
          const classes = this.getClasses();
          classes.forEach((className: string) => {
            const selector = editor.SelectorManager.get(className);
            if (selector && typeof selector.set === 'function') {
              selector.set('private', true);
            }
          });
        });
      },
      updateHeaderSize() {
        const tagName = this.get('tagName')
        const classMappings = {
          'h1': ['text-4xl', 'font-bold', 'mb-4'],
          'h2': ['text-3xl', 'font-bold', 'mb-3'],
          'h3': ['text-2xl', 'font-bold', 'mb-2'],
          'h4': ['text-xl', 'font-bold', 'mb-2'],
          'h5': ['text-lg', 'font-bold', 'mb-1'],
          'h6': ['text-base', 'font-bold', 'mb-1']
        }
        const headingTag = (tagName as string) || 'h1'
        const newClasses = classMappings[headingTag as keyof typeof classMappings]
        const allHeadingClasses = Object.values(classMappings).flat()

        // Remove existing heading-related classes
        this.removeClass(allHeadingClasses)
        // Add new classes for the current tagName
        this.addClass(newClasses)
        
        // Make sure all added classes are private in the StyleManager
        newClasses.forEach((className: string) => {
          const selector = editor.SelectorManager.get(className);
          if (selector && typeof selector.set === 'function') {
            selector.set('private', true);
          }
        });
      }
    }
  })
}