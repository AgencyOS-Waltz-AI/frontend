import type { Editor, Component } from 'grapesjs'
import { ButtonsPluginOptions } from '.'

// Loads custom button blocks into the GrapesJS editor
export default function loadBlocks(
  editor: Editor,
  opts: Required<ButtonsPluginOptions>
) {
  const bm = editor.BlockManager // Manages draggable blocks in the editor
  const domc = editor.DomComponents // Manages DOM component types
  const { category, stylePrefix } = opts // Extracts category and prefix from plugin options

  // Defines CSS classes to be marked as private, preventing direct user manipulation in the editor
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

  // Marks plugin-specific selectors as private to restrict direct editing
  editor.on('selector:add', selector => {
    const fullName = selector.getFullName()
    if (
      privateCls.some((cls: string) => fullName.includes(cls.replace('.', '')))
    ) {
      selector.set('private', 1) // Sets the selector as private
    }
  })

  // Registers a styled link button component
  domc.addType('link-button', {
    // Identifies if an element is a link-button based on tag and class
    isComponent: el =>
      el.tagName === 'A' && el.classList?.contains(`${stylePrefix}link-button`),
    extend: 'link', // Extends the built-in link component
    model: {
      defaults: {
        tagName: 'a', // Base HTML tag
        attributes: {
          class: `${stylePrefix}link-button`, // Unique class for styling
          'data-gjs-type': 'link-button', // GrapesJS component type identifier
          href: '#', // Default link destination
          role: 'button' // Enhances accessibility
        },
        'private-style': false, // Allows custom styling in the editor
        components: {
          type: 'text', // Inner text component
          content: 'Click Me', // Default button text
          draggable: false, // Prevents dragging the text
          removable: false, // Prevents removing the text
          highlightable: true, // Allows highlighting the text
          attributes: {
            'data-gjs-type': 'text' // Marks as a text component
          }
        },
        traits: [
          // Editable properties in the editor
          // {
          //   type: 'text',
          //   name: 'title',
          //   label: 'Title',
          //   changeProp: true // Updates component on change
          // },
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
          // Default button styling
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
            'background-color': '#0b5ed7' // Hover state color
          }
        }
      },
      // Sets up event listeners for the component
      init() {
        this.on('change:title', this.onTitleChange) // Updates text when title changes
      }
      // Updates the inner text content based on the title trait
      // onTitleChange() {
      //   const title = this.get('title')
      //   const textComp = this.components().first()
      //   if (textComp) {
      //     textComp.set('content', title) // Syncs title with displayed text
      //   }
      // }
    }
  })

  // Registers a social media button component with optional text and icon
  domc.addType('social-button', {
    // Identifies if an element is a social-button based on tag and class
    isComponent: el =>
      el.tagName === 'A' && el.classList?.contains(`${stylePrefix}social-button`),
    extend: 'link', // Extends the built-in link component
    model: {
      defaults: {
        tagName: 'a', // Base HTML tag
        attributes: {
          class: `${stylePrefix}social-button`, // Unique class for styling
          'data-gjs-type': 'social-button', // GrapesJS component type identifier
          href: '#', // Default link destination
          role: 'button' // Enhances accessibility
        },
        'private-style': false, // Allows custom styling in the editor
        components: [
          {
            tagName: 'img', // Icon for the social button
            type: 'image', // Explicitly set as image type
            attributes: {
              class: `${stylePrefix}social-icon`, // Icon-specific class
              src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//socialmediaicon-facebook.svg', // Default social icon
              alt: 'Social icon' // Accessibility alt text
            },
            selectable: true, // Allows selection for editing
            hoverable: true, // Enables hover effects
            draggable: false, // Prevents dragging the icon
            removable: false, // Prevents removing the icon
            style: {
              width: '1.25rem', // Fixed icon size
              height: '1.25rem',
              'vertical-align': 'middle' // Aligns with text
              // 'margin-right' removed to ensure margins default to 0 and spacing is handled by parent's gap
            }
          },
          {
            type: 'text', // Optional text component
            content: 'Follow Us', // Default text content
            draggable: false, // Prevents dragging the text
            removable: false, // Prevents removing the text
            highlightable: true, // Allows highlighting the text
            attributes: {
              'data-gjs-type': 'text' // Marks as a text component
            },
            style: {
              display: 'none' // Hidden by default for icon-only mode
            }
          }
        ],
        traits: [
          // Editable properties in the editor
          // {
          //   type: 'text',
          //   name: 'title',
          //   label: 'Title',
          //   changeProp: true // Updates component on change
          // },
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
            changeProp: true // Updates icon on change
          },
          {
            type: 'checkbox',
            name: 'show-text',
            label: 'Show Text',
            changeProp: true // Toggles text visibility
          }
        ],
        style: {
          // Default button styling
          display: 'inline-flex',
          'align-items': 'center',
          gap: '0.5rem', // Space between icon and text
          padding: '0.375rem 0.75rem',
          margin: '10px',
          // Optional adjustments for specific layouts (e.g., footers)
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
            'background-color': '#0b5ed7' // Hover state color
          }
        }
      },
      // Sets up event listeners and initial configuration
      init() {
        // this.on('change:title', this.onTitleChange) // Updates text
        this.on('change:svg-url', this.updateSvg) // Updates icon
        this.on('change:show-text', this.toggleTextVisibility) // Toggles text
        
        // Initializes SVG URL from attributes if provided
        const attrs = this.get('attributes') || {}
        if (attrs['data-svg-url']) {
          this.set('svg-url', attrs['data-svg-url'])
        }
        
        // Applies initial SVG URL to the image component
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
      // Updates the text content when the title trait changes
      // onTitleChange() {
      //   const title = this.get('title')
      //   const textComp = this.components().models[1]
      //   if (textComp) {
      //     textComp.set('content', title)
      //   }
      // },
      // Updates the icon source when the SVG URL trait changes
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
      // Shows or hides the text based on the show-text trait
      toggleTextVisibility() {
        const showText = this.get('show-text')
        const textComp = this.components().models[1]
        if (textComp) {
          textComp.setStyle({ display: showText ? 'inline' : 'none' })
        }
      }
    }
  })

  // Registers a modal button component that triggers a popup dialog
  domc.addType('modal-button', {
    // Identifies if an element is a modal-button container
    isComponent: el => {
      return el.classList && el.classList.contains('modal-container')
    },
    model: {
      defaults: {
        tagName: 'div', // Wrapper for button and modal
        attributes: {
          class: 'modal-container' // Identifies the component
        },
        'private-style': false, // Allows custom styling
        style: {
          display: 'inline-block', // Inline layout
          position: 'relative',
          padding: '8px',
          'border-radius': '5px',
          'min-height': '60px' // Ensures visibility
        },
        components: [
          {
            tagName: 'button', // Button to open the modal
            type: 'button',
            attributes: {
              class: 'modal-open-button',
              type: 'button'
            },
            editable: true, // Allows editing the button text
            private: true, // Prevents direct selection
            'private-style': false, // Allows styling
            draggable: false, // Prevents dragging
            droppable: false, // Prevents dropping inside
            removable: false, // Prevents removal
            copyable: true, // Allows copying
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
              'background-color': '#dc3545', // Red color for distinction
              transition:
                'color .15s ease-in-out, background-color .15s ease-in-out, box-shadow .15s ease-in-out'
            },
            components: {
              type: 'text', // Button label
              content: 'Open Modal', // Default text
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
            tagName: 'div', // Modal overlay
            attributes: {
              class: 'modal-wrapper'
            },
            private: true, // Prevents direct selection
            'private-style': false, // Allows styling
            draggable: false,
            droppable: true, // Allows content inside
            removable: false,
            style: {
              display: 'none', // Hidden by default
              position: 'fixed', // Full-screen overlay
              'z-index': '1000',
              'padding-top': '100px',
              left: '0',
              top: '0',
              width: '100%',
              height: '100%',
              overflow: 'auto',
              'background-color': 'rgba(0,0,0,0.4)' // Semi-transparent background
            },
            components: [
              {
                tagName: 'div', // Modal content container
                attributes: {
                  class: 'modal-content'
                },
                style: {
                  'background-color': '#fefefe', // Light background
                  margin: 'auto',
                  padding: '0',
                  width: '80%',
                  'max-width': '800px',
                  'box-shadow': '0 4px 8px rgba(0,0,0,0.1)',
                  position: 'relative'
                },
                droppable: true, // Allows content inside
                components: [
                  {
                    tagName: 'div', // Modal header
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
                        tagName: 'h3', // Modal title
                        type: 'text',
                        content: 'Modal Title', // Default title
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
                        editable: true, // Allows title editing
                        droppable: false
                      },
                      {
                        tagName: 'button', // Close button
                        type: 'button',
                        content: '×', // Close symbol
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
                    tagName: 'div', // Modal body
                    attributes: {
                      class: 'modal-content__body'
                    },
                    style: {
                      padding: '20px',
                      'border-top': '1px dotted #ccc'
                    },
                    droppable: true, // Allows content inside
                    components: [
                      {
                        type: 'text', // Default body content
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
        // Adds interactivity to show/hide the modal
        script: function() {
          const button = this.querySelector('.modal-open-button');
          const modalWrapper = this.querySelector('.modal-wrapper');
          const closeButton = this.querySelector('.modal-content__close-button');
          
          if (button && modalWrapper && closeButton) {
            // Ensures close button displays the correct symbol
            if (closeButton.textContent !== '×') {
              closeButton.textContent = '×';
            }
            
            // Shows modal when button is clicked
            button.addEventListener('click', function() {
              modalWrapper.style.display = 'block';
            });
            
            // Hides modal when close button is clicked
            closeButton.addEventListener('click', function() {
              modalWrapper.style.display = 'none';
            });
            
            // Hides modal when clicking outside the content area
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

  // Registers an accordion component with collapsible content
  domc.addType('accordion-button', {
    // Identifies if an element is an accordion container
    isComponent: el => {
      return el.classList && el.classList.contains('accordion-container')
    },
    model: {
      defaults: {
        tagName: 'div', // Wrapper for accordion
        attributes: {
          class: 'accordion-container' // Identifies the component
        },
        'private-style': false, // Allows custom styling
        traits: [
          // Editable properties in the editor
          {
            type: 'text',
            name: 'title',
            label: 'Title',
            changeProp: true // Updates title on change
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
            changeProp: true // Updates toggle button color
          }
        ],
        style: {
          margin: '10px 0', // Vertical spacing
          width: '100%', // Full width
          padding: '8px',
          position: 'relative',
          'border-radius': '5px',
          'min-height': '60px' // Ensures visibility
        },
        components: [
          {
            tagName: 'button', // Accordion header button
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
                tagName: 'span', // Accordion title
                type: 'text',
                content: 'Accordion Title', // Default title
                attributes: {
                  class: 'accordion-title'
                },
                editable: true, // Allows title editing
                style: {
                  'font-weight': 'bold'
                }
              },
              {
                tagName: 'div', // Toggle button container
                attributes: {
                  class: 'accordion-toggle-button',
                  type: 'button',
                  'aria-label': 'Toggle accordion content' // Accessibility label
                },
                style: {
                  width: '44px', // Fixed size
                  height: '44px',
                  'min-width': '44px',
                  'min-height': '44px',
                  display: 'flex',
                  'align-items': 'center',
                  'justify-content': 'center',
                  'background-color': '#FFFFFF',
                  'border-radius': '50%', // Circular shape
                  cursor: 'pointer'
                },
                components: [
                  {
                    tagName: 'div', // Open state icon
                    attributes: {
                      class: 'accordion-open-icon',
                    },
                    private: true, // Prevents direct selection
                    'private-style': false, // Allows styling
                    style: {
                      display: 'flex', // Visible when closed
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
                          src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowDown.svg', // Default open icon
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
                    tagName: 'div', // Close state icon
                    attributes: {
                      class: 'accordion-close-icon',
                    },
                    private: true, // Prevents direct selection
                    'private-style': false, // Allows styling
                    style: {
                      display: 'none', // Hidden when closed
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
                          src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowUp.svg', // Default close icon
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
                'private-style': true // Prevents style editing
              }
            ]
          },
          {
            tagName: 'div', // Accordion content container
            attributes: {
              class: 'accordion-content'
            },
            style: {
              padding: '0 15px', // Horizontal padding
              'max-height': '0', // Collapsed by default
              overflow: 'hidden', // Hides overflow content
              transition: 'max-height 0.3s ease-out', // Smooth expansion
              margin: '4px'
            },
            components: [
              {
                tagName: 'div', // Inner content wrapper
                attributes: {
                  class: 'accordion-content-inner'
                },
                style: {
                  padding: '15px 0' // Vertical padding
                },
                components: [
                  {
                    type: 'text', // Default content
                    content: 'This is the accordion content that will be shown or hidden when the accordion button is clicked.',
                    editable: true
                  }
                ],
                droppable: true // Allows content inside
              }
            ]
          }
        ],
        // Adds interactivity to toggle accordion content
        script: function() {
          const header = this.querySelector('.accordion-header');
          const content = this.querySelector('.accordion-content');
          const toggleButton = this.querySelector('.accordion-toggle-button');
          const contentInner = this.querySelector('.accordion-content-inner');
          const openIcon = this.querySelector('.accordion-open-icon');
          const closeIcon = this.querySelector('.accordion-close-icon');
          
          if (header && content && toggleButton && contentInner && openIcon && closeIcon) {
            // Toggles content visibility on header click
            header.addEventListener('click', function() {
              const isOpen = content.style.maxHeight !== '0px' && content.style.maxHeight !== '';
              
              if (isOpen) {
                content.style.maxHeight = '0px'; // Collapses content
                openIcon.style.display = 'flex'; // Shows open icon
                closeIcon.style.display = 'none'; // Hides close icon
              } else {
                content.style.maxHeight = contentInner.scrollHeight + 30 + 'px'; // Expands content
                openIcon.style.display = 'none'; // Hides open icon
                closeIcon.style.display = 'flex'; // Shows close icon
              }
            });

            // Adjusts max-height dynamically if content changes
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
      // Sets up event listeners for dynamic updates
      init() {
        this.on('change:title', this.onTitleChange); // Updates title
        this.on('change:open-icon-url', this.updateOpenIcon); // Updates open icon
        this.on('change:close-icon-url', this.updateCloseIcon); // Updates close icon
        this.on('change:button-color', this.updateButtonColor); // Updates button color
        
        this.updateOpenIcon(); // Applies initial open icon
        this.updateCloseIcon(); // Applies initial close icon
      },
      // Updates the accordion title
      onTitleChange() {
        const title = this.get('title')
        const header = this.components().first()
        const titleComp = header.components().first()
        if (titleComp) {
          titleComp.set('content', title)
        }
      },
      // Updates the open icon URL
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
      // Updates the close icon URL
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
      // Updates the toggle button background color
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

  // Shared properties for all blocks in the block manager
  const commonBlockProps = {
    category, // Groups blocks under a category
    select: true, // Auto-selects block after adding
    attributes: {
      class: stylePrefix + 'block', // Styling class
      'data-gjs-custom-type': 'button-block' // Custom type identifier
    }
  }

  // Adds the link button block to the block manager
  bm.add('link-button', {
    ...commonBlockProps,
    label: opts.labelLinkButton || 'Link Button', // Display name in editor
    content: `<a class="${stylePrefix}link-button" data-gjs-type="link-button" data-is-section="true" data-section-name="Link Button Section" data-section-description="A clickable link styled as a button" data-section-type="button" data-block-id="link-button" data-gjs-custom-type="button">
      <span data-gjs-type="text">Click Me</span>
    </a>`, // HTML content for the block
    media: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="6" width="20" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M6 12 H18 M16 10 L18 12 L16 14" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>` // Icon representation
  })

  // Adds the social button block to the block manager
  bm.add('social-button', {
    ...commonBlockProps,
    label: opts.labelSocialButton || 'Social Button', // Display name in editor
    content: {
      type: 'social-button', // References custom component type
      attributes: {
        class: `${stylePrefix}social-button`,
        'data-gjs-type': 'social-button',
        'data-svg-url': 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//socialmediaicon-facebook.svg', // Default icon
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
    </svg>` // Icon representation
  })

  // Adds the modal button block to the block manager
  bm.add('modal-button', {
    ...commonBlockProps,
    label: opts.labelModalButton || 'Modal Button', // Display name in editor
    content: {
      type: 'modal-button', // References custom component type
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
    </svg>` // Icon representation
  })

  // Adds the accordion button block to the block manager
  bm.add('accordion-button', {
    ...commonBlockProps,
    label: opts.labelAccordionButton || 'Accordion Button', // Display name in editor
    content: {
      type: 'accordion-button', // References custom component type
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
    </svg>` // Icon representation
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