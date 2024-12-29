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
          'data-action': 'url'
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

          if (action === 'url' && url && buttonEl) {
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
          } else if (buttonEl?.parentNode instanceof HTMLAnchorElement) {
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
