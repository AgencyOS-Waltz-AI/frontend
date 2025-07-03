import { Editor } from 'grapesjs'

export function registerRenameStepCommand(editor: Editor) {
  editor.Commands.add('rename-form-step', {
    run: (editor, sender, options = {}) => {
      const { oldStepName, newStepName, stepIndex } = options as {
        oldStepName: string
        newStepName: string
        stepIndex: number
      }

      const selectedComponent = editor.getSelected()
      const formComponent =
        selectedComponent?.get('type') === 'custom-form'
          ? selectedComponent
          : selectedComponent?.closest('[data-gjs-type="custom-form"]')

      if (!formComponent) {
        console.error('No form component found')
        return false
      }

      try {
        // Update the form step heading
        const formSteps = formComponent.find('.form-step')
        if (formSteps[stepIndex]) {
          const stepElement = formSteps[stepIndex]
          const heading = stepElement.find('h3')[0] || stepElement.find('[data-gjs-type="form-heading"]')[0]
          
          if (heading) {
            heading.set('content', newStepName)
          }
        }

        // Update the progress step label
        const progressSteps = formComponent.find('.form-progress .step')
        if (progressSteps[stepIndex]) {
          const progressStep = progressSteps[stepIndex]
          const stepSpan = progressStep.find('span')[0]
          
          if (stepSpan) {
            stepSpan.set('content', newStepName)
          }
        }

        // Update the steps-list attribute
        const currentSteps = formComponent.getAttributes()['steps-list'] || []
        const steps = Array.isArray(currentSteps) ? [...currentSteps] : []
        
        if (steps[stepIndex]) {
          steps[stepIndex] = newStepName
          formComponent.addAttributes({ 'steps-list': steps })
          
          // Update the trait value as well
          const traits = formComponent.get('traits')
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const stepsTrait = traits?.models?.find((t: any) => t.get('name') === 'steps-list')
          if (stepsTrait) {
            stepsTrait.set('value', steps)
          }
        }

        // Trigger a re-render of the component if needed
        editor.select(formComponent)
        
        return true
      } catch (error) {
        console.error('Error renaming step:', error)
        return false
      }
    }
  })
}