// import type { Editor } from 'grapesjs'

// export default function loadComponents(editor: Editor) {
//   const domc = editor.DomComponents

//   // Link Button Component
//   domc.addType('link-button', {
//     isComponent: el =>
//       el.tagName === 'A' && el.classList?.contains('link-button'),
//     extend: 'link',
//     model: {
//       defaults: {
//         tagName: 'a',
//         attributes: {
//           class: 'link-button',
//           'data-gjs-type': 'link-button',
//           href: '#',
//           role: 'button'
//         },
//         layerable: false, // Added to hide from layer manager without affecting style management
//         // private: true, // Removed to allow "x" button to clear styles in style manager
//         'private-style': false,
//         components: {
//           type: 'text',
//           content: 'Click Me',
//           draggable: false,
//           removable: false,
//           highlightable: true,
//           attributes: {
//             'data-gjs-type': 'text'
//           }
//         },
//         traits: [
//           {
//             type: 'text',
//             name: 'title',
//             label: 'Title',
//             changeProp: true
//           },
//           {
//             type: 'text',
//             name: 'href',
//             label: 'Href'
//           },
//           {
//             type: 'select',
//             name: 'target',
//             label: 'Target',
//             options: [
//               { id: '_self', name: 'This Window' },
//               { id: '_blank', name: 'New Window' }
//             ]
//           }
//         ],
//         style: {
//           display: 'inline-block',
//           padding: '0.375rem 0.75rem',
//           margin: '10px',
//           'font-size': '1rem',
//           'font-weight': '400',
//           'line-height': '1.5',
//           'text-align': 'center',
//           'text-decoration': 'none',
//           'vertical-align': 'middle',
//           cursor: 'pointer',
//           'user-select': 'none',
//           border: '1px solid transparent',
//           'border-radius': '0.375rem',
//           color: '#fff',
//           'background-color': '#0d6efd',
//           'border-color': '#0d6efd',
//           transition:
//             'color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out',
//           ':hover': {
//             color: '#fff',
//             'background-color': '#0b5ed7',
//             'border-color': '#0a58ca'
//           }
//         }
//       },
//       init() {
//         this.on('change:title', this.onTitleChange)
//       },
//       onTitleChange() {
//         const title = this.get('title')
//         const textComp = this.components().first()
//         if (textComp) {
//           textComp.set('content', title)
//         }
//       }
//     }
//   })

//   // Image Button Component
//   domc.addType('image-button', {
//     isComponent: el =>
//       el.tagName === 'BUTTON' && el.classList?.contains('image-button'),
//     extend: 'button',
//     model: {
//       defaults: {
//         tagName: 'button',
//         attributes: {
//           class: 'image-button',
//           'data-gjs-type': 'image-button',
//           type: 'button'
//         },
//         layerable: false, // Added to hide from layer manager without affecting style management
//         // private: true, // Removed to allow "x" button to clear styles in style manager
//         'private-style': false,
//         traits: [
//           {
//             type: 'text',
//             name: 'title',
//             label: 'Title',
//             changeProp: true
//           },
//           {
//             type: 'text',
//             name: 'href',
//             label: 'Href'
//           },
//           {
//             type: 'select',
//             name: 'target',
//             label: 'Target',
//             options: [
//               { id: '_self', name: 'This Window' },
//               { id: '_blank', name: 'New Window' }
//             ]
//           },
//           {
//             type: 'select',
//             name: 'type',
//             options: [
//               { value: 'button' },
//               { value: 'submit' },
//               { value: 'reset' }
//             ]
//           },
//           {
//             type: 'text',
//             name: 'image-url',
//             label: 'Image URL'
//           },
//           {
//             type: 'text',
//             name: 'image-alt',
//             label: 'Image Alt'
//           }
//         ],
//         style: {
//           display: 'inline-flex',
//           'align-items': 'center',
//           gap: '0.5rem',
//           padding: '0.375rem 0.75rem',
//           margin: '10px',
//           'font-size': '1rem',
//           'font-weight': '400',
//           'line-height': '1.5',
//           'text-align': 'center',
//           'vertical-align': 'middle',
//           cursor: 'pointer',
//           'user-select': 'none',
//           border: '1px solid transparent',
//           'border-radius': '0.375rem',
//           color: '#fff',
//           'background-color': '#0d6efd',
//           'border-color': '#0d6efd',
//           transition:
//             'color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out',
//           ':hover': {
//             color: '#fff',
//             'background-color': '#0b5ed7',
//             'border-color': '#0a58ca'
//           }
//         },
//         components: [
//           {
//             tagName: 'img',
//             attributes: {
//               class: 'button-icon template-image',
//               src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//homeIcon.svg',
//               alt: 'Button icon',
//               'data-gjs-type': 'image'
//             },
//             draggable: false,
//             removable: false,
//             style: {
//               width: '1.25rem',
//               height: '1.25rem',
//               'vertical-align': 'middle'
//             }
//           },
//           {
//             type: 'text',
//             content: 'Click me',
//             draggable: false,
//             removable: false,
//             highlightable: true,
//             attributes: {
//               'data-gjs-type': 'text'
//             }
//           }
//         ]
//       },
//       init() {
//         this.on('change:title', this.onTitleChange)
//         this.on('change:attributes:image-url', this.updateImage)
//         this.on('change:attributes:image-alt', this.updateImage)
//       },
//       onTitleChange() {
//         const title = this.get('title')
//         const textComp = this.components().models[1]
//         if (textComp) {
//           textComp.set('content', title)
//         }
//       },
//       updateImage() {
//         const attributes = this.get('attributes')
//         if (!attributes) return

