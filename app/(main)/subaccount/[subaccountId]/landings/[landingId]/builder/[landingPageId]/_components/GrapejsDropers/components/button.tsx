import { Editor } from 'grapesjs'

const dropButtonComponent = (editorRef: React.RefObject<Editor | null>) => {
  if (!editorRef.current) return

  const editor = editorRef.current
  const defaultTraits =
    editor.DomComponents.getType('button')?.model?.prototype?.defaults?.traits

  editor.DomComponents.addType('button', {
    isComponent: el => el.tagName === 'BUTTON',
    extend: 'button',
    model: {
      defaults: {
        attributes: {
          'data-action': 'url',
          'data-gjs-type': 'button',
          'role': 'button'
        },
        traits: [
          ...(defaultTraits?.map(
            (trait: {
              type: string
              value: string
              default: string
              options?: { value: string; name: string }[]
            }) => {
              if (trait?.type === 'select') {
                trait.value = 'url'
                trait.default = 'url'
                trait.options?.push({ value: 'url', name: 'URL' })
              }
              return { ...trait }
            }
          ) ?? []),
          {
            type: 'text',
            label: 'URL',
            name: 'url',
            placeholder: 'https://example.com',
            changeProp: 1,
            visible: true
          },
          {
            type: 'text',
            label: 'Funnel Step ID',
            name: 'data-funnel-step-id',
            placeholder: 'e.g., cta-hero-button',
            changeProp: true
          },
          {
            type: 'text',
            label: 'Funnel Step Name', 
            name: 'data-funnel-step-name',
            placeholder: 'e.g., Sign Up Button',
            changeProp: true
          },
          {
            type: 'select',
            label: 'Funnel Priority',
            name: 'data-funnel-priority',
            options: [
              { id: 'high', name: 'High Priority' },
              { id: 'medium', name: 'Medium Priority' },
              { id: 'low', name: 'Low Priority' }
            ],
            changeProp: true
          }
        ],
        script: function () {
          const url = this.getAttribute('data-url')
          const action = this.getAttribute('data-action')

          if (action === 'url' && url) {
            const button = this.querySelector('button')
            if (button) {
              const anchor = document.createElement('a')
              anchor.href = url
              anchor.target = '_blank'
              button.parentNode?.replaceChild(anchor, button)
              anchor.appendChild(button)
            }
          }
        },
        init() {
          // Auto-assign funnel tracking attributes on initialization
          this.on('component:add', () => {
            this.autoAssignFunnelTracking();
          });
          
          // Update funnel tracking when component changes
          this.on('change:attributes', () => {
            this.validateFunnelTracking();
          });
          
          // Initialize tracking attributes
          this.autoAssignFunnelTracking();
        },
        
        autoAssignFunnelTracking() {
          const attributes = this.getAttributes();
          const content = this.get('content') || 'Button';
          
          // Auto-assign step ID if missing
          if (!attributes['data-funnel-step-id']) {
            const timestamp = Date.now().toString(36);
            const randomId = Math.random().toString(36).substring(2, 5);
            const stepId = `funnel-step-button-${timestamp}-${randomId}`;
            this.addAttributes({ 'data-funnel-step-id': stepId });
          }
          
          // Auto-assign step name if missing
          if (!attributes['data-funnel-step-name']) {
            const cleanContent = content.toString()
              .replace(/<[^>]*>/g, '')
              .trim()
              .substring(0, 30);
            const stepName = cleanContent || 'Button';
            this.addAttributes({ 'data-funnel-step-name': stepName });
          }
          
          // Set default priority
          if (!attributes['data-funnel-priority']) {
            this.addAttributes({ 'data-funnel-priority': 'medium' });
          }
          
          // Ensure parent section has tracking
          this.ensureParentSectionTracking();
        },
        
        ensureParentSectionTracking() {
          let parent = this.parent();
          while (parent && !this.isSectionComponent(parent)) {
            parent = parent.parent();
          }
          
          if (parent && this.isSectionComponent(parent)) {
            const parentAttrs = parent.getAttributes();
            
            if (!parentAttrs['data-section-id']) {
              const timestamp = Date.now().toString(36);
              const sectionId = `section-${timestamp}`;
              parent.addAttributes({ 'data-section-id': sectionId });
            }
            
            if (!parentAttrs['data-section-name']) {
              const classes = parent.getClasses();
              const meaningfulClasses = ['hero', 'header', 'footer', 'features', 'testimonials', 'contact'];
              const foundClass = classes.find((cls: string) => meaningfulClasses.includes(cls.toLowerCase()));
              const sectionName = foundClass ? 
                foundClass.charAt(0).toUpperCase() + foundClass.slice(1) : 
                'Section';
              parent.addAttributes({ 'data-section-name': sectionName });
            }
          }
        },
        
        isSectionComponent(component: { get: (arg0: string) => string; getClasses: () => string[] }) {
          const tagName = component.get('tagName')?.toLowerCase();
          const classes = component.getClasses();
          
          return (
            tagName === 'section' ||
            tagName === 'div' && (
              classes.includes('section') ||
              classes.includes('container') ||
              classes.includes('hero') ||
              classes.includes('footer') ||
              classes.includes('header')
            )
          );
        },
        
        validateFunnelTracking() {
          const attributes = this.getAttributes();
          const warnings = [];
          
          if (!attributes['data-funnel-step-id']) {
            warnings.push('Missing funnel step ID');
          }
          
          if (!attributes['data-funnel-step-name']) {
            warnings.push('Missing funnel step name');
          }
          
          if (warnings.length > 0) {
            console.warn('Button funnel tracking issues:', warnings);
          }
        }
      }
    },
    view: {
      onRender({ model }) {
        const traits = model.getTraits()
        const actionTrait = traits.find(
          trait => trait.attributes?.type === 'select'
        )
        const urlTrait = traits.find(trait => trait.attributes?.name === 'url')

        actionTrait?.on(
          'change:value',
          (value: { changed?: { value: string } }) => {
            const isURL = value?.changed?.value === 'url'
            const urlElement = urlTrait?.el as HTMLElement | undefined

            if (urlElement) {
              urlElement.style.display = isURL ? '' : 'none'
            }

            model.set('attributes', {
              ...model.get('attributes'),
              'data-action': value?.changed?.value ?? '',
              'data-url': isURL ? model.get('url') : ''
            })

            this.updateAnchor(model)
          }
        )

        model.on('change:url', (model, value) => {
          if (actionTrait?.get('value') === 'url') {
            model.set('attributes', {
              ...model.get('attributes'),
              'data-url': value
            })

            this.updateAnchor(model)
          }
        })

        this.updateAnchor = (model: {
          get: (key: string) => string | Record<string, string>
          set: (key: string, value: unknown) => void
        }) => {
          const url = model.get('url') as string
          const action = (model.get('attributes') as Record<string, string>)[
            'data-action'
          ]
          const buttonEl = this.el as HTMLElement

          if (!buttonEl) return

          if (action === 'url' && url) {
            const parent = buttonEl.parentNode
            if (!parent) return

            if (parent instanceof HTMLAnchorElement) {
              parent.href = url // Update href if already wrapped
            } else {
              const anchor = document.createElement('a')
              anchor.href = url
              anchor.target = '_blank'
              parent.replaceChild(anchor, buttonEl)
              anchor.appendChild(buttonEl)
            }
          } else if (buttonEl.parentNode instanceof HTMLAnchorElement) {
            const wrapper = buttonEl.parentNode
            wrapper.parentNode?.replaceChild(buttonEl, wrapper)
          }
        }
      }
    }
  })
}

