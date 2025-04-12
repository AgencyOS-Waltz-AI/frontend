/* eslint-disable */
import { Editor, Component } from 'grapesjs'
import { FormStateManager } from '../utils/state-manager'
import { getFromLocalStorage } from '@/lib/local-storage'

export function registerFormComponent(
  editor: Editor,
  stateManager: FormStateManager
) {
  const domc = editor.DomComponents

  const agencyUserId = getFromLocalStorage('agencyUserId') || ''
  const pageId = getFromLocalStorage('pageId') || ''
  const landingPageId = getFromLocalStorage('landingPageId') || ''
  const emailCampaignTagId = getFromLocalStorage('emailCampaignTagId') || ''

  domc.addType('custom-form', {
    isComponent: el =>
      el.getAttribute && el.getAttribute('data-gjs-type') === 'custom-form',
    model: {
      defaults: {
        droppable: false,
        attributes: {
          'data-gjs-type': 'custom-form',
          'data-section-name': 'Custom Form',
          landing_page_id: landingPageId,
          page_id: pageId,
          agency_user_id: agencyUserId,
          email_campaign_tag_id: emailCampaignTagId
        },
        traits: [
          {
            type: 'text',
            name: 'form_name',
            label: 'Form Name',
            placeholder: 'Contact Form'
          },
          {
            type: 'select',
            name: 'form_type',
            label: 'Form Type',
            options: [
              { name: 'lead', value: 'Lead' },
              { name: 'customer', value: 'Customer' },
              { name: 'prospect', value: 'Prospect' }
            ]
          },
          {
            type: 'text',
            name: 'success_message',
            label: 'Success Message',
            placeholder: 'Thank you for your submission!'
          }
        ],
        script: function () {
          const formEl = this.querySelector('form')
          // eslint-disable-next-line @typescript-eslint/no-this-alias
          const formContainer = this

          const nextButtons = formContainer.querySelectorAll('.next-step-btn')
          const prevButtons = formContainer.querySelectorAll('.prev-step-btn')

          Array.from(nextButtons as NodeListOf<HTMLElement>).forEach(btn => {
            btn.addEventListener(
              'click',
              (e: { preventDefault: () => void; currentTarget: any }) => {
                e.preventDefault()

                const clickedBtn = e.currentTarget
                const currentStep = clickedBtn.closest('.form-step')
                if (!currentStep) return

                const stepNum = parseInt(
                  currentStep.getAttribute('data-step') || '0'
                )
                const form = currentStep.closest('form')
                if (!form) return

                const formContainer = form.closest('.custom-form-container')
                if (!formContainer) return

                const nextStep = form.querySelector(
                  `.form-step[data-step="${stepNum + 1}"]`
                )

                if (nextStep) {
                  currentStep.classList.remove('active')
                  nextStep.classList.add('active')

                  const progressSteps = formContainer.querySelectorAll(
                    '.form-progress .step'
                  )

                  Array.from(progressSteps as NodeListOf<HTMLElement>).forEach(
                    step => {
                      const progressStepNum = parseInt(
                        step.getAttribute('data-step') || '0'
                      )
                      if (progressStepNum <= stepNum + 1) {
                        step.classList.add('active')
                      }
                    }
                  )
                }
              }
            )
          })

          Array.from(prevButtons as NodeListOf<HTMLElement>).forEach(btn => {
            btn.addEventListener(
              'click',
              (e: { preventDefault: () => void; currentTarget: any }) => {
                e.preventDefault()

                const clickedBtn = e.currentTarget
                const currentStep = clickedBtn.closest('.form-step')
                if (!currentStep) return

                const stepNum = parseInt(
                  currentStep.getAttribute('data-step') || '0'
                )
                const form = currentStep.closest('form')
                if (!form) return

                const formContainer = form.closest('.custom-form-container')
                if (!formContainer) return

                const prevStep = form.querySelector(
                  `.form-step[data-step="${stepNum - 1}"]`
                )

                if (prevStep) {
                  currentStep.classList.remove('active')
                  prevStep.classList.add('active')

                  const progressSteps = formContainer.querySelectorAll(
                    '.form-progress .step'
                  )

                  Array.from(progressSteps as NodeListOf<HTMLElement>).forEach(
                    step => {
                      const progressStepNum = parseInt(
                        step.getAttribute('data-step') || '0'
                      )
                      if (progressStepNum > stepNum - 1) {
                        step.classList.remove('active')
                      }
                    }
                  )
                }
              }
            )
          })

          if (formEl) {
            formEl.addEventListener(
              'submit',
              function (this: HTMLFormElement, e: any) {
                e.preventDefault()

                try {
                  const formData = new FormData(this)
                  const jsonData = {} as any
                  formData.forEach((value, key) => {
                    jsonData[key] = value
                  })

                  // console.log('Form jsonData:', jsonData)

                  const sectionEl = formContainer.closest(
                    '[data-gjs-type="section"]'
                  )
                  const sectionId = sectionEl ? sectionEl.id : ''

                  const formName =
                    formContainer.getAttribute('form_name') || 'Multi Form'

                  const request_body = {
                    typeOf: formContainer.getAttribute('form_type') || 'Lead',
                    userEmail: jsonData.email || '',
                    emailCampaignTagId: formContainer.getAttribute(
                      'email_campaign_tag_id'
                    ),
                    tagName: formContainer.getAttribute('tagName') || '',
                    formData: jsonData,
                    agencyUserId: formContainer.getAttribute('agency_user_id'),
                    lpSource:
                      formContainer.getAttribute('lpSource') || 'notprovided',
                    formName
                    // sectionId
                  }

                  // console.log('Form submission data:', request_body)

                  fetch(
                    `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/form/submit`,
                    {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(request_body)
                    }
                  )
                    .then(response => {
                      if (response.ok) {
                        showToast(
                          formContainer.getAttribute('success_message') ||
                            'Data has been submitted',
                          true
                        )
                        this.reset()

                        const steps =
                          formContainer.querySelectorAll('.form-step')
                        steps.forEach((step: any) =>
                          step.classList.remove('active')
                        )
                        if (steps[0]) steps[0].classList.add('active')

                        const progressSteps = formContainer.querySelectorAll(
                          '.form-progress .step'
                        )
                        progressSteps.forEach((step: any, index: any) => {
                          if (index === 0) {
                            step.classList.add('active')
                          } else {
                            step.classList.remove('active')
                          }
                        })
                      } else {
                        response.json().then(data => {
                          let errorMessage = 'Submission failed'

                          if (typeof data.detail === 'string') {
                            errorMessage = data.detail
                          } else if (
                            Array.isArray(data.detail) &&
                            data.detail.length > 0
                          ) {
                            errorMessage = data.detail[0]?.msg || errorMessage
                          }
                          showToast(errorMessage, false)
                        })
                      }
                    })
                    .catch(error => {
                      console.error('Form submission error:', error)
                      showToast('Error occurred while saving data', false)
                    })
                } catch (error) {
                  showToast('Error occurred while saving data', false)
                  console.error(error)
                }

                function showToast(message: any, isSuccess: any) {
                  const toast = document.createElement('div')
                  toast.className = isSuccess
                    ? 'form-toast success'
                    : 'form-toast error'
                  toast.textContent = message
                  document.body.appendChild(toast)

                  setTimeout(() => {
                    toast.classList.add('show')
                  }, 100)

                  setTimeout(() => {
                    toast.classList.remove('show')
                    setTimeout(() => {
                      document.body.removeChild(toast)
                    }, 300)
                  }, 3000)
                }
              }
            )
          }
        }
      },
      init() {
        this.on('change:attributes', this.handleAttrChange)
      },
      handleAttrChange() {}
    },
    view: {
      init() {
        stateManager.setFormComponent(this.model as Component)
        this.listenTo(this.model, 'active', this.onActive)
      },
      onActive() {
        editor.Panels.getPanel('forms-panel')?.set('visible', true)
      },
      events: {
        dblclick: 'onDblClick'
      },
      onDblClick(e: any) {
        e.preventDefault()
        const formSteps = this.el.querySelectorAll('.form-step')
        if (formSteps.length > 0) {
          const firstInput = formSteps[0].querySelector('input, textarea')
          if (firstInput) {
            // console.log(firstInput)
          }
        }
      }
    }
  })
}
