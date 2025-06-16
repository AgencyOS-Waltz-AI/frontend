/* eslint-disable @typescript-eslint/no-explicit-any */
import { Editor } from 'grapesjs';
import { MutableRefObject, Dispatch, SetStateAction, useRef } from 'react';
import { v4 as uuid } from 'uuid';

import { getCompleteProjectData } from './getCompleteProjectData';
import {
  loadPageContent,
  handleDeletePage,
} from './pageOps';

import {
  getAllPagesByLandingId,
  saveCustomPage,
  duplicatePage,
  updatePageName,
  getPageDataById,
  GrapesProjectData,
} from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions';

import { toast } from '@/hooks/use-toast';
import { createTooltip } from '../utils/createToolTip';
import { PageData } from '../types';

/* -------------------------------------------------------------------------- */
/*                            ADD  "PAGES"  PANEL                              */
/* -------------------------------------------------------------------------- */

/**
 * Adds the custom "Pages" panel to the passed GrapesJS editor instance.
 *
 * @param editor           GrapesJS editor instance (already initialised)
 * @param landingPageId    Current landing ID (needed for API calls)
 * @param currentPage      React state: the currently selected page (can be null)
 * @param setCurrentPage   React setState for the current page
 * @param cleanupSaveRef   Ref that stores the current auto-save cleanup fn
 * @param isPageSwitching  Ref<boolean> used to block concurrent page switches
 */
