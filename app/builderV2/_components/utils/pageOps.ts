/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Editor } from 'grapesjs';
import {
  Dispatch,
  MutableRefObject,
  SetStateAction,
} from 'react';

import {
  deletePage,
  getAllPagesByLandingId,
  getPageDataById,
} from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions';

import { setupEditorSave } from './editorSave';
import { toast } from '@/hooks/use-toast';
import { PageData } from '../types';

/* -------------------------------------------------------------------------- */
/*                               ❶ REFRESH LIST                               */
/* -------------------------------------------------------------------------- */
export const refreshPagesList = async (
  landingPageId: string,
  setPages: Dispatch<SetStateAction<PageData[]>>,
) => {
  try {
    const res = await getAllPagesByLandingId(landingPageId);
    if (res?.success && Array.isArray(res.data)) {
      setPages(res.data);
    }
  } catch (err) {
    console.error('Error refreshing pages list:', err);
  }
};

/* -------------------------------------------------------------------------- */
/*                     ❷ LOAD ONE PAGE INTO THE EDITOR                        */
/* -------------------------------------------------------------------------- */
export const loadPageContent = async (
  editor: Editor,
  pageId: string,
  landingPageId: string,
  setCurrentPage: Dispatch<SetStateAction<PageData | null>>,
  cleanupSaveRef: MutableRefObject<(() => void) | null>,
  isPageSwitching: MutableRefObject<boolean>,
) => {
  try {
    /* block re-entrancy while we load */
    isPageSwitching.current = true;

    /* ── 1.  fetch the page (may hit 2 APIs, like the old code) ─────────── */
    let page = await getPageDataById(pageId);

    if (!page?.success || !page.data) {
      /* fall back to list-then-find (matches old behaviour) */
      const list = await getAllPagesByLandingId(landingPageId);
      const found = list?.data?.find((p: PageData) => p.pageId === pageId);
      if (found) {
        page = { success: true, data: found };
      } else {
        toast({
          variant: 'destructive',
          description: 'Page not found',
        });
        return;
      }
    }

    /* ── 2.  prepare the GrapesJS project data ─────────────────────────── */
    const raw = page.data.contentJson;
    const project =
      typeof raw === 'string' ? JSON.parse(raw) : raw;

    /* clear + insert */
    editor.Components.clear();

    if (project?.pages?.length) {
      const main = project.pages.find((p: { type: string }) => p.type === 'main');
      const comps = main?.frames?.[0]?.component?.components ?? [];
      editor.setComponents(comps);
    } else {
      editor.setComponents(project.components ?? []);
    }
    if (project?.styles) editor.setStyle(project.styles);

    /* ── 3.  reset auto-save timer for THIS page ───────────────────────── */
    cleanupSaveRef.current?.();
    cleanupSaveRef.current = setupEditorSave(editor, landingPageId, pageId);

    /* ── 4.  update React state ────────────────────────────────────────── */
    setCurrentPage({
      ...(page.data as PageData),
      tagName: page.data.tagName ?? null,
    });
  } catch (err) {
    console.error('Error loading page:', err);
    toast({
      variant: 'destructive',
      description: 'Failed to load page content',
    });
  } finally {
    /* a tiny debounce before allowing another switch */
    setTimeout(() => (isPageSwitching.current = false), 500);
  }
};

/* -------------------------------------------------------------------------- */
/*                            ❸ DELETE A PAGE                                 */
/* -------------------------------------------------------------------------- */
export const handleDeletePage = async (
  pageId: string,
  landingPageId: string,
  editor: Editor,
  setCurrentPage: Dispatch<SetStateAction<PageData | null>>,
  refreshRef: MutableRefObject<(() => void) | null>,
  cleanupSaveRef: MutableRefObject<(() => void) | null>,
  isPageSwitching: MutableRefObject<boolean>,
) => {
  try {
    /* delete in DB */
    const res = await deletePage(pageId);
    if (!res?.success) throw new Error(res?.error);

    /* immediately wipe the canvas */
    editor.Components.clear();
    editor.Css.clear();

    /* stop any auto-save running for the now-deleted page */
    cleanupSaveRef.current?.();
    cleanupSaveRef.current = null;

    /* pull fresh list to decide the next page */
    const listRes = await getAllPagesByLandingId(landingPageId);
    const pages: PageData[] = listRes?.success ? (listRes.data as PageData[]) : [];

    let next: PageData | null = null;
    if (pages.length) {
      const idx = pages.findIndex(p => p.pageId === pageId);
      if (idx !== -1 && pages[idx + 1]) {
        next = pages[idx + 1];
      } else if (idx > 0) {
        next = pages[idx - 1];
      } else {
        next = pages[0];
      }
    }

    /* choose / load the next page or leave the editor blank */
    if (next) {
      await loadPageContent(
        editor,
        next.pageId,
        landingPageId,
        setCurrentPage,
        cleanupSaveRef,
        isPageSwitching,
      );
    } else {
      setCurrentPage(null); // no more pages left
    }

    toast({
      description: 'Page deleted successfully',
      duration: 2000,
      className: 'border-green-500',
    });
  } catch (err) {
    toast({
      variant: 'destructive',
      description:
        err instanceof Error ? err.message : 'Failed to delete page',
    });
  }
};
