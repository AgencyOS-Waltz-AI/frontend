import { Editor } from 'grapesjs'
import type { CustomFieldOption } from '../../../types'

export function registerFieldComponents(
  editor: Editor,
  allFields: CustomFieldOption[] = []
) {
  const domc = editor.DomComponents

  const fieldTraits = [
    {
      type: 'text',
      name: 'name',
      label: 'Field Name'
    },
    {
      type: 'text',
      name: 'placeholder',
      label: 'Placeholder'
    },
    {
      type: 'checkbox',
      name: 'required',
      label: 'Required'
    }
  ]

  domc.addType('form-heading', {
    extend: 'text',
    isComponent: el => el.tagName === 'H3' && !!el.closest('.form-step'),
    model: {
      defaults: {
        tagName: 'h3',
        draggable: false,
        attributes: { 'data-gjs-type': 'form-heading' }
      },
      toJSON(opts = {}) {
        const obj = super.toJSON ? super.toJSON(opts) : { ...this.attributes }
        if (!obj.tagName) obj.tagName = this.get('tagName')

        return obj
      }
    }
  })

  domc.addType('form-label', {
    extend: 'text',
    isComponent: el => el.tagName === 'LABEL',
    model: {
      defaults: {
        tagName: 'label',
        draggable: false,
        attributes: { 'data-gjs-type': 'form-label' },
        traits: [
          {
            type: 'text',
            name: 'for',
            label: 'For'
          }
        ]
      },
      toJSON(opts = {}) {
        const obj = super.toJSON ? super.toJSON(opts) : { ...this.attributes }
        if (!obj.tagName) obj.tagName = this.get('tagName')

        return obj
      }
    },
    view: {
      init() {
        this.listenTo(this.model, 'change:attributes', this.updateLabel)
        this.updateLabel()
      },
      updateLabel() {
        const labelText = this.model.getAttributes().label || ''
        this.el.textContent = labelText
      }
    }
  })

  domc.addType('form-input', {
    isComponent: el => el.tagName === 'INPUT',
    model: {
      defaults: {
        tagName: 'input',
        draggable: '.form-step',
        droppable: false,
        attributes: { type: 'text', name: 'field_name' },
        traits: [
          {
            type: 'select',
            name: 'type',
            label: 'Field Type',
            options: [
              { id: 'text', name: 'Text' },
              { id: 'email', name: 'Email' },
              { id: 'password', name: 'Password' },
              { id: 'number', name: 'Number' },
              { id: 'tel', name: 'Phone' },
              { id: 'date', name: 'Date' }
            ]
          },
          allFields.length > 0
            ? {
                type: 'select',
                name: 'name',
                label: 'Field Name',
                options: allFields
              }
            : {
                type: 'text',
                name: 'name',
                label: 'Field Name',
                placeholder: 'Enter field name'
              },
          {
            type: 'text',
            name: 'placeholder',
            label: 'Placeholder',
            placeholder: 'Enter placeholder text'
          },
          {
            type: 'checkbox',
            name: 'required',
            label: 'Required'
          }
        ]
      },
      init() {
        this.on('change:traits', this.handleTraitChange)

        // Set default values on initialization
        const type = this.get('attributes')?.type || 'text'
        if (type === 'email') {
          this.addAttributes({ name: 'userEmail' })
          const nameTrait = this.getTrait('name')
          if (nameTrait) nameTrait.set('value', 'userEmail')
        } else if (type === 'text') {
          this.addAttributes({ name: 'firstName' })
          const nameTrait = this.getTrait('name')
          if (nameTrait) nameTrait.set('value', 'firstName')
        } else if (type === 'tel') {
          this.addAttributes({ name: 'phoneNumber' })
          const nameTrait = this.getTrait('name')
          if (nameTrait) nameTrait.set('value', 'phoneNumber')
        }
      },
      handleTraitChange() {
        const nameTrait = this.getTrait('name')
        if (nameTrait) {
          const nameValue = nameTrait.get('value')
          if (nameValue) {
            this.addAttributes({ name: nameValue })
          }
        }

        const typeTrait = this.getTrait('type')
        if (typeTrait) {
          const typeValue = typeTrait.get('value')
          if (typeValue) {
            this.addAttributes({ type: typeValue })
          }
        }

        const placeholderTrait = this.getTrait('placeholder')
        if (placeholderTrait) {
          const placeholderValue = placeholderTrait.get('value')
          if (placeholderValue) {
            this.addAttributes({ placeholder: placeholderValue })
          }
        }

        const requiredTrait = this.getTrait('required')
        if (requiredTrait) {
          const requiredValue = requiredTrait.get('value')
          if (requiredValue) {
            this.addAttributes({ required: 'required' })
          } else {
            this.removeAttributes(['required'])
          }
        }
      },
      toJSON(opts = {}) {
        const obj = super.toJSON ? super.toJSON(opts) : { ...this.attributes }
        if (!obj.tagName) obj.tagName = this.get('tagName')

        return obj
      }
    }
  })

  domc.addType('form-textarea', {
    isComponent: el => el.tagName === 'TEXTAREA',
    model: {
      defaults: {
        tagName: 'textarea',
        draggable: '.form-step',
        droppable: false,
        attributes: { name: 'field_name' },
        traits: [
          allFields.length > 0
            ? {
                type: 'select',
                name: 'name',
                label: 'Field Name',
                options: allFields
              }
            : {
                type: 'text',
                name: 'name',
                label: 'Field Name'
              },
          {
            type: 'text',
            name: 'placeholder',
            label: 'Placeholder'
          },
          {
            type: 'checkbox',
            name: 'required',
            label: 'Required'
          },
          {
            type: 'number',
            name: 'rows',
            label: 'Rows'
          }
        ]
      },
      init() {
        this.on('change:traits', this.handleTraitChange)
      },
      handleTraitChange() {
        const nameTrait = this.getTrait('name')
        if (nameTrait) {
          const nameValue = nameTrait.get('value')
          if (nameValue) {
            this.addAttributes({ name: nameValue })
          }
        }

        const placeholderTrait = this.getTrait('placeholder')
        if (placeholderTrait) {
          const placeholderValue = placeholderTrait.get('value')
          if (placeholderValue) {
            this.addAttributes({ placeholder: placeholderValue })
          }
        }

        const requiredTrait = this.getTrait('required')
        if (requiredTrait) {
          const requiredValue = requiredTrait.get('value')
          if (requiredValue) {
            this.addAttributes({ required: 'required' })
          } else {
            this.removeAttributes(['required'])
          }
        }

        const rowsTrait = this.getTrait('rows')
        if (rowsTrait) {
          const rowsValue = rowsTrait.get('value')
          if (rowsValue) {
            this.addAttributes({ rows: rowsValue })
          }
        }
      },
      toJSON(opts = {}) {
        const obj = super.toJSON ? super.toJSON(opts) : { ...this.attributes }
        if (!obj.tagName) obj.tagName = this.get('tagName')

        return obj
      }
    }
  })

  domc.addType('form-select', {
    isComponent: el => el.tagName === 'SELECT',
    model: {
      defaults: {
        tagName: 'select',
        draggable: '.form-step',
        droppable: false,
        attributes: { name: 'field_name' },
        traits: [
          {
            type: 'text',
            name: 'name',
            label: 'Field Name'
          },
          {
            type: 'text',
            name: 'options',
            label: 'Options (comma-separated)'
          },
          {
            type: 'checkbox',
            name: 'required',
            label: 'Required'
          }
        ]
      },
      init() {
        this.on('change:traits', this.updateOptions)
        this.on('change:attributes', this.handleAttrChange)
        this.on('change:traits', this.handleTraitChange)
      },
      updateOptions() {
        const options = this.getTrait('options')?.get('value') || ''
        if (options) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const optionsArray = options.split(',').map((opt: any) => opt.trim())
          const optionsHTML = optionsArray
            .map((opt: string) => `<option value="${opt}">${opt}</option>`)
            .join('')
          this.components(optionsHTML)
        }
      },
      handleAttrChange() {
        const attrs = this.getAttributes()
        if (attrs.required !== undefined) {
          const el = this.view?.el
          if (el) {
            if (attrs.required) {
              el.setAttribute('required', '')
            } else {
              el.removeAttribute('required')
            }
          }
        }
      },
      handleTraitChange() {
        const nameTrait = this.getTrait('name')
        if (nameTrait) {
          const nameValue = nameTrait.get('value')
          if (nameValue) {
            this.addAttributes({ name: nameValue })
          }
        }

        const requiredTrait = this.getTrait('required')
        if (requiredTrait) {
          const requiredValue = requiredTrait.get('value')
          if (requiredValue) {
            this.addAttributes({ required: 'required' })
          } else {
            this.removeAttributes(['required'])
          }
        }
      },
      toJSON(opts = {}) {
        const obj = super.toJSON ? super.toJSON(opts) : { ...this.attributes }
        if (!obj.tagName) obj.tagName = this.get('tagName')

        return obj
      }
    }
  })

  domc.addType('form-group', {
    isComponent: el => el.classList && el.classList.contains('form-group'),
    model: {
      defaults: {
        draggable: '.form-step'
      }
    }
  })

  domc.addType('form-buttons', {
    isComponent: el => el.classList && el.classList.contains('step-buttons'),
    model: {
      defaults: {
        draggable: false
      }
    }
  })
}
