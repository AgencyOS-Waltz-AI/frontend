import { Editor, Component } from 'grapesjs'

export class FormStateManager {
  private editor: Editor
  private formComponent: Component | null = null

  constructor(editor: Editor) {
    this.editor = editor
  }

  setFormComponent(component: Component) {
    this.formComponent = component
    // console.log('Form component set in state manager:', component.get('type'))
  }

  getFormComponent(): Component | null {
    return this.formComponent
  }

  getStepCount(): number {
    if (!this.formComponent) return 0
    if (!this.formComponent.view) return 0

    const el = this.formComponent.view.el
    const formSteps = el.querySelectorAll('.form-step')
    // console.log('Getting form component:', this.formComponent.get('type'))
    return formSteps.length
  }

  addStep() {
    if (!this.formComponent) return
    if (!this.formComponent.view) return

    const formEl = this.formComponent.view.el
    const form = formEl.querySelector('form')
    if (!form) return

    const steps = form.querySelectorAll('.form-step')
    const stepsCount = steps.length
    const newStepNum = stepsCount + 1

    const progressContainer = formEl.querySelector('.form-progress')
    if (progressContainer) {
      const newProgressStep = document.createElement('div')
      newProgressStep.className = 'step'
      newProgressStep.dataset.step = newStepNum.toString()
      newProgressStep.innerHTML = `<span>Step ${newStepNum}</span>`
      progressContainer.appendChild(newProgressStep)
    }

    if (stepsCount > 0) {
      const lastStep = steps[stepsCount - 1]
      const lastStepButtons = lastStep.querySelector('.step-buttons')
      if (lastStepButtons) {
        const submitBtn = lastStepButtons.querySelector('.submit-btn')
        if (submitBtn) {
          submitBtn.outerHTML = `<button type="button" class="next-step-btn">Next</button>`
        }
      }
    }

    const newStep = document.createElement('div')
    newStep.className = 'form-step'
    newStep.dataset.step = newStepNum.toString()
    newStep.innerHTML = `
      <h3>Step ${newStepNum}</h3>
      <div class="form-group">
        <label for="field${newStepNum}">Field ${newStepNum}</label>
        <input type="text" id="field${newStepNum}" name="field${newStepNum}" placeholder="Enter value">
      </div>
      <div class="step-buttons">
        ${newStepNum > 1 ? '<button type="button" class="prev-step-btn">Previous</button>' : ''}
        <button type="submit" class="submit-btn">Submit</button>
      </div>
    `

    form.appendChild(newStep)

    this.formComponent.set('content', formEl.innerHTML)

    setTimeout(() => {
      this.initializeStepNavigation()
    }, 100)
  }

  removeLastStep() {
    if (!this.formComponent) return
    if (!this.formComponent.view) return

    const formEl = this.formComponent.view.el
    const form = formEl.querySelector('form')
    if (!form) return

    const steps = form.querySelectorAll('.form-step')
    const progressSteps = formEl.querySelectorAll('.form-progress .step')

    if (steps.length <= 1) return

    const lastStep = steps[steps.length - 1]
    form.removeChild(lastStep)

    const progressContainer = formEl.querySelector('.form-progress')
    if (progressContainer && progressSteps.length > 0) {
      progressContainer.removeChild(progressSteps[progressSteps.length - 1])
    }

    const newLastStep = form.querySelectorAll('.form-step')[steps.length - 2]
    if (newLastStep) {
      const stepButtons = newLastStep.querySelector('.step-buttons')
      if (stepButtons) {
        const nextBtn = stepButtons.querySelector('.next-step-btn')
        if (nextBtn) {
          nextBtn.outerHTML = `<button type="submit" class="submit-btn">Submit</button>`
        }
      }
    }

    this.formComponent.set('content', formEl.innerHTML)

    setTimeout(() => {
      this.initializeStepNavigation()
    }, 100)
  }

  initializeStepNavigation() {
    if (!this.formComponent) return
    if (!this.formComponent.view) return

    const formEl = this.formComponent.view.el
    const form = formEl.querySelector('form')
    if (!form) return

    form.removeEventListener('click', this.handleFormNavigationClick)
    form.addEventListener('click', this.handleFormNavigationClick)
  }

  handleFormNavigationClick = (e: Event) => {
    const target = e.target as HTMLElement
    if (!target) return

    if (target.classList.contains('next-step-btn')) {
      e.preventDefault()
      const currentStep = target.closest('.form-step') as HTMLElement
      if (!currentStep) return

      const currentStepNum = parseInt(currentStep.dataset.step || '0')
      const nextStepNum = currentStepNum + 1
      this.navigateToStep(nextStepNum)
    }

    if (target.classList.contains('prev-step-btn')) {
      e.preventDefault()
      const currentStep = target.closest('.form-step') as HTMLElement
      if (!currentStep) return

      const currentStepNum = parseInt(currentStep.dataset.step || '0')
      const prevStepNum = currentStepNum - 1
      if (prevStepNum > 0) {
        this.navigateToStep(prevStepNum)
      }
    }
  }

  navigateToStep(stepNum: number) {
    if (!this.formComponent) return
    if (!this.formComponent.view) return

    const formEl = this.formComponent.view.el
    const form = formEl.querySelector('form')
    if (!form) return

    const steps = form.querySelectorAll('.form-step')
    steps.forEach(step => step.classList.remove('active'))

    const targetStep = form.querySelector(`.form-step[data-step="${stepNum}"]`)
    if (targetStep) {
      targetStep.classList.add('active')
    }

    const progressSteps = formEl.querySelectorAll('.form-progress .step')
    progressSteps.forEach(step => {
      const stepNumber = parseInt(step.getAttribute('data-step') || '0')
      if (stepNumber <= stepNum) {
        step.classList.add('active')
      } else {
        step.classList.remove('active')
      }
    })
  }
}