//         const url = attributes['image-url']
//         const alt = attributes['image-alt']

//         const components = this.components()
//         const imgComponent = components.find(
//           comp => comp.get('tagName') === 'img'
//         )

//         if (imgComponent) {
//           const currentAttrs = imgComponent.get('attributes') || {}
//           imgComponent.set('attributes', {
//             ...currentAttrs,
//             src: url || 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//homeIcon.svg',
//             alt: alt || 'Button icon'
//           })
//         }
//       }
//     }
//   })

//   // Modal Button Component with editable content
//   domc.addType('modal-button', {
//     isComponent: el => {
//       return el.classList && el.classList.contains('modal-container')
//     },
//     model: {
//       defaults: {
//         tagName: 'div',
//         attributes: {
//           class: 'modal-container'
//         },
//         layerable: false, // Added to hide from layer manager without affecting style management
//         // private: true, // Removed to allow "x" button to clear styles in style manager
//         'private-style': false,
//         style: {
//           display: 'inline-block',
//           position: 'relative',
//           padding: '8px',
//           border: '1px dashed transparent',
//           'border-radius': '5px',
//           'min-height': '60px'
//         },
//         components: [
//           {
//             tagName: 'button',
//             type: 'button',
//             attributes: {
//               class: 'modal-open-button',
//               type: 'button'
//             },
//             editable: true,
//             private: true,
//             'private-style': false,
//             draggable: false,
//             droppable: false,
//             removable: false,
//             copyable: true,
//             style: {
//               display: 'inline-block',
//               padding: '0.375rem 0.75rem',
//               margin: '10px',
//               'font-size': '1rem',
//               'font-weight': '400',
//               'line-height': '1.5',
//               'text-align': 'center',
//               'vertical-align': 'middle',
//               cursor: 'pointer',
//               'user-select': 'none',
//               border: '1px solid transparent',
//               'border-radius': '0.375rem',
//               color: '#fff',
//               'background-color': '#dc3545', // Bootstrap danger color
//               'border-color': '#dc3545',
//               transition:
//                 'color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out'
//             },
//             components: {
//               type: 'text',
//               content: 'Open Modal',
//               draggable: false,
//               removable: false, 
//               highlightable: true,
//               editable: true,
//               attributes: {
//                 'data-gjs-type': 'text'
//               }
//             }
//           },
//           {
//             tagName: 'div',
//             attributes: {
//               class: 'modal-wrapper'
//             },
//             private: true,
//             'private-style': false,
//             draggable: false,
//             droppable: true,
//             removable: false,
//             style: {
//               display: 'none',
//               position: 'fixed',
//               'z-index': '1000',
//               'padding-top': '100px',
//               left: '0',
//               top: '0',
//               width: '100%',
//               height: '100%',
//               overflow: 'auto',
//               'background-color': 'rgba(0,0,0,0.4)'
//             },
//             components: [
//               {
//                 tagName: 'div',
//                 attributes: {
//                   class: 'modal-content'
//                 },
//                 style: {
//                   'background-color': '#fefefe',
//                   margin: 'auto',
//                   padding: '0',
//                   border: '1px solid #ddd',
//                   width: '80%',
//                   'max-width': '800px',
//                   'box-shadow': '0 4px 8px rgba(0,0,0,0.1)',
//                   position: 'relative'
//                 },
//                 droppable: true,
//                 components: [
//                   {
//                     tagName: 'div',
//                     attributes: {
//                       class: 'modal-content__header'
//                     },
//                     style: {
//                       display: 'flex',
//                       'justify-content': 'space-between',
//                       'align-items': 'center',
//                       padding: '20px',
//                       'border-bottom': '1px dotted #ccc'
//                     },
//                     components: [
//                       {
//                         tagName: 'h3',
//                         type: 'text',
//                         content: 'Modal Title',
//                         attributes: {
//                           class: 'modal-content__title'
//                         },
//                         style: {
//                           width: '100%',
//                           margin: '0',
//                           padding: '0',
//                           'font-size': '18px',
//                           'font-weight': 'bold'
//                         },
//                         editable: true,
//                         droppable: false
//                       },
//                       {
//                         tagName: 'button',
//                         type: 'button',
//                         content: '×',
//                         attributes: {
//                           class: 'modal-content__close-button',
//                           type: 'button'
//                         },
//                         draggable: false,
//                         removable: false,
//                         style: {
//                           color: '#aaa',
//                           'font-size': '24px',
//                           'font-weight': 'bold',
//                           border: 'none',
//                           'background-color': 'transparent',
//                           cursor: 'pointer',
//                           padding: '0',
//                           'line-height': '1'
//                         },
//                         droppable: false,
//                         editable: false
//                       }
//                     ]
//                   },
//                   {
//                     tagName: 'div',
//                     attributes: {
//                       class: 'modal-content__body'
//                     },
//                     style: {
//                       padding: '20px',
//                       'border-top': '1px dotted #ccc'
//                     },
//                     droppable: true,
//                     components: [
//                       {
//                         type: 'text',
//                         content: 'Some text in the Modal...',
//                         editable: true
//                       }
//                     ]
//                   }
//                 ]
//               }
//             ]
//           }
//         ],
//         script: function() {
//           const button = this.querySelector('.modal-open-button');
//           const modalWrapper = this.querySelector('.modal-wrapper');
//           const closeButton = this.querySelector('.modal-content__close-button');
          
