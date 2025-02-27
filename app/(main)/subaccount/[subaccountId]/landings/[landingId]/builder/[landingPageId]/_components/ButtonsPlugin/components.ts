import type { Editor } from 'grapesjs'

export default function loadComponents(editor: Editor) {
  const domc = editor.DomComponents

  // Link Button Component
  domc.addType('link-button', {
    isComponent: el =>
      el.tagName === 'A' && el.classList?.contains('link-button'),
    extend: 'link',
    model: {
      defaults: {
        tagName: 'a',
        attributes: {
          class: 'link-button',
          'data-gjs-type': 'link-button'
        },
        components: {
          type: 'text',
          content: 'Click Me',
          draggable: false,
          removable: false,
          highlightable: true,
          attributes: {
            'data-gjs-type': 'text'
          }
        },
        traits: [
          {
            type: 'text',
            name: 'title',
            label: 'Title',
            changeProp: true
          },
          {
            type: 'text',
            name: 'href',
            label: 'Href'
          },
          {
            type: 'select',
            name: 'target',
            label: 'Target',
            options: [
              { id: '_self', name: 'This Window' },
              { id: '_blank', name: 'New Window' }
            ]
          }
        ],
        style: {
          display: 'inline-block',
          padding: '0.375rem 0.75rem',
          margin: '10px',
          'font-size': '1rem',
          'font-weight': '400',
          'line-height': '1.5',
          'text-align': 'center',
          'text-decoration': 'none',
          'vertical-align': 'middle',
          cursor: 'pointer',
          'user-select': 'none',
          border: '1px solid transparent',
          'border-radius': '0.375rem',
          color: '#fff',
          'background-color': '#0d6efd',
          'border-color': '#0d6efd',
          transition:
            'color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out',
          ':hover': {
            color: '#fff',
            'background-color': '#0b5ed7',
            'border-color': '#0a58ca'
          }
        }
      },
      init() {
        this.on('change:title', this.onTitleChange)
      },
      onTitleChange() {
        const title = this.get('title')
        const textComp = this.components().first()
        if (textComp) {
          textComp.set('content', title)
        }
      }
    }
  })

  // Image Button Component
  domc.addType('image-button', {
    isComponent: el =>
      el.tagName === 'BUTTON' && el.classList?.contains('image-button'),
    extend: 'button',
    model: {
      defaults: {
        tagName: 'button',
        attributes: {
          class: 'image-button',
          'data-gjs-type': 'image-button'
        },
        traits: [
          {
            type: 'text',
            name: 'title',
            label: 'Title',
            changeProp: true
          },
          {
            type: 'text',
            name: 'href',
            label: 'Href'
          },
          {
            type: 'select',
            name: 'target',
            label: 'Target',
            options: [
              { id: '_self', name: 'This Window' },
              { id: '_blank', name: 'New Window' }
            ]
          },
          {
            type: 'select',
            name: 'type',
            options: [
              { value: 'button' },
              { value: 'submit' },
              { value: 'reset' }
            ]
          },
          {
            type: 'text',
            name: 'image-url',
            label: 'Image URL'
          },
          {
            type: 'text',
            name: 'image-alt',
            label: 'Image Alt'
          }
        ],
        style: {
          display: 'inline-flex',
          'align-items': 'center',
          gap: '0.5rem',
          padding: '0.375rem 0.75rem',
          margin: '10px',
          'font-size': '1rem',
          'font-weight': '400',
          'line-height': '1.5',
          'text-align': 'center',
          'vertical-align': 'middle',
          cursor: 'pointer',
          'user-select': 'none',
          border: '1px solid transparent',
          'border-radius': '0.375rem',
          color: '#fff',
          'background-color': '#0d6efd',
          'border-color': '#0d6efd',
          transition:
            'color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out',
          ':hover': {
            color: '#fff',
            'background-color': '#0b5ed7',
            'border-color': '#0a58ca'
          }
        },
        components: [
          {
            tagName: 'img',
            attributes: {
              class: 'button-icon template-image',
              src: '/images/homeIcon.svg',
              alt: 'Button icon',
              'data-gjs-type': 'image'
            },
            draggable: false,
            removable: false,
            style: {
              width: '1.25rem',
              height: '1.25rem',
              'vertical-align': 'middle'
            }
          },
          {
            type: 'text',
            content: 'Click me',
            draggable: false,
            removable: false,
            highlightable: true,
            attributes: {
              'data-gjs-type': 'text'
            }
          }
        ]
      },
      init() {
        this.on('change:title', this.onTitleChange)
        this.on('change:attributes:image-url', this.updateImage)
        this.on('change:attributes:image-alt', this.updateImage)
      },
      onTitleChange() {
        const title = this.get('title')
        const textComp = this.components().models[1]
        if (textComp) {
          textComp.set('content', title)
        }
      },
      updateImage() {
        const attributes = this.get('attributes')
        if (!attributes) return

        const url = attributes['image-url']
        const alt = attributes['image-alt']

        const components = this.components()
        const imgComponent = components.find(
          comp => comp.get('tagName') === 'img'
        )

        if (imgComponent) {
          const currentAttrs = imgComponent.get('attributes') || {}
          imgComponent.set('attributes', {
            ...currentAttrs,
            src: url || '/images/homeIcon.svg',
            alt: alt || 'Button icon'
          })
        }
      }
    }
  })
}
