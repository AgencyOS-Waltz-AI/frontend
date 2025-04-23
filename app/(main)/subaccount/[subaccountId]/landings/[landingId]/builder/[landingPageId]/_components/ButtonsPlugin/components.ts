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

  // Modal Button Component with editable content
  domc.addType('modal-button', {
    isComponent: el => {
      return el.classList && el.classList.contains('modal-container')
    },
    model: {
      defaults: {
        tagName: 'div',
        attributes: {
          class: 'modal-container'
        },
        private: true,
        'private-style': true,
        style: {
          display: 'inline-block',
          position: 'relative'
        },
        components: [
          {
            tagName: 'button',
            type: 'button',
            attributes: {
              class: 'modal-open-button',
              type: 'button'
            },
            editable: true,
            private: true,
            'private-style': true,
            style: {
              display: 'inline-block',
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
              'background-color': '#dc3545', // Bootstrap danger color
              'border-color': '#dc3545',
              transition:
                'color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out'
            },
            components: {
              type: 'text',
              content: 'Open Modal',
              draggable: false,
              removable: false, 
              highlightable: true,
              editable: true,
              attributes: {
                'data-gjs-type': 'text'
              }
            }
          },
          {
            tagName: 'div',
            attributes: {
              class: 'modal-wrapper'
            },
            style: {
              display: 'none',
              position: 'fixed',
              'z-index': '1000',
              'padding-top': '100px',
              left: '0',
              top: '0',
              width: '100%',
              height: '100%',
              overflow: 'auto',
              'background-color': 'rgba(0,0,0,0.4)'
            },
            components: [
              {
                tagName: 'div',
                attributes: {
                  class: 'modal-content'
                },
                style: {
                  'background-color': '#fefefe',
                  margin: 'auto',
                  padding: '0',
                  border: '1px solid #ddd',
                  width: '80%',
                  'max-width': '800px',
                  'box-shadow': '0 4px 8px rgba(0,0,0,0.1)',
                  position: 'relative'
                },
                droppable: true,
                components: [
                  {
                    tagName: 'div',
                    attributes: {
                      class: 'modal-content__header'
                    },
                    style: {
                      display: 'flex',
                      'justify-content': 'space-between',
                      'align-items': 'center',
                      padding: '20px',
                      'border-bottom': '1px dotted #ccc'
                    },
                    components: [
                      {
                        tagName: 'h3',
                        type: 'text',
                        content: 'Modal Title',
                        attributes: {
                          class: 'modal-content__title'
                        },
                        style: {
                          width: '100%',
                          margin: '0',
                          padding: '0',
                          'font-size': '18px',
                          'font-weight': 'bold'
                        },
                        editable: true,
                        droppable: false
                      },
                      {
                        tagName: 'button',
                        type: 'button',
                        content: '×',
                        attributes: {
                          class: 'modal-content__close-button',
                          type: 'button'
                        },
                        style: {
                          color: '#aaa',
                          'font-size': '24px',
                          'font-weight': 'bold',
                          border: 'none',
                          'background-color': 'transparent',
                          cursor: 'pointer',
                          padding: '0',
                          'line-height': '1'
                        },
                        droppable: false,
                        editable: false
                      }
                    ]
                  },
                  {
                    tagName: 'div',
                    attributes: {
                      class: 'modal-content__body'
                    },
                    style: {
                      padding: '20px',
                      'border-top': '1px dotted #ccc'
                    },
                    droppable: true,
                    components: [
                      {
                        type: 'text',
                        content: 'Some text in the Modal...',
                        editable: true
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ],
        script: function() {
          const button = this.querySelector('.modal-open-button');
          const modalWrapper = this.querySelector('.modal-wrapper');
          const closeButton = this.querySelector('.modal-content__close-button');
          
          if (button && modalWrapper && closeButton) {
            // Ensure close button shows × character
            if (closeButton.textContent !== '×') {
              closeButton.textContent = '×';
            }
            
            button.addEventListener('click', function() {
              modalWrapper.style.display = 'block';
            });
            
            closeButton.addEventListener('click', function() {
              modalWrapper.style.display = 'none';
            });
            
            // Close when clicking outside of modal content
            modalWrapper.addEventListener('click', function(e: MouseEvent) {
              if (e.target === modalWrapper) {
                modalWrapper.style.display = 'none';
              }
            });
          }
        }
      },
      init() {
        this.on('change:title', this.onTitleChange)
      },
      onTitleChange() {
        const title = this.get('title')
        const button = this.components().first()
        const textComp = button.components().first()
        if (textComp) {
          textComp.set('content', title)
        }
      }
    }
  });
}