//           if (button && modalWrapper && closeButton) {
//             // No text forcing here - respect user's text choices
            
//             // Ensure close button shows × character
//             if (closeButton.textContent !== '×') {
//               closeButton.textContent = '×';
//             }
            
//             button.addEventListener('click', function() {
//               modalWrapper.style.display = 'block';
//             });
            
//             closeButton.addEventListener('click', function() {
//               modalWrapper.style.display = 'none';
//             });
            
//             // Close when clicking outside of modal content
//             modalWrapper.addEventListener('click', function(e: MouseEvent) {
//               if (e.target === modalWrapper) {
//                 modalWrapper.style.display = 'none';
//               }
//             });
//           }
//         }
//       },
//       init() {
//         this.on('change:title', this.onTitleChange)
//       },
//       onTitleChange() {
//         const title = this.get('title')
//         const button = this.components().first()
//         const textComp = button.components().first()
//         if (textComp) {
//           textComp.set('content', title)
//         }
//       }
//     }
//   });

//   // Accordion Button Component
//   domc.addType('accordion-button', {
//     isComponent: el => {
//       return el.classList && el.classList.contains('accordion-container')
//     },
//     model: {
//       defaults: {
//         tagName: 'div',
//         attributes: {
//           class: 'accordion-container'
//         },
//         layerable: false, // Added to hide from layer manager without affecting style management
//         // private: true, // Removed to allow "x" button to clear styles in style manager
//         'private-style': false,
//         traits: [
//           {
//             type: 'text',
//             name: 'title',
//             label: 'Title',
//             changeProp: true
//           },
//           {
//             type: 'text',
//             name: 'open-icon-url',
//             label: 'Custom Plus Icon URL',
//             placeholder: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowDown.svg'
//           },
//           {
//             type: 'text',
//             name: 'close-icon-url',
//             label: 'Custom Minus Icon URL',
//             placeholder: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowUp.svg'
//           },
//           {
//             type: 'color',
//             name: 'button-color',
//             label: 'Button Color',
//             changeProp: true
//           }
//         ],
//         style: {
//           margin: '10px 0',
//           width: '100%',
//           padding: '8px',
//           position: 'relative',
//           border: '1px dashed transparent',
//           'border-radius': '5px',
//           'min-height': '60px'
//         },
//         components: [
//           {
//             tagName: 'button',
//             attributes: {
//               class: 'accordion-header',
//               type: 'button'
//             },
//             style: {
//               display: 'flex',
//               'align-items': 'center',
//               'justify-content': 'space-between',
//               padding: '10px 15px',
//               cursor: 'pointer',
//               'background-color': '#ffffff',
//               'border-radius': '5px',
//               margin: '4px',
//               width: '100%'
//             },
//             components: [
//               {
//                 tagName: 'span',
//                 type: 'text',
//                 content: 'Accordion Title',
//                 attributes: {
//                   class: 'accordion-title'
//                 },
//                 editable: true,
//                 style: {
//                   'font-weight': 'bold'
//                 }
//               },
//               {
//                 tagName: 'div',
//                 attributes: {
//                   class: 'accordion-toggle-button',
//                   type: 'button',
//                   'aria-label': 'Toggle accordion content'
//                 },
//                 style: {
//                   width: '44px',
//                   height: '44px',
//                   'min-width': '44px',
//                   'min-height': '44px',
//                   display: 'flex',
//                   'align-items': 'center',
//                   'justify-content': 'center',
//                   'background-color': '#FFFFFF',
//                   'border-radius': '50%',
//                   cursor: 'pointer'
//                 },
//                 components: [
//                   {
//                     tagName: 'div',
//                     attributes: {
//                       class: 'accordion-open-icon',
//                     },
//                     private: true,
//                     'private-style': false,
//                     style: {
//                       display: 'flex',
//                       width: '100%',
//                       height: '100%',
//                       'align-items': 'center',
//                       'justify-content': 'center'
//                     },
//                     components: [
//                       {
//                         tagName: 'img',
//                         type: 'image',
//                         attributes: {
//                           src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowDown.svg',
//                           alt: 'Open',
//                           class: 'accordion-plus-img',
//                           'data-gjs-type': 'image',
//                           'data-gjs-selectable': 'true'
//                         },
//                         editable: true,
//                         selectable: true,
//                         hoverable: true,
//                         draggable: false,
//                         private: true,
//                         'private-style': false,
//                         style: {
//                           width: '40px',
//                           height: '40px',
//                           'object-fit': 'cover',
//                           'box-sizing': 'border-box',
//                           'max-width': '100%',
//                           'max-height': '100%',
//                           display: 'block'
//                         }
//                       }
//                     ]
//                   },
//                   {
//                     tagName: 'div',
//                     attributes: {
//                       class: 'accordion-close-icon',
//                     },
//                     private: true,
//                     'private-style': false,
//                     style: {
//                       display: 'none',
//                       width: '100%',
//                       height: '100%',
//                       'align-items': 'center',
//                       'justify-content': 'center'
//                     },
//                     components: [
//                       {
//                         tagName: 'img',
//                         type: 'image',
//                         attributes: {
//                           src: 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowUp.svg',
//                           alt: 'Close',
//                           class: 'accordion-minus-img',
//                           'data-gjs-type': 'image',
//                           'data-gjs-selectable': 'true'
//                         },
//                         editable: true,
//                         selectable: true,
//                         hoverable: true,
//                         draggable: false,
//                         private: true,
//                         'private-style': false,
//                         style: {
//                           width: '40px',
//                           height: '40px',
//                           'object-fit': 'cover',
//                           'box-sizing': 'border-box',
//                           'max-width': '100%',
//                           'max-height': '100%',
//                           display: 'block'
//                         }
//                       }
//                     ]
//                   }
//                 ],
//                 private: true,
//                 'private-style': true
//               }
//             ]
//           },
//           {
//             tagName: 'div',
//             attributes: {
//               class: 'accordion-content'
//             },
//             style: {
//               padding: '0 15px',
//               'max-height': '0',
//               overflow: 'hidden',
//               transition: 'max-height 0.3s ease-out',
//               margin: '4px'
//             },
//             components: [
//               {
//                 tagName: 'div',
//                 attributes: {
//                   class: 'accordion-content-inner'
//                 },
//                 style: {
//                   padding: '15px 0'
//                 },
//                 components: [
//                   {
//                     type: 'text',
//                     content: 'This is the accordion content that will be shown or hidden when the accordion button is clicked.',
//                     editable: true
//                   }
//                 ],
//                 droppable: true
//               }
//             ]
//           }
//         ],
//         script: function() {
//           const header = this.querySelector('.accordion-header');
//           const content = this.querySelector('.accordion-content');
//           const toggleButton = this.querySelector('.accordion-toggle-button');
//           const contentInner = this.querySelector('.accordion-content-inner');
//           const openIcon = this.querySelector('.accordion-open-icon');
//           const closeIcon = this.querySelector('.accordion-close-icon');
          