export default dropButtonComponent

// original code with build errors
// import { Editor } from 'grapesjs';

// const dropButtonComponent = (editorRef: React.RefObject<Editor | null>) => {
//     if (editorRef.current) {
//         editorRef.current.DomComponents.addType('button', {
//             isComponent: el => el.tagName === 'BUTTON',
//             extend: 'button',
//             model: {
//                 defaults: {
//                     attributes: {
//                         'data-action': 'url',
//                     },
//                     traits: [
//                         ...editorRef?.current?.DomComponents?.getType('button')?.model?.prototype?.defaults?.traits?.map((trait: any) => {
//                             if (trait?.type === 'select') {
//                                 trait.value = 'url'
//                                 trait.default = 'url';
//                                 trait?.options?.push({ value: 'url', name: 'URL' });
//                             }
//                             return { ...trait };
//                         }),
//                         {
//                             type: 'text',
//                             label: 'URL',
//                             name: 'url',
//                             placeholder: 'https://example.com',
//                             changeProp: 1,
//                             visible: true,
//                         }
//                     ],
//                     script: function () {
//                         const url = this.getAttribute('data-url');
//                         const action = this.getAttribute('data-action');

//                         if (action === 'url' && url) {
//                             const button = this.querySelector('button');
//                             if (button) {
//                                 const anchor = document.createElement('a');
//                                 anchor.href = url;
//                                 anchor.target = '_blank';
//                                 button.parentNode.replaceChild(anchor, button);
//                                 anchor.appendChild(button);
//                             }
//                         }
//                     }
//                 }
//             },
//             view: {
//                 onRender({ model }) {
//                     const traits = model.getTraits();
//                     const actionTrait = traits.find(trait => trait.attributes?.type === 'select');
//                     const urlTrait: any = traits.find(trait => trait?.attributes.name === 'url');

//                     actionTrait?.on('change:value', value => {
//                         const isURL = value?.changed?.value === 'url';
//                         const urlElement: any = urlTrait?.el
//                         if (urlElement) {
//                             urlElement.style.display = isURL ? '' : 'none';
//                         }
//                         model.set('attributes', {
//                             ...model.get('attributes'),
//                             'data-action': value,
//                             'data-url': isURL ? model.get('url') : ''
//                         });

//                         this.updateAnchor(model);
//                     });

//                     model.on('change:url', (model, value) => {
//                         if (actionTrait?.get('value') === 'url') {
//                             model.set('attributes', {
//                                 ...model.get('attributes'),
//                                 'data-url': value
//                             });

//                             this.updateAnchor(model);
//                         }
//                     });

//                     this.updateAnchor = (model: any) => {
//                         const url = model.get('url');
//                         const action = model.get('attributes')['data-action'];
//                         const buttonEl: any = this.el;

//                         if (action?.changed?.value === 'url' && url) {
//                             let wrapper: any = buttonEl.parentNode;
//                             if (wrapper) {
//                                 if (wrapper?.tagName !== 'A') {
//                                     const anchor = document.createElement('a');
//                                     anchor.href = url;
//                                     anchor.target = '_blank';
//                                     buttonEl?.parentNode?.replaceChild(anchor, buttonEl);
//                                     anchor.appendChild(buttonEl);
//                                 } else {
//                                     wrapper.href = url; // Update href if already wrapped
//                                 }
//                             } else if (buttonEl?.parentNode?.tagName === 'A') {
//                                 const wrapper = buttonEl.parentNode;
//                                 wrapper.parentNode.replaceChild(buttonEl, wrapper);
//                             }
//                         }
//                     };
//                 }
//             }
//         });
//     }
// };

// export default dropButtonComponent;
