/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import type { Editor, ProjectData } from 'grapesjs';
import { saveLandingPage } from '@/lib/landing-service';
import { getPageDataById } from '@/lib/pages-service';
import { toast } from '@/hooks/use-toast';
import { getCompleteProjectData } from './getCompleteProjectData';

// Global loader utility
const GjsLoader = {
  show() {
    // Remove any existing loader first
    this.hide();
    
    // Create and inject the loader styles if they don't exist
    if (!document.getElementById('gjs-loader-styles')) {
      const style = document.createElement('style');
      style.id = 'gjs-loader-styles';
      style.textContent = `
        @keyframes gjs-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        #gjs-loader {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 30px;
          height: 30px;
          border: 3px solid rgba(0, 0, 0, 0.1);
          border-radius: 50%;
          border-top: 3px solid #3498db;
          animation: gjs-spin 1s linear infinite;
          z-index: 9999;
        }
      `;
      document.head.appendChild(style);
    }
    
    // Create and show the loader
    const loader = document.createElement('div');
    loader.id = 'gjs-loader';
    document.body.appendChild(loader);
  },
  
  hide() {
    const loader = document.getElementById('gjs-loader');
    if (loader) loader.remove();
  }
};

export async function loadEditorContent(editor: Editor, pageId?: string) {
  if (!pageId) {
    console.warn('No pageId provided to loadEditorContent');
    return false;
  }
  
  GjsLoader.show();
  
  try {
    const pageData = await getPageDataById(pageId);
    if (!pageData?.data) {
      console.error('No data property found in API response');
      return false;
    }
    
    if (!pageData.data.contentJson) {
      console.error('No contentJson found in page data');
      return false;
    }
    
    // Parse content with extra safety checks
    let content;
    try {
      content = typeof pageData.data.contentJson === 'string' 
        ? JSON.parse(pageData.data.contentJson) 
        : pageData.data.contentJson;
    } catch (parseError) {
      console.error('Error parsing contentJson:', parseError);
      return false;
    }
    
    // Create a minimal structure if needed
    if (!editor.getWrapper() || !editor.Canvas.getBody()) {
      try {
        editor.DomComponents.addComponent({
          type: 'wrapper',
          components: [{ tagName: 'body' }]
        });
      } catch (err) {
        console.error('Error creating wrapper:', err);
      }
    }
    
    // Clear the editor first to avoid conflicts
    try {
      editor.Components.clear();
      editor.Css.clear();
    } catch (err) {
      console.error('Error clearing editor:', err);
    }
    
    // Set styles if available
    if (content?.styles) {
      try {
        editor.setStyle(content.styles);
      } catch (err) {
        console.error('Error setting styles:', err);
      }
    }
    
    // Handle different content structures
    let componentsSet = false;
    
    if (content?.pages && Array.isArray(content.pages)) {
      const mainPage = content.pages.find((p: any) => p.type === 'main');
      if (mainPage?.frames?.[0]?.component) {
        const components = mainPage.frames[0].component.components || [];
        try {
          editor.setComponents(components);
          componentsSet = true;
        } catch (err) {
          console.error('Error setting components from pages:', err);
        }
      }
    }
    
    if (!componentsSet && content?.components) {
      try {
        editor.setComponents(content.components);
        componentsSet = true;
      } catch (err) {
        console.error('Error setting components directly:', err);
      }
    }
    
    if (!componentsSet && typeof content === 'string') {
      try {
        editor.setComponents(content);
        componentsSet = true;
      } catch (err) {
        console.error('Error setting components from string:', err);
      }
    }
    
    // Force rendering and make sections visible
    setTimeout(() => {
      if (editor.Canvas && editor.Canvas.getDocument()) {
        const frameDoc = editor.Canvas.getDocument();
        if (frameDoc) {
          frameDoc.querySelectorAll('section').forEach(section => {
            section.classList.add('visible');
          });
        }
      }
      
      GjsLoader.hide();
    }, 200);
    
    return componentsSet;
  } catch (error) {
    console.error('Load error:', error);
    return false;
  } finally {
    // Ensure loader is removed even if there's an error
    setTimeout(() => {
      GjsLoader.hide();
    }, 200);
  }
}

export function setupEditorSave(editor: Editor, landingPageId?: string, pageId?: string) {
  console.log("====== setupEditorSave =====",pageId)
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
    
    // Show loader only for manual saves
    if (isManualSave) {
      GjsLoader.show();
    }
    
    try {
      const projectData = getCompleteProjectData(editor);
      if (projectData) {
        console.log('===  currentPageId ====', currentPageId, projectData);
        await saveLandingPage(landingPageId, currentPageId, projectData);
        needsSave = false;
        lastSaveTime = Date.now();
      }
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      isSaving = false;
      if (isManualSave) {
        GjsLoader.hide();
      }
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
    },
    getCurrentPageId: () => currentPageId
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

export function getCurrentEditorPageId(editor: Editor): string | undefined {
  if (!editor) return undefined;
  
  const saveInstance = (editor as any).__saveInstance;
  if (saveInstance && typeof saveInstance.getCurrentPageId === 'function') {
    return saveInstance.getCurrentPageId();
  }
  return undefined;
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