//           if (header && content && toggleButton && contentInner && openIcon && closeIcon) {
//             header.addEventListener('click', function() {
//               const isOpen = content.style.maxHeight !== '0px' && content.style.maxHeight !== '';
              
//               if (isOpen) {
//                 content.style.maxHeight = '0px';
//                 openIcon.style.display = 'flex';
//                 closeIcon.style.display = 'none';
//               } else {
//                 content.style.maxHeight = contentInner.scrollHeight + 30 + 'px';
//                 openIcon.style.display = 'none';
//                 closeIcon.style.display = 'flex';
//               }
//             });

//             // Add mutation observer to adjust height when content changes
//             const heightObserver = new MutationObserver(function() {
//               if (content.style.maxHeight !== '0px' && content.style.maxHeight !== '') {
//                 content.style.maxHeight = contentInner.scrollHeight + 30 + 'px';
//               }
//             });
            
//             heightObserver.observe(contentInner, { 
//               childList: true, 
//               subtree: true, 
//               characterData: true,
//               attributes: true 
//             });

//             // Handle custom icons from traits
//             function updateIcons() {
//               const openIconUrl = header.parentElement.getAttribute('open-icon-url');
//               const closeIconUrl = header.parentElement.getAttribute('close-icon-url');
              
//               const openImg = openIcon.querySelector('img');
//               const closeImg = closeIcon.querySelector('img');
              
