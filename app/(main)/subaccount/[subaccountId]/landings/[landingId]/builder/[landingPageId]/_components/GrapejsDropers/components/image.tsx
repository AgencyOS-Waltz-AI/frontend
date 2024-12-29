import { Editor } from 'grapesjs'

const dropImageComponent = (editorRef: React.RefObject<Editor | null>) => {
  if (!editorRef.current) return

  const editor = editorRef.current
  const defaultTraits =
    editor.DomComponents.getType('image')?.model?.prototype?.defaults?.traits

  editor.DomComponents.addType('image', {
    isComponent: el => el.tagName === 'IMG',
    extend: 'image',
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
            visible: false
          }
        ],
        script: function () {
          const url = this.getAttribute('data-url')
          const action = this.getAttribute('data-action')

          if (action === 'url' && url) {
            const image = this.querySelector('img')
            if (image) {
              const anchor = document.createElement('a')
              anchor.href = url
              anchor.target = '_blank'
              image.parentNode?.replaceChild(anchor, image)
              anchor.appendChild(image)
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
          const imgEl = this.el as HTMLElement

          if (!imgEl) return

          if (action === 'url' && url) {
            const parent = imgEl.parentNode
            if (!parent) return

            if (parent instanceof HTMLAnchorElement) {
              parent.href = url // Update href if already wrapped
            } else {
              const anchor = document.createElement('a')
              anchor.href = url
              anchor.target = '_blank'
              parent.replaceChild(anchor, imgEl)
              anchor.appendChild(imgEl)
            }
          } else if (imgEl.parentNode instanceof HTMLAnchorElement) {
            const wrapper = imgEl.parentNode
            wrapper.parentNode?.replaceChild(imgEl, wrapper)
          }
        }
      }
    }
  })
}

export default dropImageComponent

// original code with build errors
// import { Editor } from 'grapesjs';

// const dropImageComponent = (editorRef: React.RefObject<Editor | null>) => {
//     if (editorRef.current) {
//         // Add custom image component
//         editorRef.current.DomComponents.addType('image', {
//             isComponent: el => el.tagName === 'IMG',
//             extend: 'image',
//             model: {
//                 defaults: {
//                     attributes: {
//                         'data-action': 'url',
//                     },
//                     traits: [
//                         ...editorRef?.current?.DomComponents?.getType('image')?.model?.prototype?.defaults?.traits?.map((trait: any) => {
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
//                             visible: false,
//                         }
//                     ],
//                     script: function () {
//                         const url = this.getAttribute('data-url');
//                         const action = this.getAttribute('data-action');

//                         if (action === 'url' && url) {
//                             const image = this.querySelector('img');
//                             if (image) {
//                                 const anchor = document.createElement('a');
//                                 anchor.href = url;
//                                 anchor.target = '_blank';
//                                 image.parentNode.replaceChild(anchor, image);
//                                 anchor.appendChild(image);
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
//                         const urlElement: any = urlTrait?.el;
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
//                         const imgEl: any = this.el;

//                         if (action?.changed?.value === 'url' && url) {
//                             let wrapper: any = imgEl.parentNode;
//                             if (wrapper) {
//                                 if (wrapper?.tagName !== 'A') {
//                                     const anchor = document.createElement('a');
//                                     anchor.href = url;
//                                     anchor.target = '_blank';
//                                     imgEl?.parentNode?.replaceChild(anchor, imgEl);
//                                     anchor.appendChild(imgEl);
//                                 } else {
//                                     wrapper.href = url; // Update href if already wrapped
//                                 }
//                             } else if (imgEl?.parentNode?.tagName === 'A') {
//                                 const wrapper = imgEl.parentNode;
//                                 wrapper.parentNode.replaceChild(imgEl, wrapper);
//                             }
//                         }
//                     };
//                 }
//             }
//         });
//     }
// };

// export default dropImageComponent;
