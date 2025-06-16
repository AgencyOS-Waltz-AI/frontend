/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import type { Editor, ProjectData } from 'grapesjs';
import { saveLandingPage } from '@/lib/landing-service';
import { getPageDataById } from '@/lib/pages-service';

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
          }
        } else if (content?.components) {
          // Handle legacy content format
          editor.setComponents(content.components);
          if (content.styles) {
            editor.setStyle(content.styles);
          }
        }
        
        return true;
      }
    }
  } catch (error) {
    console.error('Load error:', error);
  }
  return false;
}

export function setupEditorSave(editor: Editor, landingPageId?: string, pageId?: string) {
  if (!landingPageId || !pageId) return () => {};
  
  let needsSave = false;
  let isSaving = false;
  let currentPageId = pageId; // Track current page ID
  let saveTimer: NodeJS.Timeout | null = null;
  
  editor.Panels.addButton('options', {
    id: 'save-btn',
    className: 'fa fa-save',
    command: () => save(),
    attributes: { title: 'Save changes' }
  });
  
  const markChanged = () => needsSave = true;
  const events = ['component:update', 'component:add', 'component:remove', 'style:update'];
  events.forEach(event => editor.on(event, markChanged));
  
  const save = async () => {
    if (isSaving || !needsSave) return;
    isSaving = true;
    
    try {
      console.log('====== save ====',currentPageId)
      // Use the current page ID for saving
      await saveLandingPage(landingPageId, currentPageId, editor.getProjectData());
      needsSave = false;
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      isSaving = false;
    }
  };

  // Function to update the current page ID and restart autosave
  const updatePageId = (newPageId: string) => {
    currentPageId = newPageId;
    // Reset save state when switching pages
    needsSave = false;
    isSaving = false;
    
    // Restart autosave with new page ID
    if (saveTimer) {
      clearInterval(saveTimer);
    }
    startAutosave();
  };
  
  // Setup autosave and beforeunload
  const startAutosave = () => {
    // Clear any existing timer
    if (saveTimer) {
      clearInterval(saveTimer);
    }
    // Start new timer
    saveTimer = setInterval(save, 30000);
  };

  // Start initial autosave
  startAutosave();

  window.addEventListener('beforeunload', e => {
    if (needsSave) {
      save();
      e.preventDefault();
      e.returnValue = '';
    }
  });
  
  // Cleanup function
  return () => {
    if (saveTimer) {
      clearInterval(saveTimer);
      saveTimer = null;
    }
    events.forEach(event => editor.off(event, markChanged));
    window.removeEventListener('beforeunload', e => {});
  };
}

// Export a function to update page ID for external use
export function updateEditorPageId(editor: Editor, newPageId: string) {
  const saveInstance = (editor as any).__saveInstance;
  if (saveInstance && typeof saveInstance.updatePageId === 'function') {
    saveInstance.updatePageId(newPageId);
  }
}