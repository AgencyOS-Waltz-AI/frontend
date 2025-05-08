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
    `.${stylePrefix}social-button`,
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
    '.object-contain',
    `.${stylePrefix}social-icon`
  ]

  editor.on('selector:add', selector => {
    const fullName = selector.getFullName()
    if (
      privateCls.some((cls: string) => fullName.includes(cls.replace('.', '')))
    ) {
      selector.set('private', 1)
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
          'border-radius': '0.375rem',
          color: '#fff',
          'background-color': '#0d6efd',
          transition:
            'color .15s ease-in-out, background-color .15s ease-in-out, box-shadow .15s ease-in-out',
          ':hover': {
            color: '#fff',
            'background-color': '#0b5ed7'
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

  // Register Social Button Component with SVG support and icon-only mode
  domc.addType('social-button', {
    isComponent: el =>
      el.tagName === 'A' && el.classList?.contains(`${stylePrefix}social-button`),
    extend: 'link',
    model: {
      defaults: {
        tagName: 'a',
        attributes: {
          class: `${stylePrefix}social-button`,
          'data-gjs-type': 'social-button',
          href: '#',
          role: 'button'
        },
        'private-style': false,
        components: [
          {
            tagName: 'img',
            type: 'image', // Explicitly set as image type
            attributes: {
              class: `${stylePrefix}social-icon`,
              src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//socialmediaicon-facebook.svg',
              alt: 'Social icon'
            },
            selectable: true, // Allow selection for clicking
            hoverable: true, // Allow hover effects
            draggable: false,
            removable: false,
            style: {
              width: '1.25rem',
              height: '1.25rem',
              'vertical-align': 'middle'
              // 'margin-right' removed to ensure margins default to 0 and spacing is handled by parent's gap
            }
          },
          {
            type: 'text',
            content: 'Follow Us',
            draggable: false,
            removable: false,
            highlightable: true,
            attributes: {
              'data-gjs-type': 'text'
            },
            style: {
              display: 'none' // Hidden by default for icon-only mode
            }
          }
        ],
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
            type: 'text',
            name: 'svg-url',
            label: 'SVG URL',
            changeProp: true
          },
          {
            type: 'checkbox',
            name: 'show-text',
            label: 'Show Text',
            changeProp: true
          }
        ],
        style: {
          display: 'inline-flex',
          'align-items': 'center',
          gap: '0.5rem',
          padding: '0.375rem 0.75rem',
          margin: '10px',
          // padding: '0', // Adjusted for icon-only use in footer
          // margin: '0', // Adjusted for footer spacing
          'font-size': '1rem',
          'font-weight': '400',
          'line-height': '1.5',
          'text-align': 'center',
          'text-decoration': 'none',
          'vertical-align': 'middle',
          cursor: 'pointer',
          'user-select': 'none',
          'border-radius': '0.375rem',
          color: '#fff',
          'background-color': '#0d6efd',
          transition:
            'color .15s ease-in-out, background-color .15s ease-in-out, box-shadow .15s ease-in-out',
          ':hover': {
            color: '#fff',
            'background-color': '#0b5ed7'
          }
        }
      },
      init() {
        this.on('change:title', this.onTitleChange)
        this.on('change:svg-url', this.updateSvg)
        this.on('change:show-text', this.toggleTextVisibility)
        
        // Get SVG URL from the data-svg-url attribute if present
        const attrs = this.get('attributes') || {}
        if (attrs['data-svg-url']) {
          this.set('svg-url', attrs['data-svg-url'])
        }
        
        // Set image src from data-svg-url attribute if available
        const imgComp = this.components().models[0]
        if (imgComp && imgComp.get('type') === 'image') {
          const imgAttrs = imgComp.get('attributes') || {}
          const svgUrl = attrs['data-svg-url'] || imgAttrs.src || 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//socialmediaicon-facebook.svg'
          
          imgComp.set('attributes', {
            ...imgAttrs,
            src: svgUrl,
            alt: imgAttrs.alt || 'Social icon'
          })
        }
      },
      onTitleChange() {
        const title = this.get('title')
        const textComp = this.components().models[1]
        if (textComp) {
          textComp.set('content', title)
        }
      },
      updateSvg() {
        const svgUrl = this.get('svg-url')
        const imgComp = this.components().models[0]
        if (imgComp && svgUrl) {
          imgComp.set('attributes', {
            ...imgComp.get('attributes'),
            src: svgUrl
          })
        }
      },
      toggleTextVisibility() {
        const showText = this.get('show-text')
        const textComp = this.components().models[1]
        if (textComp) {
          textComp.setStyle({ display: showText ? 'inline' : 'none' })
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
        'private-style': false,
        style: {
          display: 'inline-block',
          position: 'relative',
          padding: '8px',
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
              'border-radius': '0.375rem',
              color: '#fff',
              'background-color': '#dc3545',
              transition:
                'color .15s ease-in-out, background-color .15s ease-in-out, box-shadow .15s ease-in-out'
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
            if (closeButton.textContent !== '×') {
              closeButton.textContent = '×';
            }
            
            button.addEventListener('click', function() {
              modalWrapper.style.display = 'block';
            });
            
            closeButton.addEventListener('click', function() {
              modalWrapper.style.display = 'none';
            });
            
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
            changeProp: true,
            placeholder: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowDown.svg'
          },
          {
            type: 'text',
            name: 'close-icon-url',
            label: 'Custom Minus Icon URL',
            changeProp: true,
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
          }
        }
      },
      init() {
        this.on('change:title', this.onTitleChange);
        this.on('change:open-icon-url', this.updateOpenIcon);
        this.on('change:close-icon-url', this.updateCloseIcon);
        this.on('change:button-color', this.updateButtonColor);
        
        this.updateOpenIcon();
        this.updateCloseIcon();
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
        const openIconUrl = this.get('open-icon-url');
        const openIconImg = this.find('.accordion-open-icon img')[0];
        if (openIconImg) {
          openIconImg.set('attributes', {
            ...openIconImg.get('attributes'),
            src: openIconUrl || 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowDown.svg'
          });
        }
      },
      updateCloseIcon() {
        const closeIconUrl = this.get('close-icon-url');
        const closeIconImg = this.find('.accordion-close-icon img')[0];
        if (closeIconImg) {
          closeIconImg.set('attributes', {
            ...closeIconImg.get('attributes'),
            src: closeIconUrl || 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowUp.svg'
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

  const commonBlockProps = {
    category,
    select: true,
    attributes: {
      class: stylePrefix + 'block',
      'data-gjs-custom-type': 'button-block'
    }
  }

  bm.add('link-button', {
    ...commonBlockProps,
    label: opts.labelLinkButton || 'Link Button',
    content: `<a class="${stylePrefix}link-button" data-gjs-type="link-button" data-is-section="true" data-section-name="Link Button Section" data-section-description="A clickable link styled as a button" data-section-type="button" data-block-id="link-button" data-gjs-custom-type="button">
      <span data-gjs-type="text">Click Me</span>
    </a>`,
    media: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="6" width="20" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M6 12 H18 M16 10 L18 12 L16 14" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>`
  })

  bm.add('social-button', {
    ...commonBlockProps,
    label: opts.labelSocialButton || 'Social Button',
    content: {
      type: 'social-button',
      attributes: {
        class: `${stylePrefix}social-button`,
        'data-gjs-type': 'social-button',
        'data-svg-url': 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//socialmediaicon-facebook.svg',
        'data-is-section': 'true',
        'data-section-name': 'Social Button Section',
        'data-section-description': 'A social media link styled as a button',
        'data-section-type': 'social'
      }
    },
    media: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="6" width="20" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="6" cy="12" r="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="18" cy="9" r="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="18" cy="15" r="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M7.5 11.5L16.5 9M7.5 12.5L16.5 15" stroke="currentColor" stroke-width="1.5" fill="none"/>
    </svg>`
  })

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

  // Commented-out Image Button Component from reference code for future consideration
  /*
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
          'data-gjs-custom-type': 'button',
          'data-gjs-selectable': 'true',
          type: 'button'
        },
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
          'border-radius': '0.375rem',
          color: '#fff',
          'background-color': '#0d6efd',
          transition:
            'color .15s ease-in-out, background-color .15s ease-in-out, box-shadow .15s ease-in-out',
          ':hover': {
            color: '#fff',
            'background-color': '#0b5ed7'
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
              'data-gjs-selectable': 'false',
              'data-gjs-hoverable': 'false',
              'data-gjs-custom-type': 'button-image'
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
  */
}