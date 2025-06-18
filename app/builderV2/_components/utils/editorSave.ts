/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import type { Editor, ProjectData } from 'grapesjs';
import { saveLandingPage } from '@/lib/landing-service';
import { getPageDataById } from '@/lib/pages-service';
import { toast } from '@/hooks/use-toast';

export async function loadEditorContent(editor: Editor, pageId?: string) {
  if (!pageId) return false;
  try {
    const pageData = await getPageDataById(pageId);
    if (pageData?.data?.contentJson) {
      // Ensure editor is properly initialized
      if (editor.loadProjectData) {
        const content = typeof pageData.data.contentJson === 'string' 
          ? JSON.parse(pageData.data.contentJson) 
          : pageData.data.contentJson;
          
        // Clear existing content first
        editor.Components.clear();
        editor.Css.clear();
        
        // Load the new content with proper structure
        if (content?.pages) {
          const mainPage = content.pages.find((p: any) => p.type === 'main');
          if (mainPage?.frames?.[0]?.component) {
            // Preserve the page structure
            const projectData = {
              pages: [{
                id: mainPage.id,
                type: 'main',
                frames: [{
                  component: {
                    type: 'default-component',
                    components: mainPage.frames[0].component.components || [],
                    stylable: []
                  }
                }]
              }],
              styles: content.styles || [],
              assets: content.assets || []
            };
            
            // Load the complete project data
            editor.loadProjectData(projectData);
            
            // Make sure we preserve sections and process animations
            const frameDoc = editor.Canvas.getDocument();
            if (frameDoc) {
              setTimeout(() => {
                // Make all sections visible in the editor
                frameDoc.querySelectorAll('section').forEach(section => {
                  section.classList.add('visible');
                });
              }, 200);
            }
          }
        } else if (content?.components) {
          // Handle legacy content format
          editor.setComponents(content.components, { clearStyles: false });
          if (content.styles) {
            editor.setStyle(content.styles);
          }
        }
        
        return true;
      }
    }
  } catch (error) {
    console.error('Load error:', error);
    toast({
      title: "Error Loading Content",
      description: "Unable to load the page content. Please try again.",
      variant: "destructive",
    });
  }
  return false;
}

export function setupEditorSave(editor: Editor, landingPageId?: string, pageId?: string) {
  if (!landingPageId || !pageId) return () => {};
  
  let needsSave = false;
  let isSaving = false;
  let currentPageId = pageId; // Track current page ID
  let saveTimer: NodeJS.Timeout | null = null;
  let lastSaveTime = 0;
  
  editor.Panels.addButton('options', {
    id: 'save-btn',
    className: 'fa fa-save',
    command: () => {
      // Show toast notification for manual save
      toast({
        title: "Saving...",
        description: "Saving your changes...",
      });
      save(true);
    },
    attributes: { title: 'Save changes' }
  });
  
  const markChanged = () => {
    needsSave = true;
  };
  
  // Add all editor events that might trigger changes
  const events = [
    'component:update', 
    'component:add', 
    'component:remove', 
    'style:update',
    'component:selected',
    'component:drag',
    'component:drag:end',
    'block:drag:stop',
    'canvas:drop'
  ];
  
  // Unbind any existing events to prevent duplicates
  events.forEach(event => editor.off(event, markChanged));
  
  // Bind the events
  events.forEach(event => editor.on(event, markChanged));
  
  const save = async (isManualSave = false) => {
    if (isSaving || !needsSave) {
      return;
    }
    
    isSaving = true;
    
    try {
      const projectData = editor.getProjectData();
      await saveLandingPage(landingPageId, currentPageId, projectData);
      needsSave = false;
      lastSaveTime = Date.now();
      
      // Show toast notification
      if (isManualSave) {
        toast({
          title: "Saved!",
          description: "Your changes have been saved successfully.",
          className: "border-green-500",
          duration: 3000,
        });
      } else {
        toast({
          description: "Autosaved successfully",
          className: "border-green-500",
          duration: 2000,
        });
      }
    } catch (error) {
      console.error('Save error:', error);
      toast({
        title: "Save Failed",
        description: "There was an error saving your changes. Please try again.",
        variant: "destructive",
      });
    } finally {
      isSaving = false;
    }
  };

  // Function to update the current page ID and restart autosave
  const updatePageId = (newPageId: string) => {
    if (currentPageId === newPageId) return;
    
    currentPageId = newPageId;
    // Reset save state when switching pages
    needsSave = false;
    isSaving = false;
    
    // Restart autosave with new page ID
    if (saveTimer) {
      clearInterval(saveTimer);
    }
    startAutosave();
    
    toast({
      description: `Switched to page ${newPageId}`,
      duration: 2000,
    });
  };
  
  // Setup autosave and beforeunload
  const startAutosave = () => {
    // Clear any existing timer
    if (saveTimer) {
      clearInterval(saveTimer);
    }
    
    // Start new timer
    saveTimer = setInterval(() => {
      // If there are changes to save
      if (needsSave) {
        // If it's been more than 5 seconds since last save
        if (Date.now() - lastSaveTime > 5000) {
          save();
        }
      }
    }, 30000); // 30 seconds
  };

  // Start initial autosave
  startAutosave();

  // Initial notification
  setTimeout(() => {
    toast({
      description: "Autosave enabled",
      duration: 3000,
    });
  }, 2000);

  window.addEventListener('beforeunload', e => {
    if (needsSave) {
      save();
      e.preventDefault();
      e.returnValue = '';
    }
  });
  
  // Store the save instance on the editor for external access
  const saveInstance = {
    save,
    updatePageId,
    startAutosave,
    triggerSave: () => {
      needsSave = true;
      save(true);
    }
  };
  
  // Attach the save instance to the editor for external reference
  (editor as any).__saveInstance = saveInstance;
  
  // Cleanup function
  return () => {
    if (saveTimer) {
      clearInterval(saveTimer);
      saveTimer = null;
    }
    events.forEach(event => editor.off(event, markChanged));
    window.removeEventListener('beforeunload', e => {});
    (editor as any).__saveInstance = null;
  };
}

// Update the external function to work with the __saveInstance
export function updateEditorPageId(editor: Editor, newPageId: string) {
  const saveInstance = (editor as any).__saveInstance;
  if (saveInstance && typeof saveInstance.updatePageId === 'function') {
    saveInstance.updatePageId(newPageId);
  } else {
    console.error('Save instance not found on editor object');
  }
}

// Add a function to manually trigger a save from outside
export function triggerEditorSave(editor: Editor) {
  const saveInstance = (editor as any).__saveInstance;
  if (saveInstance && typeof saveInstance.triggerSave === 'function') {
    saveInstance.triggerSave();
  } else {
    console.error('Save instance not found on editor object');
  }
}