import { Editor } from 'grapesjs'

export function registerStepComponent(editor: Editor) {
  const domc = editor.DomComponents

  domc.addType('form-step', {
    isComponent: el => el.classList && el.classList.contains('form-step'),
    model: {
      defaults: {
        droppable: true,
        traits: [
          {
            type: 'text',
            name: 'step_title',
            label: 'Step Title',
            changeProp: true
          }
        ]
      },
      init() {
        this.on('change:step_title', this.updateStepTitle)
      },
      updateStepTitle() {
        const title = this.get('step_title')
        const titleEl = this.view?.el.querySelector('h3')
        if (titleEl && title) {
          titleEl.textContent = title
        }
      }
    },
    view: {
      init() {
        this.listenTo(this.model, 'change:attributes', this.updateAttributes)
      },
      updateAttributes() {
        const attributes = this.model.get('attributes')
        if (attributes) {
          const stepNum = attributes['data-step']
          const h3 = this.el.querySelector('h3')
          if (h3 && !this.model.get('step_title')) {
            h3.textContent = `Step ${stepNum}`
          }
        }
      }
    }
  })
}
