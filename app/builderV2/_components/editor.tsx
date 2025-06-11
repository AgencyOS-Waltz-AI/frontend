'use client';

import { useRef, useEffect, useCallback } from 'react';
import type { Editor,Component } from 'grapesjs';
import { getPresetNewsLetter } from './blocks/basic/getPresetNewsLetter';
import customFormPlugin from './blocks/forms'
import wrappedGJSForms from './blocks/forms/wrappedGJSForms'

import useFetchTags from '@/hooks/business-logic-hooks/useFetchTags';

import createFetchTagsCallback from './utils/createFetchTagsCallback'

import 'grapesjs/dist/css/grapes.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import plugin from 'grapesjs-tailwind'

interface EditorProps {
  /** AI-generated HTML or empty string */
  content: string;
}

export default function GrapesEditor({ content }: EditorProps) {
  const hostRef        = useRef<HTMLDivElement | null>(null);
  const editorRef      = useRef<Editor | null>(null);
  const initPromiseRef = useRef<Promise<void> | null>(null);

  const { tags, isLoading } = useFetchTags()

  const fetchTagsCallback = useCallback(
    createFetchTagsCallback(tags),
    [tags,isLoading],
  );

  /* ───────────── initialise ONCE ───────────── */
  useEffect(() => {
    if (!hostRef.current || initPromiseRef.current) return;

    initPromiseRef.current = (async () => {
      const grapesjs = (await import('grapesjs')).default;

      /** load plugins AFTER GrapesJS */
      await Promise.all([
        import('grapesjs-preset-webpage'),
        import('grapesjs-preset-newsletter'),
        import('grapesjs-plugin-forms'),
        import('grapesjs-parser-postcss'),
        import('grapesjs-tailwind'),
        import('grapesjs-mjml'),
      ]);

      /* create the studio */
      const editor = grapesjs.init({
        container : hostRef.current!,
        height    : '100vh',
        fromElement: false,
        plugins   : [
          'gjs-preset-webpage',
          'gjs-preset-newsletter',
          'gjs-plugin-forms',
          'grapesjs-parser-postcss',
          'grapesjs-tailwind',
          'grapesjs-mjml',
          editor => { 
            return getPresetNewsLetter(editor)
          },
          editor => customFormPlugin(editor, fetchTagsCallback),
          editor => wrappedGJSForms(editor),
          plugin,

        ],
        canvas: {
          styles: [
            'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css',
            'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css'
          ],
          scripts: [
            'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js'
          ]
        }
      });
      editorRef.current = editor;

      /* Register all blocks */
      const { registerAllBlocks } = await import('./blocks');
      registerAllBlocks(editor);
      editor.on('component:create', (comp: Component) => {
        const type = comp.get('type');
        if (type === 'row' || type === 'cell') {
          const uid = `${type}-${comp.cid}`;  // e.g. row-178, cell-179
          comp.addClass(uid);

          // hide base gjs-row / gjs-cell selectors so users don’t accidentally edit them
          comp.getSelectors().forEach(sel => {
            if (sel.getFullName() === `.gjs-${type}`) sel.set('private', 1);
          });
        }
      });
      editor.Panels.addButton('options', {
        id        : 'open-blocks',
        className : 'fa fa-plus',       // Font-Awesome icon
        command   : 'open-blocks',      // built-in command
        attributes: { title: 'Add element' },
      });     

      // forms
      const form = editorRef.current.DomComponents.getType('form')
      const traits = form?.model.prototype.defaults.traits
      // =========  uncomment this when have landingPageId  =========
      // editorRef.current.DomComponents.addType('form', {
      //   isComponent: el => el.tagName === 'form' || el.tagName === 'FORM',
      //   model: {
      //     defaults: {
      //       traits: [
      //         ...traits,
      //         {
      //           label: 'name',
      //           name: 'name',
      //           type: 'text',
      //           value: 'form'
      //         },
      //         {
      //           label: 'Type',
      //           name: 'type',
      //           type: 'select',
      //           options: [
      //             { name: 'lead', value: 'Lead' },
      //             { name: 'customer', value: 'Customer' },
      //             { name: 'prospect', value: 'Prospect' }
      //           ],
      //           value: 'Lead'
      //         },
      //         {
      //           label: 'Message',
      //           name: 'message',
      //           type: 'text'
      //         },
      //         {
      //           type: 'text',
      //           name: 'landing_page_id',
      //           label: 'Landing Page Id',
      //           value: landingPageId, // Default value
      //           attributes: {
      //             disabled: true,
      //             hidden: true
      //           }
      //         },
      //         {
      //           type: 'text',
      //           name: 'page_id',
      //           label: 'Page Id',
      //           value: currentPageRef.current?.pageId,
      //           attributes: {
      //             disabled: true,
      //             hidden: true
      //           }
      //         },
      //         {
      //           type: 'text',
      //           name: 'agency_user_id',
      //           label: 'Agency User Id',
      //           value: agencyUserRef.current?.id,
      //           attributes: {
      //             disabled: true,
      //             hidden: true
      //           }
      //         },
      //         {
      //           type: 'async-select',
      //           name: 'tag',
      //           label: 'Tags'
      //         }
      //       ],
      //       attributes: {
      //         'data-section-id': uuid(),
      //         'data-is-section': 'true',
      //         role: 'form',
      //         'aria-label': 'Lead form',
      //         tagName: 'Form Section'
      //         // email_campaign_tag_id: getFromLocalStorage('emailCampaignTagId')
      //         //  'data-tag-name': 'Form Section' // Add tagName for form components
      //       },
      //       script: function () {
      //         function onInit() {
      //           function showToast(message: string, isSuccess: true | false) {
      //             const toast = document.createElement('div')
      //             toast.textContent = message
      //             toast.style.position = 'fixed'
      //             toast.style.bottom = '20px'
      //             toast.style.right = '20px'
      //             toast.style.padding = '10px 20px'
      //             toast.style.color = '#fff'
      //             toast.style.borderRadius = '5px'
      //             toast.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)'
      //             toast.style.zIndex = '9999'
      //             toast.style.backgroundColor = isSuccess
      //               ? '#4CAF50'
      //               : '#f44336'
      //             toast.style.fontSize = '14px'

      //             document.body.appendChild(toast)

      //             setTimeout(() => {
      //               toast.remove()
      //             }, 3000)
      //           }

      //           async function handleFormSubmit(e: Event) {
      //             e.preventDefault()
      //             const form = e.target as HTMLFormElement
      //             const formData = new FormData(form)
      //             const jsonData: Record<string, string> = {}
      //             formData.forEach((value, key) => {
      //               jsonData[key] = value.toString()
      //             })

      //             const formNameForChecking = form.getAttribute('name')
      //             // console.log('Form type:', formNameForChecking)
      //             let sectionId = ''
      //             const getParentSectionId = (element: HTMLElement): string => {
      //               const currentSection = element.closest('section')
      //               if (!currentSection) {
      //                 // console.log('No section found')
      //                 return ''
      //               }

      //               const parentSection =
      //                 currentSection.parentElement?.closest('section')
      //               if (parentSection) {
      //                 const parentSectionId =
      //                   parentSection.getAttribute('data-section-id')
      //                 // console.log('Found parent section ID:', parentSectionId)
      //                 return parentSectionId || ''
      //               }

      //               const currentSectionId =
      //                 currentSection.getAttribute('data-section-id')
      //               // console.log(
      //               //   'No parent section, using current section ID:',
      //               //   currentSectionId
      //               // )
      //               return currentSectionId || ''
      //             }

      //             if (formNameForChecking !== 'form') {
      //               sectionId = getParentSectionId(form)

      //               // console.log(
      //               //   'Other form type - getting section ID from parent:',
      //               //   sectionId
      //               // )
      //             } else {
      //               sectionId = getParentSectionId(form)

      //               if (!sectionId) {
      //                 sectionId = form.getAttribute('data-section-id') || ''
      //                 // console.log(
      //                 //   'Standard form type - no parent found, using form section ID:',
      //                 //   sectionId
      //                 // )
      //               } else {
      //                 // console.log(
      //                 //   'Standard form type - using parent section ID:',
      //                 //   sectionId
      //                 // )
      //               }
      //             }
      //             const formName = form.getAttribute('name')
      //             if (!formName) {
      //               showToast('Form Name is required', false)
      //               return
      //             }
      //             // console.log(
      //             //   formData,
      //             //   jsonData,
      //             //   form.getAttribute('landing_page_id')
      //             // )
      //             try {
      //               const savedTags = form.getAttribute('data-tags') || '[]'
      //               const parsedTags = JSON.parse(savedTags)

      //               const request_body = {
      //                 landingPageId: form.getAttribute('landing_page_id'),
      //                 pageId: form.getAttribute('page_id'),
      //                 typeOf: form.getAttribute('form_type') || 'Lead',
      //                 userEmail: jsonData.email || '',
      //                 formData: jsonData,
      //                 agencyUserId: form.getAttribute('agency_user_id'),
      //                 lpSource: form.getAttribute('lpSource') || 'notprovided',
      //                 formName,
      //                 // sectionId,
      //                 tags: parsedTags
      //               }
      //               fetch(
      //                 `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/form/submit`,
      //                 {
      //                   method: 'POST',
      //                   headers: {
      //                     'Content-Type': 'application/json'
      //                   },
      //                   body: JSON.stringify(request_body)
      //                 }
      //               )
      //                 .then(response => {
      //                   if (response.ok) {
      //                     showToast(
      //                       form.getAttribute('message') ||
      //                         'Data has been submitted',
      //                       true
      //                     )
      //                   } else {
      //                     response.json().then(data => {
      //                       // console.log(data)
      //                       let errorMessage = 'Submission failed'

      //                       if (typeof data.detail === 'string') {
      //                         errorMessage = data.detail // Handle string response
      //                       } else if (
      //                         Array.isArray(data.detail) &&
      //                         data.detail.length > 0
      //                       ) {
      //                         errorMessage = data.detail[0]?.msg || errorMessage // Handle array response
      //                       }
      //                       showToast(errorMessage, false)
      //                     })
      //                   }
      //                 })
      //                 .catch(error => {
      //                   console.log(error)
      //                 })
      //               form.reset()
      //             } catch (error) {
      //               showToast('Error occurred while saving data', false)
      //               console.log(error)
      //             }
      //           }
      //           const forms = document.querySelectorAll('form[type="Lead"]')
      //           forms.forEach(form => {
      //             form.addEventListener('submit', handleFormSubmit)
      //           })
      //         }
      //         onInit()
      //       }
      //     }
      //   }
      // })

      /* Optionally open the blocks panel the first time */
      // editor.runCommand('open-blocks');
    })();

    return () => {
      initPromiseRef.current?.then(() => {
        editorRef.current?.destroy();
        editorRef.current = null;
      });
    };
  }, []);

  /* ───────────── update canvas when AI sends HTML ───────────── */
  useEffect(() => {
    if (!content) return;
    (async () => {
      await initPromiseRef.current;                 // wait until editor exists
      editorRef.current?.setComponents(content, { clearStyles: true });
    })();
  }, [content]);

  return <div ref={hostRef} className="w-full h-screen" />;
}