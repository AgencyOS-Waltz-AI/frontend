'use client'
// import type { BlockProperties, Component, Editor } from 'grapesjs'
import React, { useEffect, useRef, useCallback, useState } from 'react'

import type {
  Block,
  BlockProperties,
  Editor,
  Component,
  ComponentDefinition
} from 'grapesjs'
import grapesjs from 'grapesjs'
import 'grapesjs/dist/css/grapes.min.css'
// import gjsPresetWebpage from 'grapesjs-preset-webpage'
// import gjsForms from 'grapesjs-plugin-forms'
// import swiperComponent from './_components/swiper'
import swiperPlugin from './_components/swiper'
import plugin from 'grapesjs-tailwind'
import presetNewsletter from 'grapesjs-preset-newsletter'
import debounce from 'lodash/debounce'
import {
  markLandingPageAsEnhanced,
  saveLandingPage,
  GrapesProjectData,
  saveCustomPage,
  getLandingPageDataById
} from './_actions/actions'
import AIPlugin from './_components/AIPlugin/AIPlugin'
import { useToast } from '@/hooks/use-toast'
import { v4 as uuid } from 'uuid'
import FormPlugin from './_components/FormsPlugin'
import { templates } from './templates'
import { landingPageService } from '@/lib/ai-generation-axios'
import { createHeatMap, updateMotomoSite } from '@/lib/services'
import { AddIdHsrToPage } from '@/lib/queries'
import { formatUtmValueForPrompt } from './_components/AIPlugin/AIConstants'
import { useRouter } from 'next/navigation'
import Loading from '@/components/ui/loading'
import { blockTypes, landingPageWithPages } from './_actions/types'
import { WhoopGoBlockManager } from './blocks/whoopgo'
import GrapejsDropers from './_components/GrapejsDropers'
import useFetchUser from '@/hooks/useFetchUser'

declare global {
  interface Window {
    searchDestinations: string[]
  }
}

interface TraitOption {
  id: string
  name: string
}

interface Trait {
  type: string
  name: string
  options?: TraitOption[]
}

interface GrapesEditorProps {
  landingDomain: string
  landingPageId: string
  subaccountId: string
  landingPageDetails: landingPageWithPages
  siteId: number
  siteName: string
  landingId: string
}

interface PageComponent {
  type: string
  components?: unknown[]
  [key: string]: unknown
}

interface PageFrame {
  component: {
    type: string
    components: PageComponent[]
    [key: string]: unknown
  }
}

interface Page {
  id: string
  type: string
  frames: PageFrame[]
}

// interface ProjectData {
//   pages?: Page[]
//   components?: unknown[]
//   styles?: unknown[]
//   assets?: unknown[]
// }
type mode = 'dark' | 'light'
let currentMode: mode = 'light'
let componentId = ''

// Add at the top of the file, outside the component
let currentDraggedBlockId: string = ''

// Add this at the top level of your file, outside the component
// const currentDraggedBlock: {
//   id: string
//   label: string
// } | null = null

// interface Product {
//   id: string
//   name: string
// }

// interface Product {
//   id: string
//   name: string
//   description: string
// }

declare global {
  interface Window {
    copyToClipboard: (text: string) => void
  }
}

const getCompleteProjectData = (editor: Editor): GrapesProjectData | null => {
  if (!editor) return null

  const baseProjectData = editor.getProjectData()

  // Get CSS with specific options
  const css = editor.getCss({
    avoidProtected: true,
    keepUnusedStyles: false,
    clearStyles: true
  })

  // Get clean HTML
  const html = editor.getHtml({
    cleanId: true
  })

  return {
    ...baseProjectData,
    css: css || '', // Store as direct string
    html: html || '' // Store as direct string
  }
}

