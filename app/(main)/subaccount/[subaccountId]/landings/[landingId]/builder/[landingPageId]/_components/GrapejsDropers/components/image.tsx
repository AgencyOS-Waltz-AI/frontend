import { Editor } from 'grapesjs';

const dropImageComponent = (editorRef: React.RefObject<Editor | null>) => {
    if (editorRef.current) {
        // Add custom image component
        editorRef.current.DomComponents.addType('image', {
            isComponent: el => el.tagName === 'IMG',
            extend: 'image',
            model: {
                defaults: {
                    attributes: {
                        'data-action': 'url',
                    },
                    traits: [
                        ...editorRef?.current?.DomComponents?.getType('image')?.model?.prototype?.defaults?.traits?.map((trait: any) => {
                            if (trait?.type === 'select') {
                                trait.value = 'url'
                                trait.default = 'url';
                                trait?.options?.push({ value: 'url', name: 'URL' });
                            }
                            return { ...trait };
                        }),
                        {
                            type: 'text',
                            label: 'URL',
                            name: 'url',
                            placeholder: 'https://example.com',
                            changeProp: 1,
                            visible: false,
                        }
                    ],
                    script: function () {
                        const url = this.getAttribute('data-url');
                        const action = this.getAttribute('data-action');

                        if (action === 'url' && url) {
                            const image = this.querySelector('img');
                            if (image) {
                                const anchor = document.createElement('a');
                                anchor.href = url;
                                anchor.target = '_blank';
                                image.parentNode.replaceChild(anchor, image);
                                anchor.appendChild(image);
                            }
                        }
                    }
                }
            },
            view: {
                onRender({ model }) {
                    const traits = model.getTraits();
                    const actionTrait = traits.find(trait => trait.attributes?.type === 'select');
                    const urlTrait: any = traits.find(trait => trait?.attributes.name === 'url');

                    actionTrait?.on('change:value', value => {
                        const isURL = value?.changed?.value === 'url';
                        const urlElement: any = urlTrait?.el;
                        if (urlElement) {
                            urlElement.style.display = isURL ? '' : 'none';
                        }
                        model.set('attributes', {
                            ...model.get('attributes'),
                            'data-action': value,
                            'data-url': isURL ? model.get('url') : ''
                        });

                        this.updateAnchor(model);
                    });

                    model.on('change:url', (model, value) => {
                        if (actionTrait?.get('value') === 'url') {
                            model.set('attributes', {
                                ...model.get('attributes'),
                                'data-url': value
                            });

                            this.updateAnchor(model);
                        }
                    });

                    this.updateAnchor = (model: any) => {
                        const url = model.get('url');
                        const action = model.get('attributes')['data-action'];
                        const imgEl: any = this.el;

                        if (action?.changed?.value === 'url' && url) {
                            let wrapper: any = imgEl.parentNode;
                            if (wrapper) {
                                if (wrapper?.tagName !== 'A') {
                                    const anchor = document.createElement('a');
                                    anchor.href = url;
                                    anchor.target = '_blank';
                                    imgEl?.parentNode?.replaceChild(anchor, imgEl);
                                    anchor.appendChild(imgEl);
                                } else {
                                    wrapper.href = url; // Update href if already wrapped
                                }
                            } else if (imgEl?.parentNode?.tagName === 'A') {
                                const wrapper = imgEl.parentNode;
                                wrapper.parentNode.replaceChild(imgEl, wrapper);
                            }
                        }
                    };
                }
            }
        });
    }
};

export default dropImageComponent;
