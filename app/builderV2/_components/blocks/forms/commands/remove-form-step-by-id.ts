import { Editor } from 'grapesjs'
import { FormStateManager } from '../utils/state-manager'
import { updateFormButtons } from '../utils/form-handlers'

export function registerRemoveStepByNameCommand(
    editor: Editor,
    stateManager: FormStateManager
  ) {
    editor.Commands.add('remove-form-step-by-name', {
      run: (editor, sender, options = {}) => {
        const { stepName } = options;
        const formComponent = stateManager.getFormComponent();
  
        if (!formComponent) {
          console.error('No form component found');
          return false;
        }
  
        if (!stepName) {
          console.error('No stepName provided');
          return false;
        }
  
        try {
          // Find the form step and progress step with the given name
          const formSteps = formComponent.find('.form-step');
          const progressSteps = formComponent.find('.form-progress .step');

          
          // Find the index by matching the label/content
          const stepIndex = formSteps.findIndex(step => {
              // Find the heading or label inside the step
              const heading = step.find('h3')[0] || step.find('label')[0];
              const content = heading?.get('content') || '';
              return content === stepName;
            });
            console.log({formSteps, stepIndex})
  
          if (stepIndex === -1) {
            console.error(`No form step found with name "${stepName}"`);
            return false;
          }
  
          // Remove the form step
          formSteps[stepIndex].remove();
  
          // Remove the corresponding progress step
          if (progressSteps[stepIndex]) {
            progressSteps[stepIndex].remove();
          }
  
          // Re-number remaining steps and progress indicators
          const updatedFormSteps = formComponent.find('.form-step');
          const updatedProgressSteps = formComponent.find('.form-progress .step');

          console.log({updatedFormSteps, updatedProgressSteps})
  
          updatedFormSteps.forEach((step, index) => {
            const newStepNum = index + 1;
            step.addAttributes({ 'data-step': newStepNum.toString() });
  
            if (index < updatedProgressSteps.length) {
              updatedProgressSteps[index].addAttributes({
                'data-step': newStepNum.toString()
              });
              const stepSpan = updatedProgressSteps[index].find('span')[0];
              if (stepSpan) {
                stepSpan.set('content', `Step ${newStepNum}`);
              }
            }
          });
  
          // Update buttons on the last step
          if (updatedFormSteps.length > 0) {
            const lastStep = updatedFormSteps[updatedFormSteps.length - 1];
            const buttonContainer = lastStep.find('.step-buttons')[0];
  
            if (buttonContainer) {
              const nextBtn = buttonContainer.find('.next-step-btn')[0];
  
              if (nextBtn) {
                nextBtn.set({
                  attributes: {
                    type: 'submit',
                    class: 'submit-btn'
                  },
                  content: 'Submit'
                });
              }
            }
          }
  
          editor.select(formComponent);
          updateFormButtons(editor);
          return true;
        } catch (error) {
          console.error('Error removing step by name:', error);
          return false;
        }
      }
    });
  }
