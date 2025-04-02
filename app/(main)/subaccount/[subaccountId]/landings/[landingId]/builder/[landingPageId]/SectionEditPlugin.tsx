import { editSection } from "@/app/builder/_components/chatbox/utils/api";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default (editor: any) => {
    editor.Commands.add('section-edit', {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      run: function(editor: any) {
        const modal = document.createElement('div');
        modal.className = 'section-edit-modal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]';
        modal.innerHTML = `
          <div class="bg-white rounded-lg p-6 w-full max-w-md">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg font-semibold">Edit Section</h3>
              <button id="close-modal" class="text-gray-500 hover:text-gray-700">×</button>
            </div>
            <div class="mb-4">
              <textarea
                id="edit-prompt"
                rows="4"
                class="w-full border border-gray-300 rounded-md p-2"
                placeholder="Describe your changes for this section..."
              ></textarea>
            </div>
            <div id="edit-status" class="mb-4 text-gray-600 text-sm hidden">
              <div class="flex items-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Updating your section...</span>
              </div>
            </div>
            <div id="error-message" class="hidden mb-4 text-red-500 text-sm"></div>
            <div class="flex justify-end gap-2">
              <button id="cancel-edit" class="px-4 py-2 bg-gray-200 text-gray-800 rounded-md">Cancel</button>
              <button id="submit-edit" class="px-4 py-2 bg-blue-600 text-white rounded-md">Update</button>
            </div>
          </div>
        `;
        
        document.body.appendChild(modal);
        
        const closeModal = () => document.body.removeChild(modal);
        document.getElementById('close-modal')?.addEventListener('click', closeModal);
        document.getElementById('cancel-edit')?.addEventListener('click', closeModal);
        
        document.getElementById('submit-edit')?.addEventListener('click', async () => {
          const editPromptEl = document.getElementById('edit-prompt') as HTMLTextAreaElement;
          const errorMessageEl = document.getElementById('error-message');
          const statusEl = document.getElementById('edit-status');
          
          if (!editPromptEl || !editPromptEl.value.trim()) return;
          
          if (errorMessageEl) {
            errorMessageEl.textContent = '';
            errorMessageEl.classList.add('hidden');
          }
          
          if (statusEl) {
            statusEl.classList.remove('hidden');
          }
          
          const submitBtn = document.getElementById('submit-edit');
          if (submitBtn) {
            submitBtn.classList.add('opacity-50');
          }
          
          try {
            const selectedComponent = editor.getSelected();
            if (!selectedComponent) throw new Error('No section selected');
            
            const sectionHtml = selectedComponent.toHTML();
            const currentHtml = editor.getHtml();
            
            const response = await editSection({
              original_prompt: "Create a professional website",
              edit_request: editPromptEl.value.trim(),
              section_html: sectionHtml,
              current_html: currentHtml
            });
            
            if (response.error) {
              throw new Error(response.error);
            }
            
            // Check if we got updated section HTML from the API
            if (response.updated_section_html) {
              // First, handle styles
              if (response.updated_styles) {
                // Look for existing style tag with the same section ID reference
                const sectionId = selectedComponent.getAttributes().id;
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const existingStyles = editor.getWrapper().find('style').filter((style: any) => {
                  return style.get('content')?.includes(`#${sectionId}`) || false;
                });
                
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                existingStyles.forEach((style: any) => style.remove());
                
                // Add the new styles
                const styleComp = editor.addComponents(`<style>${response.updated_styles}</style>`)[0];
                const head = editor.getWrapper().find('head')[0];
                if (head) head.append(styleComp);
              }
              
              // Replace the section with updated HTML
              selectedComponent.replaceWith(response.updated_section_html);
              
              // Handle scripts
              if (response.updated_scripts) {
                // Look for existing scripts with similar functionality
                const existingScripts = editor.getWrapper().find('script');
                const newScript = response.updated_scripts;
                
                // Simple heuristic to avoid duplicate scripts
                let duplicateFound = false;
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                existingScripts.forEach((script: any) => {
                  const scriptContent = script.get('content') || '';
                  // Check if scripts are similar (simple check)
                  if (scriptContent.length > 0 && 
                      newScript.includes(scriptContent.substring(0, Math.min(50, scriptContent.length)))) {
                    script.remove();
                    duplicateFound = true;
                  }
                });
                
                if (!duplicateFound) {
                  const scriptComp = editor.addComponents(`<script>${response.updated_scripts}</script>`)[0];
                  const body = editor.getWrapper().find('body')[0];
                  if (body) body.append(scriptComp);
                }
              }
              
              closeModal();
              editor.Modal.close();
            } 
            // Fallback for backward compatibility
            else if (response.updated_html) {
              editor.setComponents(response.updated_html);
              closeModal();
            } 
            else {
              throw new Error('Invalid response from server - missing updated HTML');
            }
          } catch (error) {
            console.error('Error updating section:', error);
            
            if (errorMessageEl) {
              errorMessageEl.textContent = error instanceof Error 
                ? error.message 
                : 'Unknown error occurred';
              errorMessageEl.classList.remove('hidden');
            }
            
            if (statusEl) {
              statusEl.classList.add('hidden');
            }
          } finally {
            if (submitBtn) {
              submitBtn.classList.remove('opacity-50');
              submitBtn.textContent = 'Update';
            }
          }
        });
      }
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    editor.on('component:selected', (component: any) => {
      const tagName = component.get('tagName');
      if (tagName === 'section') {
        const toolbar = component.get('toolbar') || [];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (!toolbar.some((item: any) => item.command === 'section-edit')) {
          component.set('toolbar', [
            ...toolbar,
            {
              command: 'section-edit',
              label: '✏️',
              tooltip: 'Edit with AI'
            }
          ]);
        }
      }
    });
  };