import type { Editor, Component } from 'grapesjs'
import { ButtonsPluginOptions } from '.'

export default function loadBlocks(
  editor: Editor,
  opts: Required<ButtonsPluginOptions>
) {
  const bm = editor.BlockManager
  const domc = editor.DomComponents
  const { category, stylePrefix } = opts

  // Make all plugin classes private
  const privateCls = [
    `.${stylePrefix}link-button`,
    `.${stylePrefix}image-button`,
    `.${stylePrefix}modal-button`,
    `.${stylePrefix}button-icon`,
    `.${stylePrefix}block`,
    '.template-image',
    '.modal-wrapper',
    '.modal-content',
    '.modal-content__header',
    '.modal-content__title',
    '.modal-content__close-button',
    '.modal-open-button',
    '.modal-container',
    '.accordion-container',
    '.accordion-header',
    '.accordion-title',
    '.accordion-toggle-button',
    '.accordion-content',
    '.accordion-content-inner',
    '.accordion-minus-img',
    '.accordion-plus-img',
    '.accordion-open-icon',
    '.accordion-close-icon',
    '.object-contain'
  ]

  // Set all plugin selectors as private
  editor.on('selector:add', selector => {
    const fullName = selector.getFullName()
    if (
      privateCls.some((cls: string) => fullName.includes(cls.replace('.', '')))
    ) {
      selector.set('private', 1)
    }
  })

  // Prevent selectors from being shown in the Style Manager
  editor.on('component:selected', (component: Component) => {
    if (!component) return

    const classes = component.getClasses()
    const isPluginComponent = classes.some((cls: string) =>
      privateCls.some((privateCls: string) =>
        cls.includes(privateCls.replace('.', ''))
      )
    )

    if (isPluginComponent) {
      component.set({
        'style-signature': `${stylePrefix}button`, // Unique signature for our plugin styles
        private: true,
        'private-style': true
      })
    }
  })

  // Register Link Button Component
  domc.addType('link-button', {
    isComponent: el =>
      el.tagName === 'A' && el.classList?.contains(`${stylePrefix}link-button`),
    extend: 'link',
    model: {
      defaults: {
        tagName: 'a',
        attributes: {
          class: `${stylePrefix}link-button`,
          'data-gjs-type': 'link-button',
          href: '#',
          role: 'button'
        },
        private: true,
        'private-style': false,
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

  // Register Image Button Component
  domc.addType('image-button', {
    isComponent: el =>
      el.tagName === 'BUTTON' &&
      el.classList?.contains(`${stylePrefix}image-button`),
    extend: 'button',
    model: {
      defaults: {
        tagName: 'button',
        attributes: {
          class: `${stylePrefix}image-button`,
          'data-gjs-type': 'image-button',
          'data-gjs-custom-type': 'button', // Custom type for identification
          'data-gjs-selectable': 'true',
          type: 'button'
        },
        private: true,
        'private-style': false,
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
              class: `${stylePrefix}button-icon template-image`,
              src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//homeIcon.svg',
              alt: 'Button icon',
              'data-gjs-type': 'image',
              'data-gjs-selectable': 'false', // Prevent direct selection
              'data-gjs-hoverable': 'false', // Prevent hover effects
              'data-gjs-custom-type': 'button-image' // Custom type for identification
            },
            draggable: false,
            removable: false,
            selectable: false,
            hoverable: false,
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
            src: url || 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//homeIcon.svg',
            alt: alt || 'Button icon'
          })
        }
      }
    }
  })

  // Register Modal Button Component with editable content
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
        'private-style': false,
        style: {
          display: 'inline-block',
          position: 'relative',
          padding: '8px',
          border: '1px dashed transparent',
          'border-radius': '5px',
          'min-height': '60px'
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
            'private-style': false,
            draggable: false,
            droppable: false,
            removable: false,
            copyable: true,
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
            private: true,
            'private-style': false,
            draggable: false,
            droppable: true,
            removable: false,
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
                        draggable: false,
                        droppable: false,
                        removable: false,
                        style: {
                          color: '#aaa',
                          'font-size': '24px',
                          'font-weight': 'bold',
                          border: 'none',
                          'background-color': 'transparent',
                          cursor: 'pointer',
                          padding: '0',
                          'line-height': '1'
                        }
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
            // No text forcing here - respect user's text choices
            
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
      }
    }
  });

  // Register Accordion Button Component
  domc.addType('accordion-button', {
    isComponent: el => {
      return el.classList && el.classList.contains('accordion-container')
    },
    model: {
      defaults: {
        tagName: 'div',
        attributes: {
          class: 'accordion-container'
        },
        private: true,
        'private-style': false,
        traits: [
          {
            type: 'text',
            name: 'title',
            label: 'Title',
            changeProp: true
          },
          {
            type: 'text',
            name: 'open-icon-url',
            label: 'Custom Plus Icon URL',
            placeholder: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowDown.svg'
          },
          {
            type: 'text',
            name: 'close-icon-url',
            label: 'Custom Minus Icon URL',
            placeholder: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowUp.svg'
          },
          {
            type: 'color',
            name: 'button-color',
            label: 'Button Color',
            changeProp: true
          }
        ],
        style: {
          margin: '10px 0',
          width: '100%',
          padding: '8px',
          position: 'relative',
          border: '1px dashed transparent',
          'border-radius': '5px',
          'min-height': '60px'
        },
        components: [
          {
            tagName: 'button',
            attributes: {
              class: 'accordion-header',
              type: 'button'
            },
            style: {
              display: 'flex',
              'align-items': 'center',
              'justify-content': 'space-between',
              padding: '10px 15px',
              cursor: 'pointer',
              'background-color': '#ffffff',
              'border-radius': '5px',
              margin: '4px',
              width: '100%'
            },
            components: [
              {
                tagName: 'span',
                type: 'text',
                content: 'Accordion Title',
                attributes: {
                  class: 'accordion-title'
                },
                editable: true,
                style: {
                  'font-weight': 'bold'
                }
              },
              {
                tagName: 'div',
                attributes: {
                  class: 'accordion-toggle-button',
                  type: 'button',
                  'aria-label': 'Toggle accordion content'
                },
                style: {
                  width: '44px',
                  height: '44px',
                  'min-width': '44px',
                  'min-height': '44px',
                  display: 'flex',
                  'align-items': 'center',
                  'justify-content': 'center',
                  'background-color': '#FFFFFF',
                  'border-radius': '50%',
                  cursor: 'pointer'
                },
                components: [
                  {
                    tagName: 'div',
                    attributes: {
                      class: 'accordion-open-icon',
                    },
                    private: true,
                    'private-style': false,
                    style: {
                      display: 'flex',
                      width: '100%',
                      height: '100%',
                      'align-items': 'center',
                      'justify-content': 'center'
                    },
                    components: [
                      {
                        tagName: 'img',
                        type: 'image',
                        attributes: {
                          src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowDown.svg',
                          alt: 'Open',
                          class: 'accordion-plus-img',
                          'data-gjs-type': 'image',
                          'data-gjs-selectable': 'true'
                        },
                        editable: true,
                        selectable: true,
                        hoverable: true,
                        draggable: false,
                        private: true,
                        'private-style': false,
                        style: {
                          width: '40px',
                          height: '40px',
                          'object-fit': 'cover',
                          'box-sizing': 'border-box',
                          'max-width': '100%',
                          'max-height': '100%',
                          display: 'block'
                        }
                      }
                    ]
                  },
                  {
                    tagName: 'div',
                    attributes: {
                      class: 'accordion-close-icon',
                    },
                    private: true,
                    'private-style': false,
                    style: {
                      display: 'none',
                      width: '100%',
                      height: '100%',
                      'align-items': 'center',
                      'justify-content': 'center'
                    },
                    components: [
                      {
                        tagName: 'img',
                        type: 'image',
                        attributes: {
                          src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowUp.svg',
                          alt: 'Close',
                          class: 'accordion-minus-img',
                          'data-gjs-type': 'image',
                          'data-gjs-selectable': 'true'
                        },
                        editable: true,
                        selectable: true,
                        hoverable: true,
                        draggable: false,
                        private: true,
                        'private-style': false,
                        style: {
                          width: '40px',
                          height: '40px',
                          'object-fit': 'cover',
                          'box-sizing': 'border-box',
                          'max-width': '100%',
                          'max-height': '100%',
                          display: 'block'
                        }
                      }
                    ]
                  }
                ],
                private: true,
                'private-style': true
              }
            ]
          },
          {
            tagName: 'div',
            attributes: {
              class: 'accordion-content'
            },
            style: {
              padding: '0 15px',
              'max-height': '0',
              overflow: 'hidden',
              transition: 'max-height 0.3s ease-out',
              margin: '4px'
            },
            components: [
              {
                tagName: 'div',
                attributes: {
                  class: 'accordion-content-inner'
                },
                style: {
                  padding: '15px 0'
                },
                components: [
                  {
                    type: 'text',
                    content: 'This is the accordion content that will be shown or hidden when the accordion button is clicked.',
                    editable: true
                  }
                ],
                droppable: true
              }
            ]
          }
        ],
        script: function() {
          const header = this.querySelector('.accordion-header');
          const content = this.querySelector('.accordion-content');
          const toggleButton = this.querySelector('.accordion-toggle-button');
          const contentInner = this.querySelector('.accordion-content-inner');
          const openIcon = this.querySelector('.accordion-open-icon');
          const closeIcon = this.querySelector('.accordion-close-icon');
          
          if (header && content && toggleButton && contentInner && openIcon && closeIcon) {
            header.addEventListener('click', function() {
              const isOpen = content.style.maxHeight !== '0px' && content.style.maxHeight !== '';
              
              if (isOpen) {
                content.style.maxHeight = '0px';
                openIcon.style.display = 'flex';
                closeIcon.style.display = 'none';
              } else {
                content.style.maxHeight = contentInner.scrollHeight + 30 + 'px';
                openIcon.style.display = 'none';
                closeIcon.style.display = 'flex';
              }
            });

            // Add mutation observer to adjust height when content changes
            const heightObserver = new MutationObserver(function() {
              if (content.style.maxHeight !== '0px' && content.style.maxHeight !== '') {
                content.style.maxHeight = contentInner.scrollHeight + 30 + 'px';
              }
            });
            
            heightObserver.observe(contentInner, { 
              childList: true, 
              subtree: true, 
              characterData: true,
              attributes: true 
            });

            // Handle custom icons from traits
            function updateIcons() {
              const openIconUrl = header.parentElement.getAttribute('open-icon-url');
              const closeIconUrl = header.parentElement.getAttribute('close-icon-url');
              
              const openImg = openIcon.querySelector('img');
              const closeImg = closeIcon.querySelector('img');
              
              if (openIconUrl && openImg) {
                openImg.src = openIconUrl;
              } else if (openImg) {
                openImg.src = 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowDown.svg';
              }
              
              if (closeIconUrl && closeImg) {
                closeImg.src = closeIconUrl;
              } else if (closeImg) {
                closeImg.src = 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowUp.svg';
              }
            }
            
            // Check for custom icons on load
            updateIcons();
            
            // Watch for attribute changes
            const attributeObserver = new MutationObserver(function(mutations) {
              mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && 
                   (mutation.attributeName === 'open-icon-url' || 
                    mutation.attributeName === 'close-icon-url')) {
                  updateIcons();
                }
              });
            });
            
            attributeObserver.observe(header.parentElement, { attributes: true });
          }
        }
      },
      init() {
        this.on('change:title', this.onTitleChange);
        this.on('change:attributes:open-icon-url', this.updateOpenIcon);
        this.on('change:attributes:close-icon-url', this.updateCloseIcon);
        this.on('change:button-color', this.updateButtonColor);
      },
      onTitleChange() {
        const title = this.get('title')
        const header = this.components().first()
        const titleComp = header.components().first()
        if (titleComp) {
          titleComp.set('content', title)
        }
      },
      updateOpenIcon() {
        const attributes = this.get('attributes');
        if (!attributes) return;
        
        const url = attributes['open-icon-url'];
        if (url) {
          this.set('attributes', {
            ...attributes,
            'open-icon-url': url
          });
        }
      },
      updateCloseIcon() {
        const attributes = this.get('attributes');
        if (!attributes) return;
        
        const url = attributes['close-icon-url'];
        if (url) {
          this.set('attributes', {
            ...attributes,
            'close-icon-url': url
          });
        }
      },
      updateButtonColor() {
        const color = this.get('button-color');
        if (color) {
          const header = this.components().first();
          const toggleButton = header.components().models[1];
          if (toggleButton) {
            const style = toggleButton.getStyle();
            toggleButton.setStyle({
              ...style,
              'background-color': color
            });
          }
        }
      }
    }
  });

  // Common block properties
  const commonBlockProps = {
    category,
    select: true,
    attributes: {
      class: stylePrefix + 'block',
      'data-gjs-custom-type': 'button-block'
    }
  }

  // Link Button Block
  bm.add('link-button', {
    ...commonBlockProps,
    label: opts.labelLinkButton || 'Link Button',
    content: `<a class="${stylePrefix}link-button" data-gjs-type="link-button" data-is-section="true" data-section-name="Link Button Section" data-section-description="A clickable link styled as a button" data-section-type="button" data-block-id="link-button" data-gjs-custom-type="button">
      <span data-gjs-type="text">Click Me</span>
    </a>`,
    media: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <!-- Button Outline -->
      <rect x="2" y="6" width="20" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <!-- Arrow Inside Button (Link Indicator) -->
      <path d="M6 12 H18 M16 10 L18 12 L16 14" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>`
  })

  // Image Button Block
  bm.add('image-button', {
    ...commonBlockProps,
    label: opts.labelImageButton || 'Image Button',
    content: `<button class="${stylePrefix}image-button" data-gjs-type="image-button" data-is-section="true" data-section-name="Image Button Section" data-section-description="A button with an icon and text" data-section-type="button" data-block-id="image-button" data-gjs-custom-type="button">
      <img src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//homeIcon.svg" class="${stylePrefix}button-icon template-image" data-gjs-type="image" alt="Button icon" data-gjs-custom-type="button-image">
      <span data-gjs-type="text">Click me</span>
    </button>`,
    media: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <!-- Button Outline -->
      <rect x="2" y="6" width="20" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <!-- Image Placeholder Inside Button -->
      <rect x="6" y="9" width="12" height="6" fill="none" stroke="currentColor" stroke-width="1"/>
      <!-- Diagonal lines to indicate an image -->
      <line x1="6" y1="9" x2="18" y2="15" stroke="currentColor" stroke-width="1"/>
      <line x1="6" y1="15" x2="18" y2="9" stroke="currentColor" stroke-width="1"/>
    </svg>`
  })

  // Modal Button Block
  bm.add('modal-button', {
    ...commonBlockProps,
    label: opts.labelModalButton || 'Modal Button',
    content: {
      type: 'modal-button',
      attributes: {
        class: 'modal-container',
        'data-gjs-type': 'modal-button',
        'data-is-section': 'true',
        'data-section-name': 'Modal Section',
        'data-section-description': 'A button that opens a customizable modal',
        'data-section-type': 'modal',
        'data-block-id': 'modal-button'
      }
    },
    media: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="4" y1="8" x2="20" y2="8" stroke="currentColor" stroke-width="2"/>
      <line x1="17" y1="5" x2="19" y2="7" stroke="currentColor" stroke-width="1"/>
      <line x1="17" y1="7" x2="19" y2="5" stroke="currentColor" stroke-width="1"/>
      <line x1="6" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="1"/>
      <line x1="6" y1="12" x2="18" y2="12" stroke="currentColor" stroke-width="1"/>
      <line x1="6" y1="14" x2="18" y2="14" stroke="currentColor" stroke-width="1"/>
    </svg>`
  })

  // Add Accordion Button Block after the other button blocks
  bm.add('accordion-button', {
    ...commonBlockProps,
    label: opts.labelAccordionButton || 'Accordion Button',
    content: {
      type: 'accordion-button',
      attributes: {
        class: 'accordion-container',
        'data-gjs-type': 'accordion-button',
        'data-is-section': 'true',
        'data-section-name': 'Accordion Section',
        'data-section-description': 'A collapsible accordion section',
        'data-section-type': 'accordion',
        'data-block-id': 'accordion-button'
      }
    },
    media: `<svg viewBox="0 0 24 24">
      <path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 16H6v-4h12v4zm0-6H6V9h12v4zm0-6H6V5h12v2z"/>
    </svg>`
  })
}