//               if (openIconUrl && openImg) {
//                 openImg.src = openIconUrl;
//               } else if (openImg) {
//                 openImg.src = 'hhttps://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowDown.svg';
//               }
              
//               if (closeIconUrl && closeImg) {
//                 closeImg.src = closeIconUrl;
//               } else if (closeImg) {
//                 closeImg.src = 'https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//accordionArrowUp.svg';
//               }
              
//               // Force both icons to have identical dimensions and display properties
//               if (openImg && closeImg) {
//                 const iconStyles = {
//                   width: '40px',
//                   height: '40px',
//                   display: 'block',
//                   objectFit: 'contain'
//                 };
                
//                 Object.assign(openImg.style, iconStyles);
//                 Object.assign(closeImg.style, iconStyles);
//               }
//             }
            
//             // Check for custom icons on load
//             updateIcons();
            
//             // Watch for attribute changes
//             const attributeObserver = new MutationObserver(function(mutations) {
//               mutations.forEach(function(mutation) {
//                 if (mutation.type === 'attributes' && 
//                    (mutation.attributeName === 'open-icon-url' || 
//                     mutation.attributeName === 'close-icon-url')) {
//                   updateIcons();
//                 }
//               });
//             });
            
//             attributeObserver.observe(header.parentElement, { attributes: true });
//           }
//         }
//       },
//       init() {
//         this.on('change:title', this.onTitleChange);
//         this.on('change:attributes:open-icon-url', this.updateOpenIcon);
//         this.on('change:attributes:close-icon-url', this.updateCloseIcon);
//         this.on('change:button-color', this.updateButtonColor);
//       },
//       onTitleChange() {
//         const title = this.get('title')
//         const header = this.components().first()
//         const titleComp = header.components().first()
//         if (titleComp) {
//           titleComp.set('content', title)
//         }
//       },
//       updateOpenIcon() {
//         const attributes = this.get('attributes');
//         if (!attributes) return;
        
//         const url = attributes['open-icon-url'];
//         if (url) {
//           this.set('attributes', {
//             ...attributes,
//             'open-icon-url': url
//           });
//         }
//       },
//       updateCloseIcon() {
//         const attributes = this.get('attributes');
//         if (!attributes) return;
        
//         const url = attributes['close-icon-url'];
//         if (url) {
//           this.set('attributes', {
//             ...attributes,
//             'close-icon-url': url
//           });
//         }
//       },
//       updateButtonColor() {
//         const color = this.get('button-color');
//         if (color) {
//           const header = this.components().first();
//           const toggleButton = header.components().models[1];
//           if (toggleButton) {
//             const style = toggleButton.getStyle();
//             toggleButton.setStyle({
//               ...style,
//               'background-color': color
//             });
//           }
//         }
//       }
//     }
//   });
// }