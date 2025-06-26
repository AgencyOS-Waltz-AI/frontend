import { Editor } from 'grapesjs'
import { FormStateManager } from '../utils/state-manager'
import { updateFormButtons } from '../utils/form-handlers'

export function registerRemoveStepCommand(
  editor: Editor,
  stateManager: FormStateManager
) {
  editor.Commands.add('remove-form-step', {
    run: () => {
      const formComponent = stateManager.getFormComponent()

      if (!formComponent) {
        console.error('No form component found')
        return false
      }

      try {
        const formSteps = formComponent.find('.form-step')
        const progressSteps = formComponent.find('.form-progress .step')

        if (formSteps.length <= 1) {
          console.warn('Cannot remove the only step')
          return false
        }

        let activeStep = null
        let activeStepIndex = -1

        formSteps.forEach((step, index) => {
          if (step.view?.el.classList.contains('active')) {
            activeStep = step
            activeStepIndex = index
          }
        })

        if (!activeStep && formSteps.length > 0) {
          activeStep = formSteps[-1]
          activeStepIndex = -1
        }

        if (!activeStep) {
          console.error('No step to remove')
          return false
        }

        const stepNum = parseInt(activeStep.getAttributes()['data-step'])

        if (progressSteps.length >= stepNum) {
          const stepToRemove = progressSteps[stepNum - 1]
          stepToRemove.remove()
        }

        activeStep.remove()

        let nextActiveIndex = activeStepIndex
        if (nextActiveIndex >= formSteps.length - 1) {
          nextActiveIndex = formSteps.length - 2
        }

        const updatedFormSteps = formComponent.find('.form-step')
        const updatedProgressSteps = formComponent.find('.form-progress .step')

        updatedFormSteps.forEach((step, index) => {
          const newStepNum = index + 1
          step.addAttributes({ 'data-step': newStepNum.toString() })

          if (index === nextActiveIndex) {
            step.addClass('active')
          } else {
            step.removeClass('active')
          }

          if (index < updatedProgressSteps.length) {
            updatedProgressSteps[index].addAttributes({
              'data-step': newStepNum.toString()
            })
            const stepSpan = updatedProgressSteps[index].find('span')[0]
            if (stepSpan) {
              stepSpan.set('content', `Step ${newStepNum}`)
            }

            if (index <= nextActiveIndex) {
              updatedProgressSteps[index].addClass('active')
            } else {
              updatedProgressSteps[index].removeClass('active')
            }
          }
        })

        if (updatedFormSteps.length > 0) {
          const lastStep = updatedFormSteps[updatedFormSteps.length - 1]
          const buttonContainer = lastStep.find('.step-buttons')[0]

          if (buttonContainer) {
            const nextBtn = buttonContainer.find('.next-step-btn')[0]

            if (nextBtn) {
              nextBtn.set({
                attributes: {
                  type: 'submit',
                  class: 'submit-btn'
                },
                content: 'Submit'
              })
            }
          }
        }

        editor.select(formComponent)
        updateFormButtons(editor)
        return true
      } catch (error) {
        console.error('Error removing step:', error)
        return false
      }
    }
  })
}
