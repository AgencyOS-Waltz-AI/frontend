import {
  BlockProperties,
  ComponentDefinition,
  Editor
  // Component
} from 'grapesjs'
import gjsForms from 'grapesjs-plugin-forms'
import { radioComponent } from './constant'
import { formStyles } from './styles'

interface CustomFieldOption {
  value: string
  label: string
}

const FormPlugin = (editor: Editor, customFields: CustomFieldOption[]) => {
  const wrappedGJSForms = (editor: Editor) => {
    const category = 'Forms'
    const bm = editor.BlockManager
    const domc = editor.DomComponents
    const originalAdd = bm.add.bind(bm)

    // Add button component with accessibility
    domc.addType('button', {
      extend: 'button',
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
              // Check if this is a container with a button
              if (
                item?.components?.length === 1 &&
                typeof item?.components[0] !== 'string' &&
                item?.components[0]?.type === 'button'
              ) {
                // This is the button container
                return {
                  ...item,
                  // Container styling
                  style: {
                    display: 'flex',
                    justifyContent: 'center',
                    marginTop: '1.5rem',
                    width: '100%'
                  },
                  components: [
                    {
                      type: 'button',
                      tagName: 'button',
                      // Apply button styling to match the image
                      style: {
                        padding: '10px 20px',
                        width: '100%',
                        textAlign: 'center',
                        backgroundColor: 'white',
                        color: 'black',
                        border: '1px solid #d1d5db',
                        borderRadius: '20px',
                        fontSize: '16px',
                        cursor: 'pointer',
                        fontWeight: 'normal',
                        margin: '0',
                        boxShadow: 'none',
                        display: 'block'
                      },
                      attributes: {
                        type: 'submit',
                        'data-gjs-type': 'button',
                        'aria-label': 'Submit form',
                        'data-loading': 'false',
                        'aria-busy': 'false',
                        'data-testid': 'form-button'
                      },
                      content: 'Send'
                    }
                  ]
                }
              }

              return item
            }) as ComponentDefinition[]
          } as ComponentDefinition
        }
      }

      return originalAdd(id, { ...options, category })
    }

    gjsForms(editor, {})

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
      extend: 'form',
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
    // Add value persistence to input components
    domc.addType('input', {
      extend: 'input',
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
            'data-testid': 'form-input',
            type: 'text' // Keep this default type
          },
          traits: [
            {
              type: 'select',
              name: 'name_label',
              label: 'Name',
              options: customFields
            },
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
            {
              type: 'checkbox',
              name: 'required',
              label: 'Required'
            },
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
        },
        init() {
          const currentAttrs = this.get('attributes') || {};
        
          if (!currentAttrs.name && customFields.length > 0) {
            // Use the first custom field as default
            this.setAttributes({ 
              name: customFields[0].value,
              name_label: customFields[0].label 
            });
          }
        
          this.on('change:attributes:name_label', this.handleNameChange);
          this.on('change:attributes:type', this.handleTypeChange);
        },              
        handleNameChange() {
          const selectedLabel = this.get('attributes')?.['name_label'] || ''

          const selectedField = customFields.find(
            field => field.label === selectedLabel
          )

          if (selectedField) {
            this.setAttributes({ name: selectedField.value }) // used in <input name="">
          }
        },
        handleTypeChange() {
          const el = this.view?.el as HTMLInputElement
          if (el) {
            el.type = this.getAttributes().type
          }
        }
      },
      view: {
        events: {
          // REMOVE THE input EVENT LISTENER THAT UPDATES ATTRIBUTES
          // input(e: Event) {
          //   const value = (e.target as HTMLInputElement).value
          //   const currentAttrs = this.model.getAttributes()
          //   this.model.setAttributes({
          //     ...currentAttrs,
          //     value
          //   })
          //   console.log('Current name attribute:', currentAttrs.name)
          // }
        },
        onRender() {
          const value = this.model.getAttributes().value
          if (value) {
            ;(this.el as HTMLInputElement).value = value
          }
          // Ensure the type is set on the DOM element during rendering
          const type = this.model.getAttributes().type
          if (type) {
            ;(this.el as HTMLInputElement).type = type
          }
        }
      }
    })

    // Add value persistence to textarea components
    domc.addType('textarea', {
      extend: 'textarea',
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
            {
              type: 'select',
              name: 'name_label',
              label: 'Name',
              options: customFields
            },
            'placeholder',
            {
              type: 'checkbox',
              name: 'required',
              label: 'Required'
            },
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
        },
        init() {
          const currentAttrs = this.get('attributes') || {};
        
          if (!currentAttrs.name && customFields.length > 0) {
            this.setAttributes({ 
              name: customFields[0].value,
              name_label: customFields[0].label 
            });
          }
        
          this.on('change:attributes:name_label', this.handleNameChange);
        },            
        handleNameChange() {
          const selectedLabel = this.get('attributes')?.['name_label'] || ''

          const selectedField = customFields.find(
            field => field.label === selectedLabel
          )

          if (selectedField) {
            this.setAttributes({ name: selectedField.value }) // used in <input name="">
          }
        }
      },
      view: {
        events: {
          input(e: Event) {
            const value = (e.target as HTMLInputElement).value

            // Get all current attributes to preserve them
            const currentAttrs = this.model.getAttributes()

            // Update only the value while preserving all other attributes including name
            this.model.setAttributes({
              ...currentAttrs,
              value
            })

            // Debug: Log what name is currently set to
            console.log('Current name attribute:', currentAttrs.name)
          }
        },
        onRender() {
          // Same approach here - preserve name when rendering
          const value = this.model.getAttributes().value
          if (value) {
            ;(this.el as HTMLInputElement).value = value
          }
        }
      }
    })

    // Add label component with accessibility
    domc.addType('label', {
      extend: 'label',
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

    // Add select component with custom styling
    domc.addType('select', {
      extend: 'select',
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
            {
              type: 'select',
              name: 'name',
              label: 'Name',
              options: customFields
            },
            {
              name: 'options',
              type: 'select-options'
            },
            {
              type: 'checkbox',
              name: 'required',
              label: 'Required'
            },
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
        },
        init() {
          // Set default name from customFields if not already set
          const currentAttrs = this.get('attributes') || {};
          if (!currentAttrs.name && customFields.length > 0) {
            this.setAttributes({ name: customFields[0].value });
          }
        
          this.on('change:attributes:name_label', this.handleNameChange);
          this.on('change:attributes:type', this.handleTypeChange);
        }
        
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

    bm.add = originalAdd
  }

  return wrappedGJSForms(editor)
}

export default FormPlugin
