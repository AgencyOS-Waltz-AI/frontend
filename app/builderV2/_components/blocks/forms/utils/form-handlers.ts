/* eslint-disable @typescript-eslint/no-explicit-any */
import { Editor } from 'grapesjs'

export function updateFormButtons(editor: Editor) {
  const wrapper = editor.DomComponents.getWrapper()
  if (!wrapper) return

  const forms = wrapper.find('[data-gjs-type="custom-form"]')

  forms.forEach(form => {
    const steps = form.find('.form-step')
    if (steps.length === 0) return

    steps.forEach((step, index) => {
      const isFirstStep = index === 0
      const isLastStep = index === steps.length - 1
      const buttonContainer = step.find('.step-buttons')[0]

      if (!buttonContainer) return
      buttonContainer.empty()
      const buttons = []

      if (!isFirstStep) {
        buttons.push({
          tagName: 'button',
          content: 'Previous',
          attributes: {
            type: 'button',
            class: 'prev-step-btn'
          }
        })
      }

      if (isLastStep) {
        buttons.push({
          tagName: 'button',
          content: 'Submit',
          attributes: {
            type: 'submit',
            class: 'submit-btn'
          }
        })
      } else {
        buttons.push({
          tagName: 'button',
          content: 'Next',
          attributes: {
            type: 'button',
            class: 'next-step-btn submit-btn'
          }
        })
      }

      buttonContainer.append(buttons)
    })
  })
}

export function initializeFormNavigation(editor: Editor) {
  editor.on('component:selected', component => {
    if (
      component &&
      (component.get('type') === 'custom-form' ||
        component.closest('[data-gjs-type="custom-form"]'))
    ) {
      const formEl =
        component.view.el.closest('.custom-form-container') || component.view.el
      const nextButtons = formEl.querySelectorAll('.next-step-btn')
      const prevButtons = formEl.querySelectorAll('.prev-step-btn')

      nextButtons.forEach((btn: any) => {
        const newBtn = btn.cloneNode(true)
        if (btn.parentNode) btn.parentNode.replaceChild(newBtn, btn)

        newBtn.addEventListener('mousedown', (e: any) => {
          e.stopPropagation()
        })

        newBtn.addEventListener('click', (e: any) => {
          e.stopPropagation()
          e.preventDefault()

          const currentStep = newBtn.closest('.form-step')
          if (!currentStep) return

          const stepNum = parseInt(currentStep.dataset.step)
          const form = currentStep.closest('form')
          const formContainer = form.closest('.custom-form-container')
          const nextStep = form.querySelector(
            `.form-step[data-step="${stepNum + 1}"]`
          )

          if (nextStep) {
            currentStep.classList.remove('active')
            nextStep.classList.add('active')

            const progressSteps = formContainer.querySelectorAll(
              '.form-progress .step'
            )
            progressSteps.forEach((step: any) => {
              const progressStepNum = parseInt(step.dataset.step)
              if (progressStepNum <= stepNum + 1) {
                step.classList.add('active')
              }
            })
          }
        })
      })

      prevButtons.forEach((btn: any) => {
        const newBtn = btn.cloneNode(true)
        if (btn.parentNode) btn.parentNode.replaceChild(newBtn, btn)

        newBtn.addEventListener('mousedown', (e: any) => {
          e.stopPropagation()
        })

        newBtn.addEventListener('click', (e: any) => {
          e.stopPropagation()
          e.preventDefault()

          const currentStep = newBtn.closest('.form-step')
          if (!currentStep) return

          const stepNum = parseInt(currentStep.dataset.step)
          const form = currentStep.closest('form')
          const formContainer = form.closest('.custom-form-container')
          const prevStep = form.querySelector(
            `.form-step[data-step="${stepNum - 1}"]`
          )

          if (prevStep) {
            currentStep.classList.remove('active')
            prevStep.classList.add('active')

            const progressSteps = formContainer.querySelectorAll(
              '.form-progress .step'
            )
            progressSteps.forEach((step: any) => {
              const progressStepNum = parseInt(step.dataset.step)
              if (progressStepNum > stepNum - 1) {
                step.classList.remove('active')
              }
            })
          }
        })
      })
    }
  })

  editor.on('load', () => {
    const frameDoc = editor.Canvas.getDocument()

    const onClick = (e: any) => {
      const el = e.target
      if (
        el.tagName === 'LABEL' ||
        (el.tagName === 'H3' && el.closest('.form-step'))
      ) {
        const domCompWrap = editor.DomComponents.getWrapper()
        if (domCompWrap) {
          const component = domCompWrap
            .components()
            .filter(comp => comp.view?.el === el)[0]
          if (component) {
            editor.select(component)
            e.stopPropagation()
          }
        }
      }
    }

    frameDoc.addEventListener('click', onClick)

    editor.on('preview:on', () => {
      const script = frameDoc.createElement('script')
      script.textContent = `
        document.addEventListener('click', function(e) {
          if (e.target.matches('.next-step-btn')) {
            e.preventDefault();
            
            const currentStep = e.target.closest('.form-step');
            const stepNum = parseInt(currentStep.dataset.step);
            const form = currentStep.closest('form');
            const formContainer = form.closest('.custom-form-container');
            const nextStep = form.querySelector('.form-step[data-step="' + (stepNum + 1) + '"]');
            
            if (nextStep) {
              currentStep.classList.remove('active');
              nextStep.classList.add('active');
              
              const progressSteps = formContainer.querySelectorAll('.form-progress .step');
              progressSteps.forEach(step => {
                const progressStepNum = parseInt(step.dataset.step);
                if (progressStepNum <= stepNum + 1) {
                  step.classList.add('active');
                }
              });
            }
          }
          
          if (e.target.matches('.prev-step-btn')) {
            e.preventDefault();
            
            const currentStep = e.target.closest('.form-step');
            const stepNum = parseInt(currentStep.dataset.step);
            const form = currentStep.closest('form');
            const formContainer = form.closest('.custom-form-container');
            const prevStep = form.querySelector('.form-step[data-step="' + (stepNum - 1) + '"]');
            
            if (prevStep) {
              currentStep.classList.remove('active');
              prevStep.classList.add('active');
              
              const progressSteps = formContainer.querySelectorAll('.form-progress .step');
              progressSteps.forEach(step => {
                const progressStepNum = parseInt(step.dataset.step);
                if (progressStepNum > stepNum - 1) {
                  step.classList.remove('active');
                }
              });
            }
          }
        });
      `

      frameDoc.body.appendChild(script)
    })
  })
}
