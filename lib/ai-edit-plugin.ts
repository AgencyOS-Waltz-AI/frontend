import {
  CREDIT_COSTS,
  Feature
} from '@/app/(main)/ai-design-center/lib/constants'

/* eslint-disable @typescript-eslint/no-explicit-any */
interface AIEditOptions {
  apiEndpoint: string;
  [key: string]: any;
}

interface GrapesJSComponent {
  id?: string;
  cid?: string;
  get(property: string): any;
  set(property: string, value: any): any;
  set(properties: Record<string, any>): any;
  getStyle(): Record<string, string>;
  setStyle(style: Record<string, string>): any;
  toJSON(): any;
  parent(): GrapesJSComponent | null;
  components(): {
    models: GrapesJSComponent[];
    indexOf(component: GrapesJSComponent): number;
    remove(component: GrapesJSComponent): any;
    add(component: any, options?: { at?: number }): GrapesJSComponent;
  };
  view: {
    render(): void;
  };
}

interface GrapesJSEditor {
  on(event: string, callback: (component: GrapesJSComponent) => void): void;
  Commands: {
    add(name: string, command: { run: (editor: GrapesJSEditor) => void }): void;
    remove(name: string): void;
  };
  getSelected(): GrapesJSComponent | null;
  Components: {
    getById(id: string): GrapesJSComponent | null;
  };
  Modal: {
    open(options: { title: string; content: HTMLElement }): void;
    close(): void;
  };
  select(component: GrapesJSComponent | null): void;
}