export default function GrapesEditor({
  // landingDomain,
  landingPageId,
  landingPageDetails,
  subaccountId,
  landingId
  // siteName
}: GrapesEditorProps) {
  const editorRef = useRef<Editor | null>(null)
  const [isLoadingNewTheme, setisLoadingNewTheme] = useState(false)
  const { toast } = useToast()
  // Create a ref to store the URLs that can be accessed by event listeners
  const publishedUrlsRef = useRef<{
    url: string | null
    utmUrl: string | null
  }>({
    url: null,
    utmUrl: null
  })

  interface User {
    id: string
    email: string // Add properties that match your auth user
    // ... other auth user properties
  }

  const router = useRouter()
  const { getUser } = useFetchUser()
  // const [user, setUser] = useState<User | null>(null)
  const userRef = useRef<User | null>(null)
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getUser()
        // setUser(userData as User)
        userRef.current = userData as User
      } catch (error) {
        console.error('Error fetching user:', error)
      }
    }

    fetchUser()
  }, [])

  const page = landingPageDetails.Page[0]

  const createEnhancedContent = useCallback(
    async (prompt: string, utmParams?: Record<string, string>) => {
      try {
        toast({
          description: 'Generating content...',
          duration: 3000
        })

        // const currentContent = editorRef.current?.getProjectData()
        const currentContent =
          editorRef.current && getCompleteProjectData(editorRef.current)

        if (!currentContent) {
          throw new Error('No editor content available')
        }

        // Convert UTM params to string and log for debugging
        const utmParamsString = utmParams ? JSON.stringify(utmParams) : null
        console.log('Starting AI generation with UTM params:', utmParamsString)

        // Initial save with new UTM params
        const initialSave = await saveLandingPage(
          landingPageId,
          page.pageId,
          currentContent,
          utmParamsString
        )
        console.log('Initial save result:', initialSave)

        // Create UTM-based prompt
        const utmPrompt = utmParams
          ? `Optimize the landing page for the following campaign parameters:
             - Campaign Name: ${formatUtmValueForPrompt(utmParams.utm_campaign)}
             - Content Type: ${formatUtmValueForPrompt(utmParams.utm_content)}
             - Marketing Medium: ${formatUtmValueForPrompt(utmParams.utm_medium)}
             - Traffic Source: ${formatUtmValueForPrompt(utmParams.utm_source)}
             - Target Keywords: ${formatUtmValueForPrompt(utmParams.utm_term)}`
          : ''

        // Determine final prompt based on what user provided
        // let finalPrompt: string
        // if (prompt && utmPrompt) {
        //   // Both prompts provided - combine them
        //   finalPrompt = `${prompt.trim()}\n\nAdditionally, ${utmPrompt}`
        // } else if (prompt) {
        //   // Only textarea prompt
        //   finalPrompt = prompt.trim()
        // } else if (utmPrompt) {
        //   // Only UTM parameters
        //   finalPrompt = utmPrompt
        // } else {
        //throw new Error('Please provide either a prompt or UTM parameters')
        //}

        // Combine prompts if both exist
        const finalPrompt =
          prompt && utmPrompt
            ? `${prompt.trim()}\n\nAdditionally, ${utmPrompt}`
            : prompt
              ? prompt.trim()
              : utmPrompt
                ? utmPrompt
                : ''

        if (!finalPrompt) {
          throw new Error('Please provide either a prompt or UTM parameters')
        }

        // Send to AI generation endpoint
        const aiData = await landingPageService.generateAIContent({
          landing_page_id: landingPageDetails.landingPageId,
          page_id: page.pageId,
          fetch_already_generated: false,
          prompt: finalPrompt
        })

        if (!aiData?.aiContentJson) {
          throw new Error('No AI content received')
        }

        // Update editor content
        if (editorRef.current) {
          try {
            const aiContent =
              typeof aiData.aiContentJson === 'string'
                ? JSON.parse(aiData.aiContentJson)
                : aiData.aiContentJson

            // Extract the components from the pages structure
            // const mainFrame = aiContent.pages[0].frames[0]
            // const components = mainFrame.component.components || []
            // Clear existing content first
            // editorRef.current.Components.clear()
            // Set new content
            //editorRef.current.setComponents(components)
            // Save the changes
            // await saveLandingPage(landingPageId, editorRef.current.getProjectData(), utmParams ? JSON.stringify(utmParams) : undefined // Keep UTM params  when saving )

            // Clear existing content first
            editorRef.current.Components.clear()

            // Set new content from AI response
            if (aiContent.pages?.[0]?.frames?.[0]?.component?.components) {
              editorRef.current.setComponents(
                aiContent.pages[0].frames[0].component.components
              )
            }

            // Save the final version with UTM params
            const projectData =
              editorRef.current && getCompleteProjectData(editorRef.current)
            if (!projectData) {
              throw new Error('Failed to get project data')
            }

            // Save the final version with UTM params
            const finalSaveResult = await saveLandingPage(
              landingPageId,
              page.pageId,
              // editorRef.current.getProjectData(),
              projectData,
              utmParamsString // Keep the same UTM params
            )
            console.log('Final save result:', finalSaveResult)

            // Update local state
            if (utmParamsString) {
              landingPageDetails.utmParams = utmParamsString
            }

            // Mark as AI enhanced
            await markLandingPageAsEnhanced(landingPageId)

            // Clear undo stack and mark as saved
            editorRef.current.UndoManager.clear()
            editorRef.current.StorageManager.store({
              // data: editorRef.current.getProjectData(),
              data: projectData,
              options: { silent: true }
            })

            toast({
              description: 'Content enhanced successfully!',
              duration: 3000
            })
          } catch (error) {
            console.error('Error setting editor content:', error)
            throw error
          }
        }

        // After successful AI generation, save again with the same UTM params
        // if (editorRef.current) {
        //   const updatedContent = editorRef.current.getProjectData()
        //   await saveLandingPage(landingPageId, updatedContent, utmParamsString)

        //   // Update local state
        //   landingPageDetails.utmParams = utmParamsString

        //   console.log('Updated landing page with new content and UTM params:', {
        //     landingPageId,
        //     utmParams: utmParamsString
        //   })
        // }

        // toast({
        //   description: 'Content generated and saved successfully!',
        //   duration: 3000
        // })
      } catch (error) {
        console.error('AI Generation Error:', error)
        toast({
          variant: 'destructive',
          description:
            error instanceof Error
              ? error.message
              : 'Failed to generate content',
          duration: 5000
        })
      }
    },
    [landingPageId, landingPageDetails]
  )

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // const handleFormSubmit = async (e: any) => {
  //   e.preventDefault()
  //   const action = e.srcElement.getAttribute('action') || ('' as string)
  //   const storedLandingPageId =
  //     e.srcElement.getAttribute('landing_page_id') || ('' as string)

  //   console.log(action)
  //   const message = e.srcElement.getAttribute('message')

  //   const formData: Record<string, string> = {}
  //   // eslint-disable-next-line no-unsafe-optional-chaining
  //   ;[...e.target?.elements]?.forEach(e => {
  //     if (formDataAttributes.includes(e?.tagName?.toLowerCase())) {
  //       formData[e?.name] = e?.value
  //     }
  //   })
  //   console.log(formData)
  //   try {
  //     const response = await StoreFomData(
  //       JSON.stringify(formData),
  //       storedLandingPageId,
  //       ''
  //     )
  //     if (response && message) {
  //       toast({
  //         description: message,
  //         duration: 3000
  //       })
  //     }
  //     // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //   } catch (error: any) {
  //     console.error(error?.message)
  //   }
  // }
  // Create a memoized navigation handler
  const handleBackNavigation = useCallback(() => {
    router.push(`/subaccount/${subaccountId}/landings/${landingId}/landings`)
  }, [router, subaccountId, landingId])

  const windowEventListener = (e: MessageEvent) => {
    if (e.origin === window.location.origin && e?.data?.componentId) {
      if (!editorRef.current) return

      const editor = editorRef.current
      setisLoadingNewTheme(true)
      console.log('Clearing editor content...', e.data.componentId)

      // Clear existing components properly
      editor.Components.clear()
      editor.Styles.clear()

      const blockManager = editor.BlockManager

      const targetTemplate =
        currentMode === 'light'
          ? componentId + '-dark'
          : componentId?.split('-dark')[0]

      const block = blockManager.get(targetTemplate)
      if (block) {
        console.log(`Adding ${targetTemplate} components...`)
        // Wrap in try-catch for better error handling
        try {
          // Remove setTimeout to avoid potential timing issues
          editor.addComponents(block.get('content'))
          componentId = block.get('id') || componentId
          console.log(`Successfully added ${targetTemplate} components`)
          setisLoadingNewTheme(false)
        } catch (error) {
          setisLoadingNewTheme(false)
          console.error(
            `Error adding components from ${targetTemplate}:`,
            error
          )
        }
      } else {
        console.warn(`Template block '${targetTemplate}' not found`)
      }

      // Toggle mode after successful template change
      currentMode = currentMode === 'dark' ? 'light' : 'dark'
      console.log(`Switched to ${currentMode} mode`)
    }
  }

  useEffect(() => {
    console.log('Initializing editor for landingPage:', {
      id: landingPageId,
      pageId: page.pageId,
      content: page.contentJson
    })

    if (!editorRef.current) {
      // Clear localStorage only after we've retrieved the content
      // const clearLocalStorage = () => {
      //   const keysToRemove = Object.keys(localStorage).filter(
      //     key =>
      //       key.startsWith('gjs-') ||
      //       key.startsWith('gjsModel-') ||
      //       key.startsWith('gjsStyle-')
      //   )
      //   keysToRemove.forEach(key => localStorage.removeItem(key))
      //   console.log('Cleared localStorage keys:', keysToRemove)
      // }

      // clearLocalStorage()
      console.log('Creating new editor instance')
      editorRef.current = grapesjs.init({
        container: '#gjs',
        height: '100%',
        fromElement: false,
        panels: { defaults: [] }, // Avoid default panels
        plugins: [
          editor => {
            const wrappedPresetNewsletter = (editor: Editor) => {
              const category = 'Basic'
              const bm = editor.BlockManager

              // Store original add method with binding
              const originalAdd = bm.add.bind(bm)

              // Override add method
              bm.add = (id: string, opts: BlockProperties) => {
                return originalAdd(id, { ...opts, category })
              }
              presetNewsletter(editor, {
                // blocks: [
                //   'sect100',
                //   'sect50',
                //   'sect30',
                //   'sect37',
                //   'button',
                //   'divider',
                //   'text',
                //   'text-sect',
                //   'image',
                //   'link',
                //   'ink-block',
                //   'quote',
                //   'grid-items',
                //   'list-items'
                // ],
                useCustomTheme: true,
                showBlocksOnLoad: true
              })
              // Restore original add method
              const style = document.createElement('style')
              style.innerHTML = `
                span.gjs-pn-btn[title="View code"],
                span[title="View code"].gjs-pn-btn {
                  display: none !important;
                }
              `
              document.head.appendChild(style)
              bm.add = originalAdd
            }
            return wrappedPresetNewsletter(editor)
          },

          editor => {
            editor.Panels.addButton('views', {
              id: 'show-html',
              className: 'fa fa-code',
              command: 'show-html',
              attributes: { title: 'View Code' }
            })

            editor.Commands.add('show-html', {
              run: editor => {
                const modal = editor.Modal
                const container = document.createElement('div')

                const textarea = document.createElement('textarea')
                textarea.value = editor.getHtml()
                textarea.style.cssText = `
                width: 100%;
                height: 250px;
                padding: 15px;
                margin-bottom: 15px;
                background-color: #1e293b;
                color: #e2e8f0;
                font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', 'Consolas', monospace;
                font-size: 14px;
                line-height: 1.5;
                border: none;
                border-radius: 4px;
                resize: vertical;
              `

                const updateButton = document.createElement('button')
                updateButton.innerHTML = 'Update HTML'
                updateButton.style.cssText = `
                background-color: #3b82f6;
                color: white;
                padding: 8px 16px;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
              `

                // Update HTML when clicked
                updateButton.onclick = () => {
                  editor.setComponents(textarea.value)
                  modal.close()
                }

                container.appendChild(textarea)
                container.appendChild(updateButton)

                modal.setTitle('HTML Code')
                modal.setContent(container)
                modal.open()
              }
            })
          },
          editor => FormPlugin(editor),
          // gjsPresetWebpage,
          plugin,
          swiperPlugin,
          // swiperComponent,
          // presetNewsletter,
          editor => AIPlugin(editor, { createEnhancedContent })
        ],
        pluginsOpts: {
          // [plugin]: {
          //   /* Tailwind plugin options */
          // }
          swiperComponent: {
            slidesPerView: 1,
            spaceBetween: 30,
            pagination: {
              el: '.swiper-pagination',
              clickable: true
            }
          }
        },
        storageManager: {
          type: 'none',
          autoload: false,
          autosave: false,
          stepsBeforeSave: 1
        },
        canvas: {
          styles: [
            'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css',
            'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css'
          ],
          scripts: [
            'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js'
          ]
        }
      })

      const form = editorRef.current.DomComponents.getType('form')
      const traits = form?.model.prototype.defaults.traits

      editorRef.current.DomComponents.addType('form', {
        isComponent: el => el.tagName === 'form' || el.tagName === 'FORM',
        model: {
          defaults: {
            traits: [
              ...traits,
              {
                label: 'name',
                name: 'name',
                type: 'text',
                value: 'form'
              },
              {
                label: 'Type',
                name: 'type',
                type: 'select',
                options: [
                  { name: 'contact', value: 'Contact_Us' },
                  { name: 'other', value: 'other' }
                ],
                value: 'Contact_Us'
              },
              {
                label: 'Message',
                name: 'message',
                type: 'text'
              },
              {
                type: 'text',
                name: 'landing_page_id',
                label: 'Landing Page Id',
                value: landingPageId, // Default value
                attributes: {
                  disabled: true // Make the field non-editable
                }
              }
            ],
            script: function () {
              function onInit() {
                function showToast(message: string, isSuccess: true | false) {
                  // Create a toast container
                  const toast = document.createElement('div')
                  toast.textContent = message
                  toast.style.position = 'fixed'
                  toast.style.bottom = '20px'
                  toast.style.right = '20px'
                  toast.style.padding = '10px 20px'
                  toast.style.color = '#fff'
                  toast.style.borderRadius = '5px'
                  toast.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)'
                  toast.style.zIndex = '9999'
                  toast.style.backgroundColor = isSuccess
                    ? '#4CAF50'
                    : '#f44336' // Green for success, red for error
                  toast.style.fontSize = '14px'

                  // Append to body
                  document.body.appendChild(toast)

                  // Remove toast after 2 seconds
                  setTimeout(() => {
                    toast.remove()
                  }, 3000)
                }

                async function handleFormSubmit(e: Event) {
                  e.preventDefault()
                  const form = e.target as HTMLFormElement
                  const formData = new FormData(form)
                  const jsonData: Record<string, string> = {}
                  formData.forEach((value, key) => {
                    jsonData[key] = value.toString()
                  })
                  const section = form.closest('section')
                  const sectionId =
                    (section && section.getAttribute('data-section-id')) || ''
                  const formName = form.getAttribute('name')
                  if (!formName) {
                    showToast('Form Name is required', false)
                    return
                  }
                  console.log(
                    formData,
                    jsonData,
                    form.getAttribute('landing_page_id')
                  )
                  try {
                    fetch(
                      `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/form/submit`,
                      {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                          landingPageId: form.getAttribute('landing_page_id'),
                          formName,
                          formData: jsonData,
                          userEmail: jsonData.email || '',
                          sectionId,
                          typeOf: form.getAttribute('type')
                        })
                      }
                    )
                      .then(response => {
                        if (response.ok) {
                          showToast(
                            form.getAttribute('message') ||
                              'Data has been submitted',
                            true
                          )
                        } else {
                          response.json().then(data => {
                            console.log(data)
                            let errorMessage = 'Submission failed'

                            if (typeof data.detail === 'string') {
                              errorMessage = data.detail // Handle string response
                            } else if (
                              Array.isArray(data.detail) &&
                              data.detail.length > 0
                            ) {
                              errorMessage = data.detail[0]?.msg || errorMessage // Handle array response
                            }
                            showToast(errorMessage, false)
                          })
                        }
                      })
                      .catch(error => {
                        console.log(error)
                      })
                    form.reset()
                  } catch (error) {
                    showToast('Error occored while saving data', false)
                    console.log(error)
                  }
                }
                const forms = document.querySelectorAll(
                  'form[type="Contact_Us"]'
                )
                forms.forEach(form => {
                  form.addEventListener('submit', handleFormSubmit)
                })
              }
              onInit()
            }
          }
        }
      })

      // ... rest of the code ...
      if (form) {
        // Get the actual DOM element of the form component
        // form.view.__super__.events.submit = handleFormSubmit
        // console.log(form.view.__super__.events.submit);
      }

      // Load content immediately after editor initialization
      if (page?.contentJson) {
        try {
          console.log('Loading content for landing page:', {
            id: landingPageId,
            pageId: page.pageId,
            rawContent: page.contentJson
          })

          const content =
            typeof page.contentJson === 'string'
              ? JSON.parse(page.contentJson)
              : page.contentJson

          console.log('Parsed content:', content)

          if (content) {
            // First clear any existing content
            editorRef.current.setComponents([])
            editorRef.current.setStyle([])

            // Then load the new content
            if (content.pages) {
              console.log('Loading content from pages structure')
              const mainPage = content.pages.find(
                (p: Page) => p.type === 'main'
              )
              if (mainPage?.frames?.[0]?.component) {
                console.log('Setting components from main page')
                editorRef.current.setComponents(
                  mainPage.frames[0].component.components || []
                )
              }
            } else if (content.components) {
              console.log('Loading content from components directly')
              editorRef.current.setComponents(content.components)
            }

            if (content.styles) {
              console.log('Setting styles')
              editorRef.current.setStyle(content.styles)
            }

            console.log('Content loaded successfully')
          }
        } catch (err) {
          console.error('Error loading content:', err)
        }
      } else {
        console.log('No content available for landing page:', landingPageId)
      }

      // editorRef.current.on('component:add', component => {
      //   const parent = component.parent()

      //   if (parent) {
      //     const isTopLevel =
      //       parent.get('tagName') === 'body' || parent.get('tagName') === 'main'

      //     if (isTopLevel) {
      //       const siblings = parent.components()
      //       const position = siblings.indexOf(component) + 1
      //       const tagName = component.get('tagName')

      //       // component.set('attributes', {
      //       //   ...component.get('attributes'),
      //       component.setAttributes({
      //         ...component.getAttributes(),
      //         'data-parent-name': `${tagName}-${uuid()}`,
      //         'data-parent-position': position,
      //         'data-is-container': 'true'
      //       })
      //     } else {
      //       const parentAttributes = parent.getAttributes()
      //       // component.set('attributes', {
      //       //   ...component.get('attributes'),
      //       component.setAttributes({
      //         ...component.getAttributes(),
      //         'data-parent-name': parentAttributes['data-parent-name'],
      //         'data-parent-position': parentAttributes['data-parent-position'],
      //         'data-is-nested': 'true'
      //       })
      //     }
      //   }
      // })

      // editorRef.current.on('component:remove', component => {
      //   const parent = component.parent()
      //   if (!parent) return

      //   const isTopLevel =
      //     parent.get('tagName') === 'body' || parent.get('tagName') === 'main'

      //   if (isTopLevel) {
      //     const siblings = parent.components()

      //     siblings.forEach((sibling: Component, index: number) => {
      //       const attributes = sibling.getAttributes()
      //       if (attributes['data-is-container']) {
      //         // sibling.set('attributes', {
      //         sibling.setAttributes({
      //           ...attributes,
      //           'data-parent-position': index + 1
      //         })

      //         const updateNestedPositions = (comp: Component) => {
      //           comp.components().forEach(nested => {
      //             if (nested.getAttributes()['data-is-nested']) {
      //               // nested.set('attributes', {
      //               nested.setAttributes({
      //                 ...nested.getAttributes(),
      //                 'data-parent-position': index + 1
      //               })
      //               updateNestedPositions(nested)
      //             }
      //           })
      //         }

      //         updateNestedPositions(sibling)
      //       }
      //     })
      //   }
      // })

      GrapejsDropers(editorRef)

      editorRef.current.DomComponents.addType('theme-toggle-bussines', {
        isComponent: function (el) {
          if (el && typeof el === 'object' && 'getAttribute' in el) {
            return el.getAttribute('data-gjs-type') === 'theme-toggle-bussines'
          }
          return false
        },
        model: {
          defaults: {
            traits: [],
            script: function () {
              const toggleTheme = () => {
                // Dispatch a custom event with the component's ID
                // const event = new CustomEvent('theme-toggle', {
                //   detail: { componentId: this.getAttribute('id') }
                // });
                window.parent.postMessage({
                  componentId: this.getAttribute('id')
                })
              }

              // Remove any existing listeners first to prevent duplicates
              this.removeEventListener('click', toggleTheme)
              this.addEventListener('click', toggleTheme)
            }
          }
        }
      })

      window.addEventListener('message', windowEventListener)

      editorRef.current.DomComponents.addType('toggle-menu', {
        isComponent: function (el) {
          if (el && typeof el === 'object' && 'getAttribute' in el) {
            return el.getAttribute('data-gjs-type') === 'toggle-menu'
          }
          return false
        },
        model: {
          defaults: {
            traits: [],
            script: function () {
              const toggleMenu = function () {
                const mobileMenu = document.getElementById('mobile-menu')
                if (mobileMenu) {
                  mobileMenu.classList.toggle('hidden')
                }
              }

              const el = this as unknown as HTMLElement
              el.addEventListener('click', toggleMenu)
            }
          }
        }
      })

      // Assign unique class names to new components
      editorRef.current.on('component:add', component => {
        const uniqueClass = `custom-class-${uuid()}`
        component.addClass(uniqueClass)
      })

      // Add hidden functionality component type
      editorRef.current.DomComponents.addType('hidden-functionality', {
        isComponent: function (el) {
          if (!el || typeof el.getAttribute !== 'function') {
            return false
          }
          return el.getAttribute('data-gjs-type') === 'hidden-functionality'
        },
        model: {
          defaults: {
            traits: [],
            attributes: { style: 'display: none;' }
          }
        }
      })

      new WhoopGoBlockManager(editorRef.current)

      const blockManager = editorRef.current.BlockManager

      templates.forEach(template => {
        blockManager.add(template.id, {
          label: template.label,
          category: template.category,
          content: template.content,
          attributes: template.attributes
        })
      })

      editorRef.current.on('block:drag:stop', component => {
        componentId = component?.ccid
        currentMode = component?.ccid?.includes('-dark') ? 'dark' : 'light'
      })

      // Create and add the publish panel content
      const publishPanelContainer = document.createElement('div')
      publishPanelContainer.id = 'publish-panel'
      publishPanelContainer.innerHTML = `
         <div class="gjs-blocks-c">
           <h2 style="margin-bottom: 20px">Publish Settings</h2>
           <p style="margin-bottom: 10px">Configure your publishing options</p>
           <div style="margin-bottom: 15px">
             <label class="flex items-center gap-2">
               <input type="checkbox" />
               Enable publishing
             </label>
           </div>
         </div>
       `
      document
        .querySelector('.gjs-pn-views-container')
        ?.appendChild(publishPanelContainer)

      // Hide publish panel content initially
      const publishContent =
        publishPanelContainer.querySelector('.gjs-blocks-c')
      if (publishContent) {
        ;(publishContent as HTMLElement).style.display = 'none'
      }

      // Add the panel button
      editorRef.current.Panels.addButton('views', {
        id: 'publish-btn',
        className: 'gjs-pn-btn',
        label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24">
           <path 
             fill="currentColor" 
             d="M5 4v2h14V4H5zm0 10h4v6h6v-6h4l-7-7-7 7z"
             clipRule="evenodd"
             fillRule="evenodd"
           />
         </svg>`,
        command: {
          run: function (editor: Editor) {
            const btn = editor.Panels.getButton('views', 'publish-btn')
            btn?.set('active', true)

            const viewsContainer = editor
              .getContainer()
              ?.querySelector('.gjs-pn-views-container')

            if (!viewsContainer) return

            const existingPanel = viewsContainer.querySelector('#publish-panel')
            if (existingPanel) {
              ;(existingPanel as HTMLElement).style.display = 'block'
              return
            }

            const publishPanel = document.createElement('div')
            publishPanel.id = 'publish-panel'
            publishPanel.className = 'gjs-block-category gjs-open'
            viewsContainer.appendChild(publishPanel)

            const formatPageName = (name: string) => {
              return name.toLowerCase().replace(/[^a-z0-9]/g, '-')
            }

            const formatClientName = (email: string | undefined) => {
              if (!email) return ''
              const username = email.split('@')[0]
              return username.toLowerCase().replace(/[^a-z0-9]/g, '-')
            }

            // let savedSubPath: string = ''

            const updateSavedSubPath = () => {
              const subPathInput = document.querySelector(
                '#sub-path'
              ) as HTMLInputElement
              if (subPathInput) {
                // savedSubPath = subPathInput.value.toLowerCase()
              }
            }

            const showPublishPanel = () => {
              const publishPanel = document.querySelector('#publish-panel')
              if (publishPanel) {
                // Initial loading state
                //   publishPanel.innerHTML = `
                //  <div class="gjs-blocks-c p-4 flex flex-col h-full overflow-hidden">
                //   <h2 class="text-lg font-bold mb-4 text-white text-left">Publish Website</h2>
                //   <div class="w-[260px] h-[1px] bg-gray-600 mb-4 -mx-4 px-4"></div>
                //   <div class="flex-1 flex items-center justify-center">
                //     <div class="spinner w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                //   </div>
                // </div>
                // `
                publishPanel.innerHTML = `
              <div class="gjs-blocks-c p-4">
                <h2 class="text-lg font-bold mb-4 text-white text-left">Publish Website</h2>
                <div class="h-[1px] bg-gray-600 mb-4 mx-[-16px] w-[117%]"></div>
                
                <div class="mb-4 opacity-50 w-full">
                  <label class="block text-sm font-medium mb-2 text-left text-white">Website URL</label>
                  <div class="relative w-full" id="domain-input-container">
                    <select 
                      id="domain-type"
                      class="w-full h-10 rounded-md border border-gray-600 bg-[#373d49] text-white px-3 py-2 text-sm outline-none appearance-auto cursor-not-allowed pr-10 truncate bg-[url('data:image/svg+xml;charset=US-ASCII,<svg_width="20"_height="20"_viewBox="0_0_20_20"_fill="none"_xmlns="http://www.w3.org/2000/svg"><path_d="M5_7.5L10_12.5L15_7.5"_stroke="%23fff"_stroke-width="1.66667"_stroke-linecap="round"_stroke-linejoin="round"/></svg>')] bg-no-repeat bg-[right_8px_center]"
                      disabled
                    >
                      <option>Loading domains...</option>
                    </select>
                  </div>
                </div>
        
                <div class="mb-4 opacity-50">
                  <div class="flex gap-2">
                    <input 
                      type="text" 
                      class="flex h-10 w-full rounded-md border border-gray-600 bg-[#373d49] px-3 py-2 text-sm text-white placeholder-gray-400 cursor-not-allowed"
                      placeholder="/sitename"
                      id="sub-path"
                      disabled
                    />
                    <button 
                    id="copy-page-btn"
                    class="h-10 px-3 rounded-md border border-gray-600 bg-[#373d49] text-white hover:bg-gray-700"
                    >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  </button>
                  </div>
                  <p class="mt-2 font-inter text-[12px] font-normal leading-[16px] text-[#A7A5A5] text-left underline-offset-[from-font] [text-decoration-skip-ink:none]">
                    Sub Path allows to create sub pages with using sub domains ex.yoursite.com/blog
                  </p>
                </div>
        
                <button
                  id="publish-staging-btn"
                  class="w-full bg-[#1E90FF] hover:bg-[#4682B4] text-white px-6 py-3 rounded-full text-base font-medium transition-colors opacity-50 cursor-not-allowed"
                  disabled
                >
                  Publish
                </button>
        
                <button
                  id="view-staging-btn"
                  class="w-full border border-[#1E90FF] text-[#1E90FF] bg-transparent hover:bg-[#1E90FF]/10 px-6 py-3 rounded-full text-base font-medium transition-colors opacity-50 cursor-not-allowed mt-4"
                  disabled
                >
                  Preview Site
                </button>
              </div>
            `

                // Fetch landing page data
                getLandingPageDataById(landingPageDetails.landingPageId)
                  .then(landingPageData => {
                    const data = landingPageData?.data
                    if (!data) return

                    const { userDomain, allocatedDomain, certAttached } = data
                    const hasCustomDomain = userDomain
                    const hasAllocatedDomain = allocatedDomain
                    const placeholderText = `${formatClientName(userRef.current?.email)}-${formatPageName(landingPageDetails.name)}`
                    // Setup event listeners after HTML is inserted

                    publishPanel.innerHTML = `
                      <div class="gjs-blocks-c p-4">
                        <h2 class="text-lg font-bold mb-4 text-white">Publish Website</h2>
                        <div class="mx-[-16px] w-[117%] h-[1px] bg-gray-600 mb-4"></div>
                        
                        <div class="mb-4 w-full">
                          <label class="block text-sm font-medium mb-2 text-left text-white">Website URL</label>
                          <div class="relative w-full" id="domain-input-container">
                            ${
                              // Case 2: Only allocated domain exists
                              hasAllocatedDomain && !userDomain
                                ? `
                                <select 
                                  id="domain-type"
                                  class="w-full h-10 rounded-md border border-gray-600 bg-[#373d49] text-white px-3 py-2 text-sm outline-none appearance-auto cursor-pointer pr-10 truncate bg-[url('data:image/svg+xml;charset=US-ASCII,<svg_width="20"_height="20"_viewBox="0_0_20_20"_fill="none"_xmlns="http://www.w3.org/2000/svg"><path_d="M5_7.5L10_12.5L15_7.5"_stroke="%23fff"_stroke-width="1.66667"_stroke-linecap="round"_stroke-linejoin="round"/></svg>')] bg-no-repeat bg-[right_8px_center]"
                                >
                                  ${allocatedDomain ? `<option value="${allocatedDomain}">${allocatedDomain}</option>` : ''}
                                </select>
                              `
                                : // Case 3: Both domains exist
                                  hasAllocatedDomain && userDomain
                                  ? `
                                <select 
                                  id="domain-type"
                                  class="w-full h-10 rounded-md border border-gray-600 bg-[#373d49] text-white px-3 py-2 text-sm outline-none appearance-auto cursor-pointer pr-10 truncate bg-[url('data:image/svg+xml;charset=US-ASCII,<svg_width="20"_height="20"_viewBox="0_0_20_20"_fill="none"_xmlns="http://www.w3.org/2000/svg"><path_d="M5_7.5L10_12.5L15_7.5"_stroke="%23fff"_stroke-width="1.66667"_stroke-linecap="round"_stroke-linejoin="round"/></svg>')] bg-no-repeat bg-[right_8px_center]"
                                >
                                  ${allocatedDomain ? `<option value="${allocatedDomain}">${allocatedDomain} </option>` : ''}
                                  ${userDomain ? `<option value="${userDomain}">${userDomain} ${certAttached ? '' : '⏳'}</option>` : ''}
                                </select>
                              `
                                  : // Case 4: Only custom domain exists
                                    userDomain
                                    ? `
                                <div class="relative">
                                  <input 
                                    type="text" 
                                    id="domain-type"
                                    class="w-full h-10 rounded-md border border-gray-600 bg-[#373d49] px-3 py-2 text-sm text-white pr-10"
                                    value="${placeholderText}"
                                    placeholder="Enter subdomain"
                                    oninput="this.value = this.value.replace(/[^a-zA-Z0-9-]/g, '')"

                                  />
                                  <button 
                                    id="domain-dropdown-btn"
                                    class="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-700 rounded-md"
                                    type="button"
                                  >
                                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" class="text-gray-400">
                                      <path d="M5 7.5L10 12.5L15 7.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                  </button>
                                  <div id="domain-dropdown" class="hidden absolute z-10 w-full mt-1 rounded-md bg-[#373d49] border border-gray-600 shadow-lg">
                                    <div class="py-1">
                                      <button
                                        type="button"
                                        class="w-full px-3 py-2 text-sm text-white hover:bg-gray-700 text-left flex items-center justify-between"
                                        data-value="${userDomain}"
                                      >
                                        ${userDomain}
                                        <span class="text-xs ${certAttached ? 'text-green-400' : 'text-yellow-400'}">
                                          ${certAttached ? '' : '⏳'}
                                        </span>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              `
                                    : // Case 1: No domains exist
                                      `
                                <input 
                                  type="text" 
                                  id="domain-type"
                                  class="w-full h-10 rounded-md border border-gray-600 bg-[#373d49] px-3 py-2 text-sm text-white pr-10"
                                  value="${placeholderText}"
                                  placeholder="Enter subdomain"
                                  oninput="this.value = this.value.replace(/[^a-zA-Z0-9-]/g, '')"
                                />
                              `
                            }
                          </div>
                        </div>

                        <div class="mb-4">
                          <div class="flex gap-2">
                            <input 
                              type="text" 
                              class="flex h-10 w-full rounded-md border border-gray-600 bg-[#373d49] px-3 py-2 text-sm text-white placeholder-gray-400"
                              placeholder="/sitename"
                              id="sub-path"
                              oninput="this.value = this.value.replace(/[^a-zA-Z0-9-]/g, '')"
                            />
                            <button 
                              id="copy-page-btn"
                              class="h-10 px-3 rounded-md border border-gray-600 bg-[#373d49] text-white hover:bg-gray-700"
                            >
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                              </svg>
                            </button>
                          </div>
                          <p class="mt-2 font-inter text-[12px] font-normal leading-[16px] text-[#A7A5A5] text-left underline-offset-[from-font] [text-decoration-skip-ink:none]">
                          Sub Path allows to create sub pages with using sub domains ex.yoursite.com/blog
                        </p>
                        </div>

                        ${
                          !hasCustomDomain
                            ? `
                              <div class="mb-6">
                                <button id="add-domain-btn" class="flex items-center gap-2 text-sm text-white hover:text-blue-400">
                                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M12 4v16m8-8H4" />
                                  </svg>
                                  Add new domain
                                </button>
                              </div>
                            `
                            : ''
                        }

                        <button
                          id="publish-staging-btn"
                          class="w-full bg-[#1E90FF] hover:bg-[#4682B4] text-white px-6 py-3 rounded-full text-base font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          ${!certAttached && userDomain ? 'disabled' : ''}
                        >
                          Publish
                        </button>

                        <button
                          id="view-staging-btn"
                          class="w-full border border-[#1E90FF] text-[#1E90FF] bg-transparent hover:bg-[#1E90FF]/10 px-6 py-3 rounded-full text-base font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                          ${hasCustomDomain ? 'disabled' : ''}
                        > 
                          Preview Site
                        </button>
                      </div>
                    `

                    const domainInput = document.querySelector(
                      '#domain-type'
                    ) as HTMLSelectElement | HTMLInputElement
                    const publishBtn = document.querySelector(
                      '#publish-staging-btn'
                    ) as HTMLButtonElement
                    const viewStagingBtn = document.querySelector(
                      '#view-staging-btn'
                    ) as HTMLButtonElement
                    const copyButton = document.querySelector(
                      '#copy-page-btn'
                    ) as HTMLButtonElement
                    const subPathInput = document.querySelector(
                      '#sub-path'
                    ) as HTMLInputElement

                    subPathInput?.addEventListener('input', updateSavedSubPath)

                    if (!hasCustomDomain) {
                      document
                        .querySelector('#add-domain-btn')
                        ?.addEventListener('click', showAddDomainPanel)
                    }

                    // Copy button handler
                    copyButton?.addEventListener('click', async () => {
                      try {
                        copyButton.disabled = true
                        const projectData =
                          editorRef.current?.getProjectData() as GrapesProjectData
                        const pageName = `${subPathInput.value.toLowerCase()}`
                        // const websiteURL = hasAllocatedDomain
                        //   ? domainInput.value
                        //   : `${placeholderText}`
                        const websiteURL =
                          (hasAllocatedDomain
                            ? allocatedDomain || domainInput.value
                            : domainInput.value || placeholderText
                          ).replace('.waltz-ai.com', '') + '.waltz-ai.com'

                        if (!pageName && !websiteURL) {
                          toast({
                            variant: 'destructive',
                            description:
                              'Please enter either page name or website URL',
                            duration: 3000
                          })
                          return
                        }

                        // Show loading state
                        copyButton.innerHTML = `
                          <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                       `

                        const result = await saveCustomPage(
                          landingPageDetails.landingPageId,
                          projectData,
                          pageName,
                          landingPageDetails.utmParams || null,
                          websiteURL
                        )

                        if (result.success) {
                          // Refresh the publish panel to show updated data
                          showPublishPanel()

                          toast({
                            description: 'Page saved successfully',
                            duration: 3000
                          })
                        } else {
                          throw new Error(
                            (result.error as string) || 'Failed to save page'
                          )
                        }
                      } catch (error) {
                        console.error('Error saving page:', error)
                        toast({
                          variant: 'destructive',
                          description:
                            error instanceof Error
                              ? error.message
                              : 'Failed to save page',
                          duration: 3000
                        })
                      } finally {
                        copyButton.disabled = false
                        copyButton.innerHTML = `
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                        </svg>
                      `
                      }
                    })

                    if (userDomain && !allocatedDomain) {
                      const dropdownBtn = document.querySelector(
                        '#domain-dropdown-btn'
                      )
                      const dropdown = document.querySelector(
                        '#domain-dropdown'
                      ) as HTMLElement
                      const domainInput = document.querySelector(
                        '#domain-type'
                      ) as HTMLInputElement

                      // Toggle dropdown with positioning and populate the domain value
                      dropdownBtn?.addEventListener('click', e => {
                        e.stopPropagation() // Prevent event bubbling
                        const isElementHidden = (element: HTMLElement) => {
                          return (
                            window.getComputedStyle(element).display === 'none'
                          )
                        }
                        const isHidden = isElementHidden(dropdown)
                        dropdown.classList.toggle('hidden')

                        if (isHidden) {
                          // Position the dropdown below the input
                          const inputRect = domainInput.getBoundingClientRect()
                          dropdown.style.position = 'absolute'
                          dropdown.style.left = `0px`
                          dropdown.style.width = `${inputRect.width}px`
                          dropdown.style.zIndex = '50'
                          dropdown.style.display = 'flex'
                        } else {
                          dropdown.classList.add('hidden') // Add hidden class when closing
                          dropdown.style.display = 'none'
                        }
                      })

                      dropdown
                        ?.querySelector('button')
                        ?.addEventListener('click', () => {
                          domainInput.value = userDomain
                          domainInput.disabled = true // Disable the input after selection
                          domainInput.classList.add(
                            'cursor-not-allowed',
                            'opacity-75'
                          ) // Optional: Add visual indication that it's disabled
                          dropdown.classList.add('hidden')
                          dropdown.style.display = 'none'
                        })

                      // Close dropdown when clicking outside
                      document.addEventListener('click', e => {
                        if (
                          !dropdownBtn?.contains(e.target as Node) &&
                          !dropdown?.contains(e.target as Node)
                        ) {
                          dropdown?.classList.add('hidden')
                          dropdown.style.display = 'none'
                        }
                      })

                      // Handle domain selection
                      const dropdownButton = dropdown?.querySelector('button')
                      dropdownButton?.addEventListener('click', () => {
                        if (domainInput && dropdown) {
                          // Set the custom domain value in the input field
                          domainInput.value = userDomain

                          // Handle publish button state if it exists
                          if (publishBtn) {
                            publishBtn.disabled = certAttached ? false : true
                          }

                          // Close the dropdown
                          dropdown.classList.add('hidden')
                          dropdown.style.display = 'none'
                        }
                      })
                    }

                    // Input validation for custom subdomain
                    // if (domainInput instanceof HTMLSelectElement) {
                    //   domainInput.addEventListener('change', async () => {
                    //     const selectedDomain = domainInput.value

                    //     if (selectedDomain === userDomain) {
                    //       if (certAttached) {
                    //         publishBtn.disabled = false;
                    //         return; // Skip API call if cert is already attached
                    //       }
                    //       publishBtn.disabled = true
                    //       try {
                    //         const status =
                    //           await getLandingPageDataById(landingPageId)
                    //         const data = status?.data

                    //         console.log('data.certAttached', data)
                    //         if (!data) return
                    //         if (data.certAttached) {
                    //           toast({
                    //             description: 'Certificate is ready',
                    //             duration: 3000
                    //           })
                    //           publishBtn.disabled = false
                    //         } else {
                    //           toast({
                    //             variant: 'destructive',
                    //             description: 'Certificate is still in review',
                    //             duration: 3000
                    //           })
                    //           publishBtn.disabled = true
                    //         }
                    //       } catch (error) {
                    //         console.error(
                    //           'Error checking certificate status:',
                    //           error
                    //         )
                    //         toast({
                    //           variant: 'destructive',
                    //           description: 'Failed to check certificate status',
                    //           duration: 3000
                    //         })
                    //       }
                    //     } else if (selectedDomain === allocatedDomain) {
                    //       publishBtn.disabled = false
                    //     } else {
                    //       publishBtn.disabled = true
                    //     }
                    //   })
                    // }

                    const handleDropdownToggle = (dropdown: HTMLElement) => {
                      const isHidden =
                        window.getComputedStyle(dropdown).display === 'none'
                      dropdown.classList.toggle('hidden')
                      dropdown.style.display = isHidden ? 'block' : 'none'
                    }

                    // Then use it in your event listener
                    const dropdownBtn = document.querySelector(
                      '#domain-dropdown-btn'
                    )
                    const dropdown = document.querySelector(
                      '#domain-dropdown'
                    ) as HTMLElement
                    dropdownBtn?.addEventListener('click', (e: Event) => {
                      ;(e as MouseEvent).stopPropagation()
                      handleDropdownToggle(dropdown)
                    })
                    // Handle dropdown functionality based on domain availability
                    if (hasAllocatedDomain) {
                      // Case 2 & 3: Handle select change
                      if (domainInput instanceof HTMLSelectElement) {
                        // Initially enable publish button if allocated domain is selected by default
                        if (domainInput.value === allocatedDomain) {
                          publishBtn.disabled = false
                        }

                        domainInput.addEventListener('change', async () => {
                          const selectedDomain = domainInput.value

                          if (selectedDomain === allocatedDomain) {
                            publishBtn.disabled = false
                          } else if (selectedDomain === userDomain) {
                            // Handle custom domain selection
                            if (certAttached) {
                              publishBtn.disabled = false
                            } else {
                              handleCustomDomainSelection()
                            }
                          } else {
                            publishBtn.disabled = true
                          }
                        })
                      }
                    } else if (userDomain) {
                      // Case 4: Handle custom domain dropdown
                      const dropdownBtn = document.querySelector(
                        '#domain-dropdown-btn'
                      )
                      const dropdown = document.querySelector(
                        '#domain-dropdown'
                      ) as HTMLElement

                      dropdownBtn?.addEventListener('click', e => {
                        e.stopPropagation()
                        handleDropdownToggle(dropdown)
                      })

                      // Handle domain selection
                      dropdown
                        ?.querySelector('button')
                        ?.addEventListener('click', () => {
                          handleCustomDomainSelection()
                          ;(dropdown as HTMLElement).style.display = 'none'
                        })

                      // Close dropdown when clicking outside
                      document.addEventListener('click', e => {
                        if (
                          !dropdownBtn?.contains(e.target as Node) &&
                          !dropdown?.contains(e.target as Node)
                        ) {
                          dropdown?.classList.add('hidden')
                          ;(dropdown as HTMLElement).style.display = 'none'
                        }
                      })
                    }

                    // Helper function for custom domain selection
                    const handleCustomDomainSelection = async () => {
                      if (certAttached) {
                        publishBtn.disabled = false
                        return
                      }

                      publishBtn.disabled = true
                      try {
                        const status =
                          await getLandingPageDataById(landingPageId)
                        if (status?.data?.certAttached) {
                          toast({
                            description: 'Certificate is ready',
                            duration: 3000
                          })
                          publishBtn.disabled = false
                        } else {
                          toast({
                            variant: 'destructive',
                            description: 'Certificate is still in review',
                            duration: 3000
                          })
                        }
                      } catch (error) {
                        console.error(
                          'Error checking certificate status:',
                          error
                        )
                        toast({
                          variant: 'destructive',
                          description: 'Failed to check certificate status',
                          duration: 3000
                        })
                      }
                    }

                    // Publish button handler
                    publishBtn?.addEventListener('click', () => {
                      const isCustomDomain = domainInput.value === userDomain
                      const subdomain = isCustomDomain
                        ? domainInput.value.replace('.waltz-ai.com', '')
                        : domainInput.value.endsWith('.waltz-ai.com')
                          ? domainInput.value.replace('.waltz-ai.com', '')
                          : `${domainInput.value.replace(/[^a-zA-Z0-9-]/g, '').replace('.waltz-ai.com', '')}`

                      publishBtn.disabled = true
                      viewStagingBtn.disabled = true
                      publishBtn.innerHTML = `
                        <div class="flex items-center justify-center gap-2">
                          <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                          <span>Publishing...</span>
                        </div>
                      `
                      viewStagingBtn.innerHTML = `
                        <div class="flex items-center justify-center gap-2">
                          <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                          <span>Loading...</span>
                        </div>
                      `

                      landingPageService
                        .publishTemplate({
                          subdomain,
                          landingPageId: landingPageDetails.landingPageId,
                          pageId: page.pageId,
                          funnelName: page.pageName,
                          siteId: landingPageDetails.siteId,
                          pagePath: subPathInput.value.toLowerCase(),
                          customDomain: isCustomDomain
                        })
                        .then(response => {
                          if (
                            response.message ===
                            'Template published successfully!'
                          ) {
                            publishedUrlsRef.current = {
                              url: response.url || null,
                              utmUrl: response.utmUrl || null
                            }

                            toast({
                              description: 'Published successfully',
                              duration: 3000
                            })

                            if (response.url) {
                              const projectData =
                                editorRef.current?.getProjectData() as GrapesProjectData
                              return Promise.all([
                                saveLandingPage(
                                  landingPageId,
                                  page.pageId,
                                  projectData,
                                  landingPageDetails.utmParams || null,
                                  response.url
                                ),
                                updateMotomoSite(
                                  landingPageDetails.siteId,
                                  landingPageDetails.name,
                                  'UTC',
                                  response.url
                                ),
                                createHeatMap(
                                  landingPageDetails.siteId,
                                  page.pageName,
                                  response.url
                                )
                                  .then(createHeatMapResponse =>
                                    AddIdHsrToPage(
                                      page.pageId,
                                      createHeatMapResponse?.idSiteHsr || -1
                                    )
                                  )
                                  .then(() => {
                                    showPublishPanel()
                                  })
                              ])
                            }
                          } else {
                            throw new Error(
                              response.message || 'Failed to publish'
                            )
                          }
                        })
                        .then(() => {
                          if (
                            publishedUrlsRef.current.url ||
                            publishedUrlsRef.current.utmUrl
                          ) {
                            viewStagingBtn.disabled = false
                          }
                        })
                        .catch(error => {
                          console.error('Error publishing:', error)
                          const errorMessage =
                            (
                              error as {
                                response?: { data: { message: string } }
                              }
                            )?.response?.data?.message ||
                            'Failed to publish. Please try again.'
                          toast({
                            variant: 'destructive',
                            description: errorMessage,
                            duration: 3000
                          })
                        })
                        .finally(() => {
                          publishBtn.disabled = false
                          publishBtn.innerHTML = 'Publish'
                          viewStagingBtn.innerHTML = 'Preview Site'
                        })
                    })

                    // View staging button handler
                    viewStagingBtn?.addEventListener('click', () => {
                      const urlToOpen =
                        publishedUrlsRef.current.utmUrl ||
                        publishedUrlsRef.current.url

                      if (!urlToOpen) {
                        toast({
                          variant: 'destructive',
                          description:
                            'No published URL available. Please publish the page first.',
                          duration: 3000
                        })
                        return
                      }

                      window.open(urlToOpen, '_blank')?.focus()
                    })

                    // Add domain button handler
                    // Add domain button handler
                    if (!hasCustomDomain) {
                      document
                        .querySelector('#add-domain-btn')
                        ?.addEventListener('click', showAddDomainPanel)
                    }

                    // Custom domain dropdown handlers
                    if (!hasAllocatedDomain && userDomain) {
                      const dropdownBtn = document.querySelector(
                        '#domain-dropdown-btn'
                      )
                      const dropdown =
                        document.querySelector('#domain-dropdown')

                      // Toggle dropdown
                      dropdownBtn?.addEventListener('click', () => {
                        dropdown?.classList.toggle('hidden')
                      })

                      // Close dropdown when clicking outside
                      document.addEventListener('click', e => {
                        if (
                          !dropdownBtn?.contains(e.target as Node) &&
                          !dropdown?.contains(e.target as Node)
                        ) {
                          dropdown?.classList.add('hidden')
                        }
                      })

                      // Handle domain selection
                      dropdown
                        ?.querySelector('button')
                        ?.addEventListener('click', async () => {
                          try {
                            // Check if certificate is already attached from the initial data
                            if (certAttached) {
                              domainInput.value = userDomain
                              publishBtn.disabled = false
                              return // Skip API call if cert is already attached
                            }

                            publishBtn.disabled = true
                            const status =
                              await getLandingPageDataById(landingPageId)
                            const data = status?.data

                            if (!data) return

                            if (data.certAttached) {
                              domainInput.value = userDomain
                              toast({
                                description: 'Certificate is ready',
                                duration: 3000
                              })
                              publishBtn.disabled = false
                            } else {
                              toast({
                                variant: 'destructive',
                                description: 'Certificate is still in review',
                                duration: 3000
                              })
                              publishBtn.disabled = true
                            }
                          } catch (error) {
                            console.error(
                              'Error checking certificate status:',
                              error
                            )
                            toast({
                              variant: 'destructive',
                              description: 'Failed to check certificate status',
                              duration: 3000
                            })
                          } finally {
                            dropdown?.classList.add('hidden')
                          }
                        })
                    }
                  })
                  .catch(error => {
                    console.error('Error fetching landing page data:', error)
                    toast({
                      variant: 'destructive',
                      description: 'Failed to load domain data',
                      duration: 3000
                    })
                  })
              }
            }

            let savedDomainName = ''

            // Function to show the add domain panel
            const showAddDomainPanel = () => {
              if (publishPanel) {
                publishPanel.innerHTML = `
                  <div class="gjs-blocks-c p-4">
                    <div class="flex items-center gap-2 mb-4">
                      <button id="back-to-publish" class="text-white hover:text-gray-300">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <h2 class="text-lg font-bold text-white">Add Domain</h2>
                    </div>
            
                    <div class="w-[260px] h-[1px] bg-gray-600 mb-4 -mx-4 px-4">
                    </div>
            
                    <div class="mb-6 w-full">
                      <label class="block text-sm font-medium mb-2 text-left text-white">Domain Name</label>
                      <input 
                        type="text" 
                        class="flex h-10 w-full rounded-md border border-gray-600 bg-[#373d49] px-3 py-2 text-sm text-white placeholder-gray-400"
                        placeholder="e.g example.com"
                        id="domain-name"
                        value="${savedDomainName}"
                      />
                    </div>
                
                    <button
                      id="continue-btn"
                    class="w-full bg-[#1E90FF] hover:bg-[#4682B4] text-white px-6 py-3 rounded-full text-base font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled
                    >
                      Continue
                    </button>
                  </div>
                `

                const domainInput = document.querySelector(
                  '#domain-name'
                ) as HTMLInputElement
                const continueBtn = document.querySelector(
                  '#continue-btn'
                ) as HTMLButtonElement

                // Initial state
                if (domainInput?.value) {
                  continueBtn.disabled = false
                  continueBtn.innerHTML = 'Continue'
                }

                // Add input validation and button state update
                domainInput?.addEventListener('input', e => {
                  const input = e.target as HTMLInputElement
                  const cursorPosition = input.selectionStart
                  const sanitizedValue = sanitizeDomainName(input.value)

                  if (input.value !== sanitizedValue) {
                    input.value = sanitizedValue
                    if (cursorPosition) {
                      input.setSelectionRange(cursorPosition, cursorPosition)
                    }
                  }

                  // Update button state
                  continueBtn.disabled = !input.value
                  continueBtn.innerHTML = input.value ? 'Continue' : 'Continue'
                })

                // Add click handlers
                document
                  .querySelector('#back-to-publish')
                  ?.addEventListener('click', showPublishPanel)
                document
                  .querySelector('#continue-btn')
                  ?.addEventListener('click', () => {
                    savedDomainName = domainInput.value // Save the domain name
                    showReviewStepsPanel()
                  })
              }
            }

            const sanitizeDomainName = (value: string) => {
              // Remove spaces and special characters, allow only letters, numbers, dots, and hyphens
              return value.replace(/[^a-zA-Z0-9.-]/g, '')
            }

            let dnsRecords = {
              validation: { name: '', value: '' },
              distribution: { name: '', value: '' }
            }

            const showReviewStepsPanel = () => {
              if (publishPanel) {
                publishPanel.innerHTML = `
                  <div class="gjs-blocks-c p-4">
                    <div class="flex items-center gap-2 mb-4">
                      <button id="back-to-domain" class="text-white hover:text-gray-300">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <h2 class="text-lg font-bold text-white">Bring Your Domain</h2>
                    </div>
            
                    <div class="w-[260px] h-[1px] bg-gray-600 mb-6 -mx-4 px-4"></div>
                    
                    <div class="mb-2">
                      <label class="block text-sm font-medium text-left text-white">Domain Name</label>
                      <div class="flex items-center justify-between">
                        <input 
                          type="text" 
                          class="w-full h-10 bg-[#383D48] border-0 text-sm text-[#F6F6F6] focus:outline-none rounded-md"
                          placeholder="sitename.com"
                          value="${savedDomainName}"
                          id="domain-display"
                          readonly
                          style="caret-color: white;"
                        />
                        <button class="ml-2 text-white hover:text-gray-300" id="edit-domain-btn">
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M2.74408 13.0893L11.25 4.58334C12.4006 3.43275 14.2661 3.43275 15.4167 4.58334C16.5673 5.73394 16.5673 7.59942 15.4167 8.75001L6.91074 17.2559C6.75446 17.4122 6.5425 17.5 6.32149 17.5H3.33333C2.8731 17.5 2.5 17.1269 2.5 16.6667V13.6785C2.5 13.4575 2.5878 13.2455 2.74408 13.0893ZM14.5328 7.86613L6.1489 16.25H3.75V13.8511L12.1339 5.46723C12.7963 4.80479 13.8703 4.80479 14.5328 5.46723C15.1952 6.12966 15.1952 7.20369 14.5328 7.86613Z" fill="white"/>
                          </svg>
                        </button>
                      </div>
                    </div>
            
                    <div class="w-[260px] h-[1px] bg-gray-600 mb-6 -mx-4 px-4"></div>
            
                    <div class="mb-8">
                      <p class="text-sm text-gray-400">You'll need to log in to your domain provider to update your DNS records. We'll guide you through this steps.</p>
                    </div>
            
                    <button
                      id="review-steps-btn"
                      class="w-full bg-[#1E90FF] hover:bg-[#4682B4] text-white px-6 py-3 rounded-full text-base font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      ${!savedDomainName ? 'disabled' : ''}
                    >
                      Review Steps
                    </button>
                  </div>
                `

                const hasTLD = (domain: string) => {
                  const tldPattern = /\.[a-z]{2,}$/i
                  return tldPattern.test(domain)
                }

                const reviewStepsBtn = document.querySelector(
                  '#review-steps-btn'
                ) as HTMLButtonElement
                const editButton = document.querySelector('#edit-domain-btn')
                const domainInput = document.querySelector(
                  '#domain-display'
                ) as HTMLInputElement

                // Initial button state based on domain value
                reviewStepsBtn.disabled = !savedDomainName

                if (editButton && domainInput) {
                  editButton.addEventListener('click', () => {
                    domainInput.removeAttribute('readonly')
                    domainInput.disabled = false
                    domainInput.style.caretColor = 'white'
                    domainInput.focus()
                    const length = domainInput.value.length
                    domainInput.setSelectionRange(length, length)
                    editButton.classList.add('text-blue-500')
                  })

                  // Add input validation and button state update
                  domainInput.addEventListener('input', e => {
                    const input = e.target as HTMLInputElement
                    const cursorPosition = input.selectionStart
                    const sanitizedValue = sanitizeDomainName(input.value)

                    if (input.value !== sanitizedValue) {
                      input.value = sanitizedValue
                      if (cursorPosition) {
                        input.setSelectionRange(cursorPosition, cursorPosition)
                      }
                    }

                    // Update button state based on input value
                    reviewStepsBtn.disabled = !input.value
                  })

                  // Add keypress validation
                  domainInput.addEventListener('keypress', e => {
                    const char = String.fromCharCode(e.charCode)
                    if (!/^[a-zA-Z0-9.-]$/.test(char)) {
                      e.preventDefault()
                    }

                    const currentValue = (e.target as HTMLInputElement).value
                    const cursorPosition =
                      (e.target as HTMLInputElement).selectionStart || 0
                    const prevChar = currentValue[cursorPosition - 1]

                    if (
                      (char === '.' && prevChar === '.') ||
                      (char === '-' && prevChar === '-')
                    ) {
                      e.preventDefault()
                    }

                    if (e.key === 'Enter') {
                      savedDomainName = domainInput.value
                      domainInput.blur()
                    }
                  })

                  // Handle saving changes
                  domainInput.addEventListener('blur', () => {
                    const value = domainInput.value

                    domainInput.value = value
                    savedDomainName = domainInput.value
                    domainInput.setAttribute('readonly', 'readonly')
                    editButton.classList.remove('text-blue-500')

                    // Update button state after saving
                    reviewStepsBtn.disabled = !savedDomainName
                  })
                }

                // Add click handlers
                document
                  .querySelector('#back-to-domain')
                  ?.addEventListener('click', showAddDomainPanel)
                document
                  .querySelector('#review-steps-btn')
                  ?.addEventListener('click', async () => {
                    try {
                      const value = domainInput.value
                      if (!hasTLD(value)) {
                        toast({
                          variant: 'destructive',
                          description:
                            'Please enter a valid domain with extension (e.g., .com, .io)',
                          duration: 3000
                        })
                        return
                      }
                      const button = document.querySelector(
                        '#review-steps-btn'
                      ) as HTMLButtonElement
                      button.disabled = true
                      button.innerHTML = `
                      <div class="flex items-center justify-center gap-2">
                        <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </div>
                    `
                      const response =
                        await landingPageService.createInfrastructure({
                          landing_page_id: landingPageDetails.landingPageId,
                          client_name: formatClientName(userRef.current?.email),
                          custom_domain: savedDomainName
                        })

                      if (
                        response.message === 'Resources created successfully'
                      ) {
                        const records = response.resources.dns_setup.records
                        dnsRecords = {
                          validation: {
                            name: records[0].name,
                            value: records[0].value
                          },
                          distribution: {
                            name: records[1].name,
                            value: records[1].value
                          }
                        }
                        // toast({
                        //   description: 'Resources created successfully',
                        //   duration: 3000
                        // })
                        // showStepsReviewPanel()
                        showDnsSetupModal()
                      } else {
                        throw new Error('Failed to create infrastructure')
                      }
                    } catch (error) {
                      console.error('Error creating infrastructure:', error)
                      // const errorMessage = (error as { response?: { data: { detail:  string } } })?.response?.data?.detail || 'Failed to create infrastructure. Please try again.';
                      const errorMessage =
                        (error as { response?: { data: { message: string } } })
                          ?.response?.data?.message ||
                        'Failed to create infrastructure. Please try again.'
                      console.log('errorMessage', errorMessage)
                      toast({
                        variant: 'destructive',
                        // description: 'Failed to create infrastructure. Please try again.',
                        description: errorMessage,
                        duration: 3000
                      })
                    } finally {
                      // const button = document.querySelector(
                      //   '#review-steps-btn'
                      // ) as HTMLButtonElement
                      // button.disabled = !savedDomainName
                      // button.innerHTML = 'Review Steps'
                      const button = document.querySelector(
                        '#review-steps-btn'
                      ) as HTMLButtonElement | null
                      if (button) {
                        button.disabled = !savedDomainName
                        button.innerHTML = 'Review Steps'
                      }
                    }
                    // showStepsReviewPanel()
                    // showDnsSetupModal()
                  })
              }
            }

            const showDnsSetupModal = () => {
              const modal = document.createElement('div')
              window.copyToClipboard = (text: string) => {
                navigator.clipboard.writeText(text)
                toast({
                  description: 'Copied to clipboard!',
                  duration: 2000
                })
              }
              modal.id = 'dns-modal'
              modal.className =
                'fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50'

              modal.innerHTML = `
              <div class="w-[880px] bg-white rounded-lg shadow-lg p-6 relative">
                <button id="close-modal-btn" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                
                <div class="text-center">
                  <h2 class="font-inter text-[18px] font-bold leading-6 mb-4">
                    You're ready to set up your hosting
                  </h2>
                  <p class="font-inter text-[14px] font-normal leading-5 text-gray-600 mb-4 px-[60px]">
                    Updating your domain provider's DNS settings should take approximately 5–10 minutes. After that, it may take an additional 10–70 minutes for our system to verify the changes and complete the connection. You're welcome to leave this page and check back later at your convenience.
                  </p>
                </div>
          
                <div class="mb-4">
                  <div class="bg-[#EBF1FF] border border-[#2E6CFF] rounded-md p-3 mb-4 flex items-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11 7V11M11 15H11.01M21 11C21 16.5228 16.5228 21 11 21C5.47715 21 1 16.5228 1 11C1 5.47715 5.47715 1 11 1C16.5228 1 21 5.47715 21 11Z" stroke="#2E6CFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <p class="font-inter text-[12px] font-medium leading-[20px] text-[#212121] text-left">
                      Ensuring accurate DNS records is crucial for your site to go live. Please proceed carefully when making any changes.
                    </p>
                  </div>
                  
                  <div class="space-y-4">
                      <div>
                        <h3 class="font-inter text-[18px] font-bold leading-6 text-left">
                          1. Locate DNS record settings
                        </h3>
                        <p class="mt-1 text-gray-600 font-inter text-[14px] font-normal leading-5 text-left">
                          Sign in to your domain provider (such as GoDaddy) and navigate to your DNS record settings. The location of these settings may differ depending on your provider, so we recommend checking their support resources if you need assistance.
                        </p>
                        <a 
                          href="https://knowledge.hubspot.com/domains-and-urls/update-your-dns-records" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          class="text-[#0000FF] font-inter text-[14px] font-semibold leading-[20px] underline decoration-[#0000FF] underline-offset-[from-font] decoration-solid [text-decoration-skip-ink:none] ml-1"
                        >
                          Link to Provider
                        </a>
                      </div>
                      <div>
                        <h3 class="font-inter text-[18px] font-bold leading-6 text-left">
                          2. Update your DNS records
                        </h3>
                        <p class="mt-1 text-gray-600 font-inter text-[14px] font-normal leading-5 text-left">
                          Copy the necessary data sets provided below and enter them into the appropriate record fields on your domain provider's website. Please keep in mind that name server updates may take some time. After verification, you'll receive an estimated wait time.
                        </p>
                      </div>
                    </div>
          
                  <div class="bg-white rounded-lg mt-4">
                    <div class="grid grid-cols-3 gap-4 bg-[#EAF0FF] p-3 rounded-t-lg">
                      <div class="flex items-center gap-1">
                        <span class="font-inter text-[14px] font-medium leading-[20px] text-[#646363]">Record Type</span>
                        <div class="relative group">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.4247 9.74699C6.41779 10.0688 6.67678 10.3334 6.99867 10.3334C7.32041 10.3334 7.57933 10.069 7.57264 9.74737L7.49803 6.16434C7.49238 5.89324 7.271 5.67641 6.99983 5.67641C6.72879 5.67641 6.50746 5.89304 6.50164 6.16402L6.4247 9.74699Z" fill="#646363"/>
                            <path d="M7.47272 3.87287C7.3414 3.73545 7.18383 3.66675 6.99999 3.66675C6.87878 3.66675 6.76868 3.69788 6.66969 3.76014C6.56868 3.82456 6.48787 3.91044 6.42726 4.01779C6.36464 4.12515 6.33332 4.24431 6.33332 4.37528C6.33332 4.56852 6.39999 4.73384 6.53332 4.87126C6.66464 5.00867 6.82019 5.07738 6.99999 5.07738C7.18383 5.07738 7.3414 5.00867 7.47272 4.87126C7.60201 4.73384 7.66666 4.56852 7.66666 4.37528C7.66666 4.17775 7.60201 4.01028 7.47272 3.87287Z" fill="#646363"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M0.333323 7.00008C0.333323 3.31818 3.31809 0.333413 6.99999 0.333413C10.6819 0.333414 13.6667 3.31818 13.6667 7.00008C13.6667 10.682 10.6819 13.6667 6.99999 13.6667C3.31809 13.6667 0.333323 10.682 0.333323 7.00008ZM1.33332 7.00008C1.33332 3.87047 3.87038 1.33341 6.99999 1.33341C10.1296 1.33341 12.6667 3.87047 12.6667 7.00008C12.6667 10.1297 10.1296 12.6667 6.99999 12.6667C3.87038 12.6667 1.33332 10.1297 1.33332 7.00008Z" fill="#646363"/>
                          </svg>
                          <div class="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-gray-900 text-white text-xs rounded-md shadow-lg z-50">
                            A CNAME record maps an alias name to the true or canonical domain name.
                            <div class="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-gray-900 transform rotate-45"></div>
                          </div>
                        </div>
                      </div>
                      <div class="flex items-center gap-1">
                        <span class="font-inter text-[14px] font-medium leading-[20px] text-[#646363]">Name</span>
                        <div class="relative group">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.4247 9.74699C6.41779 10.0688 6.67678 10.3334 6.99867 10.3334C7.32041 10.3334 7.57933 10.069 7.57264 9.74737L7.49803 6.16434C7.49238 5.89324 7.271 5.67641 6.99983 5.67641C6.72879 5.67641 6.50746 5.89304 6.50164 6.16402L6.4247 9.74699Z" fill="#646363"/>
                            <path d="M7.47272 3.87287C7.3414 3.73545 7.18383 3.66675 6.99999 3.66675C6.87878 3.66675 6.76868 3.69788 6.66969 3.76014C6.56868 3.82456 6.48787 3.91044 6.42726 4.01779C6.36464 4.12515 6.33332 4.24431 6.33332 4.37528C6.33332 4.56852 6.39999 4.73384 6.53332 4.87126C6.66464 5.00867 6.82019 5.07738 6.99999 5.07738C7.18383 5.07738 7.3414 5.00867 7.47272 4.87126C7.60201 4.73384 7.66666 4.56852 7.66666 4.37528C7.66666 4.17775 7.60201 4.01028 7.47272 3.87287Z" fill="#646363"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M0.333323 7.00008C0.333323 3.31818 3.31809 0.333413 6.99999 0.333413C10.6819 0.333414 13.6667 3.31818 13.6667 7.00008C13.6667 10.682 10.6819 13.6667 6.99999 13.6667C3.31809 13.6667 0.333323 10.682 0.333323 7.00008ZM1.33332 7.00008C1.33332 3.87047 3.87038 1.33341 6.99999 1.33341C10.1296 1.33341 12.6667 3.87047 12.6667 7.00008C12.6667 10.1297 10.1296 12.6667 6.99999 12.6667C3.87038 12.6667 1.33332 10.1297 1.33332 7.00008Z" fill="#646363"/>
                          </svg>
                          <div class="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-gray-900 text-white text-xs rounded-md shadow-lg z-50">
                            Domain or subdomain for which the DNS record is being configured.
                            <div class="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-gray-900 transform rotate-45"></div>
                          </div>
                        </div>
                      </div>
                      <div class="flex items-center gap-1">
                        <span class="font-inter text-[14px] font-medium leading-[20px] text-[#646363]">Value</span>
                        <div class="relative group">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.4247 9.74699C6.41779 10.0688 6.67678 10.3334 6.99867 10.3334C7.32041 10.3334 7.57933 10.069 7.57264 9.74737L7.49803 6.16434C7.49238 5.89324 7.271 5.67641 6.99983 5.67641C6.72879 5.67641 6.50746 5.89304 6.50164 6.16402L6.4247 9.74699Z" fill="#646363"/>
                            <path d="M7.47272 3.87287C7.3414 3.73545 7.18383 3.66675 6.99999 3.66675C6.87878 3.66675 6.76868 3.69788 6.66969 3.76014C6.56868 3.82456 6.48787 3.91044 6.42726 4.01779C6.36464 4.12515 6.33332 4.24431 6.33332 4.37528C6.33332 4.56852 6.39999 4.73384 6.53332 4.87126C6.66464 5.00867 6.82019 5.07738 6.99999 5.07738C7.18383 5.07738 7.3414 5.00867 7.47272 4.87126C7.60201 4.73384 7.66666 4.56852 7.66666 4.37528C7.66666 4.17775 7.60201 4.01028 7.47272 3.87287Z" fill="#646363"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M0.333323 7.00008C0.333323 3.31818 3.31809 0.333413 6.99999 0.333413C10.6819 0.333414 13.6667 3.31818 13.6667 7.00008C13.6667 10.682 10.6819 13.6667 6.99999 13.6667C3.31809 13.6667 0.333323 10.682 0.333323 7.00008ZM1.33332 7.00008C1.33332 3.87047 3.87038 1.33341 6.99999 1.33341C10.1296 1.33341 12.6667 3.87047 12.6667 7.00008C12.6667 10.1297 10.1296 12.6667 6.99999 12.6667C3.87038 12.6667 1.33332 10.1297 1.33332 7.00008Z" fill="#646363"/>
                          </svg>
                          <div class="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-gray-900 text-white text-xs rounded-md shadow-lg z-50">
                            Target or destination that the name should resolve to.
                            <div class="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-gray-900 transform rotate-45"></div>
                          </div>
                        </div>
                      </div>
                    </div>
          
                    <div class="divide-y divide-[#E2E8F0] border-x border-b border-[#E2E8F0] rounded-bl-lg rounded-br-lg">
                      <div class="grid grid-cols-3 gap-4 items-center py-3 px-3">
                        <div class="text-sm text-gray-700">CNAME</div>
                        <div class="relative">
                          <input
                            type="text"
                            value="${dnsRecords.validation.name}"
                            class="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-md text-sm text-gray-700 focus:outline-none"
                            readonly
                          />
                          <button onclick="copyToClipboard('${dnsRecords.validation.name}')" class="absolute right-2 top-1/2 -translate-y-1/2 text-[#0044F2]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z" fill="#2E6CFF"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z" fill="#2E6CFF"/>
                            </svg>
                          </button>
                        </div>
                        <div class="relative">
                          <input
                            type="text"
                            value="${dnsRecords.validation.value}"
                            class="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-md text-sm text-gray-700 focus:outline-none"
                            readonly
                          />
                          <button onclick="copyToClipboard('${dnsRecords.validation.value}')" class="absolute right-2 top-1/2 -translate-y-1/2 text-[#0044F2]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z" fill="#2E6CFF"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z" fill="#2E6CFF"/>
                            </svg>
                          </button>
                        </div>
                      </div>
          
                      <div class="grid grid-cols-3 gap-4 items-center py-3 px-3">
                        <div class="text-sm text-gray-700">CNAME</div>
                        <div class="relative">
                          <input
                            type="text"
                            value="${dnsRecords.distribution.name}"
                            class="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-md text-sm text-gray-700 focus:outline-none"
                            readonly
                          />
                          <button onclick="copyToClipboard('${dnsRecords.distribution.name}')" class="absolute right-2 top-1/2 -translate-y-1/2 text-[#0044F2]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z" fill="#2E6CFF"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z" fill="#2E6CFF"/>
                            </svg>
                          </button>
                        </div>
                        <div class="relative">
                          <input
                            type="text"
                            value="${dnsRecords.distribution.value}"
                            class="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-md text-sm text-gray-700 focus:outline-none"
                            readonly
                          />
                          <button onclick="copyToClipboard('${dnsRecords.distribution.value}')" class="absolute right-2 top-1/2 -translate-y-1/2 text-[#0044F2]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z" fill="#2E6CFF"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z" fill="#2E6CFF"/>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
          
                <div class="flex justify-end mt-6 gap-4">
               <button id="make-it-later-btn" class="font-inter text-[16px] font-medium leading-[24px] bg-white text-[#2E6CFF] hover:bg-[#F5F8FF] border border-[#2E6CFF] px-6 py-3 rounded-[100px]">
                  Make it Later
               </button>
                <button id="verify-btn" class="font-inter text-[16px] font-medium leading-[24px] bg-[#2E6CFF] text-white hover:bg-[#1E5AFF] px-6 py-3 rounded-[100px]">
                  Verify
                </button>
              </div>
              </div>
            `

              document.body.appendChild(modal)

              document
                .querySelector('#close-modal-btn')
                ?.addEventListener('click', () => {
                  document.body.removeChild(modal)
                })

              document
                .querySelector('#make-it-later-btn')
                ?.addEventListener('click', () => {
                  document.body.removeChild(modal)
                  // alert('You can return to update DNS settings later.')
                  showPublishPanel()
                })

              document
                .querySelector('#verify-btn')
                ?.addEventListener('click', async () => {
                  // alert('DNS settings verification process started.')
                  try {
                    const verifyBtn = document.querySelector(
                      '#verify-btn'
                    ) as HTMLButtonElement
                    verifyBtn.disabled = true
                    verifyBtn.innerHTML = `
                      <div class="flex items-center justify-center gap-2">
                        <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                        <span>Verifying...</span>
                      </div>
                    `

                    const status = await getLandingPageDataById(landingPageId)
                    const data = status?.data

                    if (!data) return

                    if (data.certAttached) {
                      toast({
                        description: 'Certificate is ready',
                        duration: 3000
                      })
                    } else {
                      toast({
                        variant: 'destructive',
                        description: 'Certificate is still in review',
                        duration: 3000
                      })
                    }

                    document.body.removeChild(modal)

                    showSyncingDomainDNSModal()

                    // console.log('update cert response ==>>', response)

                    // if (response.results.length) {
                    //   toast({
                    //     description: response.results[0].message,
                    //     duration: 3000
                    //   })
                    //   // showSyncingDomainModal()
                    //   document.body.removeChild(modal);
                    //   showSyncingDomainDNSModal()
                    // } else {
                    //   throw new Error(
                    //     response.message || 'Failed to update certificate'
                    //   )
                    // }
                  } catch (error) {
                    console.error('Error updating certificate:', error)
                    const errorMessage =
                      (error as Error).message ||
                      'Failed to update certificate. Please try again.'

                    toast({
                      variant: 'destructive',
                      description: errorMessage,
                      duration: 3000
                    })

                    // const button = document.querySelector(
                    //   '#record-added-btn'
                    // ) as HTMLButtonElement | null;
                    // if (button) {
                    //   button.disabled = false;
                    //   button.innerHTML = 'Record added';
                    // }
                  } finally {
                    // Reset button state if modal is still open
                    const verifyBtn = document.querySelector(
                      '#verify-btn'
                    ) as HTMLButtonElement
                    if (verifyBtn) {
                      verifyBtn.disabled = false
                      verifyBtn.innerHTML = 'Verify'
                    }
                  }
                })
            }

            const showSyncingDomainDNSModal = () => {
              const modal = document.createElement('div')
              window.copyToClipboard = (text: string) => {
                navigator.clipboard.writeText(text)
                toast({
                  description: 'Copied to clipboard!',
                  duration: 2000
                })
              }
              modal.id = 'syncing-modal'
              modal.className =
                'fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50'

              modal.innerHTML = `
                <div class="w-[880px] bg-white rounded-lg shadow-lg p-6 relative">
                  <button id="close-syncing-modal-btn" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <div class="text-center">
                    <img src="/images/time.png" alt="Syncing your domain" class="mx-auto mb-4 w-[120px] h-[120px">
                    <h2 class="font-inter text-[18px] font-bold leading-6 mb-4">
                      Syncing your domain to the internet
                    </h2>
                    <p class="font-inter text-[14px] font-normal leading-[20px] text-gray-600 mb-8 text-center  px-[60px]">
                      You're welcome to leave this page and return later. Once your DNS records have been updated, we will notify you with a success message. Additionally, when the domain connection process is fully completed, you'll receive a notification.
                    </p>
                  </div>
                      <div class="text-left">
                      <h3 class="font-inter text-[18px] font-bold leading-[24px] mb-2">
                       2. Check your DNS records
                      </h3>
                      <p class="font-inter text-[14px] font-normal leading-[20px] text-gray-600 mb-4">
                        Copy the necessary data sets provided below and enter them into the appropriate record fields on your domain provider's website. Please keep in mind that name server updates may take some time. After verification, you'll receive an estimated wait time.
                      </p>
                    </div>
                  <div class="bg-white rounded-lg mt-4">
                    <div class="grid grid-cols-3 gap-4 bg-[#EAF0FF] p-3 rounded-t-lg">
                      <div class="flex items-center gap-1">
                        <span class="font-inter text-[14px] font-medium leading-[20px] text-[#646363]">Record Type</span>
                        <div class="relative group">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.4247 9.74699C6.41779 10.0688 6.67678 10.3334 6.99867 10.3334C7.32041 10.3334 7.57933 10.069 7.57264 9.74737L7.49803 6.16434C7.49238 5.89324 7.271 5.67641 6.99983 5.67641C6.72879 5.67641 6.50746 5.89304 6.50164 6.16402L6.4247 9.74699Z" fill="#646363"/>
                            <path d="M7.47272 3.87287C7.3414 3.73545 7.18383 3.66675 6.99999 3.66675C6.87878 3.66675 6.76868 3.69788 6.66969 3.76014C6.56868 3.82456 6.48787 3.91044 6.42726 4.01779C6.36464 4.12515 6.33332 4.24431 6.33332 4.37528C6.33332 4.56852 6.39999 4.73384 6.53332 4.87126C6.66464 5.00867 6.82019 5.07738 6.99999 5.07738C7.18383 5.07738 7.3414 5.00867 7.47272 4.87126C7.60201 4.73384 7.66666 4.56852 7.66666 4.37528C7.66666 4.17775 7.60201 4.01028 7.47272 3.87287Z" fill="#646363"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M0.333323 7.00008C0.333323 3.31818 3.31809 0.333413 6.99999 0.333413C10.6819 0.333414 13.6667 3.31818 13.6667 7.00008C13.6667 10.682 10.6819 13.6667 6.99999 13.6667C3.31809 13.6667 0.333323 10.682 0.333323 7.00008ZM1.33332 7.00008C1.33332 3.87047 3.87038 1.33341 6.99999 1.33341C10.1296 1.33341 12.6667 3.87047 12.6667 7.00008C12.6667 10.1297 10.1296 12.6667 6.99999 12.6667C3.87038 12.6667 1.33332 10.1297 1.33332 7.00008Z" fill="#646363"/>
                          </svg>
                          <div class="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-gray-900 text-white text-xs rounded-md shadow-lg z-50">
                            A CNAME record maps an alias name to the true or canonical domain name.
                            <div class="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-gray-900 transform rotate-45"></div>
                          </div>
                        </div>
                      </div>
                      <div class="flex items-center gap-1">
                        <span class="font-inter text-[14px] font-medium leading-[20px] text-[#646363]">Name</span>
                        <div class="relative group">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.4247 9.74699C6.41779 10.0688 6.67678 10.3334 6.99867 10.3334C7.32041 10.3334 7.57933 10.069 7.57264 9.74737L7.49803 6.16434C7.49238 5.89324 7.271 5.67641 6.99983 5.67641C6.72879 5.67641 6.50746 5.89304 6.50164 6.16402L6.4247 9.74699Z" fill="#646363"/>
                            <path d="M7.47272 3.87287C7.3414 3.73545 7.18383 3.66675 6.99999 3.66675C6.87878 3.66675 6.76868 3.69788 6.66969 3.76014C6.56868 3.82456 6.48787 3.91044 6.42726 4.01779C6.36464 4.12515 6.33332 4.24431 6.33332 4.37528C6.33332 4.56852 6.39999 4.73384 6.53332 4.87126C6.66464 5.00867 6.82019 5.07738 6.99999 5.07738C7.18383 5.07738 7.3414 5.00867 7.47272 4.87126C7.60201 4.73384 7.66666 4.56852 7.66666 4.37528C7.66666 4.17775 7.60201 4.01028 7.47272 3.87287Z" fill="#646363"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M0.333323 7.00008C0.333323 3.31818 3.31809 0.333413 6.99999 0.333413C10.6819 0.333414 13.6667 3.31818 13.6667 7.00008C13.6667 10.682 10.6819 13.6667 6.99999 13.6667C3.31809 13.6667 0.333323 10.682 0.333323 7.00008ZM1.33332 7.00008C1.33332 3.87047 3.87038 1.33341 6.99999 1.33341C10.1296 1.33341 12.6667 3.87047 12.6667 7.00008C12.6667 10.1297 10.1296 12.6667 6.99999 12.6667C3.87038 12.6667 1.33332 10.1297 1.33332 7.00008Z" fill="#646363"/>
                          </svg>
                          <div class="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-gray-900 text-white text-xs rounded-md shadow-lg z-50">
                            Domain or subdomain for which the DNS record is being configured.
                            <div class="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-gray-900 transform rotate-45"></div>
                          </div>
                        </div>
                      </div>
                      <div class="flex items-center gap-1">
                        <span class="font-inter text-[14px] font-medium leading-[20px] text-[#646363]">Value</span>
                        <div class="relative group">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.4247 9.74699C6.41779 10.0688 6.67678 10.3334 6.99867 10.3334C7.32041 10.3334 7.57933 10.069 7.57264 9.74737L7.49803 6.16434C7.49238 5.89324 7.271 5.67641 6.99983 5.67641C6.72879 5.67641 6.50746 5.89304 6.50164 6.16402L6.4247 9.74699Z" fill="#646363"/>
                            <path d="M7.47272 3.87287C7.3414 3.73545 7.18383 3.66675 6.99999 3.66675C6.87878 3.66675 6.76868 3.69788 6.66969 3.76014C6.56868 3.82456 6.48787 3.91044 6.42726 4.01779C6.36464 4.12515 6.33332 4.24431 6.33332 4.37528C6.33332 4.56852 6.39999 4.73384 6.53332 4.87126C6.66464 5.00867 6.82019 5.07738 6.99999 5.07738C7.18383 5.07738 7.3414 5.00867 7.47272 4.87126C7.60201 4.73384 7.66666 4.56852 7.66666 4.37528C7.66666 4.17775 7.60201 4.01028 7.47272 3.87287Z" fill="#646363"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M0.333323 7.00008C0.333323 3.31818 3.31809 0.333413 6.99999 0.333413C10.6819 0.333414 13.6667 3.31818 13.6667 7.00008C13.6667 10.682 10.6819 13.6667 6.99999 13.6667C3.31809 13.6667 0.333323 10.682 0.333323 7.00008ZM1.33332 7.00008C1.33332 3.87047 3.87038 1.33341 6.99999 1.33341C10.1296 1.33341 12.6667 3.87047 12.6667 7.00008C12.6667 10.1297 10.1296 12.6667 6.99999 12.6667C3.87038 12.6667 1.33332 10.1297 1.33332 7.00008Z" fill="#646363"/>
                          </svg>
                          <div class="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-gray-900 text-white text-xs rounded-md shadow-lg z-50">
                            Target or destination that the name should resolve to.
                            <div class="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-gray-900 transform rotate-45"></div>
                          </div>
                        </div>
                      </div>
                    </div>
          
                    <div class="divide-y divide-[#E2E8F0] border-x border-b border-[#E2E8F0] rounded-bl-lg rounded-br-lg">
                      <div class="grid grid-cols-3 gap-4 items-center py-3 px-3">
                        <div class="text-sm text-gray-700">CNAME</div>
                        <div class="relative">
                          <input
                            type="text"
                            value="${dnsRecords.validation.name}"
                            class="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-md text-sm text-gray-700 focus:outline-none"
                            readonly
                          />
                          <button onclick="copyToClipboard('${dnsRecords.validation.name}')" class="absolute right-2 top-1/2 -translate-y-1/2 text-[#0044F2]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z" fill="#2E6CFF"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z" fill="#2E6CFF"/>
                            </svg>
                          </button>
                        </div>
                        <div class="relative">
                          <input
                            type="text"
                            value="${dnsRecords.validation.value}"
                            class="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-md text-sm text-gray-700 focus:outline-none"
                            readonly
                          />
                          <button onclick="copyToClipboard('${dnsRecords.validation.value}')" class="absolute right-2 top-1/2 -translate-y-1/2 text-[#0044F2]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z" fill="#2E6CFF"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z" fill="#2E6CFF"/>
                            </svg>
                          </button>
                        </div>
                      </div>
          
                      <div class="grid grid-cols-3 gap-4 items-center py-3 px-3">
                        <div class="text-sm text-gray-700">CNAME</div>
                        <div class="relative">
                          <input
                            type="text"
                            value="${dnsRecords.distribution.name}"
                            class="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-md text-sm text-gray-700 focus:outline-none"
                            readonly
                          />
                          <button onclick="copyToClipboard('${dnsRecords.distribution.name}')" class="absolute right-2 top-1/2 -translate-y-1/2 text-[#0044F2]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z" fill="#2E6CFF"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z" fill="#2E6CFF"/>
                            </svg>
                          </button>
                        </div>
                        <div class="relative">
                          <input
                            type="text"
                            value="${dnsRecords.distribution.value}"
                            class="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-md text-sm text-gray-700 focus:outline-none"
                            readonly
                          />
                          <button onclick="copyToClipboard('${dnsRecords.distribution.value}')" class="absolute right-2 top-1/2 -translate-y-1/2 text-[#0044F2]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.249969 3.75C0.249969 1.67893 1.9289 0 3.99997 0H6.76302C7.85774 0 8.8978 0.47836 9.61023 1.30953L10.8449 2.75H8.8693L8.47135 2.28572C8.04389 1.78702 7.41985 1.5 6.76302 1.5H3.99997C2.75733 1.5 1.74997 2.50736 1.74997 3.75V9.75C1.74997 10.9926 2.75733 12 3.99997 12H4.99997V13.5H3.99997C1.9289 13.5 0.249969 11.8211 0.249969 9.75V3.75Z" fill="#2E6CFF"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.99997 4C7.9289 4 6.24997 5.67893 6.24997 7.75V13.75C6.24997 15.8211 7.9289 17.5 9.99997 17.5H14C16.071 17.5 17.75 15.8211 17.75 13.75V9.19311C17.75 8.29794 17.4297 7.4323 16.8472 6.75264L15.6102 5.30953C14.8978 4.47836 13.8577 4 12.763 4H9.99997ZM7.74997 7.75C7.74997 6.50736 8.75733 5.5 9.99997 5.5H12.763C13.4199 5.5 14.0439 5.78702 14.4713 6.28572L15.7083 7.72883C16.0578 8.13662 16.25 8.656 16.25 9.19311V13.75C16.25 14.9926 15.2426 16 14 16H9.99997C8.75733 16 7.74997 14.9926 7.74997 13.75V7.75Z" fill="#2E6CFF"/>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="flex justify-end mt-6 gap-4">
                    <button id="check-later-btn" class="bg-white text-[#2E6CFF] hover:bg-[#F5F8FF] border border-[#2E6CFF] px-6 py-3 rounded-[100px]">
                      Check it Later
                    </button>
                    <button id="use-this-domain-btn" class="bg-[#2E6CFF] text-white hover:bg-[#1E5AFF] px-6 py-3 rounded-[100px]">
                      Use this domain
                    </button>
                  </div>
                </div>
              `

              document.body.appendChild(modal)

              // Add event listeners for buttons
              document
                .querySelector('#close-syncing-modal-btn')
                ?.addEventListener('click', () => {
                  document.body.removeChild(modal)
                })

              document
                .querySelector('#check-later-btn')
                ?.addEventListener('click', () => {
                  document.body.removeChild(modal)
                  showPublishPanel()
                })

              document
                .querySelector('#use-this-domain-btn')
                ?.addEventListener('click', () => {
                  document.body.removeChild(modal)
                  // showPublishWithDomainPanel(savedDomainName)
                  showPublishPanel()
                })
            }

            showPublishPanel()
            viewsContainer.appendChild(publishPanel)
          },
          stop: function (editor: Editor) {
            const btn = editor.Panels.getButton('views', 'publish-btn')
            btn?.set('active', false)
            const publishPanel = editor
              .getContainer()
              ?.querySelector('#publish-panel')
            if (publishPanel) {
              ;(publishPanel as HTMLElement).style.display = 'none'
            }
          }
        },
        active: false
      })

      const saveWithComponentTypes = async () => {
        if (!editorRef.current) return

        try {
          const editor = editorRef.current
          const projectData = editor.getProjectData() as GrapesProjectData

          const componentTypes = editor.DomComponents.getTypes()
            .map(type => {
              const defaults = editor.DomComponents.getType(type.id)?.model
                ?.prototype?.defaults
              if (!defaults) return null

              return {
                name: type.id,
                ...(defaults.script && { script: defaults.script.toString() }),
                ...(Array.isArray(defaults.traits) && {
                  traits: defaults.traits.map((trait: string | Trait) =>
                    typeof trait === 'string'
                      ? trait
                      : {
                          type: trait.type,
                          name: trait.name,
                          options: trait.options
                        }
                  )
                }),
                ...(defaults.tagName && { tag: defaults.tagName }),
                ...(defaults.void && { void: defaults.void }),
                ...(defaults.attributes && {
                  attributes: Object.fromEntries(
                    Object.entries(defaults.attributes).filter(
                      ([, value]) => typeof value === 'string'
                    )
                  )
                }),
                ...(Array.isArray(defaults.classes) && {
                  defaultClasses: defaults.classes
                })
              }
            })
            .filter(Boolean)

          const enhancedProjectData = {
            ...projectData,
            componentTypes: JSON.parse(JSON.stringify(componentTypes))
          }

          return await saveLandingPage(
            landingPageId,
            page.pageId,
            enhancedProjectData,
            landingPageDetails.utmParams
          )
        } catch (error) {
          console.error('Failed to serialize project data:', error)
        }
      }

      // Setup autosave to database
      const autoSave = debounce(async () => {
        if (!editorRef.current) return
        try {
          console.log('Autosaving started...')
          const saveResult = await saveWithComponentTypes()

          if (saveResult?.success) {
            console.log('Autosave completed successfully')
          } else {
            console.error('Autosave failed:', saveResult?.error)
          }
        } catch (error) {
          console.error('Error autosaving:', error)
        }
      }, 3000)

      editorRef.current.on(
        'component:update component:add component:remove',
        // component => {
        //   console.log('Editor change detected:', {
        //     type: component.get('type'),
        //     event: 'change',
        //     timestamp: new Date().toISOString()
        //   })
        //   autoSave()
        // }
        () => autoSave()
      )

      // Add the Save button with manual save functionality
      editorRef.current.Panels.addButton('options', [
        {
          id: 'save-button',
          className: 'gjs-pn-btn',
          label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24">
              <path fill="currentColor" d="M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z"></path>
          </svg>`,
          command: async (editor: Editor) => {
            try {
              const btn = editor.Panels.getButton('options', 'save-button')
              btn?.set('active', true)

              console.log('Manual save started...')
              const saveResult = await saveWithComponentTypes()

              if (saveResult?.success) {
                toast({
                  title: 'Success',
                  description: 'Page saved successfully!',
                  duration: 2000,
                  className: 'border-green-500'
                })
              } else {
                throw new Error('Failed to save page')
              }

              setTimeout(() => {
                btn?.set('active', false)
              }, 1000)
            } catch (error) {
              console.error('Error in manual save:', error)
              toast({
                title: 'Error',
                description: 'Failed to save page',
                variant: 'destructive',
                duration: 3000
              })
            }
          },
          active: false
        },
        {
          id: 'back-button',
          className: 'gjs-pn-btn',
          // attributes: { title: 'Go Back' },
          // <path fill="currentColor" d="M11 21l-9-9 9-9v6h12v6H11z"/>
          label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24">
              <path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path>
          </svg>`,
          // command: (editor: Editor) => {
          //   const btn = editor.Panels.getButton('options', 'back-button')
          //   btn?.set('active', true)
          //   window.location.href = `/subaccount/${subaccountId}/landings/${landingId}/
          //   landings`
          // },
          command: handleBackNavigation,
          active: false
        }
      ])

      const editor = editorRef.current

      // Remove object-cover class from all images when components are loaded
      editor.on('component:loaded', component => {
        if (component.get('type') === 'image') {
          const classes = component.getClasses()
          const type = component.get('type')
          const blockId = component.getAttributes()['data-block-id']
          const parentType = component.parent()?.get('type') // Get parent type

          component.removeClass('object-cover')

          // Only add object-contain if it's not a template image, not an SVG, not a basic image block,
          // and not inside a swiper-slide
          if (
            !classes.includes('template-image') &&
            !type.includes('svg') &&
            blockId !== 'image' &&
            parentType !== 'swiper-slide'
          ) {
            component.addClass('object-contain')
          }
        }
      })

      // Also handle new components being added
      editor.on('component:add', component => {
        if (component.get('type') === 'image') {
          const classes = component.getClasses()
          const type = component.get('type')
          const blockId = component.getAttributes()['data-block-id']
          const parentType = component.parent()?.get('type')

          component.removeClass('object-cover')

          // Only add object-contain if it's not a template image, not an SVG, not a basic image block,
          // and not inside a swiper-slide
          if (
            !classes.includes('template-image') &&
            !type.includes('svg') &&
            blockId !== 'image' &&
            parentType !== 'swiper-slide'
          ) {
            component.addClass('object-contain')
          }
        }
      })

      // Update the CSS to ensure proper image fitting, excluding template images and SVGs
      editor.Canvas.getDocument().head.insertAdjacentHTML(
        'beforeend',
        `
        <style>
          img:not(.template-image):not([type*="svg"]):not([data-block-id="image"]):not(.swiper-slide img).object-contain {
            object-fit: contain !important;
            width: 100%;
            height: 100%;
          }
        </style>
        `
      )

      editorRef.current.on(
        'component:add component:remove component:move',
        () => {
          const wrapper = editorRef.current?.getWrapper()
          if (!wrapper) return

          const blocks = editorRef.current?.BlockManager.getAll() ?? []
          const whoopgoBlocks = blocks.filter(
            block => block?.get('id')?.startsWith('whoopgo-') ?? false
          )

          if (whoopgoBlocks && whoopgoBlocks.length > 0) {
            const hasWhoopGoComponents =
              wrapper.find('[data-section-name^="whoopgo-"]').length > 0

            const topLevelComponents = wrapper
              .components()
              .filter((comp: Component) => {
                const parent = comp.parent()
                return Boolean(
                  parent &&
                    (parent.get('tagName') === 'wrapper' ||
                      parent.get('tagName') === 'body')
                )
              })

            topLevelComponents.forEach(
              (component: Component, index: number) => {
                const attributes = component.getAttributes()
                const sectionName = attributes['data-section-name']

                if (hasWhoopGoComponents) {
                  if (sectionName && sectionName.startsWith('whoopgo-')) {
                    const blockId =
                      component.get('blockId') || component.get('type')

                    component.addAttributes({
                      'data-section-position': (index + 1).toString(),
                      'data-section-type': component.get('type'),
                      'data-is-section': 'true',
                      'data-block-id': blockId
                    })
                  }
                } else {
                  const attributes = component.getAttributes()

                  if (attributes['attribute-for-section'] !== 'true') {
                    const blockId =
                      component.get('blockId') || component.get('type')
                    component.addAttributes({
                      'data-section-position': (index + 1).toString(),
                      'data-section-type': component.get('type'),
                      'data-is-section': 'true',
                      'data-block-id': blockId
                    })
                  }
                }
              }
            )
          }
        }
      )

      editor.on('component:add', (component: Component) => {
        const parent = component.parent()
        // if (
        //   !parent ||
        //   (parent.get('tagName') !== 'wrapper' &&
        //     parent.get('tagName') !== 'body')
        // ) {
        //   return
        // }
        // Check if component is at root level (direct child of wrapper)
        const isRootLevel =
          parent &&
          (parent.get('tagName') === 'wrapper' ||
            parent.get('tagName') === 'body')

        if (!isRootLevel) return

        const componentTag = component.get('tagName')?.toLowerCase()
        const isValidSectionTag =
          componentTag && ['nav', 'section', 'footer'].includes(componentTag)

        if (!isValidSectionTag) return

        const existingAttributes = component.getAttributes()
        const existingSectionName = existingAttributes['data-section-name']
        if (existingSectionName?.startsWith('whoopgo-')) {
          component.addAttributes({
            'data-section-id': uuid(),
            'data-is-section': 'true',
            'data-section-name': existingSectionName,
            'data-section-type': 'whoopgo'
          })

          console.log(`WhoopGo ${componentTag} processed:`, existingSectionName)
        } else {
          // Get block ID and metadata

          const componentTag = component.get('tagName')?.toLowerCase()
          const isValidSectionTag =
            componentTag && ['nav', 'section', 'footer'].includes(componentTag)

          if (!isValidSectionTag) return
          const blockId = currentDraggedBlockId
          const componentType = component.get('type') as string // Force type as  string since we know it exists
          const blockMetadata = blockTypes[blockId] || blockTypes[componentType] // Remove empty object fallback

          // const isBasicElement = [
          // 'sect100',
          // 'sect50',
          // 'sect30',
          // 'sect37',
          // 'button',
          // 'divider',
          // 'text',
          // 'text-sect',
          // 'image',
          // 'quote',
          // 'link',
          // 'link-block',
          // 'grid-items',
          // 'list-items',
          // 'column1',
          // 'column2',
          // 'column3',
          // 'column3-7',
          // 'video',
          // 'map'
          // ].includes(componentType)
          // Check if it's a standalone basic element
          const basicTypes = [
            'sect100',
            'sect50',
            'sect30',
            'sect37',
            'button',
            'divider',
            'text',
            'text-sect',
            'image',
            'quote',
            'link',
            'link-block',
            'grid-items',
            'list-items',
            'column1',
            'column2',
            'column3',
            'column3-7',
            'video',
            'map'
          ]
          const isBasicElement = basicTypes.includes(componentType)
          const isStandalone = !component.components().length // No child components

          if (isBasicElement && isStandalone) {
            // Register basic element as a section
            component.addAttributes({
              'data-block-id': componentType,
              'data-section-name':
                blockMetadata?.name ||
                `${componentType.charAt(0).toUpperCase() + componentType.slice(1)} Block`,
              'data-section-description':
                blockMetadata?.description ||
                `Standalone ${componentType} element`,
              'data-section-type': componentType,
              'data-section-category': blockMetadata?.category || 'Basic',
              'data-is-section': 'true'
            })
          } else if (blockId) {
            const componentTag = component.get('tagName')?.toLowerCase()
            const isValidSectionTag =
              componentTag &&
              ['nav', 'section', 'footer'].includes(componentTag)

            if (!isValidSectionTag) return
            // Complex block/section
            const sectionName =
              blockMetadata?.name ||
              blockId
                .split('-')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ')

            const sectionDescription =
              blockMetadata?.description || `${blockId} section`

            component.addAttributes({
              'data-block-id': blockId,
              'data-section-name': sectionName,
              'data-section-id': uuid(),
              'data-section-description': sectionDescription,
              'data-section-type': blockId,
              'data-section-category': blockMetadata?.category || 'Sections',
              'data-is-section': 'true'
            })
          }
        }

        // Update positions for all sections
        updateSectionPositions(editor)
        // // Handle section attributes based on component type
        // if (isComplexBlock(blockId)) {
        //   // For complex blocks (sections, layouts, etc)
        //   component.addAttributes({
        //     'data-block-id': blockId,
        //     'data-section-name': blockMetadata?.name || 'Unknown Section',
        //     'data-section-description':
        //       blockMetadata?.description || 'No description available',
        //     'data-section-category': blockMetadata?.category || 'Uncategorized',
        //     'data-is-section': 'true'
        //   })
        // } else {
        //   // For simple elements (text, image, etc)
        //   component.addAttributes({
        //     'data-block-id': blockId,
        //     'data-element-name': blockMetadata?.name || component.get('type'),
        //     'data-element-description':
        //       blockMetadata?.description ||
        //       `Basic ${component.get('type')} element`,
        //     'data-is-section': 'false'
        //   })
        // }

        // // Update positions for all top-level components
        // const wrapper = editor.getWrapper()
        // if (!wrapper) return

        // const topLevelComponents = wrapper
        //   .components()
        //   .filter((comp: Component) => {
        //     const compParent = comp.parent()
        //     return (
        //       Boolean(compParent) &&
        //       (compParent?.get('tagName') === 'wrapper' ||
        //         compParent?.get('tagName') === 'body')
        //     )
        //   })

        // // Update positions
        // topLevelComponents.forEach((comp: Component, index: number) => {
        //   comp.addAttributes({
        //     'data-section-position': (index + 1).toString()
        //   })
        // })
      })

      // Helper function to update section positions
      function updateSectionPositions(editor: Editor) {
        const wrapper = editor.getWrapper()
        if (!wrapper) return

        const topLevelComponents = wrapper
          .components()
          .filter((comp: Component) => {
            const parent = comp.parent()
            return Boolean(
              parent &&
                (parent.get('tagName') === 'wrapper' ||
                  parent.get('tagName') === 'body')
            )
          })

        topLevelComponents.forEach((comp: Component, index: number) => {
          const attrs = comp.getAttributes()
          const isWhoopGoComponent =
            attrs['data-section-name']?.startsWith('whoopgo-')

          if (isWhoopGoComponent) {
            // Only update position for WhoopGo components, preserve other attributes
            comp.addAttributes({
              'data-section-position': (index + 1).toString()
            })
          }
        })
      }

      // Helper function to determine if a block is a complex section
      // function isComplexBlock(blockId: string): boolean {
      //   const complexBlockPrefixes = [
      //     'sect',
      //     'column',
      //     'header',
      //     'footer',
      //     'a',
      //     'b',
      //     'c',
      //     'd',
      //     'e',
      //     'f',
      //     'g',
      //     'h',
      //     'm',
      //     'p',
      //     'q',
      //     'r',
      //     's',
      //     't',
      //     'z'
      //   ]

      //   return complexBlockPrefixes.some(
      //     prefix =>
      //       blockId?.startsWith(prefix) ||
      //       ['form', 'grid-items', 'list-items'].includes(blockId)
      //   )
      // }

      // Track the currently dragged block ID
      editor.on('block:drag:start', (block: Block) => {
        const blockId = block.get('id')
        const blockType = blockTypes[blockId as keyof typeof blockTypes] // Type assertion here

        // if (!blockId) return
        if (!blockId) {
          currentDraggedBlockId = ''
          return
        }

        if (blockType) {
          block.set('attributes', {
            ...block.get('attributes'),
            'data-section-name': blockType.name,
            'data-section-description': blockType.description,
            'data-section-category': blockType.category
          })
        }

        // const content = block.get('content') as ComponentDefinition

        // const isBasicElement =
        //   content &&
        //   typeof content === 'object' &&
        //   [
        // 'sect100',
        // 'sect50',
        // 'sect30',
        // 'sect37',
        // 'button',
        // 'divider',
        // 'text',
        // 'text-sect',
        // 'image',
        // 'quote',
        // 'link',
        // 'link-block',
        // 'grid-items',
        // 'list-items',
        // 'column1',
        // 'column2',
        // 'column3',
        // 'column3-7',
        // 'video',
        // 'map'
        //   ].includes(content.type || '')

        // Get content and ensure proper typing
        const content = block.get('content') as ComponentDefinition & {
          type?: string
        }

        // Check if it's a basic element block
        const basicTypes = [
          'sect100',
          'sect50',
          'sect30',
          'sect37',
          'button',
          'divider',
          'text',
          'text-sect',
          'image',
          'quote',
          'link',
          'link-block',
          'grid-items',
          'list-items',
          'column1',
          'column2',
          'column3',
          'column3-7',
          'video',
          'map'
        ]
        const isBasicElement =
          content &&
          typeof content === 'object' &&
          'type' in content &&
          typeof content.type === 'string' &&
          basicTypes.includes(content.type)

        // Set currentDraggedBlockId with type safety
        currentDraggedBlockId =
          isBasicElement && content.type ? content.type : blockId

        console.log('Block drag started:', {
          id: currentDraggedBlockId,
          label: block.get('label'),
          // content: block.get('content')
          content: content,
          isBasicElement
        })
      })

      // Make sure to clear the ID when drag ends
      editor.on('block:drag:stop', () => {
        console.log('Block drag stopped, current ID:', currentDraggedBlockId)
        setTimeout(() => {
          currentDraggedBlockId = ''
          console.log('Block ID cleared')
        }, 100)
      })

      // Add component:add event listener to set section attributes
      editorRef.current.on('component:add', (component: Component) => {
        if (component.get('tagName') === 'section') {
          const blockId = currentDraggedBlockId
          const blockType = blockTypes[blockId as keyof typeof blockTypes]

          if (blockType) {
            component.set('attributes', {
              ...component.get('attributes'),
              'data-section-id': uuid(),
              'data-section-name': blockType.name,
              'data-section-description': blockType.description,
              'data-section-category': blockType.category,
              'data-is-section': 'true'
            })
          }
        }
      })

      // editorRef.current.DomComponents.addType('contact-form', {
      //   isComponent: el =>
      //     el.getAttribute?.('data-gjs-type') === 'contact-form',
      //   model: {
      //     defaults: {
      //       script: function () {
      //         const initHandler = () => {
      //           const contactForm = document.querySelector(
      //             'form[name="contact-us"]'
      //           ) as HTMLFormElement
      //           const handleForm = (e: Event) => {
      //             e.preventDefault()
      //             const form = e.target as HTMLFormElement
      //             const formData = new FormData(form)
      //             const jsonData: Record<string, string> = {}

      //             formData.forEach((value, key) => {
      //               jsonData[key] = value.toString()
      //             })
      //             console.log(
      //               formData,
      //               jsonData,
      //               form.getAttribute('landing_page_id')
      //             )
      //             form.reset()
      //           }
      //           contactForm.addEventListener('submit', handleForm)
      //         }
      //         initHandler()
      //       }
      //     }
      //   }
      // })

      // Add this with other component types
      editorRef.current.DomComponents.addType('search-with-dropdown', {
        isComponent: el =>
          el.getAttribute?.('data-gjs-type') === 'search-with-dropdown' &&
          el.tagName === 'INPUT',
        model: {
          defaults: {
            traits: [],
            script: function () {
              interface Product {
                id: string
                name: string
                label: string
                description: string
                validityDays: number
                price: number | null
                currency: string | null
                iconUrl: string | null
                colorHex: string
                icon: string
                backgroundColorHex: string
                backgroundImageUrl: string
                data: number | string
                hideDestinations: boolean
                operators?: Operations[] // Optional property for operators
                locationZoneId: number
              }

              interface Operations {
                networkId: number
                continent: string
                countryCode: number
                countryName: string
                countryIso2: string
                utcOffset: string
                operatorName: string
                mccMncs: MCCMNC[]
                tadigs: string[]
              }

              interface MCCMNC {
                mcc: string
                mnc: string
              }

              let cachedProducts: { data: Product[] } | null = null

              const fetchProducts = async () => {
                try {
                  const response = await fetch(
                    `https://api-dev.waltz-ai.com/nd/landing-page/whoopgo-products`
                  )
                  const products = await response.json()
                  cachedProducts = products
                  // console.log('Products pre-loaded:', cachedProducts);
                } catch (error) {
                  console.error('Error pre-loading products:', error)
                }
              }

              // Fetch products immediately when script loads
              fetchProducts()

              const initSearchHandler = () => {
                const searchInput = document.querySelector(
                  'input[name="destination"]'
                ) as HTMLInputElement
                const dropdownList = document.getElementById('dropdown-list')
                const suggestionsList = document.getElementById('suggestions')

                if (!searchInput || !dropdownList || !suggestionsList) {
                  setTimeout(initSearchHandler, 100)
                  return
                }

                // Single click outside handler
                const handleClickOutside = (e: MouseEvent) => {
                  const target = e.target as Node
                  if (
                    !searchInput.contains(target) &&
                    !dropdownList.contains(target)
                  ) {
                    dropdownList.classList.add('hidden')
                  }
                }

                // Remove any existing click listeners
                document.removeEventListener('click', handleClickOutside)
                // Add single click listener
                document.addEventListener('click', handleClickOutside)

                const showSuggestions = async (query: string = '') => {
                  if (query.length < 2) {
                    dropdownList.classList.add('hidden')
                    return
                  }

                  if (!cachedProducts) {
                    await fetchProducts()
                  }
                  // Clear previous suggestions
                  suggestionsList.innerHTML = ''

                  if (!cachedProducts || cachedProducts.data.length === 0) {
                    dropdownList.classList.add('hidden')
                    return
                  }
                  // const filtered = products.filter((product: Product) =>
                  //   product.name.toLowerCase().includes(query.toLowerCase())
                  // )
                  const filtered = cachedProducts?.data?.filter(
                    (product: Product) => {
                      const searchQuery = query.toLowerCase()

                      const operator = product.operators?.[0]

                      if (!operator) return false

                      // Check if query matches countryName or countryIso2
                      return (
                        operator.countryName
                          ?.toLowerCase()
                          .includes(searchQuery) ||
                        operator.countryIso2
                          ?.toLowerCase()
                          .includes(searchQuery)
                      )
                    }
                  )

                  if (!filtered.length) {
                    dropdownList.classList.add('hidden')
                    return
                  }

                  suggestionsList.innerHTML = filtered
                    .map(
                      (product: Product) => `
                      <li class="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-700"
                          data-product-id="${product.id}">
                        ${product.name}
                        <p class="text-sm text-gray-500">${product.description}</p>
                      </li>
                    `
                    )
                    .join('')

                  dropdownList.classList.remove('hidden')

                  // Add click handlers to suggestions
                  suggestionsList.querySelectorAll('li').forEach(li => {
                    li.addEventListener('click', (e: Event) => {
                      e.preventDefault() // Prevent default behavior
                      e.stopPropagation() // Prevent event from bubbling up
                      const productId = li.getAttribute('data-product-id')
                      // searchInput.value = li.textContent?.trim() || ''
                      // Open product page in new tab
                      if (productId) {
                        window.open(
                          `https://portal.whoopgo.com/plan/${productId}`,
                          '_blank'
                        )
                      }

                      dropdownList.classList.add('hidden')
                    })
                  })
                }

                let timeoutId: number

                // Debounced input handler
                searchInput.addEventListener('input', e => {
                  e.preventDefault() // Prevent default behavior
                  clearTimeout(timeoutId)
                  const value = (e.target as HTMLInputElement).value

                  timeoutId = window.setTimeout(() => {
                    if (value.length >= 2) {
                      showSuggestions(value)
                    } else {
                      dropdownList.classList.add('hidden')
                    }
                  }, 300)
                })

                // Hide dropdown when clicking outside
                document.addEventListener('click', e => {
                  const target = e.target as Node
                  if (
                    !searchInput.contains(target) &&
                    !dropdownList.contains(target)
                  ) {
                    dropdownList.classList.add('hidden')
                  }
                })
              }

              initSearchHandler()
            }
          }
        }
      })

      editor.DomComponents.addType('swiper-container', {
        isComponent: el => el.classList?.contains('swiper-container'),
        model: {
          defaults: {
            script: function () {
              const sliderDescriptions: { title: string; subtitle: string }[] =
                [
                  {
                    title: `
                        <span class="swiper-heading-title-dark">What's the point of</span><br>
                        <span class="swiper-heading-title-orange">going to Spain</span><br>
                        <span class="swiper-heading-title-dark">if nobody knows?</span>
                    `,
                    subtitle: `
                        <span class="swiper-subtitle-dark">Post. DM. Share. Text.</span><br>
                        <span class="swiper-subtitle-dark">Do it all with </span>
                        <span class="swiper-subtitle-bold">Whoop </span>
                        <span class="swiper-subtitle-orange">e</span><span class="swiper-subtitle-bold">Sim Data.</span>
                    `
                  },

                  {
                    title: `
                              <span class="swiper-heading-title-dark">Facetime</span> <br>
                                 <span class="swiper-heading-title-dark">From</span> <br>
                              <span class="swiper-heading-title-orange">France</span>
                            `,
                    subtitle: `
                              <span class="swiper-subtitle-dark">Go ahead! You're on</span><br> 
                              <span class="swiper-subtitle-bold">the Worldwide</span> 
                              <span class="swiper-subtitle-orange">e<span class="swiper-subtitle-bold">SIM.</span></span>                    
                            `
                  },

                  {
                    title: `
                              <span class="swiper-heading-title-orange">Pics <span class="swiper-heading-title-dark">or it</span></span> <br>
                              <span class="swiper-heading-title-dark">didn't.</span><br>
                                 <span class="swiper-heading-title-dark">happen.</span>
                            `,
                    subtitle: `
                              <span class="swiper-subtitle-dark">Post. Share. Text. Every vacay pic with</span><br>
                              <span class="swiper-subtitle-orange">Worldwide eSIM.</span>
                            `
                  },
                  {
                    title: `
                              <span class="swiper-heading-title-dark">Tell your</span> <br>
                              <span class="swiper-heading-title-orange">Taiwan Tales.</span> <br>
                              <span class="swiper-heading-title-dark">In real time.</span>
                            `,
                    subtitle: `
                              <span class="swiper-subtitle-dark">Post. Share. Text. Affordable Data.
                              </span>
                              <br>
                              <span class="swiper-subtitle-bold"> <span class="swiper-subtitle-dark">Any Device.</span> Anywhere You Travel.</span>
                            `
                  },
                  {
                    title: `
                              <span class="swiper-heading-title-dark">Show your followers</span><br>
                              <span class="swiper-heading-title-dark">there's more to  <span class="swiper-heading-title-orange">Mexico</span></span><br>
                              <span class="swiper-heading-title-dark">than just tacos.</span>
                            `,
                    subtitle: `
                              <span class="swiper-subtitle-bold">Whoop Go!</span>
                              <span class="swiper-subtitle-dark"> Affordable Data. </span>
                              <br>
                              <span class="swiper-subtitle-bold"> <span class="swiper-subtitle-dark">Any Device.</span> Anywhere You Travel.</span>
                            `
                  }
                ]

              // Initialize Dynamic Text Updates

              const dynamicTitle = document.getElementById('dynamic-title')
              const dynamicSubtitle =
                document.getElementById('dynamic-subtitle')
              const swiperWrapper = document.querySelector('.swiper-wrapper')
              const slides = document.querySelectorAll('.swiper-slide')
              const nextButton = document.querySelector('.swiper-button-next')
              const prevButton = document.querySelector('.swiper-button-prev')

              let currentIndex = 0

              if (swiperWrapper) {
                ;(swiperWrapper as HTMLElement).style.transition =
                  'transform 0.5s ease-in-out'
              }

              // Function to update text
              const updateDynamicText = (index: number) => {
                const { title, subtitle } = sliderDescriptions[index]
                if (dynamicTitle) dynamicTitle.innerHTML = title
                if (dynamicSubtitle) dynamicSubtitle.innerHTML = subtitle
              }

              // Function to update the slide
              const updateSlide = () => {
                if (swiperWrapper) {
                  ;(swiperWrapper as HTMLElement).style.transform =
                    `translateX(-${currentIndex * 100}%)`
                }
                updateDynamicText(currentIndex)
              }

              // Function to navigate to the next slide
              const nextSlide = () => {
                currentIndex = (currentIndex + 1) % slides.length
                updateSlide()
              }

              setInterval(nextSlide, 10000)

              // Function to navigate to the previous slide
              const prevSlide = () => {
                currentIndex =
                  (currentIndex - 1 + slides.length) % slides.length
                updateSlide()
              }

              // Add event listeners for navigation buttons
              if (nextButton) nextButton.addEventListener('click', nextSlide)
              if (prevButton) prevButton.addEventListener('click', prevSlide)

              // Initialize the first slide
              updateSlide()
            }
          }
        }
      })

      // In your editor initialization
      editor.DomComponents.addType('template-img-noremove', {
        extend: 'image', // Extend the default image component
        isComponent: el => {
          if (el.classList?.contains('template-img-noremove')) {
            return { type: 'template-img-noremove' }
          }
        },
        model: {
          defaults: {
            removable: false,
            draggable: true, // Keep it draggable if needed
            droppable: false, // Prevent dropping elements inside
            attributes: {
              class: 'template-img-noremove'
            },
            name: 'Image' // This sets the label to "Image"
          }
        }
      })

      editor.DomComponents.addType('list-item', {
        extend: 'default',
        isComponent: el => el.classList?.contains('list-item'),
        model: {
          defaults: {
            styles: `
              .list-item {
                margin-left: 20px;
                position: relative;
                list-style: none;
              }
              .list-item::before {
                content: '•';
                color: #000;
                font-size: 20px;
                position: absolute;
                left: -20px;
                top: 50%;
                transform: translateY(-50%);
              }
            `
          }
        }
      })

      // Add event listener to prevent template image deletion
      editor.on('component:remove', component => {
        if (
          component.getAttributes()?.class?.includes('template-img-noremove')
        ) {
          return false
        }
      })
    }

    // Cleanup
    return () => {
      console.log('Cleaning up editor for landing page:', landingPageId)
      if (editorRef.current) {
        editorRef.current.destroy()
        editorRef.current = null
      }
      window.removeEventListener('message', windowEventListener)
    }
  }, [
    landingPageId,
    landingPageDetails,
    createEnhancedContent,
    handleBackNavigation
  ])

  return (
    <>
      {isLoadingNewTheme && (
        <div className='absolute inset-0 z-50 flex h-full w-full items-center justify-center bg-slate-700 opacity-50'>
          <Loading />
          <p className='text-white'>Processing...</p>
        </div>
      )}
      <div className='h-full w-full'>
        <div id='gjs' className='h-full w-full' />
      </div>
    </>
  )
}
