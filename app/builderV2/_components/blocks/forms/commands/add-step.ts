import { Editor } from 'grapesjs'
import { updateFormButtons } from '../utils/form-handlers'

export function registerAddStepCommand(editor: Editor) {
  editor.Commands.add('add-form-step', {
    run: () => {
      const selectedComponent = editor.getSelected()

      const formComponent =
        selectedComponent?.get('type') === 'custom-form'
          ? selectedComponent
          : selectedComponent?.closest('[data-gjs-type="custom-form"]')

      if (!formComponent) {
        console.error('No form component found')
        return
      }

      try {
        const progressComponent = formComponent.find('.form-progress')[0]
        const formElement = formComponent.find('form')[0]
        const formSteps = formComponent.find('.form-step')

        if (!progressComponent || !formElement) {
          console.error('Could not find required components')
          return false
        }

        const stepCount = formSteps.length
        const newStepNum = stepCount + 1

        progressComponent.append({
          type: 'default',
          tagName: 'div',
          attributes: {
            class: 'step',
            'data-step': newStepNum
          },
          components: [
            {
              tagName: 'span',
              content: `Step ${newStepNum}`
            }
          ]
        })

        if (stepCount > 0) {
          const lastStep = formSteps[stepCount - 1]
          const submitBtn = lastStep.find('.submit-btn')[0]

          if (submitBtn) {
            submitBtn.set({
              attributes: {
                type: 'button',
                class: 'next-step-btn submit-btn'
              },
              content: 'Next'
            })
          }
        }

        formElement.append({
          tagName: 'div',
          attributes: {
            class: 'form-step',
            'data-step': newStepNum
          },
          components: [
            {
              type: 'form-heading',
              tagName: 'h3',
              content: `Step ${newStepNum}`
            },
            {
              tagName: 'div',
              attributes: { class: 'form-group' },
              components: [
                {
                  type: 'form-label',
                  tagName: 'label',
                  attributes: { for: `field${newStepNum}` },
                  content: `Field ${newStepNum}`
                },
                {
                  type: 'form-input',
                  tagName: 'input',
                  attributes: {
                    type: 'text',
                    id: `field${newStepNum}`,
                    name: `field${newStepNum}`,
                    placeholder: 'Enter value'
                  }
                }
              ]
            },
            {
              tagName: 'div',
              attributes: { class: 'step-buttons' },
              components: [
                ...(newStepNum > 1
                  ? [
                      {
                        tagName: 'button',
                        attributes: {
                          type: 'button',
                          class: 'prev-step-btn'
                        },
                        content: 'Previous'
                      }
                    ]
                  : []),
                {
                  tagName: 'button',
                  attributes: {
                    type: 'submit',
                    class: 'submit-btn'
                  },
                  content: 'Submit'
                }
              ]
            }
          ]
        })

        // const traits = formComponent.get('traits');
        // // Find the index of the "Add New Step" button trait

        // // Count existing step traits to determine the new step number
        // const existingStepTraits = traits?.models || []
        // const newStepIndex = existingStepTraits.length + 1 - 5;

        // // Insert the new step trait just before the "Add New Step" button
        // formComponent.addTrait({
        //   type: 'text',
        //   name: `step_${newStepIndex}`,
        //   label: `Step ${newStepIndex}`,
        //   placeholder: `Step ${newStepIndex}`,
        //   value: `Step ${newStepIndex}`
        // }, { at: existingStepTraits.length - 1 });

        const traits = formComponent.get('traits')
        const stepsAttr = formComponent.getAttributes()['steps-list'] || []
        const steps = Array.isArray(stepsAttr) ? [...stepsAttr] : []
        const newStep = steps.length + 1

        // Add new step to the array
        steps.push(`Step ${newStep}`)

        // Update the trait and attribute
        const stepsTrait = traits?.models?.find(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (t: any) => t.get('name') === 'steps-list'
        )
        if (stepsTrait) {
          stepsTrait.set('value', steps)
        }
        formComponent.addAttributes({ 'steps-list': steps })

        editor.select(formComponent)
        updateFormButtons(editor)
        return true
      } catch (error) {
        console.error('Error adding step:', error)
        return false
      }
    }
  })
}
