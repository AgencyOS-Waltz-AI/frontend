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
      
      // Debug check - see if component can be found with this ID
      const foundComponent = editor.Components.getById(componentId);
      if (!foundComponent) {
        console.warn('Component not found with ID:', componentId);
        // Fallback: Use the selected component directly instead of looking it up by ID
        showAIEditModalWithComponent(editor, selected, componentId);
        return;
      }
      
      showAIEditModal(editor, componentId);
    }
  });

  function showAIEditModal(editor: GrapesJSEditor, componentId: string) {
    const component = editor.Components.getById(componentId);
    if (!component) return;
    
    const modalContent = document.createElement('div');
    modalContent.innerHTML = `
      <div style="padding:15px;font-family:system-ui,sans-serif;">
        <h3 style="margin:0 0 15px;font-size:18px;">AI Edit</h3>
        <textarea id="ai-edit-instruction" style="width:100%;padding:12px;min-height:120px;border:1px solid #4F5D75;border-radius:4px;margin-bottom:15px;font-family:inherit;font-size:16px;color:#000;background-color:#fff;" placeholder="Describe how you want to edit this element..."></textarea>
        <div id="ai-edit-status" style="margin-bottom:15px;color:#673AB7;display:none;"></div>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button id="ai-edit-cancel" style="padding:8px 12px;border:1px solid #ddd;background:#f5f5f5;border-radius:3px;cursor:pointer;">Cancel</button>
          <button id="ai-edit-submit" style="padding:8px 12px;border:none;background:#673AB7;color:white;border-radius:3px;cursor:pointer;">Update</button>
        </div>
      </div>
    `;
    
    editor.Modal.open({
      title: 'Edit with AI',
      content: modalContent,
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
            
            // Special case for style-only updates
            if (data.component.attributes && 
                data.component.attributes.style && 
                Object.keys(data.component).length === 1 && 
                Object.keys(data.component)[0] === 'attributes') {
              const currentStyle = component.getStyle();
              const newStyle = parseStyleAttribute(data.component.attributes.style);
              
              component.setStyle({...currentStyle, ...newStyle});
              component.view.render();
              
              editor.select(null);
              setTimeout(() => {
                editor.select(component);
                editor.Modal.close();
              }, 100);
              
              return;
            }
            
            try {
              // Special handling for background and color properties
              if ((instruction.toLowerCase().includes('background') || instruction.toLowerCase().includes('color')) 
                  && data.component && data.component.attributes && data.component.attributes.style) {
                const currentStyle = component.getStyle();
                const newStyle = parseStyleAttribute(data.component.attributes.style);
                
                component.setStyle({...currentStyle, ...newStyle});
                component.view.render();
                
                // Preserve all other attributes and properties
                if (data.component.attributes) {
                  // eslint-disable-next-line @typescript-eslint/no-unused-vars
                  const { style, ...otherAttrs } = data.component.attributes;
                  if (Object.keys(otherAttrs).length > 0) {
                    const currentAttrs = component.get('attributes') || {};
                    component.set('attributes', {...currentAttrs, ...otherAttrs});
                  }
                }
                
                // Handle other properties like content, classes, etc.
                if (data.component.content) {
                  component.set('content', data.component.content);
                }
                
                if (data.component.classes) {
                  component.set('classes', data.component.classes);
                }
                
                editor.select(null);
                setTimeout(() => {
                  editor.select(component);
                  editor.Modal.close();
                }, 100);
                
                return;
              }
              
              const parentComponent = component.parent();
              
              if (parentComponent) {
                const index = parentComponent.components().indexOf(component);
                
                if (data.component) {
                  data.component.id = componentId;
                }
                
                // Preserve styles when text is being changed
                if (instruction.toLowerCase().includes('text') && component.getStyle) {
                  const originalStyle = component.getStyle();
                  if (!data.component.attributes) {
                    data.component.attributes = {};
                  }
                  
                  // Preserve the style attribute if not already present
                  if (!data.component.attributes.style) {
                    // Convert style object to style string
                    const styleStr = Object.entries(originalStyle)
                      .map(([key, value]) => `${key}: ${value}`)
                      .join('; ');
                    
                    if (styleStr) {
                      data.component.attributes.style = styleStr + ';';
                    }
                  }
                }
                
                const newComponentData = data.component;
                
                parentComponent.components().remove(component);
                
                parentComponent.components().add(newComponentData, { at: index });
                
                setTimeout(() => {
                  const newComponent = editor.Components.getById(componentId);
                  if (newComponent) {
                    editor.select(newComponent);
                  }
                  editor.Modal.close(); 
                }, 100);
              } else {
                updateExistingComponent(component, data.component);
              }
            } catch (componentError) {
              console.error('Error replacing component:', componentError);
              updateExistingComponent(component, data.component);
            }
          } else {
            throw new Error('Failed to update component');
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
  
  function showAIEditModalWithComponent(editor: GrapesJSEditor, component: GrapesJSComponent, componentId: string) {
    if (!component) return;
    
    const modalContent = document.createElement('div');
    modalContent.innerHTML = `
      <div style="padding:15px;font-family:system-ui,sans-serif;">
        <h3 style="margin:0 0 15px;font-size:18px;">AI Edit</h3>
        <textarea id="ai-edit-instruction" style="width:100%;padding:12px;min-height:120px;border:1px solid #4F5D75;border-radius:4px;margin-bottom:15px;font-family:inherit;font-size:16px;color:#000;background-color:#fff;" placeholder="Describe how you want to edit this element..."></textarea>
        <div id="ai-edit-status" style="margin-bottom:15px;color:#673AB7;display:none;"></div>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button id="ai-edit-cancel" style="padding:8px 12px;border:1px solid #ddd;background:#f5f5f5;border-radius:3px;cursor:pointer;">Cancel</button>
          <button id="ai-edit-submit" style="padding:8px 12px;border:none;background:#673AB7;color:white;border-radius:3px;cursor:pointer;">Update</button>
        </div>
      </div>
    `;
    
    editor.Modal.open({
      title: 'Edit with AI',
      content: modalContent,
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
            
            // Special case for style-only updates
            if (data.component.attributes && 
                data.component.attributes.style && 
                Object.keys(data.component).length === 1 && 
                Object.keys(data.component)[0] === 'attributes') {
              const currentStyle = component.getStyle();
              const newStyle = parseStyleAttribute(data.component.attributes.style);
              
              component.setStyle({...currentStyle, ...newStyle});
              component.view.render();
              
              editor.select(null);
              setTimeout(() => {
                editor.select(component);
                editor.Modal.close();
              }, 100);
              
              return;
            }
            
            try {
              // Special handling for background and color properties
              if ((instruction.toLowerCase().includes('background') || instruction.toLowerCase().includes('color')) 
                  && data.component && data.component.attributes && data.component.attributes.style) {
                const currentStyle = component.getStyle();
                
                const newStyle = parseStyleAttribute(data.component.attributes.style);
                
                
                component.setStyle({...currentStyle, ...newStyle});
                component.view.render();
                
                // Preserve all other attributes and properties
                if (data.component.attributes) {
                  // eslint-disable-next-line @typescript-eslint/no-unused-vars
                  const { style, ...otherAttrs } = data.component.attributes;
                  if (Object.keys(otherAttrs).length > 0) {
                    const currentAttrs = component.get('attributes') || {};
                    component.set('attributes', {...currentAttrs, ...otherAttrs});
                  }
                }
                
                // Handle other properties like content, classes, etc.
                if (data.component.content) {
                  component.set('content', data.component.content);
                }
                
                if (data.component.classes) {
                  component.set('classes', data.component.classes);
                }
                
                editor.select(null);
                setTimeout(() => {
                  editor.select(component);
                  editor.Modal.close();
                }, 100);
                
                return;
              }
              
              const parentComponent = component.parent();
              
              if (parentComponent) {
                const index = parentComponent.components().indexOf(component);
                
                if (data.component) {
                  data.component.id = componentId;
                }
                
                // Preserve styles when text is being changed
                if (instruction.toLowerCase().includes('text') && component.getStyle) {
                  const originalStyle = component.getStyle();
                  if (!data.component.attributes) {
                    data.component.attributes = {};
                  }
                  
                  // Preserve the style attribute if not already present
                  if (!data.component.attributes.style) {
                    // Convert style object to style string
                    const styleStr = Object.entries(originalStyle)
                      .map(([key, value]) => `${key}: ${value}`)
                      .join('; ');
                    
                    if (styleStr) {
                      data.component.attributes.style = styleStr + ';';
                    }
                  }
                }
                
                const newComponentData = data.component;
                
                parentComponent.components().remove(component);
                
                parentComponent.components().add(newComponentData, { at: index });
                
                setTimeout(() => {
									const newComponent = editor.Components.getById(componentId);
                  if (newComponent) {
                    editor.select(newComponent);
                  }
                  editor.Modal.close(); 
                }, 100);
              } else {
                updateExistingComponent(component, data.component);
              }
            } catch (componentError) {
              console.error('Error replacing component:', componentError);
              updateExistingComponent(component, data.component);
            }
          } else {
            throw new Error('Failed to update component');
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
  
  function updateExistingComponent(component: GrapesJSComponent, updatedData: any): void {
    // Store original styles before making any changes
    const originalStyle = component.getStyle();
    
    if (updatedData.content) {
      component.set('content', updatedData.content);
    }
    
    if (updatedData.components && updatedData.components.length > 0) {
      if (component.get('type') === 'text' && 
          component.components().models && 
          component.components().models.length > 0) {
        const firstModel = component.components().models[0];
        const updatedFirstModel = updatedData.components[0];
        if (firstModel && updatedFirstModel && updatedFirstModel.content) {
          firstModel.set('content', updatedFirstModel.content);
        }
      } else {
        component.set('components', updatedData.components);
      }
    }
    
    if (updatedData.attributes) {
      // Special handling for style attribute in attributes
      if (updatedData.attributes.style) {
        const newStyle = parseStyleAttribute(updatedData.attributes.style);
        
        // Merge original style with new style to preserve existing styling
        component.setStyle({...originalStyle, ...newStyle});
        
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { style, ...otherAttrs } = updatedData.attributes;
        if (Object.keys(otherAttrs).length > 0) {
          const currentAttrs = component.get('attributes') || {};
          component.set('attributes', {...currentAttrs, ...otherAttrs});
        }
      } else {
        // No style attribute present, just update attributes normally
        // But ensure we preserve the original style
        const currentAttrs = component.get('attributes') || {};
        component.set('attributes', {...currentAttrs, ...updatedData.attributes});
        
        // Reapply original style to ensure it's not lost
        component.setStyle(originalStyle);
      }
    } else {
      // If no attributes in update, ensure original style is preserved
      component.setStyle(originalStyle);
    }
    
    if (updatedData.classes) {
      component.set('classes', updatedData.classes);
    }
    
    component.view.render();
    editor.select(null);
    setTimeout(() => {
      editor.select(component);
      editor.Modal.close();
    }, 100);
  }
  
  editor.on('destroy', () => {
    editor.Commands.remove('ai-edit-command');
  });
};

export default AIEditPlugin;