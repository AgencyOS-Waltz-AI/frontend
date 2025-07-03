import { Editor } from 'grapesjs'
import { FormStateManager } from '../utils/state-manager'
import { updateFormButtons } from '../utils/form-handlers'

export function registerReorderStepsCommand(
  editor: Editor,
  stateManager: FormStateManager
) {
  editor.Commands.add('reorder-form-steps', {
    run: (editor, sender, options = {}) => {
      const { newOrder } = options as { newOrder: string[] }
      const formComponent = stateManager.getFormComponent()

      if (!formComponent) {
        console.error('No form component found')
        return false
      }

      if (!newOrder || !Array.isArray(newOrder)) {
        console.error('No valid newOrder provided')
        return false
      }

      try {
        const currentFormSteps = formComponent.find('.form-step')
        const currentProgressSteps = formComponent.find('.form-progress .step')

        if (currentFormSteps.length !== newOrder.length) {
          console.error('Order array length does not match number of form steps')
          return false
        }

        // Create backup of current step data
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const stepData: any[] = []
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const progressData: any[] = []

        currentFormSteps.forEach((step, index) => {
          const heading = step.find('h3')[0] || step.find('label')[0]
          const content = heading?.get('content') || ''
          
          stepData.push({
            name: content,
            components: step.components(),
            attributes: step.getAttributes()
          })

          if (currentProgressSteps[index]) {
            progressData.push({
              name: content,
              components: currentProgressSteps[index].components(),
              attributes: currentProgressSteps[index].getAttributes()
            })
          }
        })

        // Create mapping for reordering
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const newStepData: any[] = []
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const newProgressData: any[] = []

        newOrder.forEach(stepName => {
          const stepIndex = stepData.findIndex(data => data.name === stepName)
          if (stepIndex !== -1) {
            newStepData.push(stepData[stepIndex])
            if (progressData[stepIndex]) {
              newProgressData.push(progressData[stepIndex])
            }
          }
        })

        // Update each step with new content and numbering
        currentFormSteps.forEach((step, index) => {
          if (newStepData[index]) {
            const newStepNum = index + 1
            
            // Clear current components
            step.components().reset()
            
            // Add new components
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            newStepData[index].components.forEach((comp: any) => {
              step.components().add(comp.clone())
            })
            
            // Update step attributes
            step.set('attributes', {
              ...newStepData[index].attributes,
              'data-step': newStepNum.toString()
            })

            // Update heading
            const heading = step.find('h3')[0] || step.find('label')[0]
            if (heading) {
              heading.set('content', `Step ${newStepNum}`)
            }

            // Update field IDs, names, and labels
            const inputs = step.find('input')
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            inputs.forEach((input: any) => {
              const currentId = input.get('attributes')?.id || ''
              if (currentId.match(/^field\d+$/)) {
                input.addAttributes({ 
                  id: `field${newStepNum}`,
                  name: `field${newStepNum}`
                })
              }
            })

            const labels = step.find('label')
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            labels.forEach((label: any) => {
              const currentFor = label.get('attributes')?.for || ''
              if (currentFor.match(/^field\d+$/)) {
                label.addAttributes({ for: `field${newStepNum}` })
              }
              
              const content = label.get('content') || ''
              if (content.match(/^Field \d+$/)) {
                label.set('content', `Field ${newStepNum}`)
              }
            })
          }
        })

        // Update progress steps
        currentProgressSteps.forEach((progressStep, index) => {
          if (newProgressData[index]) {
            const newStepNum = index + 1
            
            progressStep.components().reset()
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            newProgressData[index].components.forEach((comp: any) => {
              progressStep.components().add(comp.clone())
            })
            
            progressStep.set('attributes', {
              ...newProgressData[index].attributes,
              'data-step': newStepNum.toString()
            })

            const stepSpan = progressStep.find('span')[0]
            if (stepSpan) {
              stepSpan.set('content', `Step ${newStepNum}`)
            }
          }
        })

        // Update button states
        const allFormSteps = formComponent.find('.form-step')
        allFormSteps.forEach((step, index) => {
          const buttonContainer = step.find('.step-buttons')[0]
          if (!buttonContainer) return

          const isLastStep = index === allFormSteps.length - 1
          
          if (isLastStep) {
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
          } else {
            const submitBtn = buttonContainer.find('.submit-btn')[0]
            if (submitBtn) {
              submitBtn.set({
                attributes: {
                  type: 'button',
                  class: 'next-step-btn'
                },
                content: 'Next'
              })
            }
          }
        })

        updateFormButtons(editor)
        editor.select(formComponent)
        
        console.log('Steps reordered successfully')
        return true

      } catch (error) {
        console.error('Error reordering steps:', error)
        return false
      }
    }
  })
}