const AIEditPlugin = (editor: GrapesJSEditor, opts: Partial<AIEditOptions> = {}) => {
  const options: AIEditOptions = {
    apiEndpoint: '/api/edit',
    ...opts
  };

  editor.on('component:selected', (component: GrapesJSComponent) => {
    if (!component) return;

    const tagName = component.get('tagName')
    const parent = component.parent()
    const parentTagName = parent ? parent.get('tagName') : null
    if(tagName === 'section' || tagName === 'header' || parentTagName === 'section'){
      return;
    }

    const defaultToolbar = component.get('toolbar') || [];
    const hasAiButton = defaultToolbar.some((item: { id: string }) => item.id === 'ai-edit');
    
    if (!hasAiButton) {
      component.set('toolbar', [
        ...defaultToolbar,
        {
          id: 'ai-edit',
          command: 'ai-edit-command',
          label: 'AI',
          attributes: { title: 'Edit with AI' }
        },
        {
          id: 'ai-credits',
          command: () => { },
          label: `
                <div class="inline-flex items-center gap-1.5 bg-transparent border border-white/50 rounded-[8px] h-5 min-w-[44px] justify-center">
                   <img 
                      src="/images/buildericon.png" 
                      alt="credits" 
                      className="w-[16px] h-[16px]"
                    />
                  <span class="text-xs text-white font-medium leading-none opacity-90">${CREDIT_COSTS[Feature.WEB_PAGE_EDITING]}</span>
                </div>
          `,
          tooltip: 'AI Credits Left',
          attributes: {
            class: 'ai-credit-badge gjs-toolbar-item'
          }
        }
      ]);
    }
  });

  editor.Commands.add('ai-edit-command', {
    run: (editor: GrapesJSEditor) => {
      const selected = editor.getSelected();
      if (!selected) return;
      
      // Access both id and cid correctly
      let componentId = selected.get('id');
      
      // If no id is found, try to get cid directly or via get()
      if (!componentId) {
        componentId = selected.cid || selected.get('cid') || '';
      }
      
      if (!componentId) return;
      
      // Always use the selected component directly
        showAIEditModalWithComponent(editor, selected, componentId);
    }
  });
  
  function showAIEditModalWithComponent(editor: GrapesJSEditor, component: GrapesJSComponent, componentId: string) {
    if (!component) return;
    
    const modalContent = document.createElement('div');
    modalContent.innerHTML = `
      <div style="padding:15px;font-family:system-ui,sans-serif;">
        <h3 style="margin:0 0 15px;font-size:18px;">AI Edit</h3>
        <textarea id="ai-edit-instruction" style="width:100%;padding:12px;min-height:120px;border:1px solid #4F5D75;border-radius:4px;margin-bottom:15px;font-family:inherit;font-size:16px;color:#000;background-color:#fff;" placeholder="Describe how you want to edit this element..."></textarea>
        <div id="ai-edit-examples" style="font-size:12px;color:white;margin-bottom:10px;">
          Examples: "Make the background blue", "Change text to 'Hello World'", "Add a shadow effect", "Center this element"
        </div>
        <div id="ai-edit-status" style="margin-bottom:15px;color:#673AB7;display:none;"></div>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button id="ai-edit-cancel" style="padding:8px 12px;border:1px solid #ddd;background:#535c63;color:white;border-radius:3px;cursor:pointer;">Cancel</button>
          <button id="ai-edit-submit" style="padding:8px 12px;border:none;background:#FE6434;color:white;border-radius:3px;cursor:pointer;">Update For ${CREDIT_COSTS[Feature.WEB_PAGE_EDITING]} Credits</button>
        </div>
      </div>
    `;
    
    editor.Modal.open({
      title: 'Edit with AI',
      content: modalContent
    });
    
    const cancelBtn = document.getElementById('ai-edit-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        editor.Modal.close();
      });
    }
    
    const submitBtn = document.getElementById('ai-edit-submit') as HTMLButtonElement | null;
    const instructionElement = document.getElementById('ai-edit-instruction') as HTMLTextAreaElement | null;
    const statusEl = document.getElementById('ai-edit-status');
    
    if (submitBtn && instructionElement && statusEl) {
      submitBtn.addEventListener('click', async () => {
        const instruction = instructionElement.value || '';
        if (!instruction) return;
        
        const originalText = submitBtn.textContent || '';
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;
        statusEl.style.display = 'block';
        statusEl.textContent = 'Analyzing your request...';
        
        try {
          const componentData = component.toJSON();
          
          const response = await fetch(options.apiEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              component: componentData,
              elementId: componentId,
              instruction,
            }),
          });
          
          const data = await response.json();
          
          if (!response.ok) {
            throw new Error(data.error || `Server responded with ${response.status}`);
          }
          
          if (data.success && data.component) {
            statusEl.textContent = 'Applying changes...';
            
            try {
              // Keep track of the original component for safety
              component.toJSON();
              
              // Apply the changes using our safer updateComponent function
              updateComponent(component, data.component, instruction);
              
              // Force a re-render
              component.view.render();
              
              // Trigger a reselection to update the UI
              editor.select(null);
              setTimeout(() => {
                const sameComponent = editor.Components.getById(componentId);
                if (sameComponent) {
                  editor.select(sameComponent);
                } else {
                  // If we somehow lost the component, try to find it by parent
                  console.warn('Component not found after update, trying to locate it');
                  const parent = component.parent();
                  if (parent) {
                    editor.select(parent);
                    setTimeout(() => editor.select(component), 50);
                  }
                }
                  editor.Modal.close();
                }, 100);
              
            } catch (updateError) {
              console.error('Error updating component:', updateError);
              statusEl.textContent = `Error applying changes: ${updateError instanceof Error ? updateError.message : 'Unknown error'}`;
              statusEl.style.color = 'red';
              
              submitBtn.textContent = originalText;
              submitBtn.disabled = false;
            }
          } else {
            throw new Error('Failed to generate component updates');
          }
        } catch (error) {
          console.error('Error processing your request:', error);
          statusEl.textContent = `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
          statusEl.style.color = 'red';
          
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
      });
    }
  }
  
  function parseStyleAttribute(styleString: string): Record<string, string> {
    if (!styleString) return {};
    
    const result: Record<string, string> = {};
    const styles = styleString.split(';');
    
    for (const style of styles) {
      if (!style.trim()) continue;
      const parts = style.split(':');
      if (parts.length >= 2) {
        const property = parts[0].trim();
        const value = parts.slice(1).join(':').trim();
        
        if (property && value) {
          result[property] = value;
        }
      }
    }
    
    return result;
  }
  
  function isTextElement(type: string, attributes: any): boolean {
    return type === 'text' || 
           type === 'paragraph' || 
           type === 'header' || 
           type === 'link' || 
           type === 'button' ||
           type === 'a' ||
           type === 'nav-item' ||
           (attributes.tagName && ['A', 'BUTTON', 'NAV', 'LI', 'SPAN'].includes(
             (attributes.tagName || '').toUpperCase()));
  }
  
  function updateComponent(component: GrapesJSComponent, updatedData: any, instruction: string): void {
    // Store original properties before making any changes
    const originalStyle = component.getStyle();
    const originalAttributes = component.get('attributes') || {};
    const originalClasses = component.get('classes') || [];
    const originalType = component.get('type');
    const originalContent = component.get('content');
    
    try {
      // Check if this is a form element
      const isFormElement = originalType === 'form' || 
                            originalType === 'input' || 
                            originalType === 'select' || 
                            originalType === 'textarea' || 
                            originalType === 'button' ||
                            (originalAttributes.tagName && 
                            ['FORM', 'INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(
                              (originalAttributes.tagName || '').toUpperCase()));
      
      // Check if this is a link or navigation element
      const isLinkOrNav = originalType === 'link' || 
                          originalType === 'a' || 
                          originalType === 'nav-item' ||
                          (originalAttributes.tagName && 
                          ['A', 'NAV', 'LI'].includes((originalAttributes.tagName || '').toUpperCase()));
      
      // Categorize the instruction to decide how to apply updates
      const isStyleUpdate = instruction.toLowerCase().includes('style') || 
                            instruction.toLowerCase().includes('color') || 
                            instruction.toLowerCase().includes('background') ||
                            instruction.toLowerCase().includes('font') ||
                            instruction.toLowerCase().includes('margin') ||
                            instruction.toLowerCase().includes('padding') ||
                            instruction.toLowerCase().includes('border') ||
                            instruction.toLowerCase().includes('shadow') ||
                            instruction.toLowerCase().includes('width') ||
                            instruction.toLowerCase().includes('height');
                            
      const isContentUpdate = instruction.toLowerCase().includes('text') || 
                              instruction.toLowerCase().includes('content') ||
                              instruction.toLowerCase().includes('write') ||
                              instruction.toLowerCase().includes('change the wording');
                              
      const isStructuralUpdate = instruction.toLowerCase().includes('add') ||
                                instruction.toLowerCase().includes('remove') ||
                                instruction.toLowerCase().includes('insert') ||
                                instruction.toLowerCase().includes('delete') ||
                                instruction.toLowerCase().includes('create');
      
      // 1. Handle style updates - Most common and safest
      if (isStyleUpdate || updatedData.attributes?.style) {
        const newStyle = updatedData.attributes?.style ? 
                          parseStyleAttribute(updatedData.attributes.style) : 
                          {};
                          
        // Merge styles, but for style-specific updates, prioritize new styles
        component.setStyle(isStyleUpdate ? 
          { ...originalStyle, ...newStyle } : 
          { ...newStyle, ...originalStyle }
        );
      }
      
      // 2. Handle content updates with special handling for specific elements
      if (isContentUpdate || updatedData.content !== undefined) {
        // Special handling for links and navigation
        if (isLinkOrNav && updatedData.content !== undefined) {
          // Direct content update
          component.set('content', updatedData.content);
          
          // Update any child components
          if (component.components().models && component.components().models.length > 0) {
            component.components().models.forEach((model: GrapesJSComponent) => {
              model.set('content', updatedData.content);
            });
          }
          
          // Also check for special link attributes
          const attrs = component.get('attributes') || {};
          if (instruction.toLowerCase().includes('title')) {
            component.set('attributes', { ...attrs, title: updatedData.content });
          }
          
          // For links with special data attributes
          if (attrs['data-text'] !== undefined) {
            component.set('attributes', { ...attrs, 'data-text': updatedData.content });
          }
          
          // For href changes
          if (instruction.toLowerCase().includes('link') || instruction.toLowerCase().includes('url')) {
            if (updatedData.attributes && updatedData.attributes.href) {
              component.set('attributes', { ...attrs, href: updatedData.attributes.href });
            }
          }
        }
        // Form elements handling
        else if (isFormElement) {
    if (updatedData.content) {
            const attrs = component.get('attributes') || {};
            
            // For inputs, prefer appropriate attribute updates
            if (originalType === 'input' || originalAttributes.tagName?.toUpperCase() === 'INPUT') {
              // For text inputs, update value
              if (!attrs.type || attrs.type === 'text' || attrs.type === 'email' || attrs.type === 'password') {
                component.set('attributes', { ...attrs, value: updatedData.content });
              } else if (attrs.type === 'button' || attrs.type === 'submit') {
                // Special handling for submit buttons
                component.set('attributes', { ...attrs, value: updatedData.content });
                // Also set content for button inputs (important for submit buttons)
                component.set('content', updatedData.content);
                
                // Force direct HTML update for stubborn submit buttons
                try {
                  // Access the element using the view in a type-safe way
                  const viewEl = (component.view as any).el;
                  if (viewEl) {
                    if ('value' in viewEl) viewEl.value = updatedData.content;
                    if (viewEl.innerHTML !== undefined) viewEl.innerHTML = updatedData.content;
                  }
                } catch (e) {
                  console.warn('Failed to update submit button directly:', e);
                }
              } else {
                // For other inputs, update placeholder if content change requested
                component.set('attributes', { ...attrs, placeholder: updatedData.content });
              }
            } else if (originalType === 'textarea' || originalAttributes.tagName?.toUpperCase() === 'TEXTAREA') {
              // For textareas, set both content and value
              component.set('content', updatedData.content);
              component.set('attributes', { ...attrs, value: updatedData.content });
            } else if (originalType === 'button' || originalAttributes.tagName?.toUpperCase() === 'BUTTON') {
              // For buttons, update content with multiple approaches
              component.set('content', updatedData.content);
              
              // Check if this is a submit button
              const isSubmitButton = attrs.type === 'submit' || 
                                    instruction.toLowerCase().includes('submit') ||
                                    component.get('content')?.toLowerCase().includes('submit') ||
                                    component.get('content')?.toLowerCase().includes('send');
              
              if (isSubmitButton) {
                // Additional attributes for submit buttons
                component.set('attributes', { 
                  ...attrs, 
                  'data-text': updatedData.content,
                  text: updatedData.content,
                  title: updatedData.content,
                  value: updatedData.content,
                  type: 'submit' // Ensure type is set correctly
                });
              } else {
                // For regular buttons
                component.set('attributes', { 
                  ...attrs, 
                  'data-text': updatedData.content,
                  text: updatedData.content,
                  title: attrs.title ? updatedData.content : attrs.title
                });
              }
              
              // Also update inner components if any
              if (component.components().models && component.components().models.length > 0) {
                component.components().models.forEach((model: GrapesJSComponent) => {
                  model.set('content', updatedData.content);
                  // Also try setting value attribute for nested elements
                  const modelAttrs = model.get('attributes') || {};
                  model.set('attributes', { ...modelAttrs, value: updatedData.content });
                });
              }
              
              // Force rerender with setTimeout for stubborn buttons
              setTimeout(() => {
                component.view.render();
              }, 0);
            }
          }
        }
        // Standard text elements
        else {
          if (updatedData.content !== undefined) {
            // Set the content directly
      component.set('content', updatedData.content);
            
            // Force content update for text elements
            if (isTextElement(originalType, originalAttributes)) {
              // Try different approaches to ensure text updates are applied
              try {
                // Method 1: Direct content update
                component.set({ content: updatedData.content });
                
                // Method 2: Set on inner content for complex text components
                if (component.components && component.components().models && component.components().models.length > 0) {
                  component.components().models.forEach((model: GrapesJSComponent) => {
                    model.set('content', updatedData.content);
                  });
                }
              } catch (contentError) {
                console.warn('Issue updating text content:', contentError);
              }
            }
          }
        }
        
        // Special handling for text components with nested content
        if (isTextElement(originalType, originalAttributes) && 
          component.components().models && 
          component.components().models.length > 0) {
          
          // If updatedData has components, use those
          if (updatedData.components && updatedData.components.length > 0) {
        const updatedFirstModel = updatedData.components[0];
            
            if (updatedFirstModel && updatedFirstModel.content !== undefined) {
              component.components().models.forEach((model: GrapesJSComponent) => {
                model.set('content', updatedFirstModel.content);
              });
            }
          } 
          // If updatedData has only top-level content but not components
          else if (updatedData.content !== undefined) {
            component.components().models.forEach((model: GrapesJSComponent) => {
              model.set('content', updatedData.content);
            });
          }
        }
      }
      
      // 3. Handle structural updates - Most risky, be careful
      if (isStructuralUpdate && updatedData.components && !isContentUpdate) {
        // Form elements need special handling
        if (isFormElement) {
          // Be extremely careful with form elements structure
          // Only update if explicitly requested to modify the form structure
          if (instruction.toLowerCase().includes('add field') || 
              instruction.toLowerCase().includes('new field') ||
              instruction.toLowerCase().includes('add input')) {
            // Only add new components, don't replace existing ones
            updatedData.components.forEach((newComp: any) => {
              component.components().add(newComp);
            });
          }
        } else {
          // For text components, be extra careful
          if (originalType === 'text') {
            // Only update nested components if specifically requested
            if (instruction.toLowerCase().includes('replace') || 
                instruction.toLowerCase().includes('change all')) {
              component.set('components', updatedData.components);
            }
          } else {
            // For other component types, update children but preserve existing ones
            // unless explicitly instructed to replace everything
            if (instruction.toLowerCase().includes('replace all') || 
                instruction.toLowerCase().includes('completely change')) {
              component.set('components', updatedData.components);
      } else {
              // Merge components intelligently
              const existingComponents = component.components().models || [];
              
              if (existingComponents.length === 0) {
                // If no existing components, simply add the new ones
        component.set('components', updatedData.components);
              } else {
                // Otherwise, try to merge or update existing components
                updatedData.components.forEach((newComp: any) => {
                  component.components().add(newComp);
                });
              }
            }
          }
        }
      }
      
      // 4. Handle attribute updates (excluding style which we already processed)
    if (updatedData.attributes) {
        const newAttributes = { ...originalAttributes };
        
        // Process all attributes except style (already handled)
        Object.entries(updatedData.attributes).forEach(([key, value]) => {
          if (key !== 'style') {
            newAttributes[key] = value;
          }
        });
        
        // Special handling for form elements
        if (isFormElement) {
          // For form element attributes, ensure name property is preserved
          if (originalAttributes.name && !newAttributes.name) {
            newAttributes.name = originalAttributes.name;
          }
          
          // For radio/checkbox, preserve checked state if not explicitly changed
          if ((originalAttributes.type === 'radio' || originalAttributes.type === 'checkbox') && 
              originalAttributes.hasOwnProperty('checked') && 
              !instruction.toLowerCase().includes('check') && 
              !instruction.toLowerCase().includes('uncheck')) {
            newAttributes.checked = originalAttributes.checked;
          }
        }
        
        // Special handling for link elements
        if (isLinkOrNav) {
          // Preserve href unless explicitly changed
          if (originalAttributes.href && !newAttributes.href && !instruction.toLowerCase().includes('link')) {
            newAttributes.href = originalAttributes.href;
          }
        }
        
        // Special handling for class-related instructions
        if (instruction.toLowerCase().includes('class')) {
          // For class updates, completely replace classes
          component.set('attributes', newAttributes);
        } else {
          // For other updates, merge but preserve id
          newAttributes.id = originalAttributes.id || component.get('id');
          component.set('attributes', newAttributes);
        }
      }
      
      // 5. Handle class updates
    if (updatedData.classes) {
      component.set('classes', updatedData.classes);
      }
      
      // 6. Special post-processing for buttons and links to ensure text updates
      if ((isLinkOrNav || isFormElement) && isContentUpdate && updatedData.content) {
        // Force content update again for links and buttons
        component.set('content', updatedData.content);
        
        // Update all child components again
        if (component.components().models && component.components().models.length > 0) {
          component.components().models.forEach((model: GrapesJSComponent) => {
            model.set('content', updatedData.content);
          });
        }
      }
      
      // 7. Force a render to update the view
      component.view.render();
      
    } catch (error) {
      console.error('Error during component update:', error);
      
      // Attempt to restore the component to its original state
      try {
        component.set('attributes', originalAttributes);
        component.setStyle(originalStyle);
        component.set('classes', originalClasses);
        
        if (originalContent !== undefined) {
          component.set('content', originalContent);
    }
    
    component.view.render();
      } catch (restoreError) {
        console.error('Failed to restore component to original state:', restoreError);
      }
      
      throw new Error(`Update failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
  
  editor.on('destroy', () => {
    editor.Commands.remove('ai-edit-command');
  });
};

export default AIEditPlugin;