export const addPagesPanel = (
  editor: Editor,
  landingPageId: string,
  currentPage: PageData | null,
  setCurrentPage: Dispatch<SetStateAction<PageData | null>>,
  cleanupSaveRef: MutableRefObject<(() => void) | null>,
  isPageSwitching: MutableRefObject<boolean>,
) => {
  /* 🛑 Don't add twice */
  if (editor.Panels.getButton('views', 'pages-btn')) return;

  /* ---------------------------------------------------------------------- */
  /*                              UI HELPERS                                */
  /* ---------------------------------------------------------------------- */
  const refreshPagesList = async (panelRoot: HTMLElement) => {
    const res = await getAllPagesByLandingId(landingPageId || '');
    const pages: PageData[] = res?.success && res.data ? res.data : [];

    /* Re-render the list area only */
    const list = panelRoot.querySelector('#pages-list');
    if (!list) return;

    list.innerHTML = `
      ${pages
        .map(
          p => `
        <div class="group flex items-center justify-between p-2 hover:bg-[#4C515C] cursor-pointer border-b border-[1px] border-[#4C515C] page-item" data-page-id="${p.pageId}">
          <span class="page-name text-white font-inter text-[14px] font-medium pl-1 flex items-center">${p.pageName}</span>
          <div class="flex items-center">
            <span class="${p.status ? 'text-green-500' : 'text-red-500'} text-xs mr-2 status">
              ${p.status ? '● Published' : '● Not Published'}
            </span>
            <div class="modal-btn transition-opacity">
              ${createTooltip(
                `<button class="options-btn text-gray-400 hover:text-white p-1" data-page-id="${p.pageId}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                  </svg>
                </button>`,
                'Actions',
                'right',
              )}
            </div>
          </div>
        </div>`,
        )
        .join('')}

      <!-- Add Custom Page pill -->
      <div id="custom-page-pill" class="custom-page-pill group flex items-center justify-between p-2 hover:bg-[#4C515C] cursor-pointer border-b border-[1px] border-[#4C515C]">
        <span class="text-blue-400 font-inter text-[14px] font-medium pl-1 flex items-center">
          <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          Custom Page
        </span>
      </div>
    `;

    /* Highlight current page */
    if (currentPage) {
      const activeEl = list.querySelector(
        `[data-page-id="${currentPage.pageId}"]`,
      );
      activeEl?.classList.add('bg-[#4C515C]');
    }

    attachRowHandlers(list as HTMLElement); // re-bind events
  };

  /* ---------------------------------------------------------------------- */
  /*                        CREATE  PAGE  OPTIONS  MODAL                    */
  /* ---------------------------------------------------------------------- */
  const createPageOptionsModal = (
    pageId: string,
    x: number,
    y: number,
    panelRoot: HTMLElement,
  ) => {
    /* Remove any existing modal */
    document.querySelectorAll('.page-options-modal').forEach(m => m.remove());

    const modal = document.createElement('div');
    modal.className =
      'page-options-modal fixed bg-[#2E333E] border border-[#363d52] rounded-md shadow-lg z-50';
    modal.style.right = `35px`;
    modal.style.top = `${y}px`;

    modal.innerHTML = `
      <div class="flex flex-col items-start w-[100px] rounded-lg bg-[#242934]">
        <button class="w-full px-3 py-2 text-sm text-white hover:bg-[#363d52] text-left first:rounded-t-lg border-b border-[#2E333E]" data-action="rename">Rename</button>
        <button class="w-full px-3 py-2 text-sm text-white hover:bg-[#363d52] text-left border-b border-[#2E333E]" data-action="duplicate">Duplicate</button>
        <button class="w-full px-3 py-2 text-sm text-red-400 hover:bg-[#363d52] text-left last:rounded-b-lg" data-action="delete">Delete</button>
      </div>
    `;

    /* ----------------  modal actions  ---------------- */
    modal.addEventListener('click', async e => {
      const trg = e.target as HTMLElement;
      const action = trg.getAttribute('data-action');
      if (!action) return;

      switch (action) {
        /* -------------- RENAME -------------- */
        case 'rename': {
          const rowName = panelRoot.querySelector(
            `[data-page-id="${pageId}"] .page-name`,
          ) as HTMLElement;
          if (!rowName) break;

          const currentName = rowName.textContent ?? '';
          const input = document.createElement('input');
          input.value = currentName;
          input.className =
            'rename-input bg-[#4C515C] border border-[#2E6CFF] text-white px-2 py-1 rounded-[4px] focus:outline-none w-[90%]';
          rowName.replaceWith(input);
          input.focus();

          const applyRename = async () => {
            const newName = input.value.trim();
            if (!newName || newName === currentName) {
              input.replaceWith(rowName);
              modal.remove();
              return;
            }
            try {
              const res = await updatePageName(pageId, newName);
              if (!res?.success) throw new Error(res?.error);

              const span = document.createElement('span');
              span.className =
                'page-name text-white font-inter text-[14px] font-medium';
              span.textContent = newName;
              input.replaceWith(span);

              if (currentPage?.pageId === pageId) {
                setCurrentPage({ ...currentPage, pageName: newName });
              }
              toast({
                description: 'Page renamed successfully',
                duration: 2000,
                className: 'border-green-500',
              });
            } catch (err) {
              toast({
                variant: 'destructive',
                description:
                  err instanceof Error ? err.message : 'Rename failed',
              });
              input.replaceWith(rowName);
            } finally {
              modal.remove();
            }
          };

          input.addEventListener('blur', applyRename);
          input.addEventListener('keypress', e => {
            if (e.key === 'Enter') {
              e.preventDefault();
              applyRename();
            }
          });
          break;
        }

        /* -------------- DUPLICATE -------------- */
        case 'duplicate': {
          try {
            const res = await duplicatePage(pageId);
            if (!res?.success) throw new Error(res?.error);

            toast({
              description: 'Page duplicated successfully',
              duration: 2000,
              className: 'border-green-500',
            });
            await refreshPagesList(panelRoot);
          } catch (err) {
            toast({
              variant: 'destructive',
              description:
                err instanceof Error ? err.message : 'Duplicate failed',
            });
          } finally {
            modal.remove();
          }
          break;
        }

        /* -------------- DELETE -------------- */
        case 'delete': {
          modal.remove();
          const ok = confirm('Delete this page?');
          if (!ok) break;

          const refreshRef = useRef<(() => void) | null>(null);
          refreshRef.current = () => refreshPagesList(panelRoot);

          await handleDeletePage(
            pageId,
            landingPageId,
            editor,
            setCurrentPage,
            refreshRef,
            cleanupSaveRef,
            isPageSwitching
          );
          break;
        }
      }
    });

    document.body.appendChild(modal);
  };

  /* ---------------------------------------------------------------------- */
  /*               BIND CLICK / ENTER / ETC FOR EACH ROW + PILL             */
  /* ---------------------------------------------------------------------- */
  const attachRowHandlers = (root: HTMLElement) => {
    /* select page row */
    root.querySelectorAll('[data-page-id]').forEach(row => {
      row.addEventListener('click', async () => {
        const pageId = (row as HTMLElement).dataset.pageId!;
        if (isPageSwitching.current || currentPage?.pageId === pageId) return;

        await loadPageContent(
          editor,
          pageId,
          landingPageId,
          setCurrentPage,
          cleanupSaveRef,
          isPageSwitching,
        );

        /* highlight */
        root
          .querySelectorAll('[data-page-id]')
          .forEach(el => el.classList.remove('bg-[#4C515C]'));
        (row as HTMLElement).classList.add('bg-[#4C515C]');
      });
    });

    /* options button */
    root.querySelectorAll('.options-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const rect = (btn as HTMLElement).getBoundingClientRect();
        const pid = (btn as HTMLElement).dataset.pageId!;
        createPageOptionsModal(pid, rect.right, rect.top, root);
      });
    });

    /* -------------  custom page pill ------------- */
    const pill = root.querySelector('#custom-page-pill');
    pill?.addEventListener('click', async () => {
      try {
        isPageSwitching.current = true;

        /* 🔄 spinner */
        const span = pill.querySelector('span');
        if (span) {
          span.innerHTML = `
            <svg class="w-4 h-4 mr-2 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>Creating…`;
        }

        /* re-use home page skeleton as before */
        const pagesRes = await getAllPagesByLandingId(landingPageId || '');
        const home = pagesRes?.data?.find(
          (p: PageData) =>
            p.pageName.toLowerCase() === 'home' ||
            p.pageName.toLowerCase() === 'index.html',
        );
        if (!home) throw new Error('Home page not found');

        const homeDataRes = await getPageDataById(home.pageId);
        if (!homeDataRes?.success) throw new Error('Cannot load home content');

        const homeProject =
          typeof homeDataRes?.data?.contentJson === 'string'
            ? JSON.parse(homeDataRes.data.contentJson)
            : homeDataRes?.data?.contentJson;

        /* keep only meta / header / footer (same logic as before) … */
        const newComponents: any[] = [];
        const comps = homeProject.pages?.[0]?.frames?.[0]?.component?.components ?? [];

        /* meta tags first */
        comps.forEach((c: any) => {
          if (['meta', 'title', 'link'].includes(c.tagName)) {
            newComponents.push(JSON.parse(JSON.stringify(c)));
          }
        });

        /* header */
        const header = comps.find(
          (c: any) => c.classes && c.classes.includes('header-section'),
        );
        if (header) newComponents.push(JSON.parse(JSON.stringify(header)));

        /* navbar (first <section>) */
        const navbar = comps.find((c: any) => c.tagName === 'section');
        if (navbar) newComponents.push(JSON.parse(JSON.stringify(navbar)));

        /* drag-drop zone */
        newComponents.push({
          tagName: 'section',
          attributes: {
            id: 'custom-content-area',
            'data-section-type': 'content',
            'data-is-section': 'true',
            'data-section-name': 'Content Section',
          },
          classes: ['section-50', 'content-section', 'drag-drop-zone'],
          style: {
            height: '400px !important',
            'min-height': '400px !important',
            'margin-top': '80px !important',
            'margin-bottom': '80px !important',
            padding: '40px 20px !important',
            'background-color': '#e2e8f0 !important',
            border: '4px dashed #64748b !important',
            'border-radius': '12px !important',
            display: 'block !important',
            position: 'relative !important',
            'z-index': '10 !important',
          },
          components: [
            {
              tagName: 'div',
              attributes: { class: 'container' },
              components: [
                {
                  tagName: 'div',
                  attributes: { class: 'row justify-content-center' },
                  components: [
                    {
                      tagName: 'div',
                      attributes: { class: 'col-md-10 text-center' },
                      components: [
                        {
                          type: 'text',
                          tagName: 'h2',
                          content: 'Drag & Drop to Build Your Custom Page',
                          style: {
                            'font-size': '28px',
                            'font-weight': '700',
                            color: '#334155',
                            'margin-bottom': '20px',
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        });

        /* footer (last section with footer-section) */
        const footer =
          [...comps]
            .reverse()
            .find(
              (c: any) =>
                c.attributes?.id === 'footer' ||
                (c.classes && c.classes.includes('footer-section')) ||
                c.tagName === 'section',
            ) ?? null;
        if (footer) newComponents.push(JSON.parse(JSON.stringify(footer)));

        const project: GrapesProjectData = {
          pages: [
            {
              id: uuid(),
              type: 'main',
              frames: [
                {
                  component: {
                    type: 'default-component',
                    components: newComponents,
                    stylable: [],
                  },
                },
              ],
            },
          ],
          assets: [],
          styles: [],
          css: '',
          html: '',
        };

        /* push into editor, save & refresh */
        editor.Components.clear();
        editor.setComponents(newComponents);
        const full = getCompleteProjectData(editor)!;

        const name = `Custom Page ${Date.now()}`;
        const saveRes = await saveCustomPage(
          landingPageId,
          full,
          name,
          null,
          '',
          '',
        );
        if (!saveRes?.success) throw new Error(saveRes?.error as string);
        if (!saveRes.page) throw new Error('No page data returned');

        toast({
          description: 'Custom page created',
          duration: 2000,
          className: 'border-green-500',
        });

        /* autoselect the new page */
        setCurrentPage(saveRes.page as PageData);
        await refreshPagesList(root);
        await loadPageContent(
          editor,
          saveRes.page.pageId,
          landingPageId,
          setCurrentPage,
          cleanupSaveRef,
          isPageSwitching,
        );
      } catch (err) {
        toast({
          variant: 'destructive',
          description: err instanceof Error ? err.message : 'Failed',
        });
      } finally {
        /* restore pill text */
        const span = pill?.querySelector('span');
        if (span)
          span.innerHTML = `
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            Custom Page`;
        isPageSwitching.current = false;
      }
    });
  };

  /* ---------------------------------------------------------------------- */
  /*                         SHOW  PANEL  ON-DEMAND                         */
  /* ---------------------------------------------------------------------- */
  const showPagesPanel = () => {
    const container = editor.getContainer();
    if (!container) return;
    const cont = container.querySelector('.gjs-pn-views-container');
    if (!cont) return;

    let panelRoot = cont.querySelector('#pages-panel') as HTMLElement | null;
    if (panelRoot) {
      panelRoot.style.display = 'block';
      return;
    }

    /* build initial skeleton */
    panelRoot = document.createElement('div');
    panelRoot.id = 'pages-panel';
    panelRoot.className = 'gjs-block-category gjs-open';
    panelRoot.innerHTML = `
      <div class="w-full bg-[#383D48]">
        <div class="border-b border-[#363d52]">
          <div class="flex items-center justify-between p-2">
            <span class="text-white font-inter text-base font-bold">Pages</span>
            ${createTooltip(
              `<button id="add-page-btn" class="text-white hover:text-[#1E90FF] text-lg font-medium px-2 opacity-50 cursor-not-allowed" disabled>+</button>`,
              'Add new Page',
              'right',
            )}
          </div>
        </div>
        <div id="pages-list" class="opacity-50">
          <div class="group flex items-center justify-between p-2 border-b border-[1px] border-[#4C515C]">
            <span class="text-white font-inter text-[14px] font-medium">Loading pages…</span>
            <div class="modal-btn">
              ${createTooltip(
                `<button class="options-btn text-gray-400 p-1 cursor-not-allowed" disabled>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </button>`,
                'Actions',
                'right',
              )}
            </div>
          </div>
        </div>
      </div>
    `;
    cont.appendChild(panelRoot);

    /* load real list then attach handlers */
    refreshPagesList(panelRoot).catch(console.error);
  };

  /* ---------------------------------------------------------------------- */
  /*                      ADD  BUTTON  TO  GRAPESJS  PANEL                   */
  /* ---------------------------------------------------------------------- */
  editor.Panels.addButton('views', {
    id: 'pages-btn',
    className: 'gjs-pn-btn',
    label: `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path fill-rule="evenodd" clip-rule="evenodd"
          d="M7.499 1.875C5.313 1.875 3.541 3.647 3.541 5.833v8.333c0 2.186 1.772 3.959 3.958 3.959h5c2.186 0 3.958-1.773 3.958-3.959V7.214c0-1.05-.418-2.057-1.16-2.8L13.918 3.034A3.958 3.958 0 0 0 11.119 1.875h-3.62Zm-1.458 5.625a.625.625 0 0 1 .625-.625h3.333a.625.625 0 0 1 0 1.25H6.666a.625.625 0 0 1-.625-.625Zm0 3.333a.625.625 0 0 1 .625-.625h6.667a.625.625 0 0 1 0 1.25H6.666a.625.625 0 0 1-.625-.625Zm0 3.334a.625.625 0 0 1 .625-.625h6.667a.625.625 0 0 1 0 1.25H6.666a.625.625 0 0 1-.625-.625Z"
          fill="currentColor"/>
      </svg>`,
    command: {
      run() {
        const btn = editor.Panels.getButton('views', 'pages-btn');
        btn?.set('active', true);
        showPagesPanel();
      },
      stop() {
        const btn = editor.Panels.getButton('views', 'pages-btn');
        btn?.set('active', false);
        const container = editor.getContainer();
        if (!container) return;
        const panel = container.querySelector('#pages-panel') as HTMLElement | null;
        if (panel) panel.style.display = 'none';
      },
    },
    active: false,
  });
};
