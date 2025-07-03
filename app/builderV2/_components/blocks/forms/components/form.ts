/* eslint-disable */
import { Editor, Component } from 'grapesjs'
import { FormStateManager } from '../utils/state-manager'
import { getFromLocalStorage } from '@/lib/local-storage'
import { any } from 'zod'
import { getRegionBasedBaseUrlFromUserRegion } from '@/utils/urls'

interface TagObject {
  emailCampaignTagId: string
  tagName: string
}

// Create a mutable reference object
const selectedTagsRef = {
  current: [] as TagObject[]
}

export function registerFormComponent(
  editor: Editor,
  stateManager: FormStateManager,
  fetchTagsCallback: () => Promise<any>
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
          },
          {
            type: 'async-select-multiform',
            name: 'tag',
            label: 'Tags'
          },
          {
            type: 'steps-list',
            name: 'steps-list',
            label: 'Steps',
            value: ['Step 1'] // or dynamically set based on initial steps
          },
          {
            type: 'ghost-button',
            // name: 'add-step',
            // label: 'Add Step',
            text: 'Add New Step',
            full: false,
            command: 'add-form-step'
          },
          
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
              async function (this: HTMLFormElement, e: any) {
                e.preventDefault()

                try {
                  const formData = new FormData(this)
                  const jsonData = {} as any
                  formData.forEach((value, key) => {
                    jsonData[key] = value
                  })
                  const savedTags =
                    formContainer.getAttribute('data-tags') || '[]'
                  const parsedTags = JSON.parse(savedTags)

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
                    formData: jsonData,
                    agencyUserId: formContainer.getAttribute('agency_user_id'),
                    lpSource:
                      formContainer.getAttribute('lpSource') || 'notprovided',
                    formName,
                    tags: parsedTags
                    // sectionId
                  }

                  // console.log('Form submission data:', request_body)
                  const baseUrl = await getRegionBasedBaseUrlFromUserRegion()

                  fetch(`${baseUrl}/form/submit`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(request_body)
                  })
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

  // editor.TraitManager.addType('steps-list', {
  //   createInput({ trait, component }) {
  //     const container = document.createElement('div');
  //     container.style.display = 'flex';
  //     container.style.flexDirection = 'column';
  //     container.style.gap = '8px';
  
  //     // Helper to render the list
  //     const render = () => {
  //       // Always get the latest steps from component attributes
  //       let steps = component.get('attributes')?.['steps-list'] || [];
  //       console.log({steps})
  //       steps = Array.isArray(steps) ? steps : [];
  
  //       container.innerHTML = '';
  //       steps.forEach((step: string, idx: number) => {
  //         const row = document.createElement('div');
  //         row.style.display = 'flex';
  //         row.style.alignItems = 'center';
  //         row.style.gap = '8px';
  
  //         const input = document.createElement('input');
  //         input.type = 'text';
  //         input.value = step;
  //         input.style.flex = '1';
  //         input.style.backgroundColor = '#1e1e1e'
  //         input.readOnly = true
  //         input.oninput = (e) => {
  //           steps[idx] = input.value;
  //           updateTrait(steps);
  //         };
  
  //         // Lucide Trash SVG icon
  //         const del = document.createElement('span');
  //         del.innerHTML = `
  //           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash" viewBox="0 0 24 24">
  //             <path d="M3 6h18"/>
  //             <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  //             <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
  //             <path d="M10 11v6"/>
  //             <path d="M14 11v6"/>
  //           </svg>
  //         `;
  //         del.style.cursor = 'pointer';
  //         del.style.marginLeft = '8px';
  //         del.style.display = 'flex';
  //         del.style.alignItems = 'center';
  //         del.style.color = '#ff4d4f';
  //         del.title = 'Delete step';
  
  //         del.onclick = () => {

            

          

  //           const stepName = steps[idx]; 
  //           steps.splice(idx, 1);
  //           const renumberedSteps = steps.map((_: any, i: number) => `Step ${i + 1}`);

  //           updateTrait(renumberedSteps);
  //           if (stepName) {
  //             editor.runCommand('remove-form-step-by-name', { stepName });
  //           }
            
  //         };
  
  //         row.appendChild(input);
  //         row.appendChild(del);
  //         container.appendChild(row);
  //       });
  //     };
  //     // const render = () => {
  //     //   // Always get the latest steps from component attributes
  //     //   let steps = component.get('attributes')?.['steps-list'] || [];
  //     //   steps = Array.isArray(steps) ? steps : [];
      
  //     //   container.innerHTML = '';
      
  //     //   steps.forEach((step: string, idx: number) => {
  //     //     const row = document.createElement('div');
  //     //     row.style.display = 'flex';
  //     //     row.style.alignItems = 'center';
  //     //     row.style.gap = '8px';
  //     //     row.draggable = true;
  //     //     row.style.cursor = 'grab';
      
  //     //     // Drag handle (3 dots)
  //     //     const dragHandle = document.createElement('span');
  //     //     dragHandle.innerHTML = '&#8942;&#8942;'
  //     //     dragHandle.style.cursor = 'grab';
  //     //     dragHandle.style.fontSize = '18px';
  //     //     dragHandle.style.color = '#FFFFFF';
  //     //     dragHandle.style.marginRight = '8px';
  //     //     dragHandle.style.userSelect = 'none';
  //     //     // Optionally, only allow drag from the handle:
  //     //     dragHandle.addEventListener('mousedown', (e) => {
  //     //       row.draggable = true;
  //     //     });
      
  //     //     // Drag events (on row)
  //     //     row.addEventListener('dragstart', (e) => {
  //     //       e.dataTransfer?.setData('text/plain', idx.toString());
  //     //       row.style.opacity = '0.5';
  //     //     });
  //     //     row.addEventListener('dragend', () => {
  //     //       row.style.opacity = '1';
  //     //     });
  //     //     row.addEventListener('dragover', (e) => {
  //     //       e.preventDefault();
  //     //       row.style.background = '#333';
  //     //     });
  //     //     row.addEventListener('dragleave', () => {
  //     //       row.style.background = 'transparent';
  //     //     });
  //     //     row.addEventListener('drop', (e) => {
  //     //       e.preventDefault();
  //     //       row.style.background = 'transparent';
  //     //       const fromIdx = parseInt(e.dataTransfer?.getData('text/plain') || '-1', 10);
  //     //       if (fromIdx === -1 || fromIdx === idx) return;
  //     //       // Move the step
  //     //       const newSteps = [...steps];
  //     //       const [moved] = newSteps.splice(fromIdx, 1);
  //     //       newSteps.splice(idx, 0, moved);
  //     //       // Do NOT renumber here, just update order
  //     //       updateTrait(newSteps);
  //     //     });
      
  //     //     const input = document.createElement('input');
  //     //     input.type = 'text';
  //     //     input.value = step;
  //     //     input.style.flex = '1';
  //     //     input.style.backgroundColor = '#1D2126';
  //     //     input.style.color = '#FFFFFF';
  //     //     input.readOnly = true;
  //     //     input.oninput = (e) => {
  //     //       steps[idx] = input.value;
  //     //       updateTrait(steps);
  //     //     };
      
  //     //     // Trash icon SVG
  //     //     const del = document.createElement('span');
  //     //     del.innerHTML = `
  //     //       <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash" viewBox="0 0 24 24">
  //     //         <path d="M3 6h18"/>
  //     //         <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  //     //         <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
  //     //         <path d="M10 11v6"/>
  //     //         <path d="M14 11v6"/>
  //     //       </svg>
  //     //     `;
  //     //     del.style.cursor = 'pointer';
  //     //     del.style.marginLeft = '8px';
  //     //     del.style.display = 'flex';
  //     //     del.style.alignItems = 'center';
  //     //     del.style.color = '#ff4d4f';
  //     //     del.title = 'Delete step';
      
  //     //     del.onclick = () => {
  //     //       const stepName = steps[idx];
  //     //       steps.splice(idx, 1);
  //     //       // Renumber after delete only
  //     //       const renumberedSteps = steps.map((_: any, i: number) => `Step ${i + 1}`);
  //     //       updateTrait(renumberedSteps);
  //     //       if (stepName) {
  //     //         editor.runCommand('remove-form-step-by-name', { stepName });
  //     //       }
  //     //     };
      
  //     //     // Append in order: drag handle, input, delete icon
  //     //     row.appendChild(dragHandle);
  //     //     row.appendChild(input);
  //     //     row.appendChild(del);
  //     //     container.appendChild(row);
  //     //   });
  //     // };
  
  //     const updateTrait = (steps: string[]) => {
  //       trait.set('value', [...steps]);
  //       component.addAttributes({ 'steps-list': steps });
  //       render();
  //     };
  
  //     render();
  //     // Listen for attribute changes to re-render the trait UI
  //     component.on('change:attributes', render);
  
  //     return container;
  //   }
  // });


  // editor.TraitManager.addType('steps-list', {
  //   createInput({ trait, component }) {
  //     const container = document.createElement('div');
  //     container.style.display = 'flex';
  //     container.style.flexDirection = 'column';
  //     container.style.gap = '8px';
  
  //     const render = () => {
  //       // Always get the latest steps from component attributes
  //       let steps = component.get('attributes')?.['steps-list'] || [];
  //       steps = Array.isArray(steps) ? steps : [];
      
  //       container.innerHTML = '';
      
  //       steps.forEach((step: string, idx: number) => {
  //         const row = document.createElement('div');
  //         row.style.display = 'flex';
  //         row.style.alignItems = 'center';
  //         row.style.gap = '8px';
  //         row.draggable = true;
  //         row.style.cursor = 'grab';
      
  //         // Drag handle (3 dots)
  //         const dragHandle = document.createElement('span');
  //         dragHandle.innerHTML = '&#8942;&#8942;'
  //         dragHandle.style.cursor = 'grab';
  //         dragHandle.style.fontSize = '18px';
  //         dragHandle.style.color = '#FFFFFF';
  //         dragHandle.style.marginRight = '8px';
  //         dragHandle.style.userSelect = 'none';
          
  //         dragHandle.addEventListener('mousedown', (e) => {
  //           row.draggable = true;
  //         });
      
  //         // Drag events (on row)
  //         row.addEventListener('dragstart', (e) => {
  //           e.dataTransfer?.setData('text/plain', idx.toString());
  //           row.style.opacity = '0.5';
  //         });
          
  //         row.addEventListener('dragend', () => {
  //           row.style.opacity = '1';
  //         });
          
  //         row.addEventListener('dragover', (e) => {
  //           e.preventDefault();
  //           row.style.background = '#333';
  //         });
          
  //         row.addEventListener('dragleave', () => {
  //           row.style.background = 'transparent';
  //         });
          
  //         row.addEventListener('drop', (e) => {
  //           e.preventDefault();
  //           row.style.background = 'transparent';
  //           const fromIdx = parseInt(e.dataTransfer?.getData('text/plain') || '-1', 10);
  //           if (fromIdx === -1 || fromIdx === idx) return;
            
  //           // Move the step in the array
  //           const newSteps = [...steps];
  //           const [moved] = newSteps.splice(fromIdx, 1);
  //           newSteps.splice(idx, 0, moved);
            
  //           // Update trait and component
  //           updateTrait(newSteps);
            
  //           // Call the reorder command to update the actual form DOM
  //           editor.runCommand('reorder-form-steps', { newOrder: newSteps });
  //         });
      
  //         const input = document.createElement('input');
  //         input.type = 'text';
  //         input.value = step;
  //         input.style.flex = '1';
  //         input.style.backgroundColor = '#1D2126';
  //         input.style.color = '#FFFFFF';
  //         input.readOnly = true;
  //         input.oninput = (e) => {
  //           steps[idx] = input.value;
  //           updateTrait(steps);
  //         };
      
  //         // Trash icon SVG
  //         const del = document.createElement('span');
  //         del.innerHTML = `
  //           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash" viewBox="0 0 24 24">
  //             <path d="M3 6h18"/>
  //             <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  //             <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
  //             <path d="M10 11v6"/>
  //             <path d="M14 11v6"/>
  //           </svg>
  //         `;
  //         del.style.cursor = 'pointer';
  //         del.style.marginLeft = '8px';
  //         del.style.display = 'flex';
  //         del.style.alignItems = 'center';
  //         del.style.color = '#ff4d4f';
  //         del.title = 'Delete step';
      
  //         del.onclick = () => {
  //           const stepName = steps[idx];
  //           steps.splice(idx, 1);
  //           // Renumber after delete only
  //           const renumberedSteps = steps.map((_: any, i: number) => `Step ${i + 1}`);
  //           updateTrait(renumberedSteps);
  //           if (stepName) {
  //             editor.runCommand('remove-form-step-by-name', { stepName });
  //           }
  //         };
      
  //         // Append in order: drag handle, input, delete icon
  //         row.appendChild(dragHandle);
  //         row.appendChild(input);
  //         row.appendChild(del);
  //         container.appendChild(row);
  //       });
  //     };
  
  //     const updateTrait = (steps: string[]) => {
  //       trait.set('value', [...steps]);
  //       component.addAttributes({ 'steps-list': steps });
  //       render();
  //     };
  
  //     render();
  //     // Listen for attribute changes to re-render the trait UI
  //     component.on('change:attributes', render);
  
  //     return container;
  //   }
  // });

  // rename functionality
  // Replace the existing steps-list trait in your form.ts file with this updated version

