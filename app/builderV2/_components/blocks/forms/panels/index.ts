import { Editor } from 'grapesjs'

export function addFormPanel(editor: Editor) {
  const addStepButton = {
    id: 'add-form-step',
    className: 'fa fa-plus',
    command: 'add-form-step',
    attributes: { title: 'Add Form Step' }
  }

  const removeStepButton = {
    id: 'remove-form-step',
    className: 'fa fa-minus',
    command: 'remove-form-step',
    attributes: { title: 'Remove Form Step' }
  }

  editor.on('component:selected', component => {
    const formComponent =
      component?.get('type') === 'custom-form'
        ? component
        : component?.closest('[data-gjs-type="custom-form"]')

    const addBtn = editor.Panels.getButton('options', 'add-form-step')
    const removeBtn = editor.Panels.getButton('options', 'remove-form-step')

    if (formComponent) {
      if (!addBtn) {
        editor.Panels.addButton('options', addStepButton)
      }
      if (!removeBtn) {
        editor.Panels.addButton('options', removeStepButton)
      }
    } else {
      if (addBtn) {
        editor.Panels.removeButton('options', 'add-form-step')
      }
      if (removeBtn) {
        editor.Panels.removeButton('options', 'remove-form-step')
      }
    }
  })
}
