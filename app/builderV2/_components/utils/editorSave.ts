'use client';

import type { Editor, ProjectData } from 'grapesjs';
import { saveLandingPage, getPageDataById } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions';

export async function loadEditorContent(editor: Editor, pageId?: string) {
  console.log("loadEditorContent")
  if (!pageId) return false;
  try {
    const pageData = await getPageDataById(pageId);
    if (pageData?.data?.contentJson) {
      editor.loadProjectData(pageData.data.contentJson as ProjectData);
      return true;
    }
  } catch (error) {
    console.error('Load error:', error);
  }
  return false;
}

export function setupEditorSave(editor: Editor, landingPageId?: string, pageId?: string) {
  console.log("====== setupEditorSave ====")
  if (!landingPageId || !pageId) return () => {};
  
  let needsSave = false;
  let isSaving = false;
  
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
      await saveLandingPage(landingPageId, pageId, editor.getProjectData());
      needsSave = false;
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      isSaving = false;
    }
  };
  
  // Setup autosave and beforeunload
  const timer = setInterval(save, 30000);
  window.addEventListener('beforeunload', e => {
    if (needsSave) {
      save();
      e.preventDefault();
      e.returnValue = '';
    }
  });
  
  // Cleanup function
  return () => {
    clearInterval(timer);
    events.forEach(event => editor.off(event, markChanged));
    window.removeEventListener('beforeunload', e => {});
  };
}