editor.TraitManager.addType('steps-list', {
  createInput({ trait, component }) {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '8px';

    // Helper to render the list
    const render = () => {
      // Always get the latest steps from component attributes
      let steps = component.get('attributes')?.['steps-list'] || [];
      steps = Array.isArray(steps) ? steps : [];

      container.innerHTML = '';
      steps.forEach((step: string, idx: number) => {
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.alignItems = 'center';
        row.style.gap = '4px';

        

        const dragHandle = document.createElement('span');
        dragHandle.innerHTML = `<img src="/images/drag-builder.png" alt="Delete"  style="display: block;" />`;
        dragHandle.style.cursor = 'pointer';
        dragHandle.style.marginLeft = '8px';
        dragHandle.style.display = 'flex';
        dragHandle.style.alignItems = 'center';
        dragHandle.style.color = '#EB0004';
        dragHandle.title = 'Drag step';

        const input = document.createElement('input');
        input.type = 'text';
        input.value = step;
        input.style.flex = '1';
        input.style.backgroundColor = '#1D2126';
        input.style.color = '#ffffff';
        input.style.border = '1px solid #333';
        input.style.borderRadius = '8px';
        input.style.padding = '4px 8px';

        // Handle input changes with debouncing
        let timeoutId: NodeJS.Timeout;
        input.oninput = (e) => {
          clearTimeout(timeoutId);
          timeoutId = setTimeout(() => {
            const newValue = input.value.trim();
            if (newValue && newValue !== step) {
              // Update the steps array
              const updatedSteps = [...steps];
              updatedSteps[idx] = newValue;
              
              // Run the rename command
              editor.runCommand('rename-form-step', {
                oldStepName: step,
                newStepName: newValue,
                stepIndex: idx
              });
              
              // Update the trait
              updateTrait(updatedSteps);
            }
          }, 1000);
        };

        // Handle Enter key
        input.onkeydown = (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            input.blur(); // Trigger the blur event to save changes
          }
        };

        // Handle blur (when user clicks away or tabs out)
        input.onblur = () => {
          const newValue = input.value.trim();
          if (!newValue) {
            // If empty, revert to original value
            input.value = step;
          } else if (newValue !== step) {
            // Update the steps array
            const updatedSteps = [...steps];
            updatedSteps[idx] = newValue;
            
            // Run the rename command
            editor.runCommand('rename-form-step', {
              oldStepName: step,
              newStepName: newValue,
              stepIndex: idx
            });
            
            // Update the trait
            updateTrait(updatedSteps);
          }
        };

        // Lucide Trash SVG icon
        const del = document.createElement('span');
        del.innerHTML = `<img src="/images/trash-builder.png" alt="Delete" width="18" height="18" style="display: block;" />`;
        del.style.cursor = 'pointer';
        del.style.marginLeft = '8px';
        del.style.display = 'flex';
        del.style.alignItems = 'center';
        del.style.color = '#EB0004';
        del.title = 'Delete step';

        del.onclick = () => {
          const stepName = steps[idx]; 
          steps.splice(idx, 1);

          updateTrait(steps);
          if (stepName) {
            editor.runCommand('remove-form-step-by-name', { stepName });
          }
        };
        row.append(dragHandle)
        row.appendChild(input);
        row.appendChild(del);
        container.appendChild(row);
      });
    };

    const updateTrait = (steps: string[]) => {
      trait.set('value', [...steps]);
      component.addAttributes({ 'steps-list': steps });
      render();
    };

    render();
    // Listen for attribute changes to re-render the trait UI
    component.on('change:attributes', render);

    return container;
  }
});

  editor.TraitManager.addType('ghost-button', {
    createInput({ trait, component }) {
      const button = document.createElement('button')
      button.type = 'button'
      button.innerText = trait.get('text') || 'Orange Ghost'
      button.style.background = 'transparent'
      button.style.color = '#FE6434'
      button.style.padding = '0px'
      button.style.paddingTop = '-20px'
      button.style.fontWeight = '700';
      button.style.cursor = 'pointer'
      button.style.margin = '4px 0'

      button.addEventListener('mouseover', () => {
        button.style.color = '#fff'
      })
      button.addEventListener('mouseout', () => {
        button.style.background = 'transparent'
        button.style.color = '#ff8800'
      })

      button.onclick = () => {
        const command = trait.get('command')
        if (typeof command === 'string') {
          editor.runCommand(command, { component })
        }
      }

      return button
    }
  })

  editor.TraitManager.addType('async-select-multiform', {
    createInput({ trait, component }) {
      const container = document.createElement('div')
      container.className = 'tag-container'

      const selectedTagsRef: { current: TagObject[] } = { current: [] }

      // Selected tags display
      const selectedTagsDiv = document.createElement('div')
      selectedTagsDiv.className = 'selected-tags-container'
      selectedTagsDiv.style.display = 'flex'
      selectedTagsDiv.style.flexWrap = 'wrap'
      selectedTagsDiv.style.gap = '4px'
      selectedTagsDiv.style.marginBottom = '8px'

      const renderSelectedTags = () => {
        selectedTagsDiv.innerHTML = ''
        selectedTagsRef.current.forEach(tag => {
          const tagEl = document.createElement('div')
          tagEl.className = 'selected-tag'
          tagEl.style.backgroundColor = 'rgb(71 85 105)'
          tagEl.style.padding = '2px 8px'
          tagEl.style.borderRadius = '4px'
          tagEl.style.display = 'flex'
          tagEl.style.alignItems = 'center'
          tagEl.style.gap = '4px'

          const tagText = document.createElement('span')
          tagText.textContent = tag.tagName
          tagText.style.color = 'white'

          const deleteBtn = document.createElement('span')
          deleteBtn.textContent = '×'
          deleteBtn.style.color = 'white'
          deleteBtn.style.cursor = 'pointer'
          deleteBtn.style.marginLeft = '4px'

          deleteBtn.onclick = () => {
            const updatedTags = selectedTagsRef.current.filter(
              t => t.emailCampaignTagId !== tag.emailCampaignTagId
            )
            selectedTagsRef.current = updatedTags
            component.addAttributes({
              'data-tags': JSON.stringify(updatedTags)
            })
            renderSelectedTags()
          }

          tagEl.appendChild(tagText)
          tagEl.appendChild(deleteBtn)
          selectedTagsDiv.appendChild(tagEl)
        })
      }

      // Custom dropdown setup
      const dropdownContainer = document.createElement('div')
      dropdownContainer.className = 'custom-dropdown'
      dropdownContainer.style.position = 'relative'
      dropdownContainer.style.backgroundColor = '#1D2126'
      dropdownContainer.style.color = '#fff'
      dropdownContainer.style.padding = '8px'
      dropdownContainer.style.borderRadius = '8px'
      dropdownContainer.style.cursor = 'pointer'
      dropdownContainer.style.userSelect = 'none'
      // dropdownContainer.style.border = '1px solid #374151'

      const dropdownText = document.createElement('div')
      dropdownText.className = 'dropdown-text'
      dropdownText.style.color = '#FFFFFF'
      dropdownText.style.display = 'flex'
      dropdownText.style.alignItems = 'center'
      dropdownText.style.justifyContent = 'space-between'

      const textSpan = document.createElement('span')
      textSpan.textContent = 'Select a tag'

      const arrow = document.createElement('span')
      arrow.innerHTML = '&#9662;' // ▼
      arrow.style.marginLeft = '8px'
      arrow.style.fontSize = '12px'
      arrow.style.color = '#FFFFFF'

      dropdownText.appendChild(textSpan)
      dropdownText.appendChild(arrow)

      const dropdownMenu = document.createElement('div')
      dropdownMenu.className = 'dropdown-menu'
      dropdownMenu.style.position = 'absolute'
      dropdownMenu.style.top = '100%'
      dropdownMenu.style.left = '0'
      dropdownMenu.style.right = '0'
      dropdownMenu.style.backgroundColor = '#1f2937'
      dropdownMenu.style.border = '1px solid #374151'
      dropdownMenu.style.zIndex = '999'
      dropdownMenu.style.display = 'none'
      dropdownMenu.style.maxHeight = '150px'
      dropdownMenu.style.overflowY = 'auto'

      dropdownContainer.addEventListener('click', e => {
        e.stopPropagation()
        dropdownMenu.style.display =
          dropdownMenu.style.display === 'none' ? 'block' : 'none'
      })

      document.addEventListener('click', () => {
        dropdownMenu.style.display = 'none'
      })

      // Fetch tags
      fetchTagsCallback()
        .then(tags => {
          tags.forEach((tag: { label: string; value: string }) => {
            const item = document.createElement('div')
            item.textContent = tag.label
            item.style.padding = '8px'
            item.style.cursor = 'pointer'
            item.style.color = '#fff'
            item.addEventListener('mouseover', () => {
              item.style.backgroundColor = '#374151'
            })
            item.addEventListener('mouseout', () => {
              item.style.backgroundColor = 'transparent'
            })
            item.addEventListener('click', () => {
              const exists = selectedTagsRef.current.some(
                t => t.emailCampaignTagId === tag.value
              )
              if (!exists) {
                const newTag = {
                  emailCampaignTagId: tag.value,
                  tagName: tag.label
                }
                const updatedTags = [...selectedTagsRef.current, newTag]
                selectedTagsRef.current = updatedTags
                component.addAttributes({
                  'data-tags': JSON.stringify(updatedTags)
                })
                renderSelectedTags()
              }
              dropdownMenu.style.display = 'none'
            })
            dropdownMenu.appendChild(item)
          })
        })
        .catch(err => {
          console.error('Error loading tags:', err)
          const errorItem = document.createElement('div')
          errorItem.textContent = 'Error loading tags'
          errorItem.style.color = 'red'
          dropdownMenu.appendChild(errorItem)
        })

      // Load saved tags
      const savedTags = component.get('attributes')?.['data-tags'] || '[]'
      try {
        selectedTagsRef.current = JSON.parse(savedTags)
      } catch (e) {
        selectedTagsRef.current = savedTags
          .split(',')
          .map((tag: string) => tag.trim())
          .filter(Boolean)
          .map((tagName: string) => ({
            emailCampaignTagId: tagName,
            tagName: tagName
          }))
      }

      renderSelectedTags()

      dropdownContainer.appendChild(dropdownText)
      dropdownContainer.appendChild(dropdownMenu)

      container.appendChild(selectedTagsDiv)
      container.appendChild(dropdownContainer)

      return container
    }
  })
}
