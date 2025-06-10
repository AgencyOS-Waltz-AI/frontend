'use client';

import { useRef, useEffect, useCallback } from 'react';
import type { Editor } from 'grapesjs';
import useFetchTags from '@/hooks/business-logic-hooks/useFetchTags';
import createFetchTagsCallback from './utils/createFetchTagsCallback';
import { setupEditorSave } from './utils/editorSave';
import { getAllPagesByLandingId } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions';
import { EditorProps, PageData } from './types';
import { initializeEditor, loadEditorData } from './utils/editorConfig';
import { setupEditorUI } from './utils/editorUI';

import 'grapesjs/dist/css/grapes.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function GrapesEditor({
  content,
  landingPageId,
  subaccountId,
  openSignupModal,
  currentGeneratedPage,
}: EditorProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<Editor | null>(null);
  const initPromiseRef = useRef<Promise<void> | null>(null);
  const currentPageRef = useRef<{ pageId: string | undefined }>({ pageId: currentGeneratedPage });
  const cleanupSaveRef = useRef<(() => void) | null>(null);

  const { tags, isLoading } = useFetchTags();
  const fetchTagsCallback = useCallback(
    createFetchTagsCallback(tags),
    [tags, isLoading]
  );

  useEffect(() => {
    if (!hostRef.current || initPromiseRef.current) return;

    initPromiseRef.current = (async () => {
      const editor = await initializeEditor(
        hostRef.current!,
        landingPageId,
        currentGeneratedPage,
        fetchTagsCallback
      );
      editorRef.current = editor;

      setupEditorUI(editor, openSignupModal);

      if (currentGeneratedPage) {
        const currentPageNameLower = currentGeneratedPage.trim().toLowerCase();
        const allPages = await getAllPagesByLandingId(landingPageId || '');
        
        if (allPages?.success) {
          const existingPage = allPages.data?.find(
            (page: PageData) => page.pageName.trim().toLowerCase() === currentPageNameLower
          );
          
          await loadEditorData(editor, existingPage, content);
          
          if (landingPageId) {
            cleanupSaveRef.current = setupEditorSave(
              editor,
              landingPageId,
              existingPage?.pageId
            );
          }
        } else {
          console.error('Failed to load pages');
        }
      }
    })();

    return () => {
      if (cleanupSaveRef.current) {
        cleanupSaveRef.current();
        cleanupSaveRef.current = null;
      }

      initPromiseRef.current?.then(() => {
        editorRef.current?.destroy();
        editorRef.current = null;
      });
    };
  }, [landingPageId, subaccountId, currentGeneratedPage, content]);

  /* Update current page reference when it changes */
  useEffect(() => {
    if (currentGeneratedPage) {
      currentPageRef.current = { pageId: currentGeneratedPage };
    }
  }, [currentGeneratedPage]);

  return <div ref={hostRef} className="w-full h-screen" />;
}