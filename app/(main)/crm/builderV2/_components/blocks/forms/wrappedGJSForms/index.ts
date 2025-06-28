import { BlockProperties, ComponentDefinition, Editor } from 'grapesjs'
import gjsForms from 'grapesjs-plugin-forms'
import { radioComponent } from './constant'
import { formStyles } from './styles'
  
const FormPlugin = (editor: Editor) => {
  const wrappedGJSForms = (editor: Editor) => {
      const category = 'Forms'
      const bm = editor.BlockManager
      const domc = editor.DomComponents
      const originalAdd = bm.add.bind(bm)
  
      // Helper functions
      const checkIfInPreview = (ev: Event) => {
        if (!editor.Commands.isActive('preview')) {
          ev.preventDefault()
        }
      }
  
      const createOption = (value: string, content: string) => {
        return {
          type: 'option',
          content,
          attributes: { value },
          style: {
            padding: '0.5rem',
            backgroundColor: 'var(--background)',
            color: 'var(--foreground)'
          }
        }
      }
  
      // Add form submission handling
      domc.addType('form', {
        model: {
          defaults: {
            tagName: 'form',
            droppable: true,
            draggable: true,
            style: formStyles.form,
            attributes: {
              role: 'form',
              'aria-label': 'Contact form',
              novalidate: true,
              autocomplete: 'on'
            },
            traits: ['method', 'action']
          },
          init() {
            this.on('change', this.handleChange)
          },
          handleChange() {
            const el = this.view?.el
            if (el instanceof HTMLFormElement) {
              const formData = new FormData(el)
              const serializedData = Object.fromEntries(formData)
              this.set('formData', serializedData)
            }
          }
        },
        view: {
          events: {
            submit(e: Event) {
              e.preventDefault()
              if (this.el instanceof HTMLFormElement) {
                const formData = new FormData(this.el)
                const serializedData = Object.fromEntries(formData)
                this.model.set('formData', serializedData)
              }
            }
          }
        }
      })
  
      // Add value persistence to input components
      domc.addType('input', {
        model: {
          defaults: {
            tagName: 'input',
            draggable: true,
            droppable: false,
            style: formStyles.input,
            attributes: {
              'aria-required': false,
              autocomplete: 'on',
              'aria-invalid': false,
              'data-testid': 'form-input'
            },
            traits: [
              'name',
              'placeholder',
              {
                type: 'select',
                name: 'type',
                options: [
                  { id: 'text', name: 'Text' },
                  { id: 'email', name: 'Email' },
                  { id: 'password', name: 'Password' },
                  { id: 'number', name: 'Number' }
                ]
              },
              'required',
              {
                type: 'text',
                name: 'aria-label',
                label: 'Aria Label'
              },
              {
                type: 'text',
                name: 'aria-describedby',
                label: 'Description ID'
              }
            ]
          }
          // init() {
          //   this.on('change:attributes:value', this.handleValueChange)
          // },
          // handleValueChange() {
          //   const value = this.getAttributes().value || ''
          //   this.set('content', value)
          // }
        },
        view: {
          events: {
            input(e: Event) {
              const value = (e.target as HTMLInputElement).value
              this.model.setAttributes({ value })
            }
          },
          onRender() {
            const value = this.model.getAttributes().value
            if (value) {
              ;(this.el as HTMLInputElement).value = value
            }
          }
        }
      })
  
      // Add value persistence to textarea components
      domc.addType('textarea', {
        model: {
          defaults: {
            tagName: 'textarea',
            draggable: true,
            droppable: false,
            style: formStyles.textarea,
            attributes: {
              'aria-required': false,
              'aria-invalid': false,
              'data-testid': 'form-textarea',
              rows: 4
            },
            traits: [
              'name',
              'placeholder',
              'required',
              {
                type: 'text',
                name: 'aria-label',
                label: 'Aria Label'
              },
              {
                type: 'text',
                name: 'aria-describedby',
                label: 'Description ID'
              }
            ]
          }
          // init() {
          //   this.on('change:attributes:value', this.handleValueChange)
          // },
          // handleValueChange() {
          //   const value = this.getAttributes().value || ''
          //   this.set('content', value)
          // }
        },
        view: {
          events: {
            input(e: Event) {
              const value = (e.target as HTMLTextAreaElement).value
              this.model.setAttributes({ value })
            }
          },
          onRender() {
            const value = this.model.getAttributes().value
            if (value) {
              ;(this.el as HTMLTextAreaElement).value = value
            }
          }
        }
      })
  
      // Add label component with accessibility
      domc.addType('label', {
        model: {
          defaults: {
            tagName: 'label',
            style: formStyles.label,
            attributes: {
              'data-testid': 'form-label'
            },
            traits: [
              'for',
              {
                type: 'text',
                name: 'aria-label',
                label: 'Aria Label'
              }
            ]
          }
        }
      })
  
      // Add button component with accessibility
      domc.addType('button', {
        model: {
          defaults: {
            tagName: 'button',
            style: formStyles.button,
            attributes: {
              type: 'submit',
              'aria-label': 'Submit form',
              'data-loading': 'false',
              'aria-busy': 'false',
              'data-testid': 'form-button'
            },
            content: 'Submit',
            traits: [
              {
                type: 'select',
                label: 'Type',
                name: 'type',
                options: [
                  { value: 'submit', name: 'Submit' },
                  { value: 'reset', name: 'Reset' },
                  { value: 'button', name: 'Button' }
                ]
              },
              {
                type: 'text',
                name: 'aria-label',
                label: 'Aria Label'
              }
            ]
          }
        }
      })
  
      // Add select component with custom styling
      domc.addType('select', {
        isComponent: el => el.tagName == 'SELECT',
  
        model: {
          defaults: {
            tagName: 'select',
            draggable: true,
            droppable: false,
            style: formStyles.select,
            attributes: {
              'aria-required': false,
              'aria-invalid': false,
              'data-testid': 'form-select'
            },
            components: [
              createOption('opt1', 'Option 1'),
              createOption('opt2', 'Option 2'),
              createOption('opt3', 'Option 3')
            ],
            traits: [
              'name',
              {
                name: 'options',
                type: 'select-options'
              },
              'required',
              {
                type: 'text',
                name: 'aria-label',
                label: 'Aria Label'
              },
              {
                type: 'text',
                name: 'aria-describedby',
                label: 'Description ID'
              }
            ]
          }
          // init() {
          //   this.on('change:attributes:value', this.handleValueChange)
          // },
          // handleValueChange() {
          //   const value = this.getAttributes().value || ''
          //   this.set('content', value)
          // }
        },
  
        view: {
          events: {
            change(e: Event) {
              const value = (e.target as HTMLSelectElement).value
              this.model.setAttributes({ value })
            },
            mousedown: checkIfInPreview
          },
          onRender() {
            const value = this.model.getAttributes().value
            if (value) {
              ;(this.el as HTMLSelectElement).value = value
            }
          }
        }
      })
  
      editor.on('component:selected', component => {
        // Find the parent form component
        let formComponent = component
  
        if (formComponent) {
          const isFirstClick = !formComponent.get('_wasClicked')
  
          if (isFirstClick) {
            formComponent.set('_wasClicked', true)
            while (formComponent && formComponent.get('type') !== 'form') {
              formComponent = formComponent.parent()
            }
            editor.select(formComponent)
          } else {
            formComponent.set('_wasClicked', false)
            editor.select(component)
          }
        }
      })
  
      bm.add = (id: string, opts: BlockProperties) => {
        let options = { ...opts }
  
        if (opts?.label === 'Form') {
          options = {
            ...opts,
            content: {
              ...(opts.content as ComponentDefinition),
              attributes: {
                ...(opts.content as ComponentDefinition)?.attributes,
                'data-gjs-type': 'form',
                method: 'POST'
              },
              components: (
                (opts?.content as ComponentDefinition)
                  ?.components as ComponentDefinition[]
              )?.map((item: ComponentDefinition) => {
                if (
                  Array.isArray(item?.components) &&
                  typeof item?.components?.[0] !== 'string' &&
                  item?.components?.[0]?.components === 'Gender'
                ) {
                  return radioComponent
                }
                return item
              }) as ComponentDefinition[]
            } as ComponentDefinition
          }
        }
  
        return originalAdd(id, { ...options, category })
      }
  
      gjsForms(editor, {})
      bm.add = originalAdd
  }
  
  return wrappedGJSForms(editor)
}
  
export default FormPlugin
  