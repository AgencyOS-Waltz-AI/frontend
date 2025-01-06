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
import type { LandingPage } from '@prisma/client'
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
  GrapesProjectData
} from './_actions/actions'
import AIPlugin from './_components/AIPlugin/AIPlugin'
import { useToast } from '@/hooks/use-toast'
import { v4 as uuid } from 'uuid'
import FormPlugin from './_components/FormsPlugin'
import { templates } from './templates'
import { landingPageService } from '@/lib/ai-generation-axios'
import { createHeatMap, updateMotomoSite } from '@/lib/services'
import { AddIdHsrToLandingPage } from '@/lib/queries'
import { formatUtmValueForPrompt } from './_components/AIPlugin/AIConstants'
import { NotFormData } from '@/utils/constants'
import { useRouter } from 'next/navigation'
import Loading from '@/components/ui/loading'
import { blockTypes } from './_actions/types'
import { WhoopGoBlockManager } from './blocks/whoopgo'
import GrapejsDropers from './_components/GrapejsDropers'

declare global {
  interface Window {
    searchDestinations: string[]
  }
}

interface GrapesEditorProps {
  landingDomain: string
  landingPageId: string
  subaccountId: string
  landingPageDetails: LandingPage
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

export default function GrapesEditor({
  landingDomain,
  landingPageId,
  landingPageDetails,
  subaccountId,
  landingId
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

  const router = useRouter()

  const createEnhancedContent = useCallback(
    async (prompt: string, utmParams?: Record<string, string>) => {
      try {
        toast({
          description: 'Generating content...',
          duration: 3000
        })

        const currentContent = editorRef.current?.getProjectData()
        if (!currentContent) {
          throw new Error('No editor content available')
        }

        // Convert UTM params to string and log for debugging
        const utmParamsString = utmParams ? JSON.stringify(utmParams) : null
        console.log('Starting AI generation with UTM params:', utmParamsString)

        // Initial save with new UTM params
        const initialSave = await saveLandingPage(
          landingPageId,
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
            const finalSaveResult = await saveLandingPage(
              landingPageId,
              editorRef.current.getProjectData(),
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
              data: editorRef.current.getProjectData(),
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
  const handleFormSubmit = async (e: any) => {
    e.preventDefault()
    const action = e.srcElement.getAttribute('action')
    const method = e.srcElement.getAttribute('method')
    const message = e.srcElement.getAttribute('message')

    const formData: Record<string, string> = {}
    // eslint-disable-next-line no-unsafe-optional-chaining
    ;[...e.target?.elements]?.forEach(e => {
      if (!NotFormData.includes(e?.tagName?.toLowerCase())) {
        formData[e?.name] = e?.value
      }
    })
    try {
      const res = await fetch(action, {
        method: method?.toUpperCase(),
        body: JSON.stringify(formData),
        headers: {
          'Content-Type': 'application/json'
        }
      })
      if (res.ok && message) {
        toast({
          description: message,
          duration: 3000
        })
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(error?.message)
    }
  }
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
      content: landingPageDetails?.content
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
              bm.add = originalAdd
            }
            return wrappedPresetNewsletter(editor)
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
        model: {
          defaults: {
            traits: [
              ...traits,
              {
                label: 'Message',
                name: 'message',
                type: 'text'
              }
            ]
          }
        }
      })

      // ... rest of the code ...
      if (form) {
        // Get the actual DOM element of the form component
        form.view.__super__.events.submit = handleFormSubmit

        // console.log(form.view.__super__.events.submit);
      }

      // Load content immediately after editor initialization
      if (landingPageDetails?.content) {
        try {
          console.log('Loading content for landing page:', {
            id: landingPageId,
            rawContent: landingPageDetails.content
          })

          const content =
            typeof landingPageDetails.content === 'string'
              ? JSON.parse(landingPageDetails.content)
              : landingPageDetails.content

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

      // for whoopgo website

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
            publishPanel.innerHTML = `
               <div class="gjs-blocks-c p-4">
                 <h2 class="text-lg font-bold mb-2">Staging</h2>
                 <p class="text-sm mb-4 text-pretty text-left">Configure an environment to review changes privately or with public URLs.</p>
                 
                 <div class="mb-4">
                   <label class="block text-sm font-medium mb-1 text-left">Your domain</label>
                   <div class="relative">
                     <input 
                       type="text" 
                       class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-slate-900"
                       placeholder="your-site"
                       id="staging-domain"
                     />
                     <span class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">.waltz-io</span>
                   </div>
                   <p class="text-xs text-gray-500 mt-1 text-left text-pretty">Must be alphanumeric (A-Z, 0-9) with dashes between words.</p>
                 </div>
 
                <button
                 id="publish-staging-btn"
                  class="mb-2 w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Publish to Staging
                </button>
                <button
                  id="preview-staging-btn"
                  class=" w-full bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <span>View Staging Site</span>
                  <div id="staging-loader" class="hidden w-4 h-4 border-2 border-gray-300 border-t-white rounded-full animate-spin"></div>
                </button>
               </div>
             `
            viewsContainer.appendChild(publishPanel)

            // Add input validation and event listeners
            const inputs = publishPanel.querySelectorAll('input')
            inputs.forEach(input => {
              input.addEventListener('input', e => {
                const target = e.target as HTMLInputElement
                target.value = target.value.replace(/[^a-zA-Z0-9-]/g, '-')
              })
            })

            // Add publish and preview functionality
            const publishStagingBtn = publishPanel.querySelector(
              '#publish-staging-btn'
            )
            const viewStagingBtn = publishPanel.querySelector(
              '#preview-staging-btn'
            )

            if (publishStagingBtn) {
              publishStagingBtn.addEventListener('click', async () => {
                const domain = (
                  document.querySelector('#staging-domain') as HTMLInputElement
                ).value
                if (!domain) {
                  toast({
                    variant: 'destructive',
                    description: 'Please enter a domain name'
                  })
                  return
                }

                try {
                  // Show loading state
                  const viewStagingBtn = document.querySelector(
                    '#preview-staging-btn'
                  ) as HTMLButtonElement
                  const loader = document.querySelector('#staging-loader')

                  if (viewStagingBtn && loader) {
                    viewStagingBtn.disabled = true
                    loader.classList.remove('hidden')
                    viewStagingBtn.style.opacity = '0.5'
                  }

                  // Log publishing data
                  console.log(
                    'Publishing with siteId:',
                    landingPageDetails.siteId
                  )

                  toast({
                    description: 'Publishing to staging...',
                    duration: 3000
                  })

                  // Single API call that handles everything
                  const response = await landingPageService.publishTemplate({
                    landingPageId: landingPageDetails.landingPageId,
                    subdomain: domain.trim(),
                    siteId: landingPageDetails.siteId,
                    pagePath: landingPageDetails.name,
                    customDomain: landingDomain ? true : false
                  })

                  // if (response?.url?.cloudfrontUrl) {
                  //   setPublishedUrl(response.url.cloudfrontUrl)
                  //   await updateMotomoSite(
                  //     landingPageDetails.siteId,
                  //     landingPageDetails.name,
                  //     'UTC',
                  //     response.url.cloudfrontUrl
                  //   )
                  //   const createHeatMapResponse = await
                  //createHeatMap(
                  //     landingPageDetails.siteId,
                  //     landingPageDetails.name,
                  //     response.url.cloudfrontUrl
                  //   )
                  //   await AddIdHsrToLandingPage(
                  //     landingPageDetails.landingPageId,
                  //     createHeatMapResponse?.idSiteHsr || -1
                  //   )
                  //   toast({
                  //     description: 'Successfully published to
                  //     staging',
                  //     duration: 3000
                  //   })
                  // }

                  console.log('Publish response:', response)

                  // Store both URLs
                  // setPublishedUrls({

                  // Store URLs in the ref
                  publishedUrlsRef.current = {
                    url: response.url || null,
                    utmUrl: response.utmUrl || null
                  }

                  // Save the URL to the database
                  if (response.url) {
                    const projectData =
                      editorRef.current?.getProjectData() as GrapesProjectData
                    await saveLandingPage(
                      landingPageId,
                      projectData,
                      landingPageDetails.utmParams || null,
                      response.url // Pass the URL to save
                    )
                  }

                  // Update Matomo and create heatmap with the base URL
                  await updateMotomoSite(
                    landingPageDetails.siteId,
                    landingPageDetails.name,
                    'UTC',
                    response.url
                  )

                  const createHeatMapResponse = await createHeatMap(
                    landingPageDetails.siteId,
                    landingPageDetails.name,
                    response.url
                  )

                  await AddIdHsrToLandingPage(
                    landingPageDetails.landingPageId,
                    createHeatMapResponse?.idSiteHsr || -1
                  )

                  toast({
                    description: 'Successfully published to staging',
                    duration: 3000
                  })
                } catch (error) {
                  console.error('Publishing failed:', error)
                  toast({
                    variant: 'destructive',
                    description:
                      error instanceof Error
                        ? error.message
                        : 'Failed to publish to staging',
                    duration: 5000
                  })
                } finally {
                  // Hide loader after completion
                  const viewStagingBtn = document.querySelector(
                    '#preview-staging-btn'
                  ) as HTMLButtonElement
                  const loader = document.querySelector('#staging-loader')
                  if (loader) {
                    loader.classList.add('hidden')
                  }
                  if (viewStagingBtn) {
                    viewStagingBtn.disabled = false
                    viewStagingBtn.style.opacity = '1'
                  }
                }
              })
            }

            if (viewStagingBtn) {
              viewStagingBtn.addEventListener('click', () => {
                const domain = (
                  document.querySelector('#staging-domain') as HTMLInputElement
                )?.value

                if (!domain) {
                  toast({
                    variant: 'destructive',
                    description: 'Please enter a domain name',
                    duration: 3000
                  })
                  return
                }

                //Custom URL takes too long to open, for now we will
                // expose cloudfront url for demonstration purposes
                // // const customUrl = `https://${domain.trim()}-1.app.
                // dev.waltz-ai.com/LP/${domain.trim()}/1/index.html`
                // // const customUrl = `https://d32zozai5e5gjo.
                // cloudfront.net/LP/${domain.trim()}/1/index.html`
                // const customUrl = `https://${domain.trim()}.dev.
                // waltz-ai.com/1`
                // window.open(customUrl, '_blank')?.focus()
                // Log available URLs from the ref
                console.log('Available URLs:', publishedUrlsRef.current)

                //  // Log available URLs
                //  console.log('Available URLs:', {
                //   utmUrl: publishedUrls.utmUrl,
                //   baseUrl: publishedUrls.url
                // })

                // // Open UTM URL if available, otherwise use base URL
                // const urlToOpen = publishedUrls.utmUrl ||
                // publishedUrls.url
                // Use URLs from the ref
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
            }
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

      // Setup autosave to database
      const autoSave = debounce(async () => {
        if (!editorRef.current) return
        try {
          console.log('Autosaving started...')
          const projectData =
            editorRef.current.getProjectData() as GrapesProjectData
          const saveResult = await saveLandingPage(
            landingPageId,
            projectData,
            landingPageDetails.utmParams
          )
          if (saveResult.success) {
            console.log('Autosave completed successfully')
          } else {
            console.error('Autosave failed:', saveResult.error)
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
          // attributes: { title: 'Save Page' },
          label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24">
              <path fill="currentColor" d="M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z"></path>
          </svg>`,
          command: async (editor: Editor) => {
            try {
              const btn = editor.Panels.getButton('options', 'save-button')
              btn?.set('active', true)

              console.log('Manual save started...')
              const projectData = editor.getProjectData() as GrapesProjectData
              console.log('Project data to save:', projectData)

              const saveResult = await saveLandingPage(
                landingPageId,
                projectData,
                // landingPageDetails.utmParams || null
                landingPageDetails.utmParams
                // No URL parameter for manual saves
              )

              // if (saveResult.success && saveResult.data) {
              if (saveResult.success) {
                // console.log('Manual save successful')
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

      // Add section tracking
      editorRef.current.on(
        'component:add component:remove component:move',
        () => {
          const wrapper = editorRef.current?.getWrapper()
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

          topLevelComponents.forEach((component: Component, index: number) => {
            // Try to get block ID from the component
            const blockId = component.get('blockId') || component.get('type')

            component.addAttributes({
              'data-section-position': (index + 1).toString(),
              'data-section-type': component.get('type'),
              'data-is-section': 'true',
              'data-block-id': blockId
            })
          })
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

        // Get block ID and metadata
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
            'data-section-description': sectionDescription,
            'data-section-type': blockId,
            'data-section-category': blockMetadata?.category || 'Sections',
            'data-is-section': 'true'
          })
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
          const sectionName = attrs['data-section-name']
          const sectionType = attrs['data-section-type']

          comp.addAttributes({
            'data-section-position': (index + 1).toString(),
            'data-section-description':
              attrs['data-section-description'] ||
              `${sectionName || sectionType} at position ${index + 1}`
          })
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
              'data-section-name': blockType.name,
              'data-section-description': blockType.description,
              'data-section-category': blockType.category,
              'data-is-section': 'true'
            })
          }
        }
      })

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
                price: number
                currency: string
                iconUrl: string | null
                colorHex: string
                icon: string
                backgroundColorHex: string
                backgroundImageUrl: string
                data: number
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

              const products: Product[] = [
                {
                  id: 'prod_RULqnxRz2J8c89',
                  name: 'Albania',
                  label: 'LOCAL',
                  description:
                    'Albania 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 12,
                      continent: 'Europe',
                      countryCode: 355,
                      countryName: 'Albania',
                      countryIso2: 'al',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Albania',
                      mccMncs: [
                        {
                          mcc: '276',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ALBVF']
                    }
                  ],
                  locationZoneId: 47324
                },
                {
                  id: 'prod_RULqE2dcL7LEw7',
                  name: 'Albania 10GB',
                  label: 'LOCAL',
                  description:
                    'Albania 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 12,
                      continent: 'Europe',
                      countryCode: 355,
                      countryName: 'Albania',
                      countryIso2: 'al',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Albania',
                      mccMncs: [
                        {
                          mcc: '276',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ALBVF']
                    }
                  ],
                  locationZoneId: 47324
                },
                {
                  id: 'prod_RULqZa3GsYM7Py',
                  name: 'Albania 20GB',
                  label: 'LOCAL',
                  description:
                    'Albania 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 12,
                      continent: 'Europe',
                      countryCode: 355,
                      countryName: 'Albania',
                      countryIso2: 'al',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Albania',
                      mccMncs: [
                        {
                          mcc: '276',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ALBVF']
                    }
                  ],
                  locationZoneId: 47324
                },
                {
                  id: 'prod_RULqd900Oh0x11',
                  name: 'Albania 3GB',
                  label: 'LOCAL',
                  description:
                    'Albania 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 12,
                      continent: 'Europe',
                      countryCode: 355,
                      countryName: 'Albania',
                      countryIso2: 'al',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Albania',
                      mccMncs: [
                        {
                          mcc: '276',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ALBVF']
                    }
                  ],
                  locationZoneId: 47324
                },
                {
                  id: 'prod_RULq02DOKLO1Cd',
                  name: 'Albania 5GB',
                  label: 'LOCAL',
                  description:
                    'Albania 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 12,
                      continent: 'Europe',
                      countryCode: 355,
                      countryName: 'Albania',
                      countryIso2: 'al',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Albania',
                      mccMncs: [
                        {
                          mcc: '276',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ALBVF']
                    }
                  ],
                  locationZoneId: 47324
                },
                {
                  id: 'prod_RULq8FALU4gpdJ',
                  name: 'Algeria',
                  label: 'LOCAL',
                  description:
                    'Algeria 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 14,
                      continent: 'Africa',
                      countryCode: 213,
                      countryName: 'Algeria',
                      countryIso2: 'dz',
                      utcOffset: '+01:00',
                      operatorName: 'Orascom Algeria',
                      mccMncs: [
                        {
                          mcc: '603',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DZAOT']
                    }
                  ],
                  locationZoneId: 47327
                },
                {
                  id: 'prod_RULqrwC9Zl1igX',
                  name: 'Algeria 10GB',
                  label: 'LOCAL',
                  description:
                    'Algeria 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 14,
                      continent: 'Africa',
                      countryCode: 213,
                      countryName: 'Algeria',
                      countryIso2: 'dz',
                      utcOffset: '+01:00',
                      operatorName: 'Orascom Algeria',
                      mccMncs: [
                        {
                          mcc: '603',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DZAOT']
                    }
                  ],
                  locationZoneId: 47327
                },
                {
                  id: 'prod_RULqCmA8JS2kin',
                  name: 'Algeria 3GB',
                  label: 'LOCAL',
                  description:
                    'Algeria 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 14,
                      continent: 'Africa',
                      countryCode: 213,
                      countryName: 'Algeria',
                      countryIso2: 'dz',
                      utcOffset: '+01:00',
                      operatorName: 'Orascom Algeria',
                      mccMncs: [
                        {
                          mcc: '603',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DZAOT']
                    }
                  ],
                  locationZoneId: 47327
                },
                {
                  id: 'prod_RULqZxbW70UZeb',
                  name: 'Algeria 5GB',
                  label: 'LOCAL',
                  description:
                    'Algeria 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 14,
                      continent: 'Africa',
                      countryCode: 213,
                      countryName: 'Algeria',
                      countryIso2: 'dz',
                      utcOffset: '+01:00',
                      operatorName: 'Orascom Algeria',
                      mccMncs: [
                        {
                          mcc: '603',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DZAOT']
                    }
                  ],
                  locationZoneId: 47327
                },
                {
                  id: 'prod_RULqSV5riDsrrV',
                  name: 'Andorra',
                  label: 'LOCAL',
                  description: 'Andorra',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 17,
                      continent: 'Europe',
                      countryCode: 376,
                      countryName: 'Andorra',
                      countryIso2: 'ad',
                      utcOffset: '+01:00',
                      operatorName: 'Andorra Telecom',
                      mccMncs: [
                        {
                          mcc: '213',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ANDMA']
                    }
                  ],
                  locationZoneId: 47330
                },
                {
                  id: 'prod_RULqsPi1idgeQg',
                  name: 'Andorra 10GB',
                  label: 'LOCAL',
                  description: 'Andorra 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 17,
                      continent: 'Europe',
                      countryCode: 376,
                      countryName: 'Andorra',
                      countryIso2: 'ad',
                      utcOffset: '+01:00',
                      operatorName: 'Andorra Telecom',
                      mccMncs: [
                        {
                          mcc: '213',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ANDMA']
                    }
                  ],
                  locationZoneId: 47330
                },
                {
                  id: 'prod_RULqKlLWk5a6ZA',
                  name: 'Andorra 20GB',
                  label: 'LOCAL',
                  description: 'Andorra 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 17,
                      continent: 'Europe',
                      countryCode: 376,
                      countryName: 'Andorra',
                      countryIso2: 'ad',
                      utcOffset: '+01:00',
                      operatorName: 'Andorra Telecom',
                      mccMncs: [
                        {
                          mcc: '213',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ANDMA']
                    }
                  ],
                  locationZoneId: 47330
                },
                {
                  id: 'prod_RULqNuB7wWA9o1',
                  name: 'Andorra 3GB',
                  label: 'LOCAL',
                  description: 'Andorra 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 17,
                      continent: 'Europe',
                      countryCode: 376,
                      countryName: 'Andorra',
                      countryIso2: 'ad',
                      utcOffset: '+01:00',
                      operatorName: 'Andorra Telecom',
                      mccMncs: [
                        {
                          mcc: '213',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ANDMA']
                    }
                  ],
                  locationZoneId: 47330
                },
                {
                  id: 'prod_RULqZjEOf6IHHo',
                  name: 'Andorra 5GB',
                  label: 'LOCAL',
                  description: 'Andorra 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 17,
                      continent: 'Europe',
                      countryCode: 376,
                      countryName: 'Andorra',
                      countryIso2: 'ad',
                      utcOffset: '+01:00',
                      operatorName: 'Andorra Telecom',
                      mccMncs: [
                        {
                          mcc: '213',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ANDMA']
                    }
                  ],
                  locationZoneId: 47330
                },
                {
                  id: 'prod_RULqrrhNAZtn9o',
                  name: 'Anguilla',
                  label: 'LOCAL',
                  description: 'Anguilla',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 20,
                      continent: 'North America',
                      countryCode: 1264,
                      countryName: 'Anguilla',
                      countryIso2: 'ai',
                      utcOffset: '-04:00',
                      operatorName: 'Cable and Wireless Anguilla',
                      mccMncs: [
                        {
                          mcc: '365',
                          mnc: '840'
                        }
                      ],
                      tadigs: ['AIACW']
                    }
                  ],
                  locationZoneId: 47333
                },
                {
                  id: 'prod_RULqYGselx8HPX',
                  name: 'Anguilla 10GB',
                  label: 'LOCAL',
                  description: 'Anguilla 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 20,
                      continent: 'North America',
                      countryCode: 1264,
                      countryName: 'Anguilla',
                      countryIso2: 'ai',
                      utcOffset: '-04:00',
                      operatorName: 'Cable and Wireless Anguilla',
                      mccMncs: [
                        {
                          mcc: '365',
                          mnc: '840'
                        }
                      ],
                      tadigs: ['AIACW']
                    }
                  ],
                  locationZoneId: 47333
                },
                {
                  id: 'prod_RULqk5jE9cnPKj',
                  name: 'Anguilla 20GB',
                  label: 'LOCAL',
                  description: 'Anguilla 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 20,
                      continent: 'North America',
                      countryCode: 1264,
                      countryName: 'Anguilla',
                      countryIso2: 'ai',
                      utcOffset: '-04:00',
                      operatorName: 'Cable and Wireless Anguilla',
                      mccMncs: [
                        {
                          mcc: '365',
                          mnc: '840'
                        }
                      ],
                      tadigs: ['AIACW']
                    }
                  ],
                  locationZoneId: 47333
                },
                {
                  id: 'prod_RULqcphbZXTmc5',
                  name: 'Anguilla 3GB',
                  label: 'LOCAL',
                  description: 'Anguilla 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 20,
                      continent: 'North America',
                      countryCode: 1264,
                      countryName: 'Anguilla',
                      countryIso2: 'ai',
                      utcOffset: '-04:00',
                      operatorName: 'Cable and Wireless Anguilla',
                      mccMncs: [
                        {
                          mcc: '365',
                          mnc: '840'
                        }
                      ],
                      tadigs: ['AIACW']
                    }
                  ],
                  locationZoneId: 47333
                },
                {
                  id: 'prod_RULqpvNjc39uXy',
                  name: 'Anguilla 5GB',
                  label: 'LOCAL',
                  description: 'Anguilla 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 20,
                      continent: 'North America',
                      countryCode: 1264,
                      countryName: 'Anguilla',
                      countryIso2: 'ai',
                      utcOffset: '-04:00',
                      operatorName: 'Cable and Wireless Anguilla',
                      mccMncs: [
                        {
                          mcc: '365',
                          mnc: '840'
                        }
                      ],
                      tadigs: ['AIACW']
                    }
                  ],
                  locationZoneId: 47333
                },
                {
                  id: 'prod_RULqjgZp3hVwO1',
                  name: 'Antigua and Barbuda',
                  label: 'LOCAL',
                  description: 'Antigua and Barbuda',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 23,
                      continent: 'North America',
                      countryCode: 1268,
                      countryName: 'Antigua and Barbuda',
                      countryIso2: 'ag',
                      utcOffset: '-04:00',
                      operatorName: 'C & W',
                      mccMncs: [
                        {
                          mcc: '344',
                          mnc: '920'
                        }
                      ],
                      tadigs: ['ATGCW']
                    }
                  ],
                  locationZoneId: 47336
                },
                {
                  id: 'prod_RULqlu4uB5BQ5c',
                  name: 'Antigua and Barbuda 10GB',
                  label: 'LOCAL',
                  description: 'Antigua and Barbuda 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 23,
                      continent: 'North America',
                      countryCode: 1268,
                      countryName: 'Antigua and Barbuda',
                      countryIso2: 'ag',
                      utcOffset: '-04:00',
                      operatorName: 'C & W',
                      mccMncs: [
                        {
                          mcc: '344',
                          mnc: '920'
                        }
                      ],
                      tadigs: ['ATGCW']
                    }
                  ],
                  locationZoneId: 47336
                },
                {
                  id: 'prod_RULqaRRb9ykaT6',
                  name: 'Antigua and Barbuda 20GB',
                  label: 'LOCAL',
                  description: 'Antigua and Barbuda 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 23,
                      continent: 'North America',
                      countryCode: 1268,
                      countryName: 'Antigua and Barbuda',
                      countryIso2: 'ag',
                      utcOffset: '-04:00',
                      operatorName: 'C & W',
                      mccMncs: [
                        {
                          mcc: '344',
                          mnc: '920'
                        }
                      ],
                      tadigs: ['ATGCW']
                    }
                  ],
                  locationZoneId: 47336
                },
                {
                  id: 'prod_RULqol7Cxxo5Xh',
                  name: 'Antigua and Barbuda 3GB',
                  label: 'LOCAL',
                  description: 'Antigua and Barbuda 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 23,
                      continent: 'North America',
                      countryCode: 1268,
                      countryName: 'Antigua and Barbuda',
                      countryIso2: 'ag',
                      utcOffset: '-04:00',
                      operatorName: 'C & W',
                      mccMncs: [
                        {
                          mcc: '344',
                          mnc: '920'
                        }
                      ],
                      tadigs: ['ATGCW']
                    }
                  ],
                  locationZoneId: 47336
                },
                {
                  id: 'prod_RULq0RhrBW8qQW',
                  name: 'Antigua and Barbuda 5GB',
                  label: 'LOCAL',
                  description: 'Antigua and Barbuda 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 23,
                      continent: 'North America',
                      countryCode: 1268,
                      countryName: 'Antigua and Barbuda',
                      countryIso2: 'ag',
                      utcOffset: '-04:00',
                      operatorName: 'C & W',
                      mccMncs: [
                        {
                          mcc: '344',
                          mnc: '920'
                        }
                      ],
                      tadigs: ['ATGCW']
                    }
                  ],
                  locationZoneId: 47336
                },
                {
                  id: 'prod_RULptI6Oeqs40G',
                  name: 'Argentina',
                  label: 'LOCAL',
                  description:
                    'Argentina 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfRVhINE5yYjZmZ29QWXNkSzR1c29FTXRk00F0OMj6Gl',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 29,
                      continent: 'South America',
                      countryCode: 54,
                      countryName: 'Argentina',
                      countryIso2: 'ar',
                      utcOffset: '-03:00',
                      operatorName: 'Personal Argentina',
                      mccMncs: [
                        {
                          mcc: '722',
                          mnc: '34'
                        },
                        {
                          mcc: '722',
                          mnc: '36'
                        }
                      ],
                      tadigs: ['ARGTP', 'ARGVO']
                    }
                  ],
                  locationZoneId: 47339
                },
                {
                  id: 'prod_RULp9uvurmVtUd',
                  name: 'Argentina 10GB',
                  label: 'LOCAL',
                  description:
                    'Argentina 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 29,
                      continent: 'South America',
                      countryCode: 54,
                      countryName: 'Argentina',
                      countryIso2: 'ar',
                      utcOffset: '-03:00',
                      operatorName: 'Personal Argentina',
                      mccMncs: [
                        {
                          mcc: '722',
                          mnc: '34'
                        },
                        {
                          mcc: '722',
                          mnc: '36'
                        }
                      ],
                      tadigs: ['ARGTP', 'ARGVO']
                    }
                  ],
                  locationZoneId: 47339
                },
                {
                  id: 'prod_RULpLKyYfp2AQG',
                  name: 'Argentina 3GB',
                  label: 'LOCAL',
                  description:
                    'Argentina 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 29,
                      continent: 'South America',
                      countryCode: 54,
                      countryName: 'Argentina',
                      countryIso2: 'ar',
                      utcOffset: '-03:00',
                      operatorName: 'Personal Argentina',
                      mccMncs: [
                        {
                          mcc: '722',
                          mnc: '34'
                        },
                        {
                          mcc: '722',
                          mnc: '36'
                        }
                      ],
                      tadigs: ['ARGTP', 'ARGVO']
                    }
                  ],
                  locationZoneId: 47339
                },
                {
                  id: 'prod_RULpvTwkmEnOCO',
                  name: 'Argentina 5GB',
                  label: 'LOCAL',
                  description:
                    'Argentina 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 29,
                      continent: 'South America',
                      countryCode: 54,
                      countryName: 'Argentina',
                      countryIso2: 'ar',
                      utcOffset: '-03:00',
                      operatorName: 'Personal Argentina',
                      mccMncs: [
                        {
                          mcc: '722',
                          mnc: '34'
                        },
                        {
                          mcc: '722',
                          mnc: '36'
                        }
                      ],
                      tadigs: ['ARGTP', 'ARGVO']
                    }
                  ],
                  locationZoneId: 47339
                },
                {
                  id: 'prod_RULqBJgmFBvPuN',
                  name: 'Armenia',
                  label: 'LOCAL',
                  description: 'Armenia',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 33,
                      continent: 'Asia',
                      countryCode: 374,
                      countryName: 'Armenia',
                      countryIso2: 'am',
                      utcOffset: '+04:00',
                      operatorName: 'Vivacell Armenia',
                      mccMncs: [
                        {
                          mcc: '283',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['ARM05']
                    }
                  ],
                  locationZoneId: 47342
                },
                {
                  id: 'prod_RULq8PAgGCqwwc',
                  name: 'Armenia 10GB',
                  label: 'LOCAL',
                  description: 'Armenia 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 33,
                      continent: 'Asia',
                      countryCode: 374,
                      countryName: 'Armenia',
                      countryIso2: 'am',
                      utcOffset: '+04:00',
                      operatorName: 'Vivacell Armenia',
                      mccMncs: [
                        {
                          mcc: '283',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['ARM05']
                    }
                  ],
                  locationZoneId: 47342
                },
                {
                  id: 'prod_RULqX4ob4rytkc',
                  name: 'Armenia 20GB',
                  label: 'LOCAL',
                  description: 'Armenia 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 33,
                      continent: 'Asia',
                      countryCode: 374,
                      countryName: 'Armenia',
                      countryIso2: 'am',
                      utcOffset: '+04:00',
                      operatorName: 'Vivacell Armenia',
                      mccMncs: [
                        {
                          mcc: '283',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['ARM05']
                    }
                  ],
                  locationZoneId: 47342
                },
                {
                  id: 'prod_RULqR8piEAf5Jw',
                  name: 'Armenia 3GB',
                  label: 'LOCAL',
                  description: 'Armenia 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 33,
                      continent: 'Asia',
                      countryCode: 374,
                      countryName: 'Armenia',
                      countryIso2: 'am',
                      utcOffset: '+04:00',
                      operatorName: 'Vivacell Armenia',
                      mccMncs: [
                        {
                          mcc: '283',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['ARM05']
                    }
                  ],
                  locationZoneId: 47342
                },
                {
                  id: 'prod_RULqt84de9XuTq',
                  name: 'Armenia 5GB',
                  label: 'LOCAL',
                  description: 'Armenia 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 33,
                      continent: 'Asia',
                      countryCode: 374,
                      countryName: 'Armenia',
                      countryIso2: 'am',
                      utcOffset: '+04:00',
                      operatorName: 'Vivacell Armenia',
                      mccMncs: [
                        {
                          mcc: '283',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['ARM05']
                    }
                  ],
                  locationZoneId: 47342
                },
                {
                  id: 'prod_RULomNfiCzQrpd',
                  name: 'Australia',
                  label: 'LOCAL',
                  description:
                    'Australia 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfUXVYWHdtSUdrUzZEUDVBOXA4N2RHaVVZ00Sc3CmA6s',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 49,
                      continent: 'Oceania',
                      countryCode: 61,
                      countryName: 'Australia',
                      countryIso2: 'au',
                      utcOffset: '+09:30',
                      operatorName: 'Vodafone Australia',
                      mccMncs: [
                        {
                          mcc: '505',
                          mnc: '03'
                        },
                        {
                          mcc: '505',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['AUSVF']
                    }
                  ],
                  locationZoneId: 47348
                },
                {
                  id: 'prod_RULoaMGCllhwns',
                  name: 'Australia 10GB',
                  label: 'LOCAL',
                  description:
                    'Australia 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 49,
                      continent: 'Oceania',
                      countryCode: 61,
                      countryName: 'Australia',
                      countryIso2: 'au',
                      utcOffset: '+09:30',
                      operatorName: 'Vodafone Australia',
                      mccMncs: [
                        {
                          mcc: '505',
                          mnc: '03'
                        },
                        {
                          mcc: '505',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['AUSVF']
                    }
                  ],
                  locationZoneId: 47348
                },
                {
                  id: 'prod_RULo310u4buUqS',
                  name: 'Australia 20GB',
                  label: 'LOCAL',
                  description:
                    'Australia 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 49,
                      continent: 'Oceania',
                      countryCode: 61,
                      countryName: 'Australia',
                      countryIso2: 'au',
                      utcOffset: '+09:30',
                      operatorName: 'Vodafone Australia',
                      mccMncs: [
                        {
                          mcc: '505',
                          mnc: '03'
                        },
                        {
                          mcc: '505',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['AUSVF']
                    }
                  ],
                  locationZoneId: 47348
                },
                {
                  id: 'prod_RULo4nSdMfquGG',
                  name: 'Australia 5GB',
                  label: 'LOCAL',
                  description:
                    'Australia 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 49,
                      continent: 'Oceania',
                      countryCode: 61,
                      countryName: 'Australia',
                      countryIso2: 'au',
                      utcOffset: '+09:30',
                      operatorName: 'Vodafone Australia',
                      mccMncs: [
                        {
                          mcc: '505',
                          mnc: '03'
                        },
                        {
                          mcc: '505',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['AUSVF']
                    }
                  ],
                  locationZoneId: 47348
                },
                {
                  id: 'prod_RULpsFm9JC9dXC',
                  name: 'Austria',
                  label: 'LOCAL',
                  description: 'Austria',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 50,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'A1 Austria ',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '11'
                        },
                        {
                          mcc: '232',
                          mnc: '02'
                        },
                        {
                          mcc: '232',
                          mnc: '09'
                        },
                        {
                          mcc: '232',
                          mnc: '01'
                        },
                        {
                          mcc: '232',
                          mnc: '08'
                        },
                        {
                          mcc: '232',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['AUTPT', 'AUTMK', 'AUTON']
                    },
                    {
                      networkId: 51,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Austria',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '15'
                        },
                        {
                          mcc: '232',
                          mnc: '07'
                        },
                        {
                          mcc: '232',
                          mnc: '04'
                        },
                        {
                          mcc: '232',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['AUTMM', 'AUTTR']
                    }
                  ],
                  locationZoneId: 47351
                },
                {
                  id: 'prod_RULpGxqIl4W2CZ',
                  name: 'Austria 10GB',
                  label: 'LOCAL',
                  description: 'Austria 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 50,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'A1 Austria ',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '11'
                        },
                        {
                          mcc: '232',
                          mnc: '02'
                        },
                        {
                          mcc: '232',
                          mnc: '09'
                        },
                        {
                          mcc: '232',
                          mnc: '01'
                        },
                        {
                          mcc: '232',
                          mnc: '08'
                        },
                        {
                          mcc: '232',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['AUTPT', 'AUTMK', 'AUTON']
                    },
                    {
                      networkId: 51,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Austria',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '15'
                        },
                        {
                          mcc: '232',
                          mnc: '07'
                        },
                        {
                          mcc: '232',
                          mnc: '04'
                        },
                        {
                          mcc: '232',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['AUTMM', 'AUTTR']
                    }
                  ],
                  locationZoneId: 47351
                },
                {
                  id: 'prod_RULpyOr2BdOQu0',
                  name: 'Austria 20GB',
                  label: 'LOCAL',
                  description: 'Austria 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 50,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'A1 Austria ',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '11'
                        },
                        {
                          mcc: '232',
                          mnc: '02'
                        },
                        {
                          mcc: '232',
                          mnc: '09'
                        },
                        {
                          mcc: '232',
                          mnc: '01'
                        },
                        {
                          mcc: '232',
                          mnc: '08'
                        },
                        {
                          mcc: '232',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['AUTPT', 'AUTMK', 'AUTON']
                    },
                    {
                      networkId: 51,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Austria',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '15'
                        },
                        {
                          mcc: '232',
                          mnc: '07'
                        },
                        {
                          mcc: '232',
                          mnc: '04'
                        },
                        {
                          mcc: '232',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['AUTMM', 'AUTTR']
                    }
                  ],
                  locationZoneId: 47351
                },
                {
                  id: 'prod_RULpzMzvLvoBI2',
                  name: 'Austria 3GB',
                  label: 'LOCAL',
                  description: 'Austria 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 50,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'A1 Austria ',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '11'
                        },
                        {
                          mcc: '232',
                          mnc: '02'
                        },
                        {
                          mcc: '232',
                          mnc: '09'
                        },
                        {
                          mcc: '232',
                          mnc: '01'
                        },
                        {
                          mcc: '232',
                          mnc: '08'
                        },
                        {
                          mcc: '232',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['AUTPT', 'AUTMK', 'AUTON']
                    },
                    {
                      networkId: 51,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Austria',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '15'
                        },
                        {
                          mcc: '232',
                          mnc: '07'
                        },
                        {
                          mcc: '232',
                          mnc: '04'
                        },
                        {
                          mcc: '232',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['AUTMM', 'AUTTR']
                    }
                  ],
                  locationZoneId: 47351
                },
                {
                  id: 'prod_RULpa4UIgQPPni',
                  name: 'Austria 5GB',
                  label: 'LOCAL',
                  description: 'Austria 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 50,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'A1 Austria ',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '11'
                        },
                        {
                          mcc: '232',
                          mnc: '02'
                        },
                        {
                          mcc: '232',
                          mnc: '09'
                        },
                        {
                          mcc: '232',
                          mnc: '01'
                        },
                        {
                          mcc: '232',
                          mnc: '08'
                        },
                        {
                          mcc: '232',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['AUTPT', 'AUTMK', 'AUTON']
                    },
                    {
                      networkId: 51,
                      continent: 'Europe',
                      countryCode: 43,
                      countryName: 'Austria',
                      countryIso2: 'at',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Austria',
                      mccMncs: [
                        {
                          mcc: '232',
                          mnc: '15'
                        },
                        {
                          mcc: '232',
                          mnc: '07'
                        },
                        {
                          mcc: '232',
                          mnc: '04'
                        },
                        {
                          mcc: '232',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['AUTMM', 'AUTTR']
                    }
                  ],
                  locationZoneId: 47351
                },
                {
                  id: 'prod_RULquJRVGJlcuv',
                  name: 'Azerbaijan',
                  label: 'LOCAL',
                  description: 'Azerbaijan ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 55,
                      continent: 'Asia',
                      countryCode: 994,
                      countryName: 'Azerbaijan',
                      countryIso2: 'az',
                      utcOffset: '+04:00',
                      operatorName: 'Azercell Azerbaijan',
                      mccMncs: [
                        {
                          mcc: '400',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['AZEAC']
                    }
                  ],
                  locationZoneId: 47354
                },
                {
                  id: 'prod_RULqMbwSOMcitO',
                  name: 'Azerbaijan 10GB',
                  label: 'LOCAL',
                  description: 'Azerbaijan 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 55,
                      continent: 'Asia',
                      countryCode: 994,
                      countryName: 'Azerbaijan',
                      countryIso2: 'az',
                      utcOffset: '+04:00',
                      operatorName: 'Azercell Azerbaijan',
                      mccMncs: [
                        {
                          mcc: '400',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['AZEAC']
                    }
                  ],
                  locationZoneId: 47354
                },
                {
                  id: 'prod_RULqCXE0xX4C4z',
                  name: 'Azerbaijan 20GB',
                  label: 'LOCAL',
                  description: 'Azerbaijan 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 55,
                      continent: 'Asia',
                      countryCode: 994,
                      countryName: 'Azerbaijan',
                      countryIso2: 'az',
                      utcOffset: '+04:00',
                      operatorName: 'Azercell Azerbaijan',
                      mccMncs: [
                        {
                          mcc: '400',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['AZEAC']
                    }
                  ],
                  locationZoneId: 47354
                },
                {
                  id: 'prod_RULq2lZR1q0dku',
                  name: 'Azerbaijan 3GB',
                  label: 'LOCAL',
                  description: 'Azerbaijan 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 55,
                      continent: 'Asia',
                      countryCode: 994,
                      countryName: 'Azerbaijan',
                      countryIso2: 'az',
                      utcOffset: '+04:00',
                      operatorName: 'Azercell Azerbaijan',
                      mccMncs: [
                        {
                          mcc: '400',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['AZEAC']
                    }
                  ],
                  locationZoneId: 47354
                },
                {
                  id: 'prod_RULqGZ5rCIwmAj',
                  name: 'Azerbaijan 5GB',
                  label: 'LOCAL',
                  description: 'Azerbaijan 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 55,
                      continent: 'Asia',
                      countryCode: 994,
                      countryName: 'Azerbaijan',
                      countryIso2: 'az',
                      utcOffset: '+04:00',
                      operatorName: 'Azercell Azerbaijan',
                      mccMncs: [
                        {
                          mcc: '400',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['AZEAC']
                    }
                  ],
                  locationZoneId: 47354
                },
                {
                  id: 'prod_RULpd5vnnYYM7O',
                  name: 'Bahamas',
                  label: 'LOCAL',
                  description: 'Bahamas',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 59,
                      continent: 'North America',
                      countryCode: 1242,
                      countryName: 'Bahamas',
                      countryIso2: 'bs',
                      utcOffset: '-05:00',
                      operatorName: 'Bahamas Telco. Comp.',
                      mccMncs: [
                        {
                          mcc: '364',
                          mnc: '30'
                        },
                        {
                          mcc: '364',
                          mnc: '390'
                        },
                        {
                          mcc: '364',
                          mnc: '39'
                        }
                      ],
                      tadigs: ['BHSBH']
                    }
                  ],
                  locationZoneId: 47360
                },
                {
                  id: 'prod_RULp458X8ytOGL',
                  name: 'Bahamas 10GB',
                  label: 'LOCAL',
                  description: 'Bahamas 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 59,
                      continent: 'North America',
                      countryCode: 1242,
                      countryName: 'Bahamas',
                      countryIso2: 'bs',
                      utcOffset: '-05:00',
                      operatorName: 'Bahamas Telco. Comp.',
                      mccMncs: [
                        {
                          mcc: '364',
                          mnc: '30'
                        },
                        {
                          mcc: '364',
                          mnc: '390'
                        },
                        {
                          mcc: '364',
                          mnc: '39'
                        }
                      ],
                      tadigs: ['BHSBH']
                    }
                  ],
                  locationZoneId: 47360
                },
                {
                  id: 'prod_RULpMJ1RuFZnfh',
                  name: 'Bahamas 20GB',
                  label: 'LOCAL',
                  description: 'Bahamas 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 59,
                      continent: 'North America',
                      countryCode: 1242,
                      countryName: 'Bahamas',
                      countryIso2: 'bs',
                      utcOffset: '-05:00',
                      operatorName: 'Bahamas Telco. Comp.',
                      mccMncs: [
                        {
                          mcc: '364',
                          mnc: '30'
                        },
                        {
                          mcc: '364',
                          mnc: '390'
                        },
                        {
                          mcc: '364',
                          mnc: '39'
                        }
                      ],
                      tadigs: ['BHSBH']
                    }
                  ],
                  locationZoneId: 47360
                },
                {
                  id: 'prod_RULpvSDXxO7XHE',
                  name: 'Bahamas 3GB',
                  label: 'LOCAL',
                  description: 'Bahamas 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 59,
                      continent: 'North America',
                      countryCode: 1242,
                      countryName: 'Bahamas',
                      countryIso2: 'bs',
                      utcOffset: '-05:00',
                      operatorName: 'Bahamas Telco. Comp.',
                      mccMncs: [
                        {
                          mcc: '364',
                          mnc: '30'
                        },
                        {
                          mcc: '364',
                          mnc: '390'
                        },
                        {
                          mcc: '364',
                          mnc: '39'
                        }
                      ],
                      tadigs: ['BHSBH']
                    }
                  ],
                  locationZoneId: 47360
                },
                {
                  id: 'prod_RULpRG0ESNIMQb',
                  name: 'Bahamas 5GB',
                  label: 'LOCAL',
                  description: 'Bahamas 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 59,
                      continent: 'North America',
                      countryCode: 1242,
                      countryName: 'Bahamas',
                      countryIso2: 'bs',
                      utcOffset: '-05:00',
                      operatorName: 'Bahamas Telco. Comp.',
                      mccMncs: [
                        {
                          mcc: '364',
                          mnc: '30'
                        },
                        {
                          mcc: '364',
                          mnc: '390'
                        },
                        {
                          mcc: '364',
                          mnc: '39'
                        }
                      ],
                      tadigs: ['BHSBH']
                    }
                  ],
                  locationZoneId: 47360
                },
                {
                  id: 'prod_RULqyKsIzdQTXa',
                  name: 'Bahrain',
                  label: 'LOCAL',
                  description: 'Bahrain',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 62,
                      continent: 'Asia',
                      countryCode: 973,
                      countryName: 'Bahrain',
                      countryIso2: 'bh',
                      utcOffset: '+03:00',
                      operatorName: 'Zain Bahrain B S C',
                      mccMncs: [
                        {
                          mcc: '426',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BHRMV']
                    }
                  ],
                  locationZoneId: 47363
                },
                {
                  id: 'prod_RULqma0jfFEE9J',
                  name: 'Bahrain 10GB',
                  label: 'LOCAL',
                  description: 'Bahrain 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 62,
                      continent: 'Asia',
                      countryCode: 973,
                      countryName: 'Bahrain',
                      countryIso2: 'bh',
                      utcOffset: '+03:00',
                      operatorName: 'Zain Bahrain B S C',
                      mccMncs: [
                        {
                          mcc: '426',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BHRMV']
                    }
                  ],
                  locationZoneId: 47363
                },
                {
                  id: 'prod_RULqNADrL2rodi',
                  name: 'Bahrain 20GB',
                  label: 'LOCAL',
                  description: 'Bahrain 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 62,
                      continent: 'Asia',
                      countryCode: 973,
                      countryName: 'Bahrain',
                      countryIso2: 'bh',
                      utcOffset: '+03:00',
                      operatorName: 'Zain Bahrain B S C',
                      mccMncs: [
                        {
                          mcc: '426',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BHRMV']
                    }
                  ],
                  locationZoneId: 47363
                },
                {
                  id: 'prod_RULqPJhzCxMhu2',
                  name: 'Bahrain 3GB',
                  label: 'LOCAL',
                  description: 'Bahrain 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 62,
                      continent: 'Asia',
                      countryCode: 973,
                      countryName: 'Bahrain',
                      countryIso2: 'bh',
                      utcOffset: '+03:00',
                      operatorName: 'Zain Bahrain B S C',
                      mccMncs: [
                        {
                          mcc: '426',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BHRMV']
                    }
                  ],
                  locationZoneId: 47363
                },
                {
                  id: 'prod_RULqKwguCLNiEZ',
                  name: 'Bahrain 5GB',
                  label: 'LOCAL',
                  description: 'Bahrain 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 62,
                      continent: 'Asia',
                      countryCode: 973,
                      countryName: 'Bahrain',
                      countryIso2: 'bh',
                      utcOffset: '+03:00',
                      operatorName: 'Zain Bahrain B S C',
                      mccMncs: [
                        {
                          mcc: '426',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BHRMV']
                    }
                  ],
                  locationZoneId: 47363
                },
                {
                  id: 'prod_RULqVkZWmDYs2c',
                  name: 'Bangladesh',
                  label: 'LOCAL',
                  description: 'Bangladesh',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 66,
                      continent: 'Asia',
                      countryCode: 880,
                      countryName: 'Bangladesh',
                      countryIso2: 'bd',
                      utcOffset: '+06:00',
                      operatorName: 'Grameenphone Bangladesh',
                      mccMncs: [
                        {
                          mcc: '470',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BGDGP']
                    }
                  ],
                  locationZoneId: 47366
                },
                {
                  id: 'prod_RULqJvdc3G0b46',
                  name: 'Bangladesh 10GB',
                  label: 'LOCAL',
                  description: 'Bangladesh 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 66,
                      continent: 'Asia',
                      countryCode: 880,
                      countryName: 'Bangladesh',
                      countryIso2: 'bd',
                      utcOffset: '+06:00',
                      operatorName: 'Grameenphone Bangladesh',
                      mccMncs: [
                        {
                          mcc: '470',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BGDGP']
                    }
                  ],
                  locationZoneId: 47366
                },
                {
                  id: 'prod_RULqSYQVEthNwE',
                  name: 'Bangladesh 20GB',
                  label: 'LOCAL',
                  description: 'Bangladesh 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 66,
                      continent: 'Asia',
                      countryCode: 880,
                      countryName: 'Bangladesh',
                      countryIso2: 'bd',
                      utcOffset: '+06:00',
                      operatorName: 'Grameenphone Bangladesh',
                      mccMncs: [
                        {
                          mcc: '470',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BGDGP']
                    }
                  ],
                  locationZoneId: 47366
                },
                {
                  id: 'prod_RULqYGFmJ5Ww4A',
                  name: 'Bangladesh 3GB',
                  label: 'LOCAL',
                  description: 'Bangladesh 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 66,
                      continent: 'Asia',
                      countryCode: 880,
                      countryName: 'Bangladesh',
                      countryIso2: 'bd',
                      utcOffset: '+06:00',
                      operatorName: 'Grameenphone Bangladesh',
                      mccMncs: [
                        {
                          mcc: '470',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BGDGP']
                    }
                  ],
                  locationZoneId: 47366
                },
                {
                  id: 'prod_RULquTN90w86ta',
                  name: 'Bangladesh 5GB',
                  label: 'LOCAL',
                  description: 'Bangladesh 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 66,
                      continent: 'Asia',
                      countryCode: 880,
                      countryName: 'Bangladesh',
                      countryIso2: 'bd',
                      utcOffset: '+06:00',
                      operatorName: 'Grameenphone Bangladesh',
                      mccMncs: [
                        {
                          mcc: '470',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BGDGP']
                    }
                  ],
                  locationZoneId: 47366
                },
                {
                  id: 'prod_RULqxNiaYlb2gk',
                  name: 'Barbados',
                  label: 'LOCAL',
                  description: 'Barbados ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 70,
                      continent: 'North America',
                      countryCode: 1246,
                      countryName: 'Barbados',
                      countryIso2: 'bb',
                      utcOffset: '-04:00',
                      operatorName: 'C & W Barbados',
                      mccMncs: [
                        {
                          mcc: '342',
                          mnc: '600'
                        }
                      ],
                      tadigs: ['BRBCW']
                    }
                  ],
                  locationZoneId: 47369
                },
                {
                  id: 'prod_RULqmHS2QtGktZ',
                  name: 'Barbados 10GB',
                  label: 'LOCAL',
                  description: 'Barbados 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 70,
                      continent: 'North America',
                      countryCode: 1246,
                      countryName: 'Barbados',
                      countryIso2: 'bb',
                      utcOffset: '-04:00',
                      operatorName: 'C & W Barbados',
                      mccMncs: [
                        {
                          mcc: '342',
                          mnc: '600'
                        }
                      ],
                      tadigs: ['BRBCW']
                    }
                  ],
                  locationZoneId: 47369
                },
                {
                  id: 'prod_RULqUwwiMUIDAl',
                  name: 'Barbados 20GB',
                  label: 'LOCAL',
                  description: 'Barbados 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 70,
                      continent: 'North America',
                      countryCode: 1246,
                      countryName: 'Barbados',
                      countryIso2: 'bb',
                      utcOffset: '-04:00',
                      operatorName: 'C & W Barbados',
                      mccMncs: [
                        {
                          mcc: '342',
                          mnc: '600'
                        }
                      ],
                      tadigs: ['BRBCW']
                    }
                  ],
                  locationZoneId: 47369
                },
                {
                  id: 'prod_RULqbPkdljlHh2',
                  name: 'Barbados 3GB',
                  label: 'LOCAL',
                  description: 'Barbados 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 70,
                      continent: 'North America',
                      countryCode: 1246,
                      countryName: 'Barbados',
                      countryIso2: 'bb',
                      utcOffset: '-04:00',
                      operatorName: 'C & W Barbados',
                      mccMncs: [
                        {
                          mcc: '342',
                          mnc: '600'
                        }
                      ],
                      tadigs: ['BRBCW']
                    }
                  ],
                  locationZoneId: 47369
                },
                {
                  id: 'prod_RULqcunyTsjAqB',
                  name: 'Barbados 5GB',
                  label: 'LOCAL',
                  description: 'Barbados 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 70,
                      continent: 'North America',
                      countryCode: 1246,
                      countryName: 'Barbados',
                      countryIso2: 'bb',
                      utcOffset: '-04:00',
                      operatorName: 'C & W Barbados',
                      mccMncs: [
                        {
                          mcc: '342',
                          mnc: '600'
                        }
                      ],
                      tadigs: ['BRBCW']
                    }
                  ],
                  locationZoneId: 47369
                },
                {
                  id: 'prod_RULqcu4iTjrY4W',
                  name: 'Belarus',
                  label: 'LOCAL',
                  description: 'Belarus ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 76,
                      continent: 'Europe',
                      countryCode: 375,
                      countryName: 'Belarus',
                      countryIso2: 'by',
                      utcOffset: '+03:00',
                      operatorName: 'Unitary velcom Belarus',
                      mccMncs: [
                        {
                          mcc: '257',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BLRMD']
                    }
                  ],
                  locationZoneId: 47372
                },
                {
                  id: 'prod_RULqPrc9l9FKnQ',
                  name: 'Belarus 10GB',
                  label: 'LOCAL',
                  description: 'Belarus 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 76,
                      continent: 'Europe',
                      countryCode: 375,
                      countryName: 'Belarus',
                      countryIso2: 'by',
                      utcOffset: '+03:00',
                      operatorName: 'Unitary velcom Belarus',
                      mccMncs: [
                        {
                          mcc: '257',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BLRMD']
                    }
                  ],
                  locationZoneId: 47372
                },
                {
                  id: 'prod_RULqNEhi5AUgbM',
                  name: 'Belarus 20GB',
                  label: 'LOCAL',
                  description: 'Belarus 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 76,
                      continent: 'Europe',
                      countryCode: 375,
                      countryName: 'Belarus',
                      countryIso2: 'by',
                      utcOffset: '+03:00',
                      operatorName: 'Unitary velcom Belarus',
                      mccMncs: [
                        {
                          mcc: '257',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BLRMD']
                    }
                  ],
                  locationZoneId: 47372
                },
                {
                  id: 'prod_RULqPFNY2e97BD',
                  name: 'Belarus 3GB',
                  label: 'LOCAL',
                  description: 'Belarus 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 76,
                      continent: 'Europe',
                      countryCode: 375,
                      countryName: 'Belarus',
                      countryIso2: 'by',
                      utcOffset: '+03:00',
                      operatorName: 'Unitary velcom Belarus',
                      mccMncs: [
                        {
                          mcc: '257',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BLRMD']
                    }
                  ],
                  locationZoneId: 47372
                },
                {
                  id: 'prod_RULqV9Lb9DooLS',
                  name: 'Belarus 5GB',
                  label: 'LOCAL',
                  description: 'Belarus 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 76,
                      continent: 'Europe',
                      countryCode: 375,
                      countryName: 'Belarus',
                      countryIso2: 'by',
                      utcOffset: '+03:00',
                      operatorName: 'Unitary velcom Belarus',
                      mccMncs: [
                        {
                          mcc: '257',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['BLRMD']
                    }
                  ],
                  locationZoneId: 47372
                },
                {
                  id: 'prod_RULpS5tfyOqQ1d',
                  name: 'Belgium',
                  label: 'LOCAL',
                  description: 'Belgium',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 78,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'Telenet Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['BELKO']
                    },
                    {
                      networkId: 81,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'ORANGE Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['BELMO']
                    }
                  ],
                  locationZoneId: 47375
                },
                {
                  id: 'prod_RULpxTtQEO3gKp',
                  name: 'Belgium 10GB',
                  label: 'LOCAL',
                  description: 'Belgium 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 78,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'Telenet Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['BELKO']
                    },
                    {
                      networkId: 81,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'ORANGE Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['BELMO']
                    }
                  ],
                  locationZoneId: 47375
                },
                {
                  id: 'prod_RULpWMcpmgF9Un',
                  name: 'Belgium 20GB',
                  label: 'LOCAL',
                  description: 'Belgium 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 78,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'Telenet Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['BELKO']
                    },
                    {
                      networkId: 81,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'ORANGE Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['BELMO']
                    }
                  ],
                  locationZoneId: 47375
                },
                {
                  id: 'prod_RULpmnDIAF44gu',
                  name: 'Belgium 3GB',
                  label: 'LOCAL',
                  description: 'Belgium 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 78,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'Telenet Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['BELKO']
                    },
                    {
                      networkId: 81,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'ORANGE Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['BELMO']
                    }
                  ],
                  locationZoneId: 47375
                },
                {
                  id: 'prod_RULphnEP6rlwpo',
                  name: 'Belgium 5GB',
                  label: 'LOCAL',
                  description: 'Belgium 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 78,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'Telenet Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['BELKO']
                    },
                    {
                      networkId: 81,
                      continent: 'Europe',
                      countryCode: 32,
                      countryName: 'Belgium',
                      countryIso2: 'be',
                      utcOffset: '+01:00',
                      operatorName: 'ORANGE Belgium',
                      mccMncs: [
                        {
                          mcc: '206',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['BELMO']
                    }
                  ],
                  locationZoneId: 47375
                },
                {
                  id: 'prod_RULq6LayUXWW7l',
                  name: 'Belize',
                  label: 'LOCAL',
                  description: 'Belize',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 84,
                      continent: 'North America',
                      countryCode: 501,
                      countryName: 'Belize',
                      countryIso2: 'bz',
                      utcOffset: '-06:00',
                      operatorName: 'Belize Telemedia',
                      mccMncs: [
                        {
                          mcc: '702',
                          mnc: '67'
                        }
                      ],
                      tadigs: ['BLZ67']
                    }
                  ],
                  locationZoneId: 47378
                },
                {
                  id: 'prod_RULqRD1SnFURgH',
                  name: 'Belize 10GB',
                  label: 'LOCAL',
                  description: 'Belize 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 84,
                      continent: 'North America',
                      countryCode: 501,
                      countryName: 'Belize',
                      countryIso2: 'bz',
                      utcOffset: '-06:00',
                      operatorName: 'Belize Telemedia',
                      mccMncs: [
                        {
                          mcc: '702',
                          mnc: '67'
                        }
                      ],
                      tadigs: ['BLZ67']
                    }
                  ],
                  locationZoneId: 47378
                },
                {
                  id: 'prod_RULqhXdUVjZOJX',
                  name: 'Belize 20GB',
                  label: 'LOCAL',
                  description: 'Belize 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 84,
                      continent: 'North America',
                      countryCode: 501,
                      countryName: 'Belize',
                      countryIso2: 'bz',
                      utcOffset: '-06:00',
                      operatorName: 'Belize Telemedia',
                      mccMncs: [
                        {
                          mcc: '702',
                          mnc: '67'
                        }
                      ],
                      tadigs: ['BLZ67']
                    }
                  ],
                  locationZoneId: 47378
                },
                {
                  id: 'prod_RULqiFtpmR2ksw',
                  name: 'Belize 3GB',
                  label: 'LOCAL',
                  description: 'Belize 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 84,
                      continent: 'North America',
                      countryCode: 501,
                      countryName: 'Belize',
                      countryIso2: 'bz',
                      utcOffset: '-06:00',
                      operatorName: 'Belize Telemedia',
                      mccMncs: [
                        {
                          mcc: '702',
                          mnc: '67'
                        }
                      ],
                      tadigs: ['BLZ67']
                    }
                  ],
                  locationZoneId: 47378
                },
                {
                  id: 'prod_RULqXyduZkScc2',
                  name: 'Belize 5GB',
                  label: 'LOCAL',
                  description: 'Belize 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 84,
                      continent: 'North America',
                      countryCode: 501,
                      countryName: 'Belize',
                      countryIso2: 'bz',
                      utcOffset: '-06:00',
                      operatorName: 'Belize Telemedia',
                      mccMncs: [
                        {
                          mcc: '702',
                          mnc: '67'
                        }
                      ],
                      tadigs: ['BLZ67']
                    }
                  ],
                  locationZoneId: 47378
                },
                {
                  id: 'prod_RULqk5vAkfFAm7',
                  name: 'Bolivia',
                  label: 'LOCAL',
                  description: 'Bolivia',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 101,
                      continent: 'Oceania',
                      countryCode: 591,
                      countryName: 'Bolivia',
                      countryIso2: 'bo',
                      utcOffset: '-04:00',
                      operatorName: 'Telefonica Bolivia',
                      mccMncs: [
                        {
                          mcc: '736',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BOLTE', 'BOLK9']
                    }
                  ],
                  locationZoneId: 47381
                },
                {
                  id: 'prod_RULq2tOnWgetIT',
                  name: 'Bolivia 10GB',
                  label: 'LOCAL',
                  description: 'Bolivia 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 101,
                      continent: 'Oceania',
                      countryCode: 591,
                      countryName: 'Bolivia',
                      countryIso2: 'bo',
                      utcOffset: '-04:00',
                      operatorName: 'Telefonica Bolivia',
                      mccMncs: [
                        {
                          mcc: '736',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BOLTE', 'BOLK9']
                    }
                  ],
                  locationZoneId: 47381
                },
                {
                  id: 'prod_RULqzyET5G7TW8',
                  name: 'Bolivia 20GB',
                  label: 'LOCAL',
                  description: 'Bolivia 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 101,
                      continent: 'Oceania',
                      countryCode: 591,
                      countryName: 'Bolivia',
                      countryIso2: 'bo',
                      utcOffset: '-04:00',
                      operatorName: 'Telefonica Bolivia',
                      mccMncs: [
                        {
                          mcc: '736',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BOLTE', 'BOLK9']
                    }
                  ],
                  locationZoneId: 47381
                },
                {
                  id: 'prod_RULqetrsug39DF',
                  name: 'Bolivia 3GB',
                  label: 'LOCAL',
                  description: 'Bolivia 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 101,
                      continent: 'Oceania',
                      countryCode: 591,
                      countryName: 'Bolivia',
                      countryIso2: 'bo',
                      utcOffset: '-04:00',
                      operatorName: 'Telefonica Bolivia',
                      mccMncs: [
                        {
                          mcc: '736',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BOLTE', 'BOLK9']
                    }
                  ],
                  locationZoneId: 47381
                },
                {
                  id: 'prod_RULqAfIyWe6P7d',
                  name: 'Bolivia 5GB',
                  label: 'LOCAL',
                  description: 'Bolivia 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 101,
                      continent: 'Oceania',
                      countryCode: 591,
                      countryName: 'Bolivia',
                      countryIso2: 'bo',
                      utcOffset: '-04:00',
                      operatorName: 'Telefonica Bolivia',
                      mccMncs: [
                        {
                          mcc: '736',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BOLTE', 'BOLK9']
                    }
                  ],
                  locationZoneId: 47381
                },
                {
                  id: 'prod_RULqc83T6F0EOW',
                  name: 'Bosnia and Herzegovina',
                  label: 'LOCAL',
                  description: 'Bosnia and Herzegovina',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 102,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'BH Telecom Bosnia & Herzegov',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '90'
                        }
                      ],
                      tadigs: ['BIHPT']
                    },
                    {
                      networkId: 103,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'Public Enterprise Bosnia and Herzegovina',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BIHER']
                    }
                  ],
                  locationZoneId: 47387
                },
                {
                  id: 'prod_RULqEBtBSVDkm9',
                  name: 'Bosnia and Herzegovina 10GB',
                  label: 'LOCAL',
                  description: 'Bosnia and Herzegovina 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 102,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'BH Telecom Bosnia & Herzegov',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '90'
                        }
                      ],
                      tadigs: ['BIHPT']
                    },
                    {
                      networkId: 103,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'Public Enterprise Bosnia and Herzegovina',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BIHER']
                    }
                  ],
                  locationZoneId: 47387
                },
                {
                  id: 'prod_RULqo8G4xxmgiQ',
                  name: 'Bosnia and Herzegovina 20GB',
                  label: 'LOCAL',
                  description: 'Bosnia and Herzegovina 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 102,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'BH Telecom Bosnia & Herzegov',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '90'
                        }
                      ],
                      tadigs: ['BIHPT']
                    },
                    {
                      networkId: 103,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'Public Enterprise Bosnia and Herzegovina',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BIHER']
                    }
                  ],
                  locationZoneId: 47387
                },
                {
                  id: 'prod_RULqhuuN7oBoVF',
                  name: 'Bosnia and Herzegovina 3GB',
                  label: 'LOCAL',
                  description: 'Bosnia and Herzegovina 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 102,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'BH Telecom Bosnia & Herzegov',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '90'
                        }
                      ],
                      tadigs: ['BIHPT']
                    },
                    {
                      networkId: 103,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'Public Enterprise Bosnia and Herzegovina',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BIHER']
                    }
                  ],
                  locationZoneId: 47387
                },
                {
                  id: 'prod_RULqWQKVNsEhOO',
                  name: 'Bosnia and Herzegovina 5GB',
                  label: 'LOCAL',
                  description: 'Bosnia and Herzegovina 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 102,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'BH Telecom Bosnia & Herzegov',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '90'
                        }
                      ],
                      tadigs: ['BIHPT']
                    },
                    {
                      networkId: 103,
                      continent: 'Europe',
                      countryCode: 387,
                      countryName: 'Bosnia and Herzegovina',
                      countryIso2: 'ba',
                      utcOffset: '+01:00',
                      operatorName: 'Public Enterprise Bosnia and Herzegovina',
                      mccMncs: [
                        {
                          mcc: '218',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BIHER']
                    }
                  ],
                  locationZoneId: 47387
                },
                {
                  id: 'prod_RULoCSPfCPcOCV',
                  name: 'Brazil',
                  label: 'LOCAL',
                  description:
                    'Brazil 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 5.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfNnB0OXpGT2tBWVQ0WHBPckVNdjFkUTJJ00cMQgPnzq',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 111,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BRASP']
                    },
                    {
                      networkId: 1156,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-CS Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['BRACS']
                    },
                    {
                      networkId: 1155,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-RN Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BRARN']
                    }
                  ],
                  locationZoneId: 47390
                },
                {
                  id: 'prod_RULods5aPt3Jrt',
                  name: 'Brazil 10GB',
                  label: 'LOCAL',
                  description:
                    'Brazil 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 111,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BRASP']
                    },
                    {
                      networkId: 1156,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-CS Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['BRACS']
                    },
                    {
                      networkId: 1155,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-RN Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BRARN']
                    }
                  ],
                  locationZoneId: 47390
                },
                {
                  id: 'prod_RULoLFGve1XU1c',
                  name: 'Brazil 20GB',
                  label: 'LOCAL',
                  description:
                    'Brazil 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 54.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 111,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BRASP']
                    },
                    {
                      networkId: 1156,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-CS Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['BRACS']
                    },
                    {
                      networkId: 1155,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-RN Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BRARN']
                    }
                  ],
                  locationZoneId: 47390
                },
                {
                  id: 'prod_RULoJnsMxRdXCW',
                  name: 'Brazil 3GB',
                  label: 'LOCAL',
                  description:
                    'Brazil 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 12.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 111,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BRASP']
                    },
                    {
                      networkId: 1156,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-CS Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['BRACS']
                    },
                    {
                      networkId: 1155,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-RN Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BRARN']
                    }
                  ],
                  locationZoneId: 47390
                },
                {
                  id: 'prod_RULowPB0LPI6l0',
                  name: 'Brazil 5GB',
                  label: 'LOCAL',
                  description:
                    'Brazil 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 19.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 111,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BRASP']
                    },
                    {
                      networkId: 1156,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-CS Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['BRACS']
                    },
                    {
                      networkId: 1155,
                      continent: 'South America',
                      countryCode: 55,
                      countryName: 'Brazil',
                      countryIso2: 'br',
                      utcOffset: '-03:00',
                      operatorName: 'TIM-RN Brazil',
                      mccMncs: [
                        {
                          mcc: '724',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['BRARN']
                    }
                  ],
                  locationZoneId: 47390
                },
                {
                  id: 'prod_RULqsKu6Hi9mSt',
                  name: 'British Virgin Islands',
                  label: 'LOCAL',
                  description: 'British Virgin Islands',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 122,
                      continent: 'North America',
                      countryCode: 284,
                      countryName: 'British Virgin Islands',
                      countryIso2: 'vg',
                      utcOffset: '-04:00',
                      operatorName: 'C&W LIME',
                      mccMncs: [
                        {
                          mcc: '348',
                          mnc: '170'
                        }
                      ],
                      tadigs: ['VGBCW']
                    }
                  ],
                  locationZoneId: 47393
                },
                {
                  id: 'prod_RULq5mswE4nl30',
                  name: 'British Virgin Islands 10GB',
                  label: 'LOCAL',
                  description: 'British Virgin Islands 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 122,
                      continent: 'North America',
                      countryCode: 284,
                      countryName: 'British Virgin Islands',
                      countryIso2: 'vg',
                      utcOffset: '-04:00',
                      operatorName: 'C&W LIME',
                      mccMncs: [
                        {
                          mcc: '348',
                          mnc: '170'
                        }
                      ],
                      tadigs: ['VGBCW']
                    }
                  ],
                  locationZoneId: 47393
                },
                {
                  id: 'prod_RULqo3sGJmL4VG',
                  name: 'British Virgin Islands 20GB',
                  label: 'LOCAL',
                  description: 'British Virgin Islands 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 122,
                      continent: 'North America',
                      countryCode: 284,
                      countryName: 'British Virgin Islands',
                      countryIso2: 'vg',
                      utcOffset: '-04:00',
                      operatorName: 'C&W LIME',
                      mccMncs: [
                        {
                          mcc: '348',
                          mnc: '170'
                        }
                      ],
                      tadigs: ['VGBCW']
                    }
                  ],
                  locationZoneId: 47393
                },
                {
                  id: 'prod_RULqMSz2MR4ndl',
                  name: 'British Virgin Islands 3GB',
                  label: 'LOCAL',
                  description: 'British Virgin Islands 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 122,
                      continent: 'North America',
                      countryCode: 284,
                      countryName: 'British Virgin Islands',
                      countryIso2: 'vg',
                      utcOffset: '-04:00',
                      operatorName: 'C&W LIME',
                      mccMncs: [
                        {
                          mcc: '348',
                          mnc: '170'
                        }
                      ],
                      tadigs: ['VGBCW']
                    }
                  ],
                  locationZoneId: 47393
                },
                {
                  id: 'prod_RULqRqeMirnK6a',
                  name: 'British Virgin Islands 5GB',
                  label: 'LOCAL',
                  description: 'British Virgin Islands 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 122,
                      continent: 'North America',
                      countryCode: 284,
                      countryName: 'British Virgin Islands',
                      countryIso2: 'vg',
                      utcOffset: '-04:00',
                      operatorName: 'C&W LIME',
                      mccMncs: [
                        {
                          mcc: '348',
                          mnc: '170'
                        }
                      ],
                      tadigs: ['VGBCW']
                    }
                  ],
                  locationZoneId: 47393
                },
                {
                  id: 'prod_RULqQNJlzSg3Qo',
                  name: 'Bulgaria',
                  label: 'LOCAL',
                  description: 'Bulgaria ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 126,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Vivacom Bulgarian',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '06'
                        },
                        {
                          mcc: '284',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BGRVA']
                    },
                    {
                      networkId: 127,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Telenor Bulgaria',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['BGRCM']
                    }
                  ],
                  locationZoneId: 47396
                },
                {
                  id: 'prod_RULqNj0wTcy1Av',
                  name: 'Bulgaria 10GB',
                  label: 'LOCAL',
                  description: 'Bulgaria 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 126,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Vivacom Bulgarian',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '06'
                        },
                        {
                          mcc: '284',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BGRVA']
                    },
                    {
                      networkId: 127,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Telenor Bulgaria',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['BGRCM']
                    }
                  ],
                  locationZoneId: 47396
                },
                {
                  id: 'prod_RULq1Yl6XfwRKK',
                  name: 'Bulgaria 20GB',
                  label: 'LOCAL',
                  description: 'Bulgaria 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 126,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Vivacom Bulgarian',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '06'
                        },
                        {
                          mcc: '284',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BGRVA']
                    },
                    {
                      networkId: 127,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Telenor Bulgaria',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['BGRCM']
                    }
                  ],
                  locationZoneId: 47396
                },
                {
                  id: 'prod_RULqKLju6fr7MK',
                  name: 'Bulgaria 3GB',
                  label: 'LOCAL',
                  description: 'Bulgaria 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 126,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Vivacom Bulgarian',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '06'
                        },
                        {
                          mcc: '284',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BGRVA']
                    },
                    {
                      networkId: 127,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Telenor Bulgaria',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['BGRCM']
                    }
                  ],
                  locationZoneId: 47396
                },
                {
                  id: 'prod_RULqCcLOdwPydT',
                  name: 'Bulgaria 5GB',
                  label: 'LOCAL',
                  description: 'Bulgaria 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 126,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Vivacom Bulgarian',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '06'
                        },
                        {
                          mcc: '284',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['BGRVA']
                    },
                    {
                      networkId: 127,
                      continent: 'Europe',
                      countryCode: 359,
                      countryName: 'Bulgaria',
                      countryIso2: 'bg',
                      utcOffset: '+02:00',
                      operatorName: 'Telenor Bulgaria',
                      mccMncs: [
                        {
                          mcc: '284',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['BGRCM']
                    }
                  ],
                  locationZoneId: 47396
                },
                {
                  id: 'prod_RULqpgWtsLb5MP',
                  name: 'Cambodia',
                  label: 'LOCAL',
                  description: 'Cambodia ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 141,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'CamGSM/Cellcard Cambodia',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['KHMGM']
                    },
                    {
                      networkId: 143,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'Smart Axiata',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '05'
                        },
                        {
                          mcc: '456',
                          mnc: '02'
                        },
                        {
                          mcc: '456',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['KHML1', 'KHMSM']
                    }
                  ],
                  locationZoneId: 47399
                },
                {
                  id: 'prod_RULqHSfETIEEbg',
                  name: 'Cambodia 10GB',
                  label: 'LOCAL',
                  description: 'Cambodia 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 141,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'CamGSM/Cellcard Cambodia',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['KHMGM']
                    },
                    {
                      networkId: 143,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'Smart Axiata',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '05'
                        },
                        {
                          mcc: '456',
                          mnc: '02'
                        },
                        {
                          mcc: '456',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['KHML1', 'KHMSM']
                    }
                  ],
                  locationZoneId: 47399
                },
                {
                  id: 'prod_RULqknMxjmLSqL',
                  name: 'Cambodia 20GB',
                  label: 'LOCAL',
                  description: 'Cambodia 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 141,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'CamGSM/Cellcard Cambodia',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['KHMGM']
                    },
                    {
                      networkId: 143,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'Smart Axiata',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '05'
                        },
                        {
                          mcc: '456',
                          mnc: '02'
                        },
                        {
                          mcc: '456',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['KHML1', 'KHMSM']
                    }
                  ],
                  locationZoneId: 47399
                },
                {
                  id: 'prod_RULqQanmztjTQb',
                  name: 'Cambodia 3GB',
                  label: 'LOCAL',
                  description: 'Cambodia 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 141,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'CamGSM/Cellcard Cambodia',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['KHMGM']
                    },
                    {
                      networkId: 143,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'Smart Axiata',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '05'
                        },
                        {
                          mcc: '456',
                          mnc: '02'
                        },
                        {
                          mcc: '456',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['KHML1', 'KHMSM']
                    }
                  ],
                  locationZoneId: 47399
                },
                {
                  id: 'prod_RULqMLlznIGpji',
                  name: 'Cambodia 5GB',
                  label: 'LOCAL',
                  description: 'Cambodia 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 141,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'CamGSM/Cellcard Cambodia',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['KHMGM']
                    },
                    {
                      networkId: 143,
                      continent: 'Asia',
                      countryCode: 855,
                      countryName: 'Cambodia',
                      countryIso2: 'kh',
                      utcOffset: '+07:00',
                      operatorName: 'Smart Axiata',
                      mccMncs: [
                        {
                          mcc: '456',
                          mnc: '05'
                        },
                        {
                          mcc: '456',
                          mnc: '02'
                        },
                        {
                          mcc: '456',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['KHML1', 'KHMSM']
                    }
                  ],
                  locationZoneId: 47399
                },
                {
                  id: 'prod_RULoMUe0dUp2FH',
                  name: 'Canada',
                  label: 'LOCAL',
                  description:
                    'Canada 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfV1ZjU0MwcjFMZUptUElxU1RQV0FQSUNw00EBEAoJtr',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 150,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Bell Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '610'
                        },
                        {
                          mcc: '302',
                          mnc: '651'
                        }
                      ],
                      tadigs: ['CANBM']
                    },
                    {
                      networkId: 165,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'SaskTel',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '654'
                        },
                        {
                          mcc: '302',
                          mnc: '680'
                        },
                        {
                          mcc: '302',
                          mnc: '780'
                        }
                      ],
                      tadigs: ['CANST']
                    },
                    {
                      networkId: 167,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Telus Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '220'
                        },
                        {
                          mcc: '302',
                          mnc: '653'
                        }
                      ],
                      tadigs: ['CANTS']
                    },
                    {
                      networkId: 169,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'WIND Mobile Corp ',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '490'
                        }
                      ],
                      tadigs: ['CANGW', 'CANK5']
                    }
                  ],
                  locationZoneId: 47402
                },
                {
                  id: 'prod_RULo8YI8jzQZFX',
                  name: 'Canada 10GB',
                  label: 'LOCAL',
                  description:
                    'Canada 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 150,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Bell Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '610'
                        },
                        {
                          mcc: '302',
                          mnc: '651'
                        }
                      ],
                      tadigs: ['CANBM']
                    },
                    {
                      networkId: 165,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'SaskTel',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '654'
                        },
                        {
                          mcc: '302',
                          mnc: '680'
                        },
                        {
                          mcc: '302',
                          mnc: '780'
                        }
                      ],
                      tadigs: ['CANST']
                    },
                    {
                      networkId: 167,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Telus Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '220'
                        },
                        {
                          mcc: '302',
                          mnc: '653'
                        }
                      ],
                      tadigs: ['CANTS']
                    },
                    {
                      networkId: 169,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'WIND Mobile Corp ',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '490'
                        }
                      ],
                      tadigs: ['CANGW', 'CANK5']
                    }
                  ],
                  locationZoneId: 47402
                },
                {
                  id: 'prod_RULoiHPDE83goa',
                  name: 'Canada 20GB',
                  label: 'LOCAL',
                  description:
                    'Canada 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 150,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Bell Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '610'
                        },
                        {
                          mcc: '302',
                          mnc: '651'
                        }
                      ],
                      tadigs: ['CANBM']
                    },
                    {
                      networkId: 165,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'SaskTel',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '654'
                        },
                        {
                          mcc: '302',
                          mnc: '680'
                        },
                        {
                          mcc: '302',
                          mnc: '780'
                        }
                      ],
                      tadigs: ['CANST']
                    },
                    {
                      networkId: 167,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Telus Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '220'
                        },
                        {
                          mcc: '302',
                          mnc: '653'
                        }
                      ],
                      tadigs: ['CANTS']
                    },
                    {
                      networkId: 169,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'WIND Mobile Corp ',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '490'
                        }
                      ],
                      tadigs: ['CANGW', 'CANK5']
                    }
                  ],
                  locationZoneId: 47402
                },
                {
                  id: 'prod_RULoVvfoJFWNm7',
                  name: 'Canada 3GB',
                  label: 'LOCAL',
                  description:
                    'Canada 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 150,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Bell Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '610'
                        },
                        {
                          mcc: '302',
                          mnc: '651'
                        }
                      ],
                      tadigs: ['CANBM']
                    },
                    {
                      networkId: 165,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'SaskTel',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '654'
                        },
                        {
                          mcc: '302',
                          mnc: '680'
                        },
                        {
                          mcc: '302',
                          mnc: '780'
                        }
                      ],
                      tadigs: ['CANST']
                    },
                    {
                      networkId: 167,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Telus Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '220'
                        },
                        {
                          mcc: '302',
                          mnc: '653'
                        }
                      ],
                      tadigs: ['CANTS']
                    },
                    {
                      networkId: 169,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'WIND Mobile Corp ',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '490'
                        }
                      ],
                      tadigs: ['CANGW', 'CANK5']
                    }
                  ],
                  locationZoneId: 47402
                },
                {
                  id: 'prod_RULoPg8FYHY3ng',
                  name: 'Canada 5GB',
                  label: 'LOCAL',
                  description:
                    'Canada 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 150,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Bell Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '610'
                        },
                        {
                          mcc: '302',
                          mnc: '651'
                        }
                      ],
                      tadigs: ['CANBM']
                    },
                    {
                      networkId: 165,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'SaskTel',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '654'
                        },
                        {
                          mcc: '302',
                          mnc: '680'
                        },
                        {
                          mcc: '302',
                          mnc: '780'
                        }
                      ],
                      tadigs: ['CANST']
                    },
                    {
                      networkId: 167,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'Telus Canada',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '220'
                        },
                        {
                          mcc: '302',
                          mnc: '653'
                        }
                      ],
                      tadigs: ['CANTS']
                    },
                    {
                      networkId: 169,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'Canada',
                      countryIso2: 'ca',
                      utcOffset: '-05:00',
                      operatorName: 'WIND Mobile Corp ',
                      mccMncs: [
                        {
                          mcc: '302',
                          mnc: '490'
                        }
                      ],
                      tadigs: ['CANGW', 'CANK5']
                    }
                  ],
                  locationZoneId: 47402
                },
                {
                  id: 'prod_RULqgP7A0ZqtFo',
                  name: 'Cayman Islands',
                  label: 'LOCAL',
                  description: 'Cayman Islands ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 174,
                      continent: 'North America',
                      countryCode: 1345,
                      countryName: 'Cayman Islands',
                      countryIso2: 'ky',
                      utcOffset: '-05:00',
                      operatorName: 'LIME / Cable & Wirel.',
                      mccMncs: [
                        {
                          mcc: '346',
                          mnc: '140'
                        }
                      ],
                      tadigs: ['CYMCW']
                    }
                  ],
                  locationZoneId: 47408
                },
                {
                  id: 'prod_RULq7wDYn3SUBN',
                  name: 'Cayman Islands 10GB',
                  label: 'LOCAL',
                  description: 'Cayman Islands 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 174,
                      continent: 'North America',
                      countryCode: 1345,
                      countryName: 'Cayman Islands',
                      countryIso2: 'ky',
                      utcOffset: '-05:00',
                      operatorName: 'LIME / Cable & Wirel.',
                      mccMncs: [
                        {
                          mcc: '346',
                          mnc: '140'
                        }
                      ],
                      tadigs: ['CYMCW']
                    }
                  ],
                  locationZoneId: 47408
                },
                {
                  id: 'prod_RULqw4bE3GdmQk',
                  name: 'Cayman Islands 20GB',
                  label: 'LOCAL',
                  description: 'Cayman Islands 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 174,
                      continent: 'North America',
                      countryCode: 1345,
                      countryName: 'Cayman Islands',
                      countryIso2: 'ky',
                      utcOffset: '-05:00',
                      operatorName: 'LIME / Cable & Wirel.',
                      mccMncs: [
                        {
                          mcc: '346',
                          mnc: '140'
                        }
                      ],
                      tadigs: ['CYMCW']
                    }
                  ],
                  locationZoneId: 47408
                },
                {
                  id: 'prod_RULqdscQTbNo6T',
                  name: 'Cayman Islands 3GB',
                  label: 'LOCAL',
                  description: 'Cayman Islands 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 174,
                      continent: 'North America',
                      countryCode: 1345,
                      countryName: 'Cayman Islands',
                      countryIso2: 'ky',
                      utcOffset: '-05:00',
                      operatorName: 'LIME / Cable & Wirel.',
                      mccMncs: [
                        {
                          mcc: '346',
                          mnc: '140'
                        }
                      ],
                      tadigs: ['CYMCW']
                    }
                  ],
                  locationZoneId: 47408
                },
                {
                  id: 'prod_RULqE7LIsb900B',
                  name: 'Cayman Islands 5GB',
                  label: 'LOCAL',
                  description: 'Cayman Islands 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 174,
                      continent: 'North America',
                      countryCode: 1345,
                      countryName: 'Cayman Islands',
                      countryIso2: 'ky',
                      utcOffset: '-05:00',
                      operatorName: 'LIME / Cable & Wirel.',
                      mccMncs: [
                        {
                          mcc: '346',
                          mnc: '140'
                        }
                      ],
                      tadigs: ['CYMCW']
                    }
                  ],
                  locationZoneId: 47408
                },
                {
                  id: 'prod_RULqX5kgfUbkLx',
                  name: 'Chad',
                  label: 'LOCAL',
                  description:
                    'Chad 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 182,
                      continent: 'Africa',
                      countryCode: 235,
                      countryName: 'Chad',
                      countryIso2: 'td',
                      utcOffset: '+01:00',
                      operatorName: 'Zain/Airtel/Celtel Chad',
                      mccMncs: [
                        {
                          mcc: '622',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['TCDCT']
                    }
                  ],
                  locationZoneId: 47411
                },
                {
                  id: 'prod_RULq0z0qTc8U52',
                  name: 'Chad 10GB',
                  label: 'LOCAL',
                  description:
                    'Chad 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 182,
                      continent: 'Africa',
                      countryCode: 235,
                      countryName: 'Chad',
                      countryIso2: 'td',
                      utcOffset: '+01:00',
                      operatorName: 'Zain/Airtel/Celtel Chad',
                      mccMncs: [
                        {
                          mcc: '622',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['TCDCT']
                    }
                  ],
                  locationZoneId: 47411
                },
                {
                  id: 'prod_RULq3Zz2YWBal1',
                  name: 'Chad 3GB',
                  label: 'LOCAL',
                  description:
                    'Chad 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 182,
                      continent: 'Africa',
                      countryCode: 235,
                      countryName: 'Chad',
                      countryIso2: 'td',
                      utcOffset: '+01:00',
                      operatorName: 'Zain/Airtel/Celtel Chad',
                      mccMncs: [
                        {
                          mcc: '622',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['TCDCT']
                    }
                  ],
                  locationZoneId: 47411
                },
                {
                  id: 'prod_RULquhvM1r7JiZ',
                  name: 'Chad 5GB',
                  label: 'LOCAL',
                  description:
                    'Chad 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 182,
                      continent: 'Africa',
                      countryCode: 235,
                      countryName: 'Chad',
                      countryIso2: 'td',
                      utcOffset: '+01:00',
                      operatorName: 'Zain/Airtel/Celtel Chad',
                      mccMncs: [
                        {
                          mcc: '622',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['TCDCT']
                    }
                  ],
                  locationZoneId: 47411
                },
                {
                  id: 'prod_RULp0WeAHaeuaz',
                  name: 'Chile',
                  label: 'LOCAL',
                  description:
                    'Chile 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfQ2pZZlRCZ1VBUUxma1VTaTM2MkFzWmFa00OHUWSC7m',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 186,
                      continent: 'Oceania',
                      countryCode: 56,
                      countryName: 'Chile',
                      countryIso2: 'cl',
                      utcOffset: '-03:00',
                      operatorName: 'Claro Chile',
                      mccMncs: [
                        {
                          mcc: '730',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CHLSM']
                    }
                  ],
                  locationZoneId: 47414
                },
                {
                  id: 'prod_RULpmmO37VHpTm',
                  name: 'Chile 3GB',
                  label: 'LOCAL',
                  description:
                    'Chile 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 23.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 186,
                      continent: 'Oceania',
                      countryCode: 56,
                      countryName: 'Chile',
                      countryIso2: 'cl',
                      utcOffset: '-03:00',
                      operatorName: 'Claro Chile',
                      mccMncs: [
                        {
                          mcc: '730',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CHLSM']
                    }
                  ],
                  locationZoneId: 47414
                },
                {
                  id: 'prod_RULp3w51YzC3rW',
                  name: 'Chile 5GB',
                  label: 'LOCAL',
                  description:
                    'Chile 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 38.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 186,
                      continent: 'Oceania',
                      countryCode: 56,
                      countryName: 'Chile',
                      countryIso2: 'cl',
                      utcOffset: '-03:00',
                      operatorName: 'Claro Chile',
                      mccMncs: [
                        {
                          mcc: '730',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CHLSM']
                    }
                  ],
                  locationZoneId: 47414
                },
                {
                  id: 'prod_RULolOvSW6NWp6',
                  name: 'China',
                  label: 'LOCAL',
                  description:
                    'China 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 5.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 199,
                      continent: 'Asia',
                      countryCode: 86,
                      countryName: 'China',
                      countryIso2: 'cn',
                      utcOffset: '+06:00',
                      operatorName: 'China Unicom',
                      mccMncs: [
                        {
                          mcc: '460',
                          mnc: '06'
                        },
                        {
                          mcc: '460',
                          mnc: '01'
                        },
                        {
                          mcc: '460',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['CHNCU', 'CHNCN']
                    }
                  ],
                  locationZoneId: 47417
                },
                {
                  id: 'prod_RULoOjpUC1Spuy',
                  name: 'China 10GB',
                  label: 'LOCAL',
                  description:
                    'China 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 199,
                      continent: 'Asia',
                      countryCode: 86,
                      countryName: 'China',
                      countryIso2: 'cn',
                      utcOffset: '+06:00',
                      operatorName: 'China Unicom',
                      mccMncs: [
                        {
                          mcc: '460',
                          mnc: '06'
                        },
                        {
                          mcc: '460',
                          mnc: '01'
                        },
                        {
                          mcc: '460',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['CHNCU', 'CHNCN']
                    }
                  ],
                  locationZoneId: 47417
                },
                {
                  id: 'prod_RULoR6CmkwcNrL',
                  name: 'China 20GB',
                  label: 'LOCAL',
                  description:
                    'China 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 54.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 199,
                      continent: 'Asia',
                      countryCode: 86,
                      countryName: 'China',
                      countryIso2: 'cn',
                      utcOffset: '+06:00',
                      operatorName: 'China Unicom',
                      mccMncs: [
                        {
                          mcc: '460',
                          mnc: '06'
                        },
                        {
                          mcc: '460',
                          mnc: '01'
                        },
                        {
                          mcc: '460',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['CHNCU', 'CHNCN']
                    }
                  ],
                  locationZoneId: 47417
                },
                {
                  id: 'prod_RULopPBV6irUsN',
                  name: 'China 3GB',
                  label: 'LOCAL',
                  description:
                    'China 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 12.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 199,
                      continent: 'Asia',
                      countryCode: 86,
                      countryName: 'China',
                      countryIso2: 'cn',
                      utcOffset: '+06:00',
                      operatorName: 'China Unicom',
                      mccMncs: [
                        {
                          mcc: '460',
                          mnc: '06'
                        },
                        {
                          mcc: '460',
                          mnc: '01'
                        },
                        {
                          mcc: '460',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['CHNCU', 'CHNCN']
                    }
                  ],
                  locationZoneId: 47417
                },
                {
                  id: 'prod_RULoDzMuNwmzqv',
                  name: 'China 5GB',
                  label: 'LOCAL',
                  description:
                    'China 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 19.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 199,
                      continent: 'Asia',
                      countryCode: 86,
                      countryName: 'China',
                      countryIso2: 'cn',
                      utcOffset: '+06:00',
                      operatorName: 'China Unicom',
                      mccMncs: [
                        {
                          mcc: '460',
                          mnc: '06'
                        },
                        {
                          mcc: '460',
                          mnc: '01'
                        },
                        {
                          mcc: '460',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['CHNCU', 'CHNCN']
                    }
                  ],
                  locationZoneId: 47417
                },
                {
                  id: 'prod_RULpDVM8XgF6tN',
                  name: 'Colombia',
                  label: 'LOCAL',
                  description:
                    'Colombia 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfR1Q0M3Nxd3U5UkhZQTJGZ1JTSWxNaHhz00x1pCuqvh',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 202,
                      continent: 'Oceania',
                      countryCode: 57,
                      countryName: 'Colombia',
                      countryIso2: 'co',
                      utcOffset: '-05:00',
                      operatorName: 'TIGO/Colombia Movil',
                      mccMncs: [
                        {
                          mcc: '732',
                          mnc: '103'
                        },
                        {
                          mcc: '732',
                          mnc: '01'
                        },
                        {
                          mcc: '732',
                          mnc: '111'
                        }
                      ],
                      tadigs: ['COLCO', 'COLTI']
                    }
                  ],
                  locationZoneId: 47420
                },
                {
                  id: 'prod_RULpBp8u0ytkgq',
                  name: 'Colombia 10GB',
                  label: 'LOCAL',
                  description:
                    'Colombia 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 202,
                      continent: 'Oceania',
                      countryCode: 57,
                      countryName: 'Colombia',
                      countryIso2: 'co',
                      utcOffset: '-05:00',
                      operatorName: 'TIGO/Colombia Movil',
                      mccMncs: [
                        {
                          mcc: '732',
                          mnc: '103'
                        },
                        {
                          mcc: '732',
                          mnc: '01'
                        },
                        {
                          mcc: '732',
                          mnc: '111'
                        }
                      ],
                      tadigs: ['COLCO', 'COLTI']
                    }
                  ],
                  locationZoneId: 47420
                },
                {
                  id: 'prod_RULpO8rTB8j456',
                  name: 'Colombia 3GB',
                  label: 'LOCAL',
                  description:
                    'Colombia 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 202,
                      continent: 'Oceania',
                      countryCode: 57,
                      countryName: 'Colombia',
                      countryIso2: 'co',
                      utcOffset: '-05:00',
                      operatorName: 'TIGO/Colombia Movil',
                      mccMncs: [
                        {
                          mcc: '732',
                          mnc: '103'
                        },
                        {
                          mcc: '732',
                          mnc: '01'
                        },
                        {
                          mcc: '732',
                          mnc: '111'
                        }
                      ],
                      tadigs: ['COLCO', 'COLTI']
                    }
                  ],
                  locationZoneId: 47420
                },
                {
                  id: 'prod_RULpcfXq9dkB3A',
                  name: 'Colombia 5GB',
                  label: 'LOCAL',
                  description:
                    'Colombia 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 202,
                      continent: 'Oceania',
                      countryCode: 57,
                      countryName: 'Colombia',
                      countryIso2: 'co',
                      utcOffset: '-05:00',
                      operatorName: 'TIGO/Colombia Movil',
                      mccMncs: [
                        {
                          mcc: '732',
                          mnc: '103'
                        },
                        {
                          mcc: '732',
                          mnc: '01'
                        },
                        {
                          mcc: '732',
                          mnc: '111'
                        }
                      ],
                      tadigs: ['COLCO', 'COLTI']
                    }
                  ],
                  locationZoneId: 47420
                },
                {
                  id: 'prod_RULqPEdjBV7Lj7',
                  name: 'Congo (Democratic Republic)',
                  label: 'LOCAL',
                  description:
                    'Congo (Democratic Republic) 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 214,
                      continent: 'Africa',
                      countryCode: 243,
                      countryName: 'Congo Dem. Rep',
                      countryIso2: 'cd',
                      utcOffset: '+01:00',
                      operatorName: 'ZAIN',
                      mccMncs: [
                        {
                          mcc: '630',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['CODCT']
                    }
                  ],
                  locationZoneId: 47423
                },
                {
                  id: 'prod_RULqu9JjnkRmdZ',
                  name: 'Congo 10GB (Democratic Republic)',
                  label: 'LOCAL',
                  description:
                    'Congo 10GB (Democratic Republic), Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 214,
                      continent: 'Africa',
                      countryCode: 243,
                      countryName: 'Congo Dem. Rep',
                      countryIso2: 'cd',
                      utcOffset: '+01:00',
                      operatorName: 'ZAIN',
                      mccMncs: [
                        {
                          mcc: '630',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['CODCT']
                    }
                  ],
                  locationZoneId: 47423
                },
                {
                  id: 'prod_RULqv4NYsVpULc',
                  name: 'Congo 3GB (Democratic Republic)',
                  label: 'LOCAL',
                  description:
                    'Congo 3GB (Democratic Republic), Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 214,
                      continent: 'Africa',
                      countryCode: 243,
                      countryName: 'Congo Dem. Rep',
                      countryIso2: 'cd',
                      utcOffset: '+01:00',
                      operatorName: 'ZAIN',
                      mccMncs: [
                        {
                          mcc: '630',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['CODCT']
                    }
                  ],
                  locationZoneId: 47423
                },
                {
                  id: 'prod_RULq01yn0yIxXc',
                  name: 'Congo 5GB (Democratic Republic)',
                  label: 'LOCAL',
                  description:
                    'Congo 5GB (Democratic Republic), Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 214,
                      continent: 'Africa',
                      countryCode: 243,
                      countryName: 'Congo Dem. Rep',
                      countryIso2: 'cd',
                      utcOffset: '+01:00',
                      operatorName: 'ZAIN',
                      mccMncs: [
                        {
                          mcc: '630',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['CODCT']
                    }
                  ],
                  locationZoneId: 47423
                },
                {
                  id: 'prod_RULpDPVjrpa3Y3',
                  name: 'Costa Rica',
                  label: 'LOCAL',
                  description:
                    'Costa Rica 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 7.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 220,
                      continent: 'North America',
                      countryCode: 506,
                      countryName: 'Costa Rica',
                      countryIso2: 'cr',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Costa Rica',
                      mccMncs: [
                        {
                          mcc: '712',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CRICL', 'CRIK9']
                    }
                  ],
                  locationZoneId: 47429
                },
                {
                  id: 'prod_RULpZ1sHsyIgmr',
                  name: 'Costa Rica 20GB',
                  label: 'LOCAL',
                  description:
                    'Costa Rica 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 54.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 220,
                      continent: 'North America',
                      countryCode: 506,
                      countryName: 'Costa Rica',
                      countryIso2: 'cr',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Costa Rica',
                      mccMncs: [
                        {
                          mcc: '712',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CRICL', 'CRIK9']
                    }
                  ],
                  locationZoneId: 47429
                },
                {
                  id: 'prod_RULpeAK05WsBuc',
                  name: 'Costa Rica 3GB',
                  label: 'LOCAL',
                  description:
                    'Costa Rica 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 17.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 220,
                      continent: 'North America',
                      countryCode: 506,
                      countryName: 'Costa Rica',
                      countryIso2: 'cr',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Costa Rica',
                      mccMncs: [
                        {
                          mcc: '712',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CRICL', 'CRIK9']
                    }
                  ],
                  locationZoneId: 47429
                },
                {
                  id: 'prod_RULp4NSCypXQed',
                  name: 'Costa Rica 5GB',
                  label: 'LOCAL',
                  description:
                    'Costa Rica 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 28.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 220,
                      continent: 'North America',
                      countryCode: 506,
                      countryName: 'Costa Rica',
                      countryIso2: 'cr',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Costa Rica',
                      mccMncs: [
                        {
                          mcc: '712',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CRICL', 'CRIK9']
                    }
                  ],
                  locationZoneId: 47429
                },
                {
                  id: 'prod_RULpTMBUCC0mtb',
                  name: 'Croatia',
                  label: 'LOCAL',
                  description: 'Croatia',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 224,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Hrvatski Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HRVCN']
                    },
                    {
                      networkId: 225,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['HRVT2']
                    }
                  ],
                  locationZoneId: 47432
                },
                {
                  id: 'prod_RULpMJZ1GXBkcw',
                  name: 'Croatia 10GB',
                  label: 'LOCAL',
                  description: 'Croatia 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 224,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Hrvatski Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HRVCN']
                    },
                    {
                      networkId: 225,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['HRVT2']
                    }
                  ],
                  locationZoneId: 47432
                },
                {
                  id: 'prod_RULp9UaAIYXgLg',
                  name: 'Croatia 20GB',
                  label: 'LOCAL',
                  description: 'Croatia 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 224,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Hrvatski Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HRVCN']
                    },
                    {
                      networkId: 225,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['HRVT2']
                    }
                  ],
                  locationZoneId: 47432
                },
                {
                  id: 'prod_RULpbusQkLmYcs',
                  name: 'Croatia 3GB',
                  label: 'LOCAL',
                  description: 'Croatia 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 224,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Hrvatski Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HRVCN']
                    },
                    {
                      networkId: 225,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['HRVT2']
                    }
                  ],
                  locationZoneId: 47432
                },
                {
                  id: 'prod_RULpstvFvlSkUl',
                  name: 'Croatia 5GB',
                  label: 'LOCAL',
                  description: 'Croatia 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 224,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Hrvatski Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HRVCN']
                    },
                    {
                      networkId: 225,
                      continent: 'Europe',
                      countryCode: 385,
                      countryName: 'Croatia',
                      countryIso2: 'hr',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Croatia',
                      mccMncs: [
                        {
                          mcc: '219',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['HRVT2']
                    }
                  ],
                  locationZoneId: 47432
                },
                {
                  id: 'prod_RULqbzsEopU8hL',
                  name: 'Cyprus',
                  label: 'LOCAL',
                  description:
                    'Cyprus 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 230,
                      continent: 'Europe',
                      countryCode: 357,
                      countryName: 'Cyprus',
                      countryIso2: 'cy',
                      utcOffset: '+02:00',
                      operatorName: 'Epic Cyprus',
                      mccMncs: [
                        {
                          mcc: '280',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['CYPSC', 'CYPK9']
                    }
                  ],
                  locationZoneId: 47438
                },
                {
                  id: 'prod_RULqf2Twu34roc',
                  name: 'Cyprus 10GB',
                  label: 'LOCAL',
                  description:
                    'Cyprus 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 230,
                      continent: 'Europe',
                      countryCode: 357,
                      countryName: 'Cyprus',
                      countryIso2: 'cy',
                      utcOffset: '+02:00',
                      operatorName: 'Epic Cyprus',
                      mccMncs: [
                        {
                          mcc: '280',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['CYPSC', 'CYPK9']
                    }
                  ],
                  locationZoneId: 47438
                },
                {
                  id: 'prod_RULqJtmu4wLu6a',
                  name: 'Cyprus 20GB',
                  label: 'LOCAL',
                  description:
                    'Cyprus 20GB , Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 230,
                      continent: 'Europe',
                      countryCode: 357,
                      countryName: 'Cyprus',
                      countryIso2: 'cy',
                      utcOffset: '+02:00',
                      operatorName: 'Epic Cyprus',
                      mccMncs: [
                        {
                          mcc: '280',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['CYPSC', 'CYPK9']
                    }
                  ],
                  locationZoneId: 47438
                },
                {
                  id: 'prod_RULqWuIKf9XKuc',
                  name: 'Cyprus 3GB',
                  label: 'LOCAL',
                  description:
                    'Cyprus 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 230,
                      continent: 'Europe',
                      countryCode: 357,
                      countryName: 'Cyprus',
                      countryIso2: 'cy',
                      utcOffset: '+02:00',
                      operatorName: 'Epic Cyprus',
                      mccMncs: [
                        {
                          mcc: '280',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['CYPSC', 'CYPK9']
                    }
                  ],
                  locationZoneId: 47438
                },
                {
                  id: 'prod_RULq6kAW8GzEHb',
                  name: 'Cyprus 5GB',
                  label: 'LOCAL',
                  description:
                    'Cyprus 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 230,
                      continent: 'Europe',
                      countryCode: 357,
                      countryName: 'Cyprus',
                      countryIso2: 'cy',
                      utcOffset: '+02:00',
                      operatorName: 'Epic Cyprus',
                      mccMncs: [
                        {
                          mcc: '280',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['CYPSC', 'CYPK9']
                    }
                  ],
                  locationZoneId: 47438
                },
                {
                  id: 'prod_RULp2tYR5nsXht',
                  name: 'Denmark',
                  label: 'LOCAL',
                  description: 'Denmark',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 247,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'TDC/nuuday Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '01'
                        },
                        {
                          mcc: '238',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['DNKTD']
                    },
                    {
                      networkId: 248,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '02'
                        },
                        {
                          mcc: '238',
                          mnc: '77'
                        }
                      ],
                      tadigs: ['DNKDM', 'DNKT2']
                    }
                  ],
                  locationZoneId: 47444
                },
                {
                  id: 'prod_RULpIbZloOpZrx',
                  name: 'Denmark 10GB',
                  label: 'LOCAL',
                  description: 'Denmark 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 247,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'TDC/nuuday Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '01'
                        },
                        {
                          mcc: '238',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['DNKTD']
                    },
                    {
                      networkId: 248,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '02'
                        },
                        {
                          mcc: '238',
                          mnc: '77'
                        }
                      ],
                      tadigs: ['DNKDM', 'DNKT2']
                    }
                  ],
                  locationZoneId: 47444
                },
                {
                  id: 'prod_RULpZJybTgGrFL',
                  name: 'Denmark 20GB',
                  label: 'LOCAL',
                  description: 'Denmark 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 247,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'TDC/nuuday Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '01'
                        },
                        {
                          mcc: '238',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['DNKTD']
                    },
                    {
                      networkId: 248,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '02'
                        },
                        {
                          mcc: '238',
                          mnc: '77'
                        }
                      ],
                      tadigs: ['DNKDM', 'DNKT2']
                    }
                  ],
                  locationZoneId: 47444
                },
                {
                  id: 'prod_RULpzhr5nJdYFI',
                  name: 'Denmark 3GB',
                  label: 'LOCAL',
                  description: 'Denmark 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 247,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'TDC/nuuday Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '01'
                        },
                        {
                          mcc: '238',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['DNKTD']
                    },
                    {
                      networkId: 248,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '02'
                        },
                        {
                          mcc: '238',
                          mnc: '77'
                        }
                      ],
                      tadigs: ['DNKDM', 'DNKT2']
                    }
                  ],
                  locationZoneId: 47444
                },
                {
                  id: 'prod_RULpg7InFY8Fw9',
                  name: 'Denmark 5GB',
                  label: 'LOCAL',
                  description: 'Denmark 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 247,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'TDC/nuuday Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '01'
                        },
                        {
                          mcc: '238',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['DNKTD']
                    },
                    {
                      networkId: 248,
                      continent: 'Europe',
                      countryCode: 45,
                      countryName: 'Denmark',
                      countryIso2: 'dk',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Denmark',
                      mccMncs: [
                        {
                          mcc: '238',
                          mnc: '02'
                        },
                        {
                          mcc: '238',
                          mnc: '77'
                        }
                      ],
                      tadigs: ['DNKDM', 'DNKT2']
                    }
                  ],
                  locationZoneId: 47444
                },
                {
                  id: 'prod_RULq8kxnusPhkA',
                  name: 'Dominica',
                  label: 'LOCAL',
                  description:
                    'Dominica 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 251,
                      continent: 'North America',
                      countryCode: 1767,
                      countryName: 'Dominica',
                      countryIso2: 'dm',
                      utcOffset: '-04:00',
                      operatorName: 'C & W',
                      mccMncs: [
                        {
                          mcc: '366',
                          mnc: '110'
                        }
                      ],
                      tadigs: ['DMACW']
                    }
                  ],
                  locationZoneId: 47447
                },
                {
                  id: 'prod_RULq5sJ4qFjamq',
                  name: 'Dominica 10GB',
                  label: 'LOCAL',
                  description:
                    'Dominica 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 251,
                      continent: 'North America',
                      countryCode: 1767,
                      countryName: 'Dominica',
                      countryIso2: 'dm',
                      utcOffset: '-04:00',
                      operatorName: 'C & W',
                      mccMncs: [
                        {
                          mcc: '366',
                          mnc: '110'
                        }
                      ],
                      tadigs: ['DMACW']
                    }
                  ],
                  locationZoneId: 47447
                },
                {
                  id: 'prod_RULqnEB2xOGHOi',
                  name: 'Dominica 3GB',
                  label: 'LOCAL',
                  description:
                    'Dominica 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 251,
                      continent: 'North America',
                      countryCode: 1767,
                      countryName: 'Dominica',
                      countryIso2: 'dm',
                      utcOffset: '-04:00',
                      operatorName: 'C & W',
                      mccMncs: [
                        {
                          mcc: '366',
                          mnc: '110'
                        }
                      ],
                      tadigs: ['DMACW']
                    }
                  ],
                  locationZoneId: 47447
                },
                {
                  id: 'prod_RULqVetelwAzqL',
                  name: 'Dominica 5GB',
                  label: 'LOCAL',
                  description:
                    'Dominica 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 251,
                      continent: 'North America',
                      countryCode: 1767,
                      countryName: 'Dominica',
                      countryIso2: 'dm',
                      utcOffset: '-04:00',
                      operatorName: 'C & W',
                      mccMncs: [
                        {
                          mcc: '366',
                          mnc: '110'
                        }
                      ],
                      tadigs: ['DMACW']
                    }
                  ],
                  locationZoneId: 47447
                },
                {
                  id: 'prod_RULqhiagQyFt2z',
                  name: 'Dominican Republic',
                  label: 'LOCAL',
                  description:
                    'Dominican Republic 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 254,
                      continent: 'North America',
                      countryCode: 1809,
                      countryName: 'Dominican Republic',
                      countryIso2: 'do',
                      utcOffset: '-04:00',
                      operatorName: 'Claro Dominican Republic',
                      mccMncs: [
                        {
                          mcc: '370',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DOMCL']
                    }
                  ],
                  locationZoneId: 47450
                },
                {
                  id: 'prod_RULq1dvdX9oCd2',
                  name: 'Dominican Republic 10GB',
                  label: 'LOCAL',
                  description:
                    'Dominican Republic 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 254,
                      continent: 'North America',
                      countryCode: 1809,
                      countryName: 'Dominican Republic',
                      countryIso2: 'do',
                      utcOffset: '-04:00',
                      operatorName: 'Claro Dominican Republic',
                      mccMncs: [
                        {
                          mcc: '370',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DOMCL']
                    }
                  ],
                  locationZoneId: 47450
                },
                {
                  id: 'prod_RULq1220YWqcuM',
                  name: 'Dominican Republic 3GB',
                  label: 'LOCAL',
                  description:
                    'Dominican Republic 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 254,
                      continent: 'North America',
                      countryCode: 1809,
                      countryName: 'Dominican Republic',
                      countryIso2: 'do',
                      utcOffset: '-04:00',
                      operatorName: 'Claro Dominican Republic',
                      mccMncs: [
                        {
                          mcc: '370',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DOMCL']
                    }
                  ],
                  locationZoneId: 47450
                },
                {
                  id: 'prod_RULqqPWTzpowlQ',
                  name: 'Dominican Republic 5GB',
                  label: 'LOCAL',
                  description:
                    'Dominican Republic 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 254,
                      continent: 'North America',
                      countryCode: 1809,
                      countryName: 'Dominican Republic',
                      countryIso2: 'do',
                      utcOffset: '-04:00',
                      operatorName: 'Claro Dominican Republic',
                      mccMncs: [
                        {
                          mcc: '370',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DOMCL']
                    }
                  ],
                  locationZoneId: 47450
                },
                {
                  id: 'prod_RULqRfyug4GVxw',
                  name: 'Ecuador',
                  label: 'LOCAL',
                  description:
                    'Ecuador 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 5.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 260,
                      continent: 'Oceania',
                      countryCode: 593,
                      countryName: 'Ecuador',
                      countryIso2: 'ec',
                      utcOffset: '-05:00',
                      operatorName: 'Claro Ecuador',
                      mccMncs: [
                        {
                          mcc: '740',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ECUPG']
                    }
                  ],
                  locationZoneId: 47453
                },
                {
                  id: 'prod_RULqC79epV0krD',
                  name: 'Ecuador 10GB',
                  label: 'LOCAL',
                  description:
                    'Ecuador 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 260,
                      continent: 'Oceania',
                      countryCode: 593,
                      countryName: 'Ecuador',
                      countryIso2: 'ec',
                      utcOffset: '-05:00',
                      operatorName: 'Claro Ecuador',
                      mccMncs: [
                        {
                          mcc: '740',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ECUPG']
                    }
                  ],
                  locationZoneId: 47453
                },
                {
                  id: 'prod_RULqijhg7pP4EM',
                  name: 'Ecuador 20GB',
                  label: 'LOCAL',
                  description:
                    'Ecuador 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 54.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 260,
                      continent: 'Oceania',
                      countryCode: 593,
                      countryName: 'Ecuador',
                      countryIso2: 'ec',
                      utcOffset: '-05:00',
                      operatorName: 'Claro Ecuador',
                      mccMncs: [
                        {
                          mcc: '740',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ECUPG']
                    }
                  ],
                  locationZoneId: 47453
                },
                {
                  id: 'prod_RULq2mPFLmDd3z',
                  name: 'Ecuador 3GB',
                  label: 'LOCAL',
                  description:
                    'Ecuador 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 12.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 260,
                      continent: 'Oceania',
                      countryCode: 593,
                      countryName: 'Ecuador',
                      countryIso2: 'ec',
                      utcOffset: '-05:00',
                      operatorName: 'Claro Ecuador',
                      mccMncs: [
                        {
                          mcc: '740',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ECUPG']
                    }
                  ],
                  locationZoneId: 47453
                },
                {
                  id: 'prod_RULq3BCeFO5NrJ',
                  name: 'Ecuador 5GB',
                  label: 'LOCAL',
                  description:
                    'Ecuador 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 19.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 260,
                      continent: 'Oceania',
                      countryCode: 593,
                      countryName: 'Ecuador',
                      countryIso2: 'ec',
                      utcOffset: '-05:00',
                      operatorName: 'Claro Ecuador',
                      mccMncs: [
                        {
                          mcc: '740',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ECUPG']
                    }
                  ],
                  locationZoneId: 47453
                },
                {
                  id: 'prod_RULpnVg1CTx2Es',
                  name: 'Egypt',
                  label: 'LOCAL',
                  description:
                    'Egypt 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 5.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfWHpBNklZRzAxaEQ2bElGN0gwN3Nva0hr00wpm2H1A3',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 261,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Orange Egypt (EMS)',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['EGYAR', 'EGYK9']
                    },
                    {
                      networkId: 262,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Etisalat Egypt',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['EGYEM']
                    }
                  ],
                  locationZoneId: 47456
                },
                {
                  id: 'prod_RULpjP0xi051hi',
                  name: 'Egypt 10GB',
                  label: 'LOCAL',
                  description:
                    'Egypt 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 261,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Orange Egypt (EMS)',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['EGYAR', 'EGYK9']
                    },
                    {
                      networkId: 262,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Etisalat Egypt',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['EGYEM']
                    }
                  ],
                  locationZoneId: 47456
                },
                {
                  id: 'prod_RULppml5klnztE',
                  name: 'Egypt 20GB',
                  label: 'LOCAL',
                  description:
                    'Egypt 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 54.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 261,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Orange Egypt (EMS)',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['EGYAR', 'EGYK9']
                    },
                    {
                      networkId: 262,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Etisalat Egypt',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['EGYEM']
                    }
                  ],
                  locationZoneId: 47456
                },
                {
                  id: 'prod_RULpBYGozZPuP1',
                  name: 'Egypt 3GB',
                  label: 'LOCAL',
                  description:
                    'Egypt 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 12.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 261,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Orange Egypt (EMS)',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['EGYAR', 'EGYK9']
                    },
                    {
                      networkId: 262,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Etisalat Egypt',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['EGYEM']
                    }
                  ],
                  locationZoneId: 47456
                },
                {
                  id: 'prod_RULpFPlzfjG2sl',
                  name: 'Egypt 5GB',
                  label: 'LOCAL',
                  description:
                    'Egypt 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 19.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 261,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Orange Egypt (EMS)',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['EGYAR', 'EGYK9']
                    },
                    {
                      networkId: 262,
                      continent: 'Africa',
                      countryCode: 20,
                      countryName: 'Egypt',
                      countryIso2: 'eg',
                      utcOffset: '+02:00',
                      operatorName: 'Etisalat Egypt',
                      mccMncs: [
                        {
                          mcc: '602',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['EGYEM']
                    }
                  ],
                  locationZoneId: 47456
                },
                {
                  id: 'prod_RULq6q2fHepIwe',
                  name: 'El Salvador',
                  label: 'LOCAL',
                  description: 'El Salvador ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 264,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Personal El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SLVTP']
                    },
                    {
                      networkId: 268,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Tigo El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['SLVTM', 'SLVK8']
                    }
                  ],
                  locationZoneId: 47459
                },
                {
                  id: 'prod_RULqxnlOJlANXb',
                  name: 'El Salvador 10GB',
                  label: 'LOCAL',
                  description: 'El Salvador 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 264,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Personal El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SLVTP']
                    },
                    {
                      networkId: 268,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Tigo El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['SLVTM', 'SLVK8']
                    }
                  ],
                  locationZoneId: 47459
                },
                {
                  id: 'prod_RULqaT63WzgL7r',
                  name: 'El Salvador 20GB',
                  label: 'LOCAL',
                  description: 'El Salvador 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 264,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Personal El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SLVTP']
                    },
                    {
                      networkId: 268,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Tigo El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['SLVTM', 'SLVK8']
                    }
                  ],
                  locationZoneId: 47459
                },
                {
                  id: 'prod_RULqR3ZwVE7uyF',
                  name: 'El Salvador 3GB',
                  label: 'LOCAL',
                  description: 'El Salvador 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 264,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Personal El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SLVTP']
                    },
                    {
                      networkId: 268,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Tigo El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['SLVTM', 'SLVK8']
                    }
                  ],
                  locationZoneId: 47459
                },
                {
                  id: 'prod_RULquVoCApEEeE',
                  name: 'El Salvador 5GB',
                  label: 'LOCAL',
                  description: 'El Salvador 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 264,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Personal El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SLVTP']
                    },
                    {
                      networkId: 268,
                      continent: 'North America',
                      countryCode: 503,
                      countryName: 'El Salvador',
                      countryIso2: 'sv',
                      utcOffset: '-06:00',
                      operatorName: 'Tigo El Salvador',
                      mccMncs: [
                        {
                          mcc: '706',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['SLVTM', 'SLVK8']
                    }
                  ],
                  locationZoneId: 47459
                },
                {
                  id: 'prod_RULqCfCIpbBTLR',
                  name: 'Estonia',
                  label: 'LOCAL',
                  description:
                    'Estonia, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 273,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Elisa Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ESTRE']
                    },
                    {
                      networkId: 274,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Tele2 Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ESTRB']
                    }
                  ],
                  locationZoneId: 47462
                },
                {
                  id: 'prod_RULqHGGRjEaiu6',
                  name: 'Estonia 10GB',
                  label: 'LOCAL',
                  description:
                    'Estonia 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 273,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Elisa Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ESTRE']
                    },
                    {
                      networkId: 274,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Tele2 Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ESTRB']
                    }
                  ],
                  locationZoneId: 47462
                },
                {
                  id: 'prod_RULqBzsXc5auoI',
                  name: 'Estonia 20GB',
                  label: 'LOCAL',
                  description:
                    'Estonia 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 273,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Elisa Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ESTRE']
                    },
                    {
                      networkId: 274,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Tele2 Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ESTRB']
                    }
                  ],
                  locationZoneId: 47462
                },
                {
                  id: 'prod_RULqY5jJSbwxEc',
                  name: 'Estonia 3GB',
                  label: 'LOCAL',
                  description:
                    'Estonia 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 273,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Elisa Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ESTRE']
                    },
                    {
                      networkId: 274,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Tele2 Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ESTRB']
                    }
                  ],
                  locationZoneId: 47462
                },
                {
                  id: 'prod_RULqh0a9FrKLw6',
                  name: 'Estonia 5GB',
                  label: 'LOCAL',
                  description:
                    'Estonia 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 273,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Elisa Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ESTRE']
                    },
                    {
                      networkId: 274,
                      continent: 'Europe',
                      countryCode: 372,
                      countryName: 'Estonia',
                      countryIso2: 'ee',
                      utcOffset: '+02:00',
                      operatorName: 'Tele2 Estonia',
                      mccMncs: [
                        {
                          mcc: '248',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ESTRB']
                    }
                  ],
                  locationZoneId: 47462
                },
                {
                  id: 'prod_RULqIPqKmhXGtl',
                  name: 'Faroe Islands',
                  label: 'LOCAL',
                  description:
                    'Faroe Islands 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 280,
                      continent: 'Europe',
                      countryCode: 298,
                      countryName: 'Faroe Islands',
                      countryIso2: 'fo',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Faroe Islands',
                      mccMncs: [
                        {
                          mcc: '288',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['FROKA']
                    }
                  ],
                  locationZoneId: 47471
                },
                {
                  id: 'prod_RULqJ1M37NS2GT',
                  name: 'Faroe Islands 10GB',
                  label: 'LOCAL',
                  description:
                    'Faroe Islands 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 280,
                      continent: 'Europe',
                      countryCode: 298,
                      countryName: 'Faroe Islands',
                      countryIso2: 'fo',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Faroe Islands',
                      mccMncs: [
                        {
                          mcc: '288',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['FROKA']
                    }
                  ],
                  locationZoneId: 47471
                },
                {
                  id: 'prod_RULqlx9R4FqDMm',
                  name: 'Faroe Islands 20GB',
                  label: 'LOCAL',
                  description:
                    'Faroe Islands 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 280,
                      continent: 'Europe',
                      countryCode: 298,
                      countryName: 'Faroe Islands',
                      countryIso2: 'fo',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Faroe Islands',
                      mccMncs: [
                        {
                          mcc: '288',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['FROKA']
                    }
                  ],
                  locationZoneId: 47471
                },
                {
                  id: 'prod_RULqULeeWbcxrH',
                  name: 'Faroe Islands 3GB',
                  label: 'LOCAL',
                  description:
                    'Faroe Islands 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 280,
                      continent: 'Europe',
                      countryCode: 298,
                      countryName: 'Faroe Islands',
                      countryIso2: 'fo',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Faroe Islands',
                      mccMncs: [
                        {
                          mcc: '288',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['FROKA']
                    }
                  ],
                  locationZoneId: 47471
                },
                {
                  id: 'prod_RULqv3BUv7jKMF',
                  name: 'Faroe Islands 5GB',
                  label: 'LOCAL',
                  description:
                    'Faroe Islands 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 280,
                      continent: 'Europe',
                      countryCode: 298,
                      countryName: 'Faroe Islands',
                      countryIso2: 'fo',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Faroe Islands',
                      mccMncs: [
                        {
                          mcc: '288',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['FROKA']
                    }
                  ],
                  locationZoneId: 47471
                },
                {
                  id: 'prod_RULoBgoT1Aopo0',
                  name: 'France',
                  label: 'LOCAL',
                  description:
                    'France 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfTVhOUnZSdUpsUFNFUHA3SHJrVWZjaTFK00wflGT0pC',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 295,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Bouygues France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '21'
                        },
                        {
                          mcc: '208',
                          mnc: '20'
                        },
                        {
                          mcc: '208',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['FRAF3']
                    },
                    {
                      networkId: 298,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Orange France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '29'
                        },
                        {
                          mcc: '208',
                          mnc: '02'
                        },
                        {
                          mcc: '208',
                          mnc: '01'
                        },
                        {
                          mcc: '208',
                          mnc: '91'
                        }
                      ],
                      tadigs: ['FRAF1']
                    },
                    {
                      networkId: 305,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'SFR France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '11'
                        },
                        {
                          mcc: '208',
                          mnc: '13'
                        },
                        {
                          mcc: '208',
                          mnc: '10'
                        },
                        {
                          mcc: '208',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['FRAF2', 'FRA09']
                    }
                  ],
                  locationZoneId: 47477
                },
                {
                  id: 'prod_RULozwpo9X10Oo',
                  name: 'France 10GB',
                  label: 'LOCAL',
                  description:
                    'France 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 295,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Bouygues France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '21'
                        },
                        {
                          mcc: '208',
                          mnc: '20'
                        },
                        {
                          mcc: '208',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['FRAF3']
                    },
                    {
                      networkId: 298,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Orange France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '29'
                        },
                        {
                          mcc: '208',
                          mnc: '02'
                        },
                        {
                          mcc: '208',
                          mnc: '01'
                        },
                        {
                          mcc: '208',
                          mnc: '91'
                        }
                      ],
                      tadigs: ['FRAF1']
                    },
                    {
                      networkId: 305,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'SFR France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '11'
                        },
                        {
                          mcc: '208',
                          mnc: '13'
                        },
                        {
                          mcc: '208',
                          mnc: '10'
                        },
                        {
                          mcc: '208',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['FRAF2', 'FRA09']
                    }
                  ],
                  locationZoneId: 47477
                },
                {
                  id: 'prod_RULoIWXUEzOXcl',
                  name: 'France 20GB',
                  label: 'LOCAL',
                  description:
                    'France 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 295,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Bouygues France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '21'
                        },
                        {
                          mcc: '208',
                          mnc: '20'
                        },
                        {
                          mcc: '208',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['FRAF3']
                    },
                    {
                      networkId: 298,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Orange France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '29'
                        },
                        {
                          mcc: '208',
                          mnc: '02'
                        },
                        {
                          mcc: '208',
                          mnc: '01'
                        },
                        {
                          mcc: '208',
                          mnc: '91'
                        }
                      ],
                      tadigs: ['FRAF1']
                    },
                    {
                      networkId: 305,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'SFR France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '11'
                        },
                        {
                          mcc: '208',
                          mnc: '13'
                        },
                        {
                          mcc: '208',
                          mnc: '10'
                        },
                        {
                          mcc: '208',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['FRAF2', 'FRA09']
                    }
                  ],
                  locationZoneId: 47477
                },
                {
                  id: 'prod_RULobcgqjaGIcf',
                  name: 'France 3GB',
                  label: 'LOCAL',
                  description:
                    'France 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 295,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Bouygues France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '21'
                        },
                        {
                          mcc: '208',
                          mnc: '20'
                        },
                        {
                          mcc: '208',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['FRAF3']
                    },
                    {
                      networkId: 298,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Orange France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '29'
                        },
                        {
                          mcc: '208',
                          mnc: '02'
                        },
                        {
                          mcc: '208',
                          mnc: '01'
                        },
                        {
                          mcc: '208',
                          mnc: '91'
                        }
                      ],
                      tadigs: ['FRAF1']
                    },
                    {
                      networkId: 305,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'SFR France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '11'
                        },
                        {
                          mcc: '208',
                          mnc: '13'
                        },
                        {
                          mcc: '208',
                          mnc: '10'
                        },
                        {
                          mcc: '208',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['FRAF2', 'FRA09']
                    }
                  ],
                  locationZoneId: 47477
                },
                {
                  id: 'prod_RULoXtccmHzRSe',
                  name: 'France 5GB',
                  label: 'LOCAL',
                  description:
                    'France 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 295,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Bouygues France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '21'
                        },
                        {
                          mcc: '208',
                          mnc: '20'
                        },
                        {
                          mcc: '208',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['FRAF3']
                    },
                    {
                      networkId: 298,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'Orange France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '29'
                        },
                        {
                          mcc: '208',
                          mnc: '02'
                        },
                        {
                          mcc: '208',
                          mnc: '01'
                        },
                        {
                          mcc: '208',
                          mnc: '91'
                        }
                      ],
                      tadigs: ['FRAF1']
                    },
                    {
                      networkId: 305,
                      continent: 'Europe',
                      countryCode: 33,
                      countryName: 'France',
                      countryIso2: 'fr',
                      utcOffset: '+01:00',
                      operatorName: 'SFR France',
                      mccMncs: [
                        {
                          mcc: '208',
                          mnc: '11'
                        },
                        {
                          mcc: '208',
                          mnc: '13'
                        },
                        {
                          mcc: '208',
                          mnc: '10'
                        },
                        {
                          mcc: '208',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['FRAF2', 'FRA09']
                    }
                  ],
                  locationZoneId: 47477
                },
                {
                  id: 'prod_RULqyCbVfOg1XE',
                  name: 'Gabon',
                  label: 'LOCAL',
                  description:
                    'Gabon 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 318,
                      continent: 'Africa',
                      countryCode: 241,
                      countryName: 'Gabon',
                      countryIso2: 'ga',
                      utcOffset: '+01:00',
                      operatorName: 'ZAIN/Celtel Gabon',
                      mccMncs: [
                        {
                          mcc: '628',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['GABCT']
                    }
                  ],
                  locationZoneId: 47483
                },
                {
                  id: 'prod_RULqX4ltCa6NDB',
                  name: 'Gabon 10GB',
                  label: 'LOCAL',
                  description:
                    'Gabon 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 318,
                      continent: 'Africa',
                      countryCode: 241,
                      countryName: 'Gabon',
                      countryIso2: 'ga',
                      utcOffset: '+01:00',
                      operatorName: 'ZAIN/Celtel Gabon',
                      mccMncs: [
                        {
                          mcc: '628',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['GABCT']
                    }
                  ],
                  locationZoneId: 47483
                },
                {
                  id: 'prod_RULq6L8dfKAZCa',
                  name: 'Gabon 3GB',
                  label: 'LOCAL',
                  description:
                    'Gabon 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 318,
                      continent: 'Africa',
                      countryCode: 241,
                      countryName: 'Gabon',
                      countryIso2: 'ga',
                      utcOffset: '+01:00',
                      operatorName: 'ZAIN/Celtel Gabon',
                      mccMncs: [
                        {
                          mcc: '628',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['GABCT']
                    }
                  ],
                  locationZoneId: 47483
                },
                {
                  id: 'prod_RULqFaL4Uh00ca',
                  name: 'Gabon 5GB',
                  label: 'LOCAL',
                  description:
                    'Gabon 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 318,
                      continent: 'Africa',
                      countryCode: 241,
                      countryName: 'Gabon',
                      countryIso2: 'ga',
                      utcOffset: '+01:00',
                      operatorName: 'ZAIN/Celtel Gabon',
                      mccMncs: [
                        {
                          mcc: '628',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['GABCT']
                    }
                  ],
                  locationZoneId: 47483
                },
                {
                  id: 'prod_RULqFZtdz6ihn5',
                  name: 'Georgia',
                  label: 'LOCAL',
                  description:
                    'Georgia 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 323,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Geocell Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GEOGC']
                    },
                    {
                      networkId: 326,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Mobitel Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['GEOMT']
                    }
                  ],
                  locationZoneId: 47486
                },
                {
                  id: 'prod_RULqEuUQntF7Fx',
                  name: 'Georgia 10GB',
                  label: 'LOCAL',
                  description:
                    'Georgia 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 323,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Geocell Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GEOGC']
                    },
                    {
                      networkId: 326,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Mobitel Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['GEOMT']
                    }
                  ],
                  locationZoneId: 47486
                },
                {
                  id: 'prod_RULqKNL33W4mri',
                  name: 'Georgia 20GB',
                  label: 'LOCAL',
                  description:
                    'Georgia 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 323,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Geocell Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GEOGC']
                    },
                    {
                      networkId: 326,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Mobitel Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['GEOMT']
                    }
                  ],
                  locationZoneId: 47486
                },
                {
                  id: 'prod_RULqOunOlbsoDt',
                  name: 'Georgia 3GB',
                  label: 'LOCAL',
                  description:
                    'Georgia 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 323,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Geocell Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GEOGC']
                    },
                    {
                      networkId: 326,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Mobitel Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['GEOMT']
                    }
                  ],
                  locationZoneId: 47486
                },
                {
                  id: 'prod_RULqmFW8MrdJhO',
                  name: 'Georgia 5GB',
                  label: 'LOCAL',
                  description:
                    'Georgia 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 323,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Geocell Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GEOGC']
                    },
                    {
                      networkId: 326,
                      continent: 'Europe',
                      countryCode: 995,
                      countryName: 'Georgia',
                      countryIso2: 'ge',
                      utcOffset: '+04:00',
                      operatorName: 'Mobitel Georgia',
                      mccMncs: [
                        {
                          mcc: '282',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['GEOMT']
                    }
                  ],
                  locationZoneId: 47486
                },
                {
                  id: 'prod_RULoR3eNgeb4S2',
                  name: 'Germany',
                  label: 'LOCAL',
                  description:
                    'Germany 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfMzdTR0E5MFI1OTU0UFhvaDd1WlB5Qlpl002KpB3Dag',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 334,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'O2 Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '03'
                        },
                        {
                          mcc: '262',
                          mnc: '11'
                        },
                        {
                          mcc: '262',
                          mnc: '08'
                        },
                        {
                          mcc: '262',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['DEUE2', 'DEUO2']
                    },
                    {
                      networkId: 336,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '01'
                        },
                        {
                          mcc: '262',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['DEUD1']
                    },
                    {
                      networkId: 338,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DEUD2']
                    }
                  ],
                  locationZoneId: 47489
                },
                {
                  id: 'prod_RULoV8hg85ExIs',
                  name: 'Germany 10GB',
                  label: 'LOCAL',
                  description:
                    'Germany 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 334,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'O2 Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '03'
                        },
                        {
                          mcc: '262',
                          mnc: '11'
                        },
                        {
                          mcc: '262',
                          mnc: '08'
                        },
                        {
                          mcc: '262',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['DEUE2', 'DEUO2']
                    },
                    {
                      networkId: 336,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '01'
                        },
                        {
                          mcc: '262',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['DEUD1']
                    },
                    {
                      networkId: 338,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DEUD2']
                    }
                  ],
                  locationZoneId: 47489
                },
                {
                  id: 'prod_RULoJj1Rqql2ap',
                  name: 'Germany 20GB',
                  label: 'LOCAL',
                  description:
                    'Germany 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 334,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'O2 Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '03'
                        },
                        {
                          mcc: '262',
                          mnc: '11'
                        },
                        {
                          mcc: '262',
                          mnc: '08'
                        },
                        {
                          mcc: '262',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['DEUE2', 'DEUO2']
                    },
                    {
                      networkId: 336,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '01'
                        },
                        {
                          mcc: '262',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['DEUD1']
                    },
                    {
                      networkId: 338,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DEUD2']
                    }
                  ],
                  locationZoneId: 47489
                },
                {
                  id: 'prod_RULoOtlGJbo124',
                  name: 'Germany 3GB',
                  label: 'LOCAL',
                  description:
                    'Germany 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 334,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'O2 Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '03'
                        },
                        {
                          mcc: '262',
                          mnc: '11'
                        },
                        {
                          mcc: '262',
                          mnc: '08'
                        },
                        {
                          mcc: '262',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['DEUE2', 'DEUO2']
                    },
                    {
                      networkId: 336,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '01'
                        },
                        {
                          mcc: '262',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['DEUD1']
                    },
                    {
                      networkId: 338,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DEUD2']
                    }
                  ],
                  locationZoneId: 47489
                },
                {
                  id: 'prod_RULo8c5aIMpte5',
                  name: 'Germany 5GB',
                  label: 'LOCAL',
                  description:
                    'Germany 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 334,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'O2 Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '03'
                        },
                        {
                          mcc: '262',
                          mnc: '11'
                        },
                        {
                          mcc: '262',
                          mnc: '08'
                        },
                        {
                          mcc: '262',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['DEUE2', 'DEUO2']
                    },
                    {
                      networkId: 336,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '01'
                        },
                        {
                          mcc: '262',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['DEUD1']
                    },
                    {
                      networkId: 338,
                      continent: 'Europe',
                      countryCode: 49,
                      countryName: 'Germany',
                      countryIso2: 'de',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Germany',
                      mccMncs: [
                        {
                          mcc: '262',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['DEUD2']
                    }
                  ],
                  locationZoneId: 47489
                },
                {
                  id: 'prod_RULqO1Kt9lJarN',
                  name: 'Ghana',
                  label: 'LOCAL',
                  description:
                    'Ghana 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 341,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Airtel Ghana Limited',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['GHAMT', 'GHAK8']
                    },
                    {
                      networkId: 343,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ghana',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['GHAGT']
                    }
                  ],
                  locationZoneId: 47492
                },
                {
                  id: 'prod_RULqt2VwMT3vGO',
                  name: 'Ghana 10GB',
                  label: 'LOCAL',
                  description:
                    'Ghana 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 341,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Airtel Ghana Limited',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['GHAMT', 'GHAK8']
                    },
                    {
                      networkId: 343,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ghana',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['GHAGT']
                    }
                  ],
                  locationZoneId: 47492
                },
                {
                  id: 'prod_RULqr3jLPZFToh',
                  name: 'Ghana 20GB',
                  label: 'LOCAL',
                  description:
                    'Ghana 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 341,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Airtel Ghana Limited',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['GHAMT', 'GHAK8']
                    },
                    {
                      networkId: 343,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ghana',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['GHAGT']
                    }
                  ],
                  locationZoneId: 47492
                },
                {
                  id: 'prod_RULqpK5QRXKChc',
                  name: 'Ghana 3GB',
                  label: 'LOCAL',
                  description:
                    'Ghana 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 341,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Airtel Ghana Limited',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['GHAMT', 'GHAK8']
                    },
                    {
                      networkId: 343,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ghana',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['GHAGT']
                    }
                  ],
                  locationZoneId: 47492
                },
                {
                  id: 'prod_RULqC5f91NWB15',
                  name: 'Ghana 5GB',
                  label: 'LOCAL',
                  description:
                    'Ghana 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 341,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Airtel Ghana Limited',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['GHAMT', 'GHAK8']
                    },
                    {
                      networkId: 343,
                      continent: 'Africa',
                      countryCode: 233,
                      countryName: 'Ghana',
                      countryIso2: 'gh',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ghana',
                      mccMncs: [
                        {
                          mcc: '620',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['GHAGT']
                    }
                  ],
                  locationZoneId: 47492
                },
                {
                  id: 'prod_RULqyFEeov0xji',
                  name: 'Gibraltar',
                  label: 'LOCAL',
                  description:
                    'Gibraltar 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 347,
                      continent: 'Europe',
                      countryCode: 350,
                      countryName: 'Gibraltar',
                      countryIso2: 'gi',
                      utcOffset: '+01:00',
                      operatorName: 'Gibtelecom Gibraltar',
                      mccMncs: [
                        {
                          mcc: '266',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GIBGT']
                    }
                  ],
                  locationZoneId: 47495
                },
                {
                  id: 'prod_RULqehG2XVc5D1',
                  name: 'Gibraltar 10GB',
                  label: 'LOCAL',
                  description:
                    'Gibraltar 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 347,
                      continent: 'Europe',
                      countryCode: 350,
                      countryName: 'Gibraltar',
                      countryIso2: 'gi',
                      utcOffset: '+01:00',
                      operatorName: 'Gibtelecom Gibraltar',
                      mccMncs: [
                        {
                          mcc: '266',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GIBGT']
                    }
                  ],
                  locationZoneId: 47495
                },
                {
                  id: 'prod_RULq5r98ZWpdq0',
                  name: 'Gibraltar 20GB',
                  label: 'LOCAL',
                  description:
                    'Gibraltar 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 347,
                      continent: 'Europe',
                      countryCode: 350,
                      countryName: 'Gibraltar',
                      countryIso2: 'gi',
                      utcOffset: '+01:00',
                      operatorName: 'Gibtelecom Gibraltar',
                      mccMncs: [
                        {
                          mcc: '266',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GIBGT']
                    }
                  ],
                  locationZoneId: 47495
                },
                {
                  id: 'prod_RULqG86vBlOEXv',
                  name: 'Gibraltar 3GB',
                  label: 'LOCAL',
                  description:
                    'Gibraltar 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 347,
                      continent: 'Europe',
                      countryCode: 350,
                      countryName: 'Gibraltar',
                      countryIso2: 'gi',
                      utcOffset: '+01:00',
                      operatorName: 'Gibtelecom Gibraltar',
                      mccMncs: [
                        {
                          mcc: '266',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GIBGT']
                    }
                  ],
                  locationZoneId: 47495
                },
                {
                  id: 'prod_RULqMFeVExAx7b',
                  name: 'Gibraltar 5GB',
                  label: 'LOCAL',
                  description:
                    'Gibraltar 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 347,
                      continent: 'Europe',
                      countryCode: 350,
                      countryName: 'Gibraltar',
                      countryIso2: 'gi',
                      utcOffset: '+01:00',
                      operatorName: 'Gibtelecom Gibraltar',
                      mccMncs: [
                        {
                          mcc: '266',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GIBGT']
                    }
                  ],
                  locationZoneId: 47495
                },
                {
                  id: 'prod_RULpGD8yKdckgA',
                  name: 'Greece',
                  label: 'LOCAL',
                  description:
                    'Greece 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfYVBwbE1VZnA0NGdQOXFSUEJPN2xTQ1Ro00GX1rc6ea',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 349,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Cosmote Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '02'
                        },
                        {
                          mcc: '202',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GRCCO']
                    },
                    {
                      networkId: 354,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Vodafone Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '05'
                        },
                        {
                          mcc: '202',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['GRCPF', 'GRCCT']
                    },
                    {
                      networkId: 353,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Wind Greece (Nova)',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '10'
                        },
                        {
                          mcc: '202',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['GRCQT', 'GRCSH']
                    }
                  ],
                  locationZoneId: 47498
                },
                {
                  id: 'prod_RULpmxAQM8l3yt',
                  name: 'Greece 10GB',
                  label: 'LOCAL',
                  description:
                    'Greece 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 349,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Cosmote Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '02'
                        },
                        {
                          mcc: '202',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GRCCO']
                    },
                    {
                      networkId: 354,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Vodafone Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '05'
                        },
                        {
                          mcc: '202',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['GRCPF', 'GRCCT']
                    },
                    {
                      networkId: 353,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Wind Greece (Nova)',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '10'
                        },
                        {
                          mcc: '202',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['GRCQT', 'GRCSH']
                    }
                  ],
                  locationZoneId: 47498
                },
                {
                  id: 'prod_RULpnd46Fa3zQ8',
                  name: 'Greece 20GB',
                  label: 'LOCAL',
                  description:
                    'Greece 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 349,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Cosmote Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '02'
                        },
                        {
                          mcc: '202',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GRCCO']
                    },
                    {
                      networkId: 354,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Vodafone Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '05'
                        },
                        {
                          mcc: '202',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['GRCPF', 'GRCCT']
                    },
                    {
                      networkId: 353,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Wind Greece (Nova)',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '10'
                        },
                        {
                          mcc: '202',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['GRCQT', 'GRCSH']
                    }
                  ],
                  locationZoneId: 47498
                },
                {
                  id: 'prod_RULpWE9U1ikC0U',
                  name: 'Greece 3GB',
                  label: 'LOCAL',
                  description:
                    'Greece 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 349,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Cosmote Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '02'
                        },
                        {
                          mcc: '202',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GRCCO']
                    },
                    {
                      networkId: 354,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Vodafone Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '05'
                        },
                        {
                          mcc: '202',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['GRCPF', 'GRCCT']
                    },
                    {
                      networkId: 353,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Wind Greece (Nova)',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '10'
                        },
                        {
                          mcc: '202',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['GRCQT', 'GRCSH']
                    }
                  ],
                  locationZoneId: 47498
                },
                {
                  id: 'prod_RULppQMmvcDW1j',
                  name: 'Greece 5GB',
                  label: 'LOCAL',
                  description:
                    'Greece 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 349,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Cosmote Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '02'
                        },
                        {
                          mcc: '202',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GRCCO']
                    },
                    {
                      networkId: 354,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Vodafone Greece',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '05'
                        },
                        {
                          mcc: '202',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['GRCPF', 'GRCCT']
                    },
                    {
                      networkId: 353,
                      continent: 'Europe',
                      countryCode: 30,
                      countryName: 'Greece',
                      countryIso2: 'gr',
                      utcOffset: '+02:00',
                      operatorName: 'Wind Greece (Nova)',
                      mccMncs: [
                        {
                          mcc: '202',
                          mnc: '10'
                        },
                        {
                          mcc: '202',
                          mnc: '09'
                        }
                      ],
                      tadigs: ['GRCQT', 'GRCSH']
                    }
                  ],
                  locationZoneId: 47498
                },
                {
                  id: 'prod_RULqU6TxTe2U22',
                  name: 'Grenada',
                  label: 'LOCAL',
                  description:
                    'Grenada 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 356,
                      continent: 'North America',
                      countryCode: 1473,
                      countryName: 'Grenada',
                      countryIso2: 'gd',
                      utcOffset: '-04:00',
                      operatorName: 'Cable & Wireless',
                      mccMncs: [
                        {
                          mcc: '352',
                          mnc: '110'
                        }
                      ],
                      tadigs: ['GRDCW']
                    }
                  ],
                  locationZoneId: 47501
                },
                {
                  id: 'prod_RULqWGMJbCtf43',
                  name: 'Grenada 10GB',
                  label: 'LOCAL',
                  description:
                    'Grenada 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 356,
                      continent: 'North America',
                      countryCode: 1473,
                      countryName: 'Grenada',
                      countryIso2: 'gd',
                      utcOffset: '-04:00',
                      operatorName: 'Cable & Wireless',
                      mccMncs: [
                        {
                          mcc: '352',
                          mnc: '110'
                        }
                      ],
                      tadigs: ['GRDCW']
                    }
                  ],
                  locationZoneId: 47501
                },
                {
                  id: 'prod_RULqhf1BxKW01X',
                  name: 'Grenada 3GB',
                  label: 'LOCAL',
                  description:
                    'Grenada 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 356,
                      continent: 'North America',
                      countryCode: 1473,
                      countryName: 'Grenada',
                      countryIso2: 'gd',
                      utcOffset: '-04:00',
                      operatorName: 'Cable & Wireless',
                      mccMncs: [
                        {
                          mcc: '352',
                          mnc: '110'
                        }
                      ],
                      tadigs: ['GRDCW']
                    }
                  ],
                  locationZoneId: 47501
                },
                {
                  id: 'prod_RULqCq1PcCvh0C',
                  name: 'Grenada 5GB',
                  label: 'LOCAL',
                  description:
                    'Grenada 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 356,
                      continent: 'North America',
                      countryCode: 1473,
                      countryName: 'Grenada',
                      countryIso2: 'gd',
                      utcOffset: '-04:00',
                      operatorName: 'Cable & Wireless',
                      mccMncs: [
                        {
                          mcc: '352',
                          mnc: '110'
                        }
                      ],
                      tadigs: ['GRDCW']
                    }
                  ],
                  locationZoneId: 47501
                },
                {
                  id: 'prod_RULqHnrl1ZE9zp',
                  name: 'Guadeloupe',
                  label: 'LOCAL',
                  description:
                    'Guadeloupe 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 1279,
                      continent: 'North America',
                      countryCode: 590,
                      countryName: 'Guadeloupe',
                      countryIso2: 'gp',
                      utcOffset: '-04:00',
                      operatorName: 'Dauphin',
                      mccMncs: [
                        {
                          mcc: '340',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['GLPDT', 'GLPK9']
                    }
                  ],
                  locationZoneId: 47504
                },
                {
                  id: 'prod_RULqFjDw2Y9qcu',
                  name: 'Guadeloupe 10GB',
                  label: 'LOCAL',
                  description:
                    'Guadeloupe 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1279,
                      continent: 'North America',
                      countryCode: 590,
                      countryName: 'Guadeloupe',
                      countryIso2: 'gp',
                      utcOffset: '-04:00',
                      operatorName: 'Dauphin',
                      mccMncs: [
                        {
                          mcc: '340',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['GLPDT', 'GLPK9']
                    }
                  ],
                  locationZoneId: 47504
                },
                {
                  id: 'prod_RULqFjpj1s6X6d',
                  name: 'Guadeloupe 20GB',
                  label: 'LOCAL',
                  description:
                    'Guadeloupe 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1279,
                      continent: 'North America',
                      countryCode: 590,
                      countryName: 'Guadeloupe',
                      countryIso2: 'gp',
                      utcOffset: '-04:00',
                      operatorName: 'Dauphin',
                      mccMncs: [
                        {
                          mcc: '340',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['GLPDT', 'GLPK9']
                    }
                  ],
                  locationZoneId: 47504
                },
                {
                  id: 'prod_RULqlBj7FNczJ9',
                  name: 'Guadeloupe 3GB',
                  label: 'LOCAL',
                  description:
                    'Guadeloupe 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1279,
                      continent: 'North America',
                      countryCode: 590,
                      countryName: 'Guadeloupe',
                      countryIso2: 'gp',
                      utcOffset: '-04:00',
                      operatorName: 'Dauphin',
                      mccMncs: [
                        {
                          mcc: '340',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['GLPDT', 'GLPK9']
                    }
                  ],
                  locationZoneId: 47504
                },
                {
                  id: 'prod_RULqZbTRob12Lb',
                  name: 'Guadeloupe 5GB',
                  label: 'LOCAL',
                  description:
                    'Guadeloupe 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1279,
                      continent: 'North America',
                      countryCode: 590,
                      countryName: 'Guadeloupe',
                      countryIso2: 'gp',
                      utcOffset: '-04:00',
                      operatorName: 'Dauphin',
                      mccMncs: [
                        {
                          mcc: '340',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['GLPDT', 'GLPK9']
                    }
                  ],
                  locationZoneId: 47504
                },
                {
                  id: 'prod_RULq56YI2aTFIO',
                  name: 'Guatemala',
                  label: 'LOCAL',
                  description:
                    'Guatemala 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 365,
                      continent: 'North America',
                      countryCode: 502,
                      countryName: 'Guatemala',
                      countryIso2: 'gt',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Guatemala',
                      mccMncs: [
                        {
                          mcc: '704',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GTMSC']
                    }
                  ],
                  locationZoneId: 47507
                },
                {
                  id: 'prod_RULqSiFeabReNa',
                  name: 'Guatemala 10GB',
                  label: 'LOCAL',
                  description:
                    'Guatemala 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 365,
                      continent: 'North America',
                      countryCode: 502,
                      countryName: 'Guatemala',
                      countryIso2: 'gt',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Guatemala',
                      mccMncs: [
                        {
                          mcc: '704',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GTMSC']
                    }
                  ],
                  locationZoneId: 47507
                },
                {
                  id: 'prod_RULqtlJ2Ayzefv',
                  name: 'Guatemala 3GB',
                  label: 'LOCAL',
                  description:
                    'Guatemala 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 365,
                      continent: 'North America',
                      countryCode: 502,
                      countryName: 'Guatemala',
                      countryIso2: 'gt',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Guatemala',
                      mccMncs: [
                        {
                          mcc: '704',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GTMSC']
                    }
                  ],
                  locationZoneId: 47507
                },
                {
                  id: 'prod_RULq9WRCdYQgvU',
                  name: 'Guatemala 5GB',
                  label: 'LOCAL',
                  description:
                    'Guatemala 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 365,
                      continent: 'North America',
                      countryCode: 502,
                      countryName: 'Guatemala',
                      countryIso2: 'gt',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Guatemala',
                      mccMncs: [
                        {
                          mcc: '704',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['GTMSC']
                    }
                  ],
                  locationZoneId: 47507
                },
                {
                  id: 'prod_RULqcyu3VwrD6v',
                  name: 'Honduras',
                  label: 'LOCAL',
                  description:
                    'Honduras 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 3,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 383,
                      continent: 'North America',
                      countryCode: 504,
                      countryName: 'Honduras',
                      countryIso2: 'hn',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Honduras',
                      mccMncs: [
                        {
                          mcc: '708',
                          mnc: '01'
                        },
                        {
                          mcc: '708',
                          mnc: '40'
                        }
                      ],
                      tadigs: ['HNDME', 'HNDDC']
                    }
                  ],
                  locationZoneId: 47510
                },
                {
                  id: 'prod_RULrdXQRWlxBTI',
                  name: 'Honduras 10GB',
                  label: 'LOCAL',
                  description:
                    'Honduras 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 19.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 383,
                      continent: 'North America',
                      countryCode: 504,
                      countryName: 'Honduras',
                      countryIso2: 'hn',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Honduras',
                      mccMncs: [
                        {
                          mcc: '708',
                          mnc: '01'
                        },
                        {
                          mcc: '708',
                          mnc: '40'
                        }
                      ],
                      tadigs: ['HNDME', 'HNDDC']
                    }
                  ],
                  locationZoneId: 47510
                },
                {
                  id: 'prod_RULrxG7rkRvFGr',
                  name: 'Honduras 20GB',
                  label: 'LOCAL',
                  description:
                    'Honduras 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 383,
                      continent: 'North America',
                      countryCode: 504,
                      countryName: 'Honduras',
                      countryIso2: 'hn',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Honduras',
                      mccMncs: [
                        {
                          mcc: '708',
                          mnc: '01'
                        },
                        {
                          mcc: '708',
                          mnc: '40'
                        }
                      ],
                      tadigs: ['HNDME', 'HNDDC']
                    }
                  ],
                  locationZoneId: 47510
                },
                {
                  id: 'prod_RULrjRnda0EDks',
                  name: 'Honduras 3GB',
                  label: 'LOCAL',
                  description:
                    'Honduras 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 383,
                      continent: 'North America',
                      countryCode: 504,
                      countryName: 'Honduras',
                      countryIso2: 'hn',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Honduras',
                      mccMncs: [
                        {
                          mcc: '708',
                          mnc: '01'
                        },
                        {
                          mcc: '708',
                          mnc: '40'
                        }
                      ],
                      tadigs: ['HNDME', 'HNDDC']
                    }
                  ],
                  locationZoneId: 47510
                },
                {
                  id: 'prod_RULrUer4yWZDji',
                  name: 'Honduras 5GB',
                  label: 'LOCAL',
                  description:
                    'Honduras 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 383,
                      continent: 'North America',
                      countryCode: 504,
                      countryName: 'Honduras',
                      countryIso2: 'hn',
                      utcOffset: '-06:00',
                      operatorName: 'Claro Honduras',
                      mccMncs: [
                        {
                          mcc: '708',
                          mnc: '01'
                        },
                        {
                          mcc: '708',
                          mnc: '40'
                        }
                      ],
                      tadigs: ['HNDME', 'HNDDC']
                    }
                  ],
                  locationZoneId: 47510
                },
                {
                  id: 'prod_RULpGoBFC5ZEsB',
                  name: 'Hungary',
                  label: 'LOCAL',
                  description: 'Hungary',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 397,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HUNH1']
                    },
                    {
                      networkId: 398,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['HUNH2']
                    }
                  ],
                  locationZoneId: 47516
                },
                {
                  id: 'prod_RULptqX0Yp2TCn',
                  name: 'Hungary 10GB',
                  label: 'LOCAL',
                  description: 'Hungary 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 397,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HUNH1']
                    },
                    {
                      networkId: 398,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['HUNH2']
                    }
                  ],
                  locationZoneId: 47516
                },
                {
                  id: 'prod_RULpChxa6qqKXx',
                  name: 'Hungary 20GB',
                  label: 'LOCAL',
                  description: 'Hungary 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 397,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HUNH1']
                    },
                    {
                      networkId: 398,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['HUNH2']
                    }
                  ],
                  locationZoneId: 47516
                },
                {
                  id: 'prod_RULpln70DibztD',
                  name: 'Hungary 3GB',
                  label: 'LOCAL',
                  description: 'Hungary 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 397,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HUNH1']
                    },
                    {
                      networkId: 398,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['HUNH2']
                    }
                  ],
                  locationZoneId: 47516
                },
                {
                  id: 'prod_RULpPMhoCczgEK',
                  name: 'Hungary 5GB',
                  label: 'LOCAL',
                  description: 'Hungary 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 397,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['HUNH1']
                    },
                    {
                      networkId: 398,
                      continent: 'Europe',
                      countryCode: 36,
                      countryName: 'Hungary',
                      countryIso2: 'hu',
                      utcOffset: '+01:00',
                      operatorName: 'T-Mobile Hungary',
                      mccMncs: [
                        {
                          mcc: '216',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['HUNH2']
                    }
                  ],
                  locationZoneId: 47516
                },
                {
                  id: 'prod_RULp0iZtyQQs4r',
                  name: 'Iceland',
                  label: 'LOCAL',
                  description: 'Iceland',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 406,
                      continent: 'Europe',
                      countryCode: 354,
                      countryName: 'Iceland',
                      countryIso2: 'is',
                      utcOffset: '+00:00',
                      operatorName: 'Fjarskipti (VF) Iceland',
                      mccMncs: [
                        {
                          mcc: '274',
                          mnc: '05'
                        },
                        {
                          mcc: '274',
                          mnc: '02'
                        },
                        {
                          mcc: '274',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ISLTL']
                    }
                  ],
                  locationZoneId: 47519
                },
                {
                  id: 'prod_RULpKL4N23mkUS',
                  name: 'Iceland 10GB',
                  label: 'LOCAL',
                  description: 'Iceland 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 406,
                      continent: 'Europe',
                      countryCode: 354,
                      countryName: 'Iceland',
                      countryIso2: 'is',
                      utcOffset: '+00:00',
                      operatorName: 'Fjarskipti (VF) Iceland',
                      mccMncs: [
                        {
                          mcc: '274',
                          mnc: '05'
                        },
                        {
                          mcc: '274',
                          mnc: '02'
                        },
                        {
                          mcc: '274',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ISLTL']
                    }
                  ],
                  locationZoneId: 47519
                },
                {
                  id: 'prod_RULppP6hQxbBgL',
                  name: 'Iceland 20GB',
                  label: 'LOCAL',
                  description: 'Iceland 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 406,
                      continent: 'Europe',
                      countryCode: 354,
                      countryName: 'Iceland',
                      countryIso2: 'is',
                      utcOffset: '+00:00',
                      operatorName: 'Fjarskipti (VF) Iceland',
                      mccMncs: [
                        {
                          mcc: '274',
                          mnc: '05'
                        },
                        {
                          mcc: '274',
                          mnc: '02'
                        },
                        {
                          mcc: '274',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ISLTL']
                    }
                  ],
                  locationZoneId: 47519
                },
                {
                  id: 'prod_RULpUHcvDpSq9H',
                  name: 'Iceland 3GB',
                  label: 'LOCAL',
                  description: 'Iceland 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 406,
                      continent: 'Europe',
                      countryCode: 354,
                      countryName: 'Iceland',
                      countryIso2: 'is',
                      utcOffset: '+00:00',
                      operatorName: 'Fjarskipti (VF) Iceland',
                      mccMncs: [
                        {
                          mcc: '274',
                          mnc: '05'
                        },
                        {
                          mcc: '274',
                          mnc: '02'
                        },
                        {
                          mcc: '274',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ISLTL']
                    }
                  ],
                  locationZoneId: 47519
                },
                {
                  id: 'prod_RULpIHJarYBWT7',
                  name: 'Iceland 5GB',
                  label: 'LOCAL',
                  description: 'Iceland 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 406,
                      continent: 'Europe',
                      countryCode: 354,
                      countryName: 'Iceland',
                      countryIso2: 'is',
                      utcOffset: '+00:00',
                      operatorName: 'Fjarskipti (VF) Iceland',
                      mccMncs: [
                        {
                          mcc: '274',
                          mnc: '05'
                        },
                        {
                          mcc: '274',
                          mnc: '02'
                        },
                        {
                          mcc: '274',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['ISLTL']
                    }
                  ],
                  locationZoneId: 47519
                },
                {
                  id: 'prod_RULoPskttmb8hT',
                  name: 'India',
                  label: 'LOCAL',
                  description:
                    'India 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 5.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfaU4xaklhWTE3QTVOWnJXNWVTeTVyOTc200Qt9m6Fn1',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 417,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Fascel India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['INDF1']
                    },
                    {
                      networkId: 1199,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-07 India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['IND07']
                    },
                    {
                      networkId: 1214,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-AM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '845'
                        }
                      ],
                      tadigs: ['INDAM']
                    },
                    {
                      networkId: 1202,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BI India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '24'
                        }
                      ],
                      tadigs: ['INDBI']
                    },
                    {
                      networkId: 1207,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '22'
                        }
                      ],
                      tadigs: ['INDBO']
                    },
                    {
                      networkId: 1203,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['INDEH']
                    },
                    {
                      networkId: 1201,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '19'
                        }
                      ],
                      tadigs: ['INDEK']
                    },
                    {
                      networkId: 1208,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '56'
                        }
                      ],
                      tadigs: ['INDEU']
                    },
                    {
                      networkId: 419,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IB India',
                      mccMncs: [
                        {
                          mcc: '405',
                          mnc: '70'
                        }
                      ],
                      tadigs: ['INDIB']
                    },
                    {
                      networkId: 1200,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-ID India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['INDID']
                    },
                    {
                      networkId: 1215,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IE India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '849'
                        }
                      ],
                      tadigs: ['INDIE']
                    },
                    {
                      networkId: 1204,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '82'
                        }
                      ],
                      tadigs: ['INDIH']
                    },
                    {
                      networkId: 1216,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IJ India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '846'
                        }
                      ],
                      tadigs: ['INDIJ']
                    },
                    {
                      networkId: 1212,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '848'
                        }
                      ],
                      tadigs: ['INDIK']
                    },
                    {
                      networkId: 1205,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '799'
                        }
                      ],
                      tadigs: ['INDIM']
                    },
                    {
                      networkId: 1210,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '850'
                        }
                      ],
                      tadigs: ['INDIO']
                    },
                    {
                      networkId: 1206,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IR India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '87'
                        }
                      ],
                      tadigs: ['INDIR']
                    },
                    {
                      networkId: 1209,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IT India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '852'
                        }
                      ],
                      tadigs: ['INDIT']
                    },
                    {
                      networkId: 415,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '89'
                        },
                        {
                          mcc: '404',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['INDIU']
                    },
                    {
                      networkId: 1213,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IW India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '853'
                        }
                      ],
                      tadigs: ['INDIW']
                    },
                    {
                      networkId: 421,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-MP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '78'
                        }
                      ],
                      tadigs: ['INDMP']
                    },
                    {
                      networkId: 1211,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['INDSK']
                    },
                    {
                      networkId: 426,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['INDSP']
                    },
                    {
                      networkId: 429,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['INDCC']
                    },
                    {
                      networkId: 427,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['INDE1']
                    },
                    {
                      networkId: 1185,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India (Mumbai)',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '20'
                        },
                        {
                          mcc: '404',
                          mnc: '01'
                        },
                        {
                          mcc: '404',
                          mnc: '60'
                        },
                        {
                          mcc: '404',
                          mnc: '84'
                        },
                        {
                          mcc: '405',
                          mnc: '753'
                        }
                      ],
                      tadigs: ['INDHM']
                    },
                    {
                      networkId: 1182,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '46'
                        }
                      ],
                      tadigs: ['INDBK']
                    },
                    {
                      networkId: 1184,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar BT',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '43'
                        }
                      ],
                      tadigs: ['INDBT']
                    },
                    {
                      networkId: 1183,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Limited',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '27'
                        }
                      ],
                      tadigs: ['INDBM']
                    }
                  ],
                  locationZoneId: 47522
                },
                {
                  id: 'prod_RULoC7qxtYZk59',
                  name: 'India 10GB',
                  label: 'LOCAL',
                  description:
                    'India 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 417,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Fascel India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['INDF1']
                    },
                    {
                      networkId: 1199,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-07 India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['IND07']
                    },
                    {
                      networkId: 1214,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-AM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '845'
                        }
                      ],
                      tadigs: ['INDAM']
                    },
                    {
                      networkId: 1202,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BI India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '24'
                        }
                      ],
                      tadigs: ['INDBI']
                    },
                    {
                      networkId: 1207,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '22'
                        }
                      ],
                      tadigs: ['INDBO']
                    },
                    {
                      networkId: 1203,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['INDEH']
                    },
                    {
                      networkId: 1201,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '19'
                        }
                      ],
                      tadigs: ['INDEK']
                    },
                    {
                      networkId: 1208,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '56'
                        }
                      ],
                      tadigs: ['INDEU']
                    },
                    {
                      networkId: 419,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IB India',
                      mccMncs: [
                        {
                          mcc: '405',
                          mnc: '70'
                        }
                      ],
                      tadigs: ['INDIB']
                    },
                    {
                      networkId: 1200,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-ID India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['INDID']
                    },
                    {
                      networkId: 1215,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IE India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '849'
                        }
                      ],
                      tadigs: ['INDIE']
                    },
                    {
                      networkId: 1204,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '82'
                        }
                      ],
                      tadigs: ['INDIH']
                    },
                    {
                      networkId: 1216,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IJ India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '846'
                        }
                      ],
                      tadigs: ['INDIJ']
                    },
                    {
                      networkId: 1212,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '848'
                        }
                      ],
                      tadigs: ['INDIK']
                    },
                    {
                      networkId: 1205,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '799'
                        }
                      ],
                      tadigs: ['INDIM']
                    },
                    {
                      networkId: 1210,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '850'
                        }
                      ],
                      tadigs: ['INDIO']
                    },
                    {
                      networkId: 1206,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IR India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '87'
                        }
                      ],
                      tadigs: ['INDIR']
                    },
                    {
                      networkId: 1209,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IT India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '852'
                        }
                      ],
                      tadigs: ['INDIT']
                    },
                    {
                      networkId: 415,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '89'
                        },
                        {
                          mcc: '404',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['INDIU']
                    },
                    {
                      networkId: 1213,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IW India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '853'
                        }
                      ],
                      tadigs: ['INDIW']
                    },
                    {
                      networkId: 421,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-MP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '78'
                        }
                      ],
                      tadigs: ['INDMP']
                    },
                    {
                      networkId: 1211,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['INDSK']
                    },
                    {
                      networkId: 426,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['INDSP']
                    },
                    {
                      networkId: 429,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['INDCC']
                    },
                    {
                      networkId: 427,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['INDE1']
                    },
                    {
                      networkId: 1185,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India (Mumbai)',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '20'
                        },
                        {
                          mcc: '404',
                          mnc: '01'
                        },
                        {
                          mcc: '404',
                          mnc: '60'
                        },
                        {
                          mcc: '404',
                          mnc: '84'
                        },
                        {
                          mcc: '405',
                          mnc: '753'
                        }
                      ],
                      tadigs: ['INDHM']
                    },
                    {
                      networkId: 1182,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '46'
                        }
                      ],
                      tadigs: ['INDBK']
                    },
                    {
                      networkId: 1184,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar BT',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '43'
                        }
                      ],
                      tadigs: ['INDBT']
                    },
                    {
                      networkId: 1183,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Limited',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '27'
                        }
                      ],
                      tadigs: ['INDBM']
                    }
                  ],
                  locationZoneId: 47522
                },
                {
                  id: 'prod_RULonbprjinYDM',
                  name: 'India 20GB',
                  label: 'LOCAL',
                  description:
                    'India 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 54.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 417,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Fascel India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['INDF1']
                    },
                    {
                      networkId: 1199,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-07 India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['IND07']
                    },
                    {
                      networkId: 1214,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-AM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '845'
                        }
                      ],
                      tadigs: ['INDAM']
                    },
                    {
                      networkId: 1202,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BI India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '24'
                        }
                      ],
                      tadigs: ['INDBI']
                    },
                    {
                      networkId: 1207,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '22'
                        }
                      ],
                      tadigs: ['INDBO']
                    },
                    {
                      networkId: 1203,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['INDEH']
                    },
                    {
                      networkId: 1201,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '19'
                        }
                      ],
                      tadigs: ['INDEK']
                    },
                    {
                      networkId: 1208,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '56'
                        }
                      ],
                      tadigs: ['INDEU']
                    },
                    {
                      networkId: 419,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IB India',
                      mccMncs: [
                        {
                          mcc: '405',
                          mnc: '70'
                        }
                      ],
                      tadigs: ['INDIB']
                    },
                    {
                      networkId: 1200,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-ID India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['INDID']
                    },
                    {
                      networkId: 1215,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IE India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '849'
                        }
                      ],
                      tadigs: ['INDIE']
                    },
                    {
                      networkId: 1204,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '82'
                        }
                      ],
                      tadigs: ['INDIH']
                    },
                    {
                      networkId: 1216,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IJ India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '846'
                        }
                      ],
                      tadigs: ['INDIJ']
                    },
                    {
                      networkId: 1212,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '848'
                        }
                      ],
                      tadigs: ['INDIK']
                    },
                    {
                      networkId: 1205,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '799'
                        }
                      ],
                      tadigs: ['INDIM']
                    },
                    {
                      networkId: 1210,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '850'
                        }
                      ],
                      tadigs: ['INDIO']
                    },
                    {
                      networkId: 1206,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IR India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '87'
                        }
                      ],
                      tadigs: ['INDIR']
                    },
                    {
                      networkId: 1209,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IT India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '852'
                        }
                      ],
                      tadigs: ['INDIT']
                    },
                    {
                      networkId: 415,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '89'
                        },
                        {
                          mcc: '404',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['INDIU']
                    },
                    {
                      networkId: 1213,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IW India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '853'
                        }
                      ],
                      tadigs: ['INDIW']
                    },
                    {
                      networkId: 421,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-MP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '78'
                        }
                      ],
                      tadigs: ['INDMP']
                    },
                    {
                      networkId: 1211,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['INDSK']
                    },
                    {
                      networkId: 426,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['INDSP']
                    },
                    {
                      networkId: 429,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['INDCC']
                    },
                    {
                      networkId: 427,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['INDE1']
                    },
                    {
                      networkId: 1185,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India (Mumbai)',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '20'
                        },
                        {
                          mcc: '404',
                          mnc: '01'
                        },
                        {
                          mcc: '404',
                          mnc: '60'
                        },
                        {
                          mcc: '404',
                          mnc: '84'
                        },
                        {
                          mcc: '405',
                          mnc: '753'
                        }
                      ],
                      tadigs: ['INDHM']
                    },
                    {
                      networkId: 1182,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '46'
                        }
                      ],
                      tadigs: ['INDBK']
                    },
                    {
                      networkId: 1184,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar BT',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '43'
                        }
                      ],
                      tadigs: ['INDBT']
                    },
                    {
                      networkId: 1183,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Limited',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '27'
                        }
                      ],
                      tadigs: ['INDBM']
                    }
                  ],
                  locationZoneId: 47522
                },
                {
                  id: 'prod_RULoSQXvfa373V',
                  name: 'India 3GB',
                  label: 'LOCAL',
                  description:
                    'India 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 12.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 417,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Fascel India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['INDF1']
                    },
                    {
                      networkId: 1199,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-07 India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['IND07']
                    },
                    {
                      networkId: 1214,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-AM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '845'
                        }
                      ],
                      tadigs: ['INDAM']
                    },
                    {
                      networkId: 1202,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BI India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '24'
                        }
                      ],
                      tadigs: ['INDBI']
                    },
                    {
                      networkId: 1207,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '22'
                        }
                      ],
                      tadigs: ['INDBO']
                    },
                    {
                      networkId: 1203,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['INDEH']
                    },
                    {
                      networkId: 1201,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '19'
                        }
                      ],
                      tadigs: ['INDEK']
                    },
                    {
                      networkId: 1208,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '56'
                        }
                      ],
                      tadigs: ['INDEU']
                    },
                    {
                      networkId: 419,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IB India',
                      mccMncs: [
                        {
                          mcc: '405',
                          mnc: '70'
                        }
                      ],
                      tadigs: ['INDIB']
                    },
                    {
                      networkId: 1200,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-ID India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['INDID']
                    },
                    {
                      networkId: 1215,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IE India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '849'
                        }
                      ],
                      tadigs: ['INDIE']
                    },
                    {
                      networkId: 1204,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '82'
                        }
                      ],
                      tadigs: ['INDIH']
                    },
                    {
                      networkId: 1216,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IJ India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '846'
                        }
                      ],
                      tadigs: ['INDIJ']
                    },
                    {
                      networkId: 1212,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '848'
                        }
                      ],
                      tadigs: ['INDIK']
                    },
                    {
                      networkId: 1205,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '799'
                        }
                      ],
                      tadigs: ['INDIM']
                    },
                    {
                      networkId: 1210,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '850'
                        }
                      ],
                      tadigs: ['INDIO']
                    },
                    {
                      networkId: 1206,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IR India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '87'
                        }
                      ],
                      tadigs: ['INDIR']
                    },
                    {
                      networkId: 1209,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IT India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '852'
                        }
                      ],
                      tadigs: ['INDIT']
                    },
                    {
                      networkId: 415,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '89'
                        },
                        {
                          mcc: '404',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['INDIU']
                    },
                    {
                      networkId: 1213,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IW India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '853'
                        }
                      ],
                      tadigs: ['INDIW']
                    },
                    {
                      networkId: 421,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-MP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '78'
                        }
                      ],
                      tadigs: ['INDMP']
                    },
                    {
                      networkId: 1211,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['INDSK']
                    },
                    {
                      networkId: 426,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['INDSP']
                    },
                    {
                      networkId: 429,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['INDCC']
                    },
                    {
                      networkId: 427,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['INDE1']
                    },
                    {
                      networkId: 1185,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India (Mumbai)',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '20'
                        },
                        {
                          mcc: '404',
                          mnc: '01'
                        },
                        {
                          mcc: '404',
                          mnc: '60'
                        },
                        {
                          mcc: '404',
                          mnc: '84'
                        },
                        {
                          mcc: '405',
                          mnc: '753'
                        }
                      ],
                      tadigs: ['INDHM']
                    },
                    {
                      networkId: 1182,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '46'
                        }
                      ],
                      tadigs: ['INDBK']
                    },
                    {
                      networkId: 1184,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar BT',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '43'
                        }
                      ],
                      tadigs: ['INDBT']
                    },
                    {
                      networkId: 1183,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Limited',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '27'
                        }
                      ],
                      tadigs: ['INDBM']
                    }
                  ],
                  locationZoneId: 47522
                },
                {
                  id: 'prod_RULoFieL91Oft9',
                  name: 'India 5GB',
                  label: 'LOCAL',
                  description:
                    'India 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 19.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 417,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Fascel India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['INDF1']
                    },
                    {
                      networkId: 1199,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-07 India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['IND07']
                    },
                    {
                      networkId: 1214,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-AM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '845'
                        }
                      ],
                      tadigs: ['INDAM']
                    },
                    {
                      networkId: 1202,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BI India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '24'
                        }
                      ],
                      tadigs: ['INDBI']
                    },
                    {
                      networkId: 1207,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-BO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '22'
                        }
                      ],
                      tadigs: ['INDBO']
                    },
                    {
                      networkId: 1203,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['INDEH']
                    },
                    {
                      networkId: 1201,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '19'
                        }
                      ],
                      tadigs: ['INDEK']
                    },
                    {
                      networkId: 1208,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-EU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '56'
                        }
                      ],
                      tadigs: ['INDEU']
                    },
                    {
                      networkId: 419,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IB India',
                      mccMncs: [
                        {
                          mcc: '405',
                          mnc: '70'
                        }
                      ],
                      tadigs: ['INDIB']
                    },
                    {
                      networkId: 1200,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-ID India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['INDID']
                    },
                    {
                      networkId: 1215,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IE India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '849'
                        }
                      ],
                      tadigs: ['INDIE']
                    },
                    {
                      networkId: 1204,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IH India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '82'
                        }
                      ],
                      tadigs: ['INDIH']
                    },
                    {
                      networkId: 1216,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IJ India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '846'
                        }
                      ],
                      tadigs: ['INDIJ']
                    },
                    {
                      networkId: 1212,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '848'
                        }
                      ],
                      tadigs: ['INDIK']
                    },
                    {
                      networkId: 1205,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IM India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '799'
                        }
                      ],
                      tadigs: ['INDIM']
                    },
                    {
                      networkId: 1210,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IO India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '850'
                        }
                      ],
                      tadigs: ['INDIO']
                    },
                    {
                      networkId: 1206,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IR India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '87'
                        }
                      ],
                      tadigs: ['INDIR']
                    },
                    {
                      networkId: 1209,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IT India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '852'
                        }
                      ],
                      tadigs: ['INDIT']
                    },
                    {
                      networkId: 415,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IU India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '89'
                        },
                        {
                          mcc: '404',
                          mnc: '88'
                        }
                      ],
                      tadigs: ['INDIU']
                    },
                    {
                      networkId: 1213,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-IW India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '853'
                        }
                      ],
                      tadigs: ['INDIW']
                    },
                    {
                      networkId: 421,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-MP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '78'
                        }
                      ],
                      tadigs: ['INDMP']
                    },
                    {
                      networkId: 1211,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SK India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['INDSK']
                    },
                    {
                      networkId: 426,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Idea Cellular-SP India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '14'
                        }
                      ],
                      tadigs: ['INDSP']
                    },
                    {
                      networkId: 429,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['INDCC']
                    },
                    {
                      networkId: 427,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['INDE1']
                    },
                    {
                      networkId: 1185,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India (Mumbai)',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '20'
                        },
                        {
                          mcc: '404',
                          mnc: '01'
                        },
                        {
                          mcc: '404',
                          mnc: '60'
                        },
                        {
                          mcc: '404',
                          mnc: '84'
                        },
                        {
                          mcc: '405',
                          mnc: '753'
                        }
                      ],
                      tadigs: ['INDHM']
                    },
                    {
                      networkId: 1182,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '46'
                        }
                      ],
                      tadigs: ['INDBK']
                    },
                    {
                      networkId: 1184,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Essar BT',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '43'
                        }
                      ],
                      tadigs: ['INDBT']
                    },
                    {
                      networkId: 1183,
                      continent: 'Asia',
                      countryCode: 91,
                      countryName: 'India',
                      countryIso2: 'in',
                      utcOffset: '+05:30',
                      operatorName: 'Vodafone India Limited',
                      mccMncs: [
                        {
                          mcc: '404',
                          mnc: '27'
                        }
                      ],
                      tadigs: ['INDBM']
                    }
                  ],
                  locationZoneId: 47522
                },
                {
                  id: 'prod_RULpv3A8ml2seu',
                  name: 'Indonesia',
                  label: 'LOCAL',
                  description: 'Indonesia ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 439,
                      continent: 'Asia',
                      countryCode: 62,
                      countryName: 'Indonesia',
                      countryIso2: 'id',
                      utcOffset: '+08:00',
                      operatorName: 'Telkomsel indonesia',
                      mccMncs: [
                        {
                          mcc: '510',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['IDNTS']
                    }
                  ],
                  locationZoneId: 47525
                },
                {
                  id: 'prod_RULpDMUrSMDFaT',
                  name: 'Indonesia 10GB',
                  label: 'LOCAL',
                  description: 'Indonesia 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 439,
                      continent: 'Asia',
                      countryCode: 62,
                      countryName: 'Indonesia',
                      countryIso2: 'id',
                      utcOffset: '+08:00',
                      operatorName: 'Telkomsel indonesia',
                      mccMncs: [
                        {
                          mcc: '510',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['IDNTS']
                    }
                  ],
                  locationZoneId: 47525
                },
                {
                  id: 'prod_RULpMsBGB2Jq49',
                  name: 'Indonesia 20GB',
                  label: 'LOCAL',
                  description: 'Indonesia 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 439,
                      continent: 'Asia',
                      countryCode: 62,
                      countryName: 'Indonesia',
                      countryIso2: 'id',
                      utcOffset: '+08:00',
                      operatorName: 'Telkomsel indonesia',
                      mccMncs: [
                        {
                          mcc: '510',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['IDNTS']
                    }
                  ],
                  locationZoneId: 47525
                },
                {
                  id: 'prod_RULpl6KamCFkNK',
                  name: 'Indonesia 3GB',
                  label: 'LOCAL',
                  description: 'Indonesia 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 439,
                      continent: 'Asia',
                      countryCode: 62,
                      countryName: 'Indonesia',
                      countryIso2: 'id',
                      utcOffset: '+08:00',
                      operatorName: 'Telkomsel indonesia',
                      mccMncs: [
                        {
                          mcc: '510',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['IDNTS']
                    }
                  ],
                  locationZoneId: 47525
                },
                {
                  id: 'prod_RULpMoiUxXkJhw',
                  name: 'Indonesia 5GB',
                  label: 'LOCAL',
                  description: 'Indonesia 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 439,
                      continent: 'Asia',
                      countryCode: 62,
                      countryName: 'Indonesia',
                      countryIso2: 'id',
                      utcOffset: '+08:00',
                      operatorName: 'Telkomsel indonesia',
                      mccMncs: [
                        {
                          mcc: '510',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['IDNTS']
                    }
                  ],
                  locationZoneId: 47525
                },
                {
                  id: 'prod_RULpryJ7eT5in0',
                  name: 'Ireland',
                  label: 'LOCAL',
                  description:
                    'Ireland 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 1154,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'H3G Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '02'
                        },
                        {
                          mcc: '272',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['IRLDF', 'IRLH3']
                    },
                    {
                      networkId: 461,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Meteor Mobile Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['IRLME']
                    },
                    {
                      networkId: 463,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['IRLEC']
                    }
                  ],
                  locationZoneId: 47534
                },
                {
                  id: 'prod_RULpTZ3atpaad1',
                  name: 'Ireland 10GB',
                  label: 'LOCAL',
                  description:
                    'Ireland 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1154,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'H3G Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '02'
                        },
                        {
                          mcc: '272',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['IRLDF', 'IRLH3']
                    },
                    {
                      networkId: 461,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Meteor Mobile Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['IRLME']
                    },
                    {
                      networkId: 463,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['IRLEC']
                    }
                  ],
                  locationZoneId: 47534
                },
                {
                  id: 'prod_RULpGlmaHhqmSm',
                  name: 'Ireland 20GB',
                  label: 'LOCAL',
                  description:
                    'Ireland 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1154,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'H3G Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '02'
                        },
                        {
                          mcc: '272',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['IRLDF', 'IRLH3']
                    },
                    {
                      networkId: 461,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Meteor Mobile Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['IRLME']
                    },
                    {
                      networkId: 463,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['IRLEC']
                    }
                  ],
                  locationZoneId: 47534
                },
                {
                  id: 'prod_RULpbKsszQJBf4',
                  name: 'Ireland 3GB',
                  label: 'LOCAL',
                  description:
                    'Ireland 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1154,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'H3G Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '02'
                        },
                        {
                          mcc: '272',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['IRLDF', 'IRLH3']
                    },
                    {
                      networkId: 461,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Meteor Mobile Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['IRLME']
                    },
                    {
                      networkId: 463,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['IRLEC']
                    }
                  ],
                  locationZoneId: 47534
                },
                {
                  id: 'prod_RULp59dEo1d7BD',
                  name: 'Ireland 5GB',
                  label: 'LOCAL',
                  description:
                    'Ireland 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1154,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'H3G Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '02'
                        },
                        {
                          mcc: '272',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['IRLDF', 'IRLH3']
                    },
                    {
                      networkId: 461,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Meteor Mobile Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['IRLME']
                    },
                    {
                      networkId: 463,
                      continent: 'Europe',
                      countryCode: 353,
                      countryName: 'Ireland',
                      countryIso2: 'ie',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone Ireland',
                      mccMncs: [
                        {
                          mcc: '272',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['IRLEC']
                    }
                  ],
                  locationZoneId: 47534
                },
                {
                  id: 'prod_RULoP1T1ROFCLO',
                  name: 'Italy',
                  label: 'LOCAL',
                  description:
                    'Italy 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 485,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '10'
                        },
                        {
                          mcc: '222',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ITAOM']
                    },
                    {
                      networkId: 487,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Wind Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '88'
                        },
                        {
                          mcc: '222',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['ITAWI']
                    }
                  ],
                  locationZoneId: 47540
                },
                {
                  id: 'prod_RULoY8T0uEyTWd',
                  name: 'Italy 10GB',
                  label: 'LOCAL',
                  description:
                    'Italy 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 485,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '10'
                        },
                        {
                          mcc: '222',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ITAOM']
                    },
                    {
                      networkId: 487,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Wind Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '88'
                        },
                        {
                          mcc: '222',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['ITAWI']
                    }
                  ],
                  locationZoneId: 47540
                },
                {
                  id: 'prod_RULorRrzLAnp9J',
                  name: 'Italy 20GB',
                  label: 'LOCAL',
                  description:
                    'Italy 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 485,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '10'
                        },
                        {
                          mcc: '222',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ITAOM']
                    },
                    {
                      networkId: 487,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Wind Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '88'
                        },
                        {
                          mcc: '222',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['ITAWI']
                    }
                  ],
                  locationZoneId: 47540
                },
                {
                  id: 'prod_RULoGmw9w5GQZp',
                  name: 'Italy 3GB',
                  label: 'LOCAL',
                  description:
                    'Italy 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 485,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '10'
                        },
                        {
                          mcc: '222',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ITAOM']
                    },
                    {
                      networkId: 487,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Wind Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '88'
                        },
                        {
                          mcc: '222',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['ITAWI']
                    }
                  ],
                  locationZoneId: 47540
                },
                {
                  id: 'prod_RULoxDIPzJCL35',
                  name: 'Italy 5GB',
                  label: 'LOCAL',
                  description:
                    'Italy 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.45,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 485,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '10'
                        },
                        {
                          mcc: '222',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ITAOM']
                    },
                    {
                      networkId: 487,
                      continent: 'Europe',
                      countryCode: 39,
                      countryName: 'Italy',
                      countryIso2: 'it',
                      utcOffset: '+01:00',
                      operatorName: 'Wind Italy',
                      mccMncs: [
                        {
                          mcc: '222',
                          mnc: '88'
                        },
                        {
                          mcc: '222',
                          mnc: '44'
                        }
                      ],
                      tadigs: ['ITAWI']
                    }
                  ],
                  locationZoneId: 47540
                },
                {
                  id: 'prod_RULpiBXYJt6XbX',
                  name: 'Jamaica',
                  label: 'LOCAL',
                  description: 'Jamaica',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 495,
                      continent: 'North America',
                      countryCode: 1876,
                      countryName: 'Jamaica',
                      countryIso2: 'jm',
                      utcOffset: '-05:00',
                      operatorName: 'Cable & Wireless',
                      mccMncs: [
                        {
                          mcc: '338',
                          mnc: '20'
                        },
                        {
                          mcc: '338',
                          mnc: '110'
                        },
                        {
                          mcc: '338',
                          mnc: '180'
                        }
                      ],
                      tadigs: ['JAMCW']
                    }
                  ],
                  locationZoneId: 47543
                },
                {
                  id: 'prod_RULpETwl1OhDyU',
                  name: 'Jamaica 10GB',
                  label: 'LOCAL',
                  description: 'Jamaica 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 495,
                      continent: 'North America',
                      countryCode: 1876,
                      countryName: 'Jamaica',
                      countryIso2: 'jm',
                      utcOffset: '-05:00',
                      operatorName: 'Cable & Wireless',
                      mccMncs: [
                        {
                          mcc: '338',
                          mnc: '20'
                        },
                        {
                          mcc: '338',
                          mnc: '110'
                        },
                        {
                          mcc: '338',
                          mnc: '180'
                        }
                      ],
                      tadigs: ['JAMCW']
                    }
                  ],
                  locationZoneId: 47543
                },
                {
                  id: 'prod_RULp2wY3ZeCdAN',
                  name: 'Jamaica 20GB',
                  label: 'LOCAL',
                  description: 'Jamaica 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 495,
                      continent: 'North America',
                      countryCode: 1876,
                      countryName: 'Jamaica',
                      countryIso2: 'jm',
                      utcOffset: '-05:00',
                      operatorName: 'Cable & Wireless',
                      mccMncs: [
                        {
                          mcc: '338',
                          mnc: '20'
                        },
                        {
                          mcc: '338',
                          mnc: '110'
                        },
                        {
                          mcc: '338',
                          mnc: '180'
                        }
                      ],
                      tadigs: ['JAMCW']
                    }
                  ],
                  locationZoneId: 47543
                },
                {
                  id: 'prod_RULpQt2W3LBgfG',
                  name: 'Jamaica 3GB',
                  label: 'LOCAL',
                  description: 'Jamaica 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 495,
                      continent: 'North America',
                      countryCode: 1876,
                      countryName: 'Jamaica',
                      countryIso2: 'jm',
                      utcOffset: '-05:00',
                      operatorName: 'Cable & Wireless',
                      mccMncs: [
                        {
                          mcc: '338',
                          mnc: '20'
                        },
                        {
                          mcc: '338',
                          mnc: '110'
                        },
                        {
                          mcc: '338',
                          mnc: '180'
                        }
                      ],
                      tadigs: ['JAMCW']
                    }
                  ],
                  locationZoneId: 47543
                },
                {
                  id: 'prod_RULpDWw33TyS0Q',
                  name: 'Jamaica 5GB',
                  label: 'LOCAL',
                  description: 'Jamaica 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 495,
                      continent: 'North America',
                      countryCode: 1876,
                      countryName: 'Jamaica',
                      countryIso2: 'jm',
                      utcOffset: '-05:00',
                      operatorName: 'Cable & Wireless',
                      mccMncs: [
                        {
                          mcc: '338',
                          mnc: '20'
                        },
                        {
                          mcc: '338',
                          mnc: '110'
                        },
                        {
                          mcc: '338',
                          mnc: '180'
                        }
                      ],
                      tadigs: ['JAMCW']
                    }
                  ],
                  locationZoneId: 47543
                },
                {
                  id: 'prod_RULolsQBcYzRdP',
                  name: 'Japan',
                  label: 'LOCAL',
                  description:
                    'Japan 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 5.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfaVBRd21DbTBBZUJYY2Z1WWpVYWVtZzdR00fL0MVOFP',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 499,
                      continent: 'Asia',
                      countryCode: 81,
                      countryName: 'Japan',
                      countryIso2: 'jp',
                      utcOffset: '+09:00',
                      operatorName: 'NTT Docomo Japan',
                      mccMncs: [
                        {
                          mcc: '440',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['JPNDO']
                    }
                  ],
                  locationZoneId: 47546
                },
                {
                  id: 'prod_RULoxKUIhohLWs',
                  name: 'Japan 10GB',
                  label: 'LOCAL',
                  description:
                    'Japan 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 499,
                      continent: 'Asia',
                      countryCode: 81,
                      countryName: 'Japan',
                      countryIso2: 'jp',
                      utcOffset: '+09:00',
                      operatorName: 'NTT Docomo Japan',
                      mccMncs: [
                        {
                          mcc: '440',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['JPNDO']
                    }
                  ],
                  locationZoneId: 47546
                },
                {
                  id: 'prod_RULoBJZJvTHCi7',
                  name: 'Japan 20GB',
                  label: 'LOCAL',
                  description:
                    'Japan 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 54.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 499,
                      continent: 'Asia',
                      countryCode: 81,
                      countryName: 'Japan',
                      countryIso2: 'jp',
                      utcOffset: '+09:00',
                      operatorName: 'NTT Docomo Japan',
                      mccMncs: [
                        {
                          mcc: '440',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['JPNDO']
                    }
                  ],
                  locationZoneId: 47546
                },
                {
                  id: 'prod_RULofdkRww4aCp',
                  name: 'Japan 3GB',
                  label: 'LOCAL',
                  description:
                    'Japan 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 12.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 499,
                      continent: 'Asia',
                      countryCode: 81,
                      countryName: 'Japan',
                      countryIso2: 'jp',
                      utcOffset: '+09:00',
                      operatorName: 'NTT Docomo Japan',
                      mccMncs: [
                        {
                          mcc: '440',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['JPNDO']
                    }
                  ],
                  locationZoneId: 47546
                },
                {
                  id: 'prod_RULo6cGbC80mbg',
                  name: 'Japan 5GB',
                  label: 'LOCAL',
                  description:
                    'Japan 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 19.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 499,
                      continent: 'Asia',
                      countryCode: 81,
                      countryName: 'Japan',
                      countryIso2: 'jp',
                      utcOffset: '+09:00',
                      operatorName: 'NTT Docomo Japan',
                      mccMncs: [
                        {
                          mcc: '440',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['JPNDO']
                    }
                  ],
                  locationZoneId: 47546
                },
                {
                  id: 'prod_RULpXZjGqp06SN',
                  name: 'Malaysia',
                  label: 'LOCAL',
                  description: 'Malaysia ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 580,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Celcom Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '19'
                        },
                        {
                          mcc: '502',
                          mnc: '13'
                        },
                        {
                          mcc: '502',
                          mnc: '158'
                        }
                      ],
                      tadigs: ['MYSMR', 'MYSCC']
                    },
                    {
                      networkId: 581,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Digi Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '10'
                        },
                        {
                          mcc: '502',
                          mnc: '16'
                        }
                      ],
                      tadigs: ['MYSMT']
                    }
                  ],
                  locationZoneId: 47597
                },
                {
                  id: 'prod_RULpt4l4vPRJzI',
                  name: 'Malaysia 10GB',
                  label: 'LOCAL',
                  description: 'Malaysia 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 580,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Celcom Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '19'
                        },
                        {
                          mcc: '502',
                          mnc: '13'
                        },
                        {
                          mcc: '502',
                          mnc: '158'
                        }
                      ],
                      tadigs: ['MYSMR', 'MYSCC']
                    },
                    {
                      networkId: 581,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Digi Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '10'
                        },
                        {
                          mcc: '502',
                          mnc: '16'
                        }
                      ],
                      tadigs: ['MYSMT']
                    }
                  ],
                  locationZoneId: 47597
                },
                {
                  id: 'prod_RULpXqO1DuvDWn',
                  name: 'Malaysia 20GB',
                  label: 'LOCAL',
                  description: 'Malaysia 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 580,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Celcom Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '19'
                        },
                        {
                          mcc: '502',
                          mnc: '13'
                        },
                        {
                          mcc: '502',
                          mnc: '158'
                        }
                      ],
                      tadigs: ['MYSMR', 'MYSCC']
                    },
                    {
                      networkId: 581,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Digi Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '10'
                        },
                        {
                          mcc: '502',
                          mnc: '16'
                        }
                      ],
                      tadigs: ['MYSMT']
                    }
                  ],
                  locationZoneId: 47597
                },
                {
                  id: 'prod_RULphb9h3E5oF5',
                  name: 'Malaysia 3GB',
                  label: 'LOCAL',
                  description: 'Malaysia 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 580,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Celcom Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '19'
                        },
                        {
                          mcc: '502',
                          mnc: '13'
                        },
                        {
                          mcc: '502',
                          mnc: '158'
                        }
                      ],
                      tadigs: ['MYSMR', 'MYSCC']
                    },
                    {
                      networkId: 581,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Digi Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '10'
                        },
                        {
                          mcc: '502',
                          mnc: '16'
                        }
                      ],
                      tadigs: ['MYSMT']
                    }
                  ],
                  locationZoneId: 47597
                },
                {
                  id: 'prod_RULpiFlQ0rOdAH',
                  name: 'Malaysia 5GB',
                  label: 'LOCAL',
                  description: 'Malaysia 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 580,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Celcom Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '19'
                        },
                        {
                          mcc: '502',
                          mnc: '13'
                        },
                        {
                          mcc: '502',
                          mnc: '158'
                        }
                      ],
                      tadigs: ['MYSMR', 'MYSCC']
                    },
                    {
                      networkId: 581,
                      continent: 'Asia',
                      countryCode: 60,
                      countryName: 'Malaysia',
                      countryIso2: 'my',
                      utcOffset: '+08:00',
                      operatorName: 'Digi Malaysia',
                      mccMncs: [
                        {
                          mcc: '502',
                          mnc: '10'
                        },
                        {
                          mcc: '502',
                          mnc: '16'
                        }
                      ],
                      tadigs: ['MYSMT']
                    }
                  ],
                  locationZoneId: 47597
                },
                {
                  id: 'prod_RULoMaxbynIg6U',
                  name: 'Mexico',
                  label: 'LOCAL',
                  description:
                    'Mexico 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfcXppZURmV3h3MmJSTTRGN3pTZ3Z5MjRL00NyiDI0XP',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 605,
                      continent: 'North America',
                      countryCode: 52,
                      countryName: 'Mexico',
                      countryIso2: 'mx',
                      utcOffset: '-06:00',
                      operatorName: 'AT&T Mexico',
                      mccMncs: [
                        {
                          mcc: '334',
                          mnc: '050'
                        },
                        {
                          mcc: '334',
                          mnc: '40'
                        },
                        {
                          mcc: '334',
                          mnc: '04'
                        },
                        {
                          mcc: '334',
                          mnc: '090'
                        }
                      ],
                      tadigs: ['MEXIU']
                    }
                  ],
                  locationZoneId: 47609
                },
                {
                  id: 'prod_RULoNrLwc7xnLZ',
                  name: 'Mexico 10GB',
                  label: 'LOCAL',
                  description:
                    'Mexico 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 605,
                      continent: 'North America',
                      countryCode: 52,
                      countryName: 'Mexico',
                      countryIso2: 'mx',
                      utcOffset: '-06:00',
                      operatorName: 'AT&T Mexico',
                      mccMncs: [
                        {
                          mcc: '334',
                          mnc: '050'
                        },
                        {
                          mcc: '334',
                          mnc: '40'
                        },
                        {
                          mcc: '334',
                          mnc: '04'
                        },
                        {
                          mcc: '334',
                          mnc: '090'
                        }
                      ],
                      tadigs: ['MEXIU']
                    }
                  ],
                  locationZoneId: 47609
                },
                {
                  id: 'prod_RULoPVrAFPzYmW',
                  name: 'Mexico 3GB',
                  label: 'LOCAL',
                  description:
                    'Mexico 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 605,
                      continent: 'North America',
                      countryCode: 52,
                      countryName: 'Mexico',
                      countryIso2: 'mx',
                      utcOffset: '-06:00',
                      operatorName: 'AT&T Mexico',
                      mccMncs: [
                        {
                          mcc: '334',
                          mnc: '050'
                        },
                        {
                          mcc: '334',
                          mnc: '40'
                        },
                        {
                          mcc: '334',
                          mnc: '04'
                        },
                        {
                          mcc: '334',
                          mnc: '090'
                        }
                      ],
                      tadigs: ['MEXIU']
                    }
                  ],
                  locationZoneId: 47609
                },
                {
                  id: 'prod_RULorkpWPk2dQd',
                  name: 'Mexico 5GB',
                  label: 'LOCAL',
                  description:
                    'Mexico 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 605,
                      continent: 'North America',
                      countryCode: 52,
                      countryName: 'Mexico',
                      countryIso2: 'mx',
                      utcOffset: '-06:00',
                      operatorName: 'AT&T Mexico',
                      mccMncs: [
                        {
                          mcc: '334',
                          mnc: '050'
                        },
                        {
                          mcc: '334',
                          mnc: '40'
                        },
                        {
                          mcc: '334',
                          mnc: '04'
                        },
                        {
                          mcc: '334',
                          mnc: '090'
                        }
                      ],
                      tadigs: ['MEXIU']
                    }
                  ],
                  locationZoneId: 47609
                },
                {
                  id: 'prod_RULpSG4FeyfvVB',
                  name: 'Morocco',
                  label: 'LOCAL',
                  description: 'Morocco ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 627,
                      continent: 'Africa',
                      countryCode: 212,
                      countryName: 'Morocco',
                      countryIso2: 'ma',
                      utcOffset: '+01:00',
                      operatorName: 'Medi Morocco',
                      mccMncs: [
                        {
                          mcc: '604',
                          mnc: '00'
                        }
                      ],
                      tadigs: ['MARMT']
                    }
                  ],
                  locationZoneId: 47624
                },
                {
                  id: 'prod_RULpBcrQvp5bHI',
                  name: 'Morocco 10GB',
                  label: 'LOCAL',
                  description: 'Morocco 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 627,
                      continent: 'Africa',
                      countryCode: 212,
                      countryName: 'Morocco',
                      countryIso2: 'ma',
                      utcOffset: '+01:00',
                      operatorName: 'Medi Morocco',
                      mccMncs: [
                        {
                          mcc: '604',
                          mnc: '00'
                        }
                      ],
                      tadigs: ['MARMT']
                    }
                  ],
                  locationZoneId: 47624
                },
                {
                  id: 'prod_RULpvrEmGKk01K',
                  name: 'Morocco 20GB',
                  label: 'LOCAL',
                  description: 'Morocco 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 627,
                      continent: 'Africa',
                      countryCode: 212,
                      countryName: 'Morocco',
                      countryIso2: 'ma',
                      utcOffset: '+01:00',
                      operatorName: 'Medi Morocco',
                      mccMncs: [
                        {
                          mcc: '604',
                          mnc: '00'
                        }
                      ],
                      tadigs: ['MARMT']
                    }
                  ],
                  locationZoneId: 47624
                },
                {
                  id: 'prod_RULpAxatuGEdtQ',
                  name: 'Morocco 3GB',
                  label: 'LOCAL',
                  description: 'Morocco 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 627,
                      continent: 'Africa',
                      countryCode: 212,
                      countryName: 'Morocco',
                      countryIso2: 'ma',
                      utcOffset: '+01:00',
                      operatorName: 'Medi Morocco',
                      mccMncs: [
                        {
                          mcc: '604',
                          mnc: '00'
                        }
                      ],
                      tadigs: ['MARMT']
                    }
                  ],
                  locationZoneId: 47624
                },
                {
                  id: 'prod_RULpQf8NEUjmS3',
                  name: 'Morocco 5GB',
                  label: 'LOCAL',
                  description: 'Morocco 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 627,
                      continent: 'Africa',
                      countryCode: 212,
                      countryName: 'Morocco',
                      countryIso2: 'ma',
                      utcOffset: '+01:00',
                      operatorName: 'Medi Morocco',
                      mccMncs: [
                        {
                          mcc: '604',
                          mnc: '00'
                        }
                      ],
                      tadigs: ['MARMT']
                    }
                  ],
                  locationZoneId: 47624
                },
                {
                  id: 'prod_RULosHf9gVlKXy',
                  name: 'Netherlands',
                  label: 'LOCAL',
                  description:
                    'Netherlands 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfV0t6cG9JMDFpU3I0SGZpWVlQbGxPdFdq00NoL4ASZd',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 644,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'KPN Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '10'
                        },
                        {
                          mcc: '204',
                          mnc: '08'
                        },
                        {
                          mcc: '204',
                          mnc: '69'
                        }
                      ],
                      tadigs: ['NLDPT']
                    },
                    {
                      networkId: 651,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Odido Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '98'
                        },
                        {
                          mcc: '204',
                          mnc: '16'
                        },
                        {
                          mcc: '204',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['NLDPN', 'NLDDT']
                    },
                    {
                      networkId: 657,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['NLDLT']
                    }
                  ],
                  locationZoneId: 47633
                },
                {
                  id: 'prod_RULoRG6Cqbq9Kc',
                  name: 'Netherlands 10GB',
                  label: 'LOCAL',
                  description:
                    'Netherlands 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 644,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'KPN Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '10'
                        },
                        {
                          mcc: '204',
                          mnc: '08'
                        },
                        {
                          mcc: '204',
                          mnc: '69'
                        }
                      ],
                      tadigs: ['NLDPT']
                    },
                    {
                      networkId: 651,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Odido Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '98'
                        },
                        {
                          mcc: '204',
                          mnc: '16'
                        },
                        {
                          mcc: '204',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['NLDPN', 'NLDDT']
                    },
                    {
                      networkId: 657,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['NLDLT']
                    }
                  ],
                  locationZoneId: 47633
                },
                {
                  id: 'prod_RULo8zQP6pbF4D',
                  name: 'Netherlands 20GB',
                  label: 'LOCAL',
                  description:
                    'Netherlands 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 644,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'KPN Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '10'
                        },
                        {
                          mcc: '204',
                          mnc: '08'
                        },
                        {
                          mcc: '204',
                          mnc: '69'
                        }
                      ],
                      tadigs: ['NLDPT']
                    },
                    {
                      networkId: 651,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Odido Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '98'
                        },
                        {
                          mcc: '204',
                          mnc: '16'
                        },
                        {
                          mcc: '204',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['NLDPN', 'NLDDT']
                    },
                    {
                      networkId: 657,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['NLDLT']
                    }
                  ],
                  locationZoneId: 47633
                },
                {
                  id: 'prod_RULoDnCzyZ2kkD',
                  name: 'Netherlands 3GB',
                  label: 'LOCAL',
                  description:
                    'Netherlands 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 644,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'KPN Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '10'
                        },
                        {
                          mcc: '204',
                          mnc: '08'
                        },
                        {
                          mcc: '204',
                          mnc: '69'
                        }
                      ],
                      tadigs: ['NLDPT']
                    },
                    {
                      networkId: 651,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Odido Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '98'
                        },
                        {
                          mcc: '204',
                          mnc: '16'
                        },
                        {
                          mcc: '204',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['NLDPN', 'NLDDT']
                    },
                    {
                      networkId: 657,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['NLDLT']
                    }
                  ],
                  locationZoneId: 47633
                },
                {
                  id: 'prod_RULoOBD4ajzYF0',
                  name: 'Netherlands 5GB',
                  label: 'LOCAL',
                  description:
                    'Netherlands 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 644,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'KPN Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '10'
                        },
                        {
                          mcc: '204',
                          mnc: '08'
                        },
                        {
                          mcc: '204',
                          mnc: '69'
                        }
                      ],
                      tadigs: ['NLDPT']
                    },
                    {
                      networkId: 651,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Odido Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '98'
                        },
                        {
                          mcc: '204',
                          mnc: '16'
                        },
                        {
                          mcc: '204',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['NLDPN', 'NLDDT']
                    },
                    {
                      networkId: 657,
                      continent: 'Europe',
                      countryCode: 31,
                      countryName: 'Netherlands',
                      countryIso2: 'nl',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Netherlands',
                      mccMncs: [
                        {
                          mcc: '204',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['NLDLT']
                    }
                  ],
                  locationZoneId: 47633
                },
                {
                  id: 'prod_RULpM2NGLcubZx',
                  name: 'New Zealand',
                  label: 'LOCAL',
                  description:
                    'New Zealand 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfWTJmSUFFSFRBR0xaYU1ZWTl0Vk9JcHVD00coRSxTb8',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 666,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Spark New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '05'
                        },
                        {
                          mcc: '530',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['NZLTM', 'NZLK8']
                    },
                    {
                      networkId: 669,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Vodafone New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['NZLBS']
                    }
                  ],
                  locationZoneId: 47639
                },
                {
                  id: 'prod_RULpoXOtNrjKSf',
                  name: 'New Zealand 10GB',
                  label: 'LOCAL',
                  description:
                    'New Zealand 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 666,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Spark New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '05'
                        },
                        {
                          mcc: '530',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['NZLTM', 'NZLK8']
                    },
                    {
                      networkId: 669,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Vodafone New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['NZLBS']
                    }
                  ],
                  locationZoneId: 47639
                },
                {
                  id: 'prod_RULp3W2HeYYvy5',
                  name: 'New Zealand 20GB',
                  label: 'LOCAL',
                  description:
                    'New Zealand 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 666,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Spark New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '05'
                        },
                        {
                          mcc: '530',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['NZLTM', 'NZLK8']
                    },
                    {
                      networkId: 669,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Vodafone New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['NZLBS']
                    }
                  ],
                  locationZoneId: 47639
                },
                {
                  id: 'prod_RULplnkEQUyCYz',
                  name: 'New Zealand 3GB',
                  label: 'LOCAL',
                  description:
                    'New Zealand 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 666,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Spark New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '05'
                        },
                        {
                          mcc: '530',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['NZLTM', 'NZLK8']
                    },
                    {
                      networkId: 669,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Vodafone New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['NZLBS']
                    }
                  ],
                  locationZoneId: 47639
                },
                {
                  id: 'prod_RULp8aG7qBcLVo',
                  name: 'New Zealand 5GB',
                  label: 'LOCAL',
                  description:
                    'New Zealand 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 666,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Spark New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '05'
                        },
                        {
                          mcc: '530',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['NZLTM', 'NZLK8']
                    },
                    {
                      networkId: 669,
                      continent: 'Oceania',
                      countryCode: 64,
                      countryName: 'New Zealand',
                      countryIso2: 'nz',
                      utcOffset: '+13:00',
                      operatorName: 'Vodafone New Zealand',
                      mccMncs: [
                        {
                          mcc: '530',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['NZLBS']
                    }
                  ],
                  locationZoneId: 47639
                },
                {
                  id: 'prod_RULp9lzvVNFkNe',
                  name: 'Norway',
                  label: 'LOCAL',
                  description: 'Norway ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 693,
                      continent: 'Europe',
                      countryCode: 47,
                      countryName: 'Norway',
                      countryIso2: 'no',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Norway',
                      mccMncs: [
                        {
                          mcc: '242',
                          mnc: '01'
                        },
                        {
                          mcc: '242',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['NORTM']
                    }
                  ],
                  locationZoneId: 47657
                },
                {
                  id: 'prod_RULp1BWXTDrNPD',
                  name: 'Norway 10GB',
                  label: 'LOCAL',
                  description: 'Norway 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 693,
                      continent: 'Europe',
                      countryCode: 47,
                      countryName: 'Norway',
                      countryIso2: 'no',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Norway',
                      mccMncs: [
                        {
                          mcc: '242',
                          mnc: '01'
                        },
                        {
                          mcc: '242',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['NORTM']
                    }
                  ],
                  locationZoneId: 47657
                },
                {
                  id: 'prod_RULpJrxPLzJ8Vt',
                  name: 'Norway 20GB',
                  label: 'LOCAL',
                  description: 'Norway 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 693,
                      continent: 'Europe',
                      countryCode: 47,
                      countryName: 'Norway',
                      countryIso2: 'no',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Norway',
                      mccMncs: [
                        {
                          mcc: '242',
                          mnc: '01'
                        },
                        {
                          mcc: '242',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['NORTM']
                    }
                  ],
                  locationZoneId: 47657
                },
                {
                  id: 'prod_RULpSp8E3g2XIw',
                  name: 'Norway 3GB',
                  label: 'LOCAL',
                  description: 'Norway 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 693,
                      continent: 'Europe',
                      countryCode: 47,
                      countryName: 'Norway',
                      countryIso2: 'no',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Norway',
                      mccMncs: [
                        {
                          mcc: '242',
                          mnc: '01'
                        },
                        {
                          mcc: '242',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['NORTM']
                    }
                  ],
                  locationZoneId: 47657
                },
                {
                  id: 'prod_RULph1UsLxful6',
                  name: 'Norway 5GB',
                  label: 'LOCAL',
                  description: 'Norway 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 693,
                      continent: 'Europe',
                      countryCode: 47,
                      countryName: 'Norway',
                      countryIso2: 'no',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor Norway',
                      mccMncs: [
                        {
                          mcc: '242',
                          mnc: '01'
                        },
                        {
                          mcc: '242',
                          mnc: '12'
                        }
                      ],
                      tadigs: ['NORTM']
                    }
                  ],
                  locationZoneId: 47657
                },
                {
                  id: 'prod_RULpNGG5FTd6MM',
                  name: 'Peru',
                  label: 'LOCAL',
                  description:
                    'Peru 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 6.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfdzE0WlB0elRwendLQzA2bEhXRGIzMHRY00EGfOj9n6',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 720,
                      continent: 'Oceania',
                      countryCode: 51,
                      countryName: 'Peru',
                      countryIso2: 'pe',
                      utcOffset: '-05:00',
                      operatorName: 'Claro Peru',
                      mccMncs: [
                        {
                          mcc: '716',
                          mnc: '20'
                        },
                        {
                          mcc: '716',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['PERTM']
                    },
                    {
                      networkId: 723,
                      continent: 'Oceania',
                      countryCode: 51,
                      countryName: 'Peru',
                      countryIso2: 'pe',
                      utcOffset: '-05:00',
                      operatorName: 'Nextel Peru',
                      mccMncs: [
                        {
                          mcc: '716',
                          mnc: '07'
                        },
                        {
                          mcc: '716',
                          mnc: '17'
                        }
                      ],
                      tadigs: ['PERN3']
                    }
                  ],
                  locationZoneId: 47675
                },
                {
                  id: 'prod_RULpA1TtUC8rkD',
                  name: 'Peru 10GB',
                  label: 'LOCAL',
                  description:
                    'Peru 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 43.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 720,
                      continent: 'Oceania',
                      countryCode: 51,
                      countryName: 'Peru',
                      countryIso2: 'pe',
                      utcOffset: '-05:00',
                      operatorName: 'Claro Peru',
                      mccMncs: [
                        {
                          mcc: '716',
                          mnc: '20'
                        },
                        {
                          mcc: '716',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['PERTM']
                    },
                    {
                      networkId: 723,
                      continent: 'Oceania',
                      countryCode: 51,
                      countryName: 'Peru',
                      countryIso2: 'pe',
                      utcOffset: '-05:00',
                      operatorName: 'Nextel Peru',
                      mccMncs: [
                        {
                          mcc: '716',
                          mnc: '07'
                        },
                        {
                          mcc: '716',
                          mnc: '17'
                        }
                      ],
                      tadigs: ['PERN3']
                    }
                  ],
                  locationZoneId: 47675
                },
                {
                  id: 'prod_RULpuZWI87g9yI',
                  name: 'Peru 3GB',
                  label: 'LOCAL',
                  description:
                    'Peru 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 720,
                      continent: 'Oceania',
                      countryCode: 51,
                      countryName: 'Peru',
                      countryIso2: 'pe',
                      utcOffset: '-05:00',
                      operatorName: 'Claro Peru',
                      mccMncs: [
                        {
                          mcc: '716',
                          mnc: '20'
                        },
                        {
                          mcc: '716',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['PERTM']
                    },
                    {
                      networkId: 723,
                      continent: 'Oceania',
                      countryCode: 51,
                      countryName: 'Peru',
                      countryIso2: 'pe',
                      utcOffset: '-05:00',
                      operatorName: 'Nextel Peru',
                      mccMncs: [
                        {
                          mcc: '716',
                          mnc: '07'
                        },
                        {
                          mcc: '716',
                          mnc: '17'
                        }
                      ],
                      tadigs: ['PERN3']
                    }
                  ],
                  locationZoneId: 47675
                },
                {
                  id: 'prod_RULpf122RYq0p5',
                  name: 'Peru 5GB',
                  label: 'LOCAL',
                  description:
                    'Peru 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 22.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 720,
                      continent: 'Oceania',
                      countryCode: 51,
                      countryName: 'Peru',
                      countryIso2: 'pe',
                      utcOffset: '-05:00',
                      operatorName: 'Claro Peru',
                      mccMncs: [
                        {
                          mcc: '716',
                          mnc: '20'
                        },
                        {
                          mcc: '716',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['PERTM']
                    },
                    {
                      networkId: 723,
                      continent: 'Oceania',
                      countryCode: 51,
                      countryName: 'Peru',
                      countryIso2: 'pe',
                      utcOffset: '-05:00',
                      operatorName: 'Nextel Peru',
                      mccMncs: [
                        {
                          mcc: '716',
                          mnc: '07'
                        },
                        {
                          mcc: '716',
                          mnc: '17'
                        }
                      ],
                      tadigs: ['PERN3']
                    }
                  ],
                  locationZoneId: 47675
                },
                {
                  id: 'prod_RULppkOX3NK7HV',
                  name: 'Philippines',
                  label: 'LOCAL',
                  description: 'Philippines ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 726,
                      continent: 'Asia',
                      countryCode: 63,
                      countryName: 'Philippines',
                      countryIso2: 'ph',
                      utcOffset: '+08:00',
                      operatorName: 'Globe Philippines',
                      mccMncs: [
                        {
                          mcc: '515',
                          mnc: '02'
                        },
                        {
                          mcc: '515',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PHLGT']
                    }
                  ],
                  locationZoneId: 47678
                },
                {
                  id: 'prod_RULpPNKBWGbBOU',
                  name: 'Philippines 10GB',
                  label: 'LOCAL',
                  description: 'Philippines 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 726,
                      continent: 'Asia',
                      countryCode: 63,
                      countryName: 'Philippines',
                      countryIso2: 'ph',
                      utcOffset: '+08:00',
                      operatorName: 'Globe Philippines',
                      mccMncs: [
                        {
                          mcc: '515',
                          mnc: '02'
                        },
                        {
                          mcc: '515',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PHLGT']
                    }
                  ],
                  locationZoneId: 47678
                },
                {
                  id: 'prod_RULpfEK0Rb5oyl',
                  name: 'Philippines 20GB',
                  label: 'LOCAL',
                  description: 'Philippines 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 726,
                      continent: 'Asia',
                      countryCode: 63,
                      countryName: 'Philippines',
                      countryIso2: 'ph',
                      utcOffset: '+08:00',
                      operatorName: 'Globe Philippines',
                      mccMncs: [
                        {
                          mcc: '515',
                          mnc: '02'
                        },
                        {
                          mcc: '515',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PHLGT']
                    }
                  ],
                  locationZoneId: 47678
                },
                {
                  id: 'prod_RULp3FBPyoFW18',
                  name: 'Philippines 3GB',
                  label: 'LOCAL',
                  description: 'Philippines 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 726,
                      continent: 'Asia',
                      countryCode: 63,
                      countryName: 'Philippines',
                      countryIso2: 'ph',
                      utcOffset: '+08:00',
                      operatorName: 'Globe Philippines',
                      mccMncs: [
                        {
                          mcc: '515',
                          mnc: '02'
                        },
                        {
                          mcc: '515',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PHLGT']
                    }
                  ],
                  locationZoneId: 47678
                },
                {
                  id: 'prod_RULpWhmRz5iDWG',
                  name: 'Philippines 5GB',
                  label: 'LOCAL',
                  description: 'Philippines 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 726,
                      continent: 'Asia',
                      countryCode: 63,
                      countryName: 'Philippines',
                      countryIso2: 'ph',
                      utcOffset: '+08:00',
                      operatorName: 'Globe Philippines',
                      mccMncs: [
                        {
                          mcc: '515',
                          mnc: '02'
                        },
                        {
                          mcc: '515',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PHLGT']
                    }
                  ],
                  locationZoneId: 47678
                },
                {
                  id: 'prod_RULphq90Avac2P',
                  name: 'Poland',
                  label: 'LOCAL',
                  description: 'Poland',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 743,
                      continent: 'Europe',
                      countryCode: 48,
                      countryName: 'Poland',
                      countryIso2: 'pl',
                      utcOffset: '+01:00',
                      operatorName: 'Polkomtel Poland',
                      mccMncs: [
                        {
                          mcc: '260',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['POLKM']
                    }
                  ],
                  locationZoneId: 47681
                },
                {
                  id: 'prod_RULpDqVm1Xx7PF',
                  name: 'Poland 10GB',
                  label: 'LOCAL',
                  description: 'Poland 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 743,
                      continent: 'Europe',
                      countryCode: 48,
                      countryName: 'Poland',
                      countryIso2: 'pl',
                      utcOffset: '+01:00',
                      operatorName: 'Polkomtel Poland',
                      mccMncs: [
                        {
                          mcc: '260',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['POLKM']
                    }
                  ],
                  locationZoneId: 47681
                },
                {
                  id: 'prod_RULpxMMUY2CwzE',
                  name: 'Poland 20GB',
                  label: 'LOCAL',
                  description: 'Poland 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 743,
                      continent: 'Europe',
                      countryCode: 48,
                      countryName: 'Poland',
                      countryIso2: 'pl',
                      utcOffset: '+01:00',
                      operatorName: 'Polkomtel Poland',
                      mccMncs: [
                        {
                          mcc: '260',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['POLKM']
                    }
                  ],
                  locationZoneId: 47681
                },
                {
                  id: 'prod_RULpZdaLRJrreP',
                  name: 'Poland 3GB',
                  label: 'LOCAL',
                  description: 'Poland 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 743,
                      continent: 'Europe',
                      countryCode: 48,
                      countryName: 'Poland',
                      countryIso2: 'pl',
                      utcOffset: '+01:00',
                      operatorName: 'Polkomtel Poland',
                      mccMncs: [
                        {
                          mcc: '260',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['POLKM']
                    }
                  ],
                  locationZoneId: 47681
                },
                {
                  id: 'prod_RULpkxedMlRmxE',
                  name: 'Poland 5GB',
                  label: 'LOCAL',
                  description: 'Poland 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 743,
                      continent: 'Europe',
                      countryCode: 48,
                      countryName: 'Poland',
                      countryIso2: 'pl',
                      utcOffset: '+01:00',
                      operatorName: 'Polkomtel Poland',
                      mccMncs: [
                        {
                          mcc: '260',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['POLKM']
                    }
                  ],
                  locationZoneId: 47681
                },
                {
                  id: 'prod_RULpUqxCW2AEKC',
                  name: 'Portugal',
                  label: 'LOCAL',
                  description:
                    'Portugal 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfandyMUptSEtsMFJqeU8xOVFmRWYwQkxw00OuKufo0e',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 748,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Optimus Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '07'
                        },
                        {
                          mcc: '268',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['PRTOP']
                    },
                    {
                      networkId: 749,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'TMN/MEO Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['PRTTM']
                    },
                    {
                      networkId: 750,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Vodafone Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PRTTL']
                    }
                  ],
                  locationZoneId: 47684
                },
                {
                  id: 'prod_RULpYLEqHv0epy',
                  name: 'Portugal 10GB',
                  label: 'LOCAL',
                  description:
                    'Portugal 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 748,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Optimus Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '07'
                        },
                        {
                          mcc: '268',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['PRTOP']
                    },
                    {
                      networkId: 749,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'TMN/MEO Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['PRTTM']
                    },
                    {
                      networkId: 750,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Vodafone Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PRTTL']
                    }
                  ],
                  locationZoneId: 47684
                },
                {
                  id: 'prod_RULpQZdSTV26zY',
                  name: 'Portugal 20GB',
                  label: 'LOCAL',
                  description:
                    'Portugal 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 748,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Optimus Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '07'
                        },
                        {
                          mcc: '268',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['PRTOP']
                    },
                    {
                      networkId: 749,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'TMN/MEO Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['PRTTM']
                    },
                    {
                      networkId: 750,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Vodafone Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PRTTL']
                    }
                  ],
                  locationZoneId: 47684
                },
                {
                  id: 'prod_RULpX7Z4hCbIfU',
                  name: 'Portugal 3GB',
                  label: 'LOCAL',
                  description:
                    'Portugal 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 748,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Optimus Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '07'
                        },
                        {
                          mcc: '268',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['PRTOP']
                    },
                    {
                      networkId: 749,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'TMN/MEO Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['PRTTM']
                    },
                    {
                      networkId: 750,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Vodafone Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PRTTL']
                    }
                  ],
                  locationZoneId: 47684
                },
                {
                  id: 'prod_RULppv7k7c9yIV',
                  name: 'Portugal 5GB',
                  label: 'LOCAL',
                  description:
                    'Portugal 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 748,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Optimus Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '07'
                        },
                        {
                          mcc: '268',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['PRTOP']
                    },
                    {
                      networkId: 749,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'TMN/MEO Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['PRTTM']
                    },
                    {
                      networkId: 750,
                      continent: 'Europe',
                      countryCode: 351,
                      countryName: 'Portugal',
                      countryIso2: 'pt',
                      utcOffset: '-01:00',
                      operatorName: 'Vodafone Portugal',
                      mccMncs: [
                        {
                          mcc: '268',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['PRTTL']
                    }
                  ],
                  locationZoneId: 47684
                },
                {
                  id: 'prod_RULpS2gJMJliT0',
                  name: 'Singapore',
                  label: 'LOCAL',
                  description:
                    'Singapore 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 820,
                      continent: 'Asia',
                      countryCode: 65,
                      countryName: 'Singapore',
                      countryIso2: 'sg',
                      utcOffset: '+08:00',
                      operatorName: 'Singtel Singapore',
                      mccMncs: [
                        {
                          mcc: '525',
                          mnc: '01'
                        },
                        {
                          mcc: '525',
                          mnc: '07'
                        },
                        {
                          mcc: '525',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['SGPST']
                    }
                  ],
                  locationZoneId: 47720
                },
                {
                  id: 'prod_RULpAI4FFplGmq',
                  name: 'Singapore 10GB',
                  label: 'LOCAL',
                  description:
                    'Singapore 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 820,
                      continent: 'Asia',
                      countryCode: 65,
                      countryName: 'Singapore',
                      countryIso2: 'sg',
                      utcOffset: '+08:00',
                      operatorName: 'Singtel Singapore',
                      mccMncs: [
                        {
                          mcc: '525',
                          mnc: '01'
                        },
                        {
                          mcc: '525',
                          mnc: '07'
                        },
                        {
                          mcc: '525',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['SGPST']
                    }
                  ],
                  locationZoneId: 47720
                },
                {
                  id: 'prod_RULpNDMYsFHSts',
                  name: 'Singapore 20GB',
                  label: 'LOCAL',
                  description:
                    'Singapore 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 820,
                      continent: 'Asia',
                      countryCode: 65,
                      countryName: 'Singapore',
                      countryIso2: 'sg',
                      utcOffset: '+08:00',
                      operatorName: 'Singtel Singapore',
                      mccMncs: [
                        {
                          mcc: '525',
                          mnc: '01'
                        },
                        {
                          mcc: '525',
                          mnc: '07'
                        },
                        {
                          mcc: '525',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['SGPST']
                    }
                  ],
                  locationZoneId: 47720
                },
                {
                  id: 'prod_RULpiMfBU8voO7',
                  name: 'Singapore 3GB',
                  label: 'LOCAL',
                  description:
                    'Singapore 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 820,
                      continent: 'Asia',
                      countryCode: 65,
                      countryName: 'Singapore',
                      countryIso2: 'sg',
                      utcOffset: '+08:00',
                      operatorName: 'Singtel Singapore',
                      mccMncs: [
                        {
                          mcc: '525',
                          mnc: '01'
                        },
                        {
                          mcc: '525',
                          mnc: '07'
                        },
                        {
                          mcc: '525',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['SGPST']
                    }
                  ],
                  locationZoneId: 47720
                },
                {
                  id: 'prod_RULpGKhQdmHfwQ',
                  name: 'Singapore 5GB',
                  label: 'LOCAL',
                  description:
                    'Singapore 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 820,
                      continent: 'Asia',
                      countryCode: 65,
                      countryName: 'Singapore',
                      countryIso2: 'sg',
                      utcOffset: '+08:00',
                      operatorName: 'Singtel Singapore',
                      mccMncs: [
                        {
                          mcc: '525',
                          mnc: '01'
                        },
                        {
                          mcc: '525',
                          mnc: '07'
                        },
                        {
                          mcc: '525',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['SGPST']
                    }
                  ],
                  locationZoneId: 47720
                },
                {
                  id: 'prod_RULpAmvSfE4wA9',
                  name: 'South Africa',
                  label: 'LOCAL',
                  description:
                    'South Africa 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 5.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfT3VHWFhHWjJNNmZtdW1Rd1NFMG9STjdj00XywPqep6',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 845,
                      continent: 'Africa',
                      countryCode: 27,
                      countryName: 'South Africa',
                      countryIso2: 'za',
                      utcOffset: '+02:00',
                      operatorName: 'Vodacom South Africa ',
                      mccMncs: [
                        {
                          mcc: '655',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ZAFVC']
                    }
                  ],
                  locationZoneId: 47729
                },
                {
                  id: 'prod_RULp7kwoHSj7yS',
                  name: 'South Africa 10GB',
                  label: 'LOCAL',
                  description:
                    'South Africa 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 845,
                      continent: 'Africa',
                      countryCode: 27,
                      countryName: 'South Africa',
                      countryIso2: 'za',
                      utcOffset: '+02:00',
                      operatorName: 'Vodacom South Africa ',
                      mccMncs: [
                        {
                          mcc: '655',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ZAFVC']
                    }
                  ],
                  locationZoneId: 47729
                },
                {
                  id: 'prod_RULpquZm0DRE3k',
                  name: 'South Africa 20GB',
                  label: 'LOCAL',
                  description:
                    'South Africa 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 54.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 845,
                      continent: 'Africa',
                      countryCode: 27,
                      countryName: 'South Africa',
                      countryIso2: 'za',
                      utcOffset: '+02:00',
                      operatorName: 'Vodacom South Africa ',
                      mccMncs: [
                        {
                          mcc: '655',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ZAFVC']
                    }
                  ],
                  locationZoneId: 47729
                },
                {
                  id: 'prod_RULp90NFqhXg4F',
                  name: 'South Africa 3GB',
                  label: 'LOCAL',
                  description:
                    'South Africa 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 12.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 845,
                      continent: 'Africa',
                      countryCode: 27,
                      countryName: 'South Africa',
                      countryIso2: 'za',
                      utcOffset: '+02:00',
                      operatorName: 'Vodacom South Africa ',
                      mccMncs: [
                        {
                          mcc: '655',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ZAFVC']
                    }
                  ],
                  locationZoneId: 47729
                },
                {
                  id: 'prod_RULpsiUtbFQsvp',
                  name: 'South Africa 5GB',
                  label: 'LOCAL',
                  description:
                    'South Africa 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 19.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 845,
                      continent: 'Africa',
                      countryCode: 27,
                      countryName: 'South Africa',
                      countryIso2: 'za',
                      utcOffset: '+02:00',
                      operatorName: 'Vodacom South Africa ',
                      mccMncs: [
                        {
                          mcc: '655',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['ZAFVC']
                    }
                  ],
                  locationZoneId: 47729
                },
                {
                  id: 'prod_RULowiFngCv5t9',
                  name: 'South Korea',
                  label: 'LOCAL',
                  description:
                    'South Korea 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfdDFsZzM4dFFxeVZmb1pRU01FSUltUk5S001msUm6zx',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 516,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'KT South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '08'
                        },
                        {
                          mcc: '450',
                          mnc: '02'
                        },
                        {
                          mcc: '450',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['KORKF', 'KORKT']
                    },
                    {
                      networkId: 519,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'SK Telecom South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['KORSK']
                    }
                  ],
                  locationZoneId: 47732
                },
                {
                  id: 'prod_RULodmaMMyJA2G',
                  name: 'South Korea 10GB',
                  label: 'LOCAL',
                  description:
                    'South Korea 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 516,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'KT South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '08'
                        },
                        {
                          mcc: '450',
                          mnc: '02'
                        },
                        {
                          mcc: '450',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['KORKF', 'KORKT']
                    },
                    {
                      networkId: 519,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'SK Telecom South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['KORSK']
                    }
                  ],
                  locationZoneId: 47732
                },
                {
                  id: 'prod_RULou21qkchUNN',
                  name: 'South Korea 20GB',
                  label: 'LOCAL',
                  description:
                    'South Korea 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 516,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'KT South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '08'
                        },
                        {
                          mcc: '450',
                          mnc: '02'
                        },
                        {
                          mcc: '450',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['KORKF', 'KORKT']
                    },
                    {
                      networkId: 519,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'SK Telecom South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['KORSK']
                    }
                  ],
                  locationZoneId: 47732
                },
                {
                  id: 'prod_RULo8GAAWkVK3N',
                  name: 'South Korea 3GB',
                  label: 'LOCAL',
                  description:
                    'South Korea 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 516,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'KT South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '08'
                        },
                        {
                          mcc: '450',
                          mnc: '02'
                        },
                        {
                          mcc: '450',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['KORKF', 'KORKT']
                    },
                    {
                      networkId: 519,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'SK Telecom South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['KORSK']
                    }
                  ],
                  locationZoneId: 47732
                },
                {
                  id: 'prod_RULoszVAo9D3G4',
                  name: 'South Korea 5GB',
                  label: 'LOCAL',
                  description:
                    'South Korea 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 516,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'KT South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '08'
                        },
                        {
                          mcc: '450',
                          mnc: '02'
                        },
                        {
                          mcc: '450',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['KORKF', 'KORKT']
                    },
                    {
                      networkId: 519,
                      continent: 'Asia',
                      countryCode: 82,
                      countryName: 'South Korea',
                      countryIso2: 'kr',
                      utcOffset: '+09:00',
                      operatorName: 'SK Telecom South Korea',
                      mccMncs: [
                        {
                          mcc: '450',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['KORSK']
                    }
                  ],
                  locationZoneId: 47732
                },
                {
                  id: 'prod_RULoMC0M654nJH',
                  name: 'Spain',
                  label: 'LOCAL',
                  description:
                    'Spain 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfVWVaRHBXbzZJbFZOYTIydDZUWjNiR0M0009ADaNhfP',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 860,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Orange Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '09'
                        },
                        {
                          mcc: '214',
                          mnc: '03'
                        },
                        {
                          mcc: '214',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['ESPRT']
                    },
                    {
                      networkId: 859,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Telefonica/Movistar Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['ESPTE']
                    },
                    {
                      networkId: 865,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '01'
                        },
                        {
                          mcc: '214',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ESPAT', 'ESPVV']
                    },
                    {
                      networkId: 867,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Yoigo Spain (Xfera Moviles)',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['ESPXF']
                    }
                  ],
                  locationZoneId: 47735
                },
                {
                  id: 'prod_RULoREhpYPuiez',
                  name: 'Spain 10GB',
                  label: 'LOCAL',
                  description:
                    'Spain 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 860,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Orange Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '09'
                        },
                        {
                          mcc: '214',
                          mnc: '03'
                        },
                        {
                          mcc: '214',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['ESPRT']
                    },
                    {
                      networkId: 859,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Telefonica/Movistar Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['ESPTE']
                    },
                    {
                      networkId: 865,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '01'
                        },
                        {
                          mcc: '214',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ESPAT', 'ESPVV']
                    },
                    {
                      networkId: 867,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Yoigo Spain (Xfera Moviles)',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['ESPXF']
                    }
                  ],
                  locationZoneId: 47735
                },
                {
                  id: 'prod_RULoHPOo4szs7y',
                  name: 'Spain 20GB',
                  label: 'LOCAL',
                  description:
                    'Spain 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 860,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Orange Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '09'
                        },
                        {
                          mcc: '214',
                          mnc: '03'
                        },
                        {
                          mcc: '214',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['ESPRT']
                    },
                    {
                      networkId: 859,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Telefonica/Movistar Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['ESPTE']
                    },
                    {
                      networkId: 865,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '01'
                        },
                        {
                          mcc: '214',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ESPAT', 'ESPVV']
                    },
                    {
                      networkId: 867,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Yoigo Spain (Xfera Moviles)',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['ESPXF']
                    }
                  ],
                  locationZoneId: 47735
                },
                {
                  id: 'prod_RULowcankXd8mv',
                  name: 'Spain 3GB',
                  label: 'LOCAL',
                  description:
                    'Spain 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 860,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Orange Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '09'
                        },
                        {
                          mcc: '214',
                          mnc: '03'
                        },
                        {
                          mcc: '214',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['ESPRT']
                    },
                    {
                      networkId: 859,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Telefonica/Movistar Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['ESPTE']
                    },
                    {
                      networkId: 865,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '01'
                        },
                        {
                          mcc: '214',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ESPAT', 'ESPVV']
                    },
                    {
                      networkId: 867,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Yoigo Spain (Xfera Moviles)',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['ESPXF']
                    }
                  ],
                  locationZoneId: 47735
                },
                {
                  id: 'prod_RULodyWsLw0dRX',
                  name: 'Spain 5GB',
                  label: 'LOCAL',
                  description:
                    'Spain 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 860,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Orange Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '09'
                        },
                        {
                          mcc: '214',
                          mnc: '03'
                        },
                        {
                          mcc: '214',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['ESPRT']
                    },
                    {
                      networkId: 859,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Telefonica/Movistar Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '07'
                        }
                      ],
                      tadigs: ['ESPTE']
                    },
                    {
                      networkId: 865,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Vodafone Spain',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '01'
                        },
                        {
                          mcc: '214',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['ESPAT', 'ESPVV']
                    },
                    {
                      networkId: 867,
                      continent: 'Europe',
                      countryCode: 34,
                      countryName: 'Spain',
                      countryIso2: 'es',
                      utcOffset: '+01:00',
                      operatorName: 'Yoigo Spain (Xfera Moviles)',
                      mccMncs: [
                        {
                          mcc: '214',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['ESPXF']
                    }
                  ],
                  locationZoneId: 47735
                },
                {
                  id: 'prod_RULpt33Cmusiik',
                  name: 'Sweden',
                  label: 'LOCAL',
                  description: 'Sweden',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 897,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'H3G Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '02'
                        },
                        {
                          mcc: '240',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['SWEHU']
                    },
                    {
                      networkId: 907,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '07'
                        },
                        {
                          mcc: '240',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['SWEIQ', 'SWESM']
                    },
                    {
                      networkId: 908,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor (Vodafone) Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '06'
                        },
                        {
                          mcc: '240',
                          mnc: '24'
                        },
                        {
                          mcc: '240',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['SWEEP', 'SWECN']
                    },
                    {
                      networkId: 909,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telia Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SWETR']
                    }
                  ],
                  locationZoneId: 47747
                },
                {
                  id: 'prod_RULpqIPaLw5aqA',
                  name: 'Sweden 10GB',
                  label: 'LOCAL',
                  description: 'Sweden 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 897,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'H3G Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '02'
                        },
                        {
                          mcc: '240',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['SWEHU']
                    },
                    {
                      networkId: 907,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '07'
                        },
                        {
                          mcc: '240',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['SWEIQ', 'SWESM']
                    },
                    {
                      networkId: 908,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor (Vodafone) Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '06'
                        },
                        {
                          mcc: '240',
                          mnc: '24'
                        },
                        {
                          mcc: '240',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['SWEEP', 'SWECN']
                    },
                    {
                      networkId: 909,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telia Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SWETR']
                    }
                  ],
                  locationZoneId: 47747
                },
                {
                  id: 'prod_RULpqBjCeip2l1',
                  name: 'Sweden 20GB',
                  label: 'LOCAL',
                  description: 'Sweden 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 897,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'H3G Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '02'
                        },
                        {
                          mcc: '240',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['SWEHU']
                    },
                    {
                      networkId: 907,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '07'
                        },
                        {
                          mcc: '240',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['SWEIQ', 'SWESM']
                    },
                    {
                      networkId: 908,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor (Vodafone) Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '06'
                        },
                        {
                          mcc: '240',
                          mnc: '24'
                        },
                        {
                          mcc: '240',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['SWEEP', 'SWECN']
                    },
                    {
                      networkId: 909,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telia Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SWETR']
                    }
                  ],
                  locationZoneId: 47747
                },
                {
                  id: 'prod_RULpmfFTnF0Dcv',
                  name: 'Sweden 3GB',
                  label: 'LOCAL',
                  description: 'Sweden 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 897,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'H3G Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '02'
                        },
                        {
                          mcc: '240',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['SWEHU']
                    },
                    {
                      networkId: 907,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '07'
                        },
                        {
                          mcc: '240',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['SWEIQ', 'SWESM']
                    },
                    {
                      networkId: 908,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor (Vodafone) Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '06'
                        },
                        {
                          mcc: '240',
                          mnc: '24'
                        },
                        {
                          mcc: '240',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['SWEEP', 'SWECN']
                    },
                    {
                      networkId: 909,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telia Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SWETR']
                    }
                  ],
                  locationZoneId: 47747
                },
                {
                  id: 'prod_RULp88NsUdTM4T',
                  name: 'Sweden 5GB',
                  label: 'LOCAL',
                  description: 'Sweden 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 897,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'H3G Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '02'
                        },
                        {
                          mcc: '240',
                          mnc: '04'
                        }
                      ],
                      tadigs: ['SWEHU']
                    },
                    {
                      networkId: 907,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Tele2 Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '07'
                        },
                        {
                          mcc: '240',
                          mnc: '10'
                        }
                      ],
                      tadigs: ['SWEIQ', 'SWESM']
                    },
                    {
                      networkId: 908,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telenor (Vodafone) Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '06'
                        },
                        {
                          mcc: '240',
                          mnc: '24'
                        },
                        {
                          mcc: '240',
                          mnc: '08'
                        }
                      ],
                      tadigs: ['SWEEP', 'SWECN']
                    },
                    {
                      networkId: 909,
                      continent: 'Europe',
                      countryCode: 46,
                      countryName: 'Sweden',
                      countryIso2: 'se',
                      utcOffset: '+01:00',
                      operatorName: 'Telia Sweden',
                      mccMncs: [
                        {
                          mcc: '240',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['SWETR']
                    }
                  ],
                  locationZoneId: 47747
                },
                {
                  id: 'prod_RULpYxsVgAOcmf',
                  name: 'Switzerland',
                  label: 'LOCAL',
                  description:
                    'Switzerland 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfNW9Ma3ZXelVHQVhnWEpQVk9hZHZGZTNu00UsTXGjQ5',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 915,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Sunrise Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['CHEDX']
                    },
                    {
                      networkId: 918,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Salt Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CHEOR']
                    }
                  ],
                  locationZoneId: 47750
                },
                {
                  id: 'prod_RULpTmHdDvzWCw',
                  name: 'Switzerland 10GB',
                  label: 'LOCAL',
                  description:
                    'Switzerland 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 915,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Sunrise Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['CHEDX']
                    },
                    {
                      networkId: 918,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Salt Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CHEOR']
                    }
                  ],
                  locationZoneId: 47750
                },
                {
                  id: 'prod_RULpOQja2wqSw2',
                  name: 'Switzerland 20GB',
                  label: 'LOCAL',
                  description:
                    'Switzerland 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 915,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Sunrise Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['CHEDX']
                    },
                    {
                      networkId: 918,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Salt Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CHEOR']
                    }
                  ],
                  locationZoneId: 47750
                },
                {
                  id: 'prod_RULpdKfM3S2MBj',
                  name: 'Switzerland 3GB',
                  label: 'LOCAL',
                  description:
                    'Switzerland 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 915,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Sunrise Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['CHEDX']
                    },
                    {
                      networkId: 918,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Salt Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CHEOR']
                    }
                  ],
                  locationZoneId: 47750
                },
                {
                  id: 'prod_RULpAQ4SmLXmJz',
                  name: 'Switzerland 5GB',
                  label: 'LOCAL',
                  description:
                    'Switzerland 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 915,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Sunrise Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['CHEDX']
                    },
                    {
                      networkId: 918,
                      continent: 'Europe',
                      countryCode: 41,
                      countryName: 'Switzerland',
                      countryIso2: 'ch',
                      utcOffset: '+01:00',
                      operatorName: 'Salt Switzerland',
                      mccMncs: [
                        {
                          mcc: '228',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['CHEOR']
                    }
                  ],
                  locationZoneId: 47750
                },
                {
                  id: 'prod_RULpeKBCWA0Swu',
                  name: 'Thailand',
                  label: 'LOCAL',
                  description:
                    'Thailand 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfb25jRHVGSVNYVmFKS1RRcGhRYVFiaEp200O2TdT3dx',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 952,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'AIS Thailand',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['THAWN']
                    },
                    {
                      networkId: 956,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'DTAC Thailand ',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['THADT']
                    }
                  ],
                  locationZoneId: 47759
                },
                {
                  id: 'prod_RULpvFj6HgVSAt',
                  name: 'Thailand 10GB',
                  label: 'LOCAL',
                  description:
                    'Thailand 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 952,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'AIS Thailand',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['THAWN']
                    },
                    {
                      networkId: 956,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'DTAC Thailand ',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['THADT']
                    }
                  ],
                  locationZoneId: 47759
                },
                {
                  id: 'prod_RULpKRTzQYFIDC',
                  name: 'Thailand 20GB',
                  label: 'LOCAL',
                  description:
                    'Thailand 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 952,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'AIS Thailand',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['THAWN']
                    },
                    {
                      networkId: 956,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'DTAC Thailand ',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['THADT']
                    }
                  ],
                  locationZoneId: 47759
                },
                {
                  id: 'prod_RULpm4CSRQFNA3',
                  name: 'Thailand 3GB',
                  label: 'LOCAL',
                  description:
                    'Thailand 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 952,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'AIS Thailand',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['THAWN']
                    },
                    {
                      networkId: 956,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'DTAC Thailand ',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['THADT']
                    }
                  ],
                  locationZoneId: 47759
                },
                {
                  id: 'prod_RULp4tyTT59WUy',
                  name: 'Thailand 5GB',
                  label: 'LOCAL',
                  description:
                    'Thailand 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 952,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'AIS Thailand',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['THAWN']
                    },
                    {
                      networkId: 956,
                      continent: 'Asia',
                      countryCode: 66,
                      countryName: 'Thailand',
                      countryIso2: 'th',
                      utcOffset: '+07:00',
                      operatorName: 'DTAC Thailand ',
                      mccMncs: [
                        {
                          mcc: '520',
                          mnc: '05'
                        }
                      ],
                      tadigs: ['THADT']
                    }
                  ],
                  locationZoneId: 47759
                },
                {
                  id: 'prod_RULpjIKz2c3bw4',
                  name: 'Turkey',
                  label: 'LOCAL',
                  description:
                    'Turkey 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfNTZUQUxXMmhhNXNsMGV2UVc0U0Y4c3hV00s6PXyn3P',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 970,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'AVEA Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '04'
                        },
                        {
                          mcc: '286',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['TURIS', 'TURAC']
                    },
                    {
                      networkId: 971,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Turkcell Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['TURTC', 'TURTK']
                    },
                    {
                      networkId: 972,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Vodafone Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['TURTS']
                    }
                  ],
                  locationZoneId: 47765
                },
                {
                  id: 'prod_RULp0BY1Z5rNvw',
                  name: 'Turkey 10GB',
                  label: 'LOCAL',
                  description:
                    'Turkey 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 970,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'AVEA Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '04'
                        },
                        {
                          mcc: '286',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['TURIS', 'TURAC']
                    },
                    {
                      networkId: 971,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Turkcell Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['TURTC', 'TURTK']
                    },
                    {
                      networkId: 972,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Vodafone Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['TURTS']
                    }
                  ],
                  locationZoneId: 47765
                },
                {
                  id: 'prod_RULpgnqW8GvDaC',
                  name: 'Turkey 20GB',
                  label: 'LOCAL',
                  description:
                    'Turkey 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 970,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'AVEA Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '04'
                        },
                        {
                          mcc: '286',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['TURIS', 'TURAC']
                    },
                    {
                      networkId: 971,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Turkcell Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['TURTC', 'TURTK']
                    },
                    {
                      networkId: 972,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Vodafone Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['TURTS']
                    }
                  ],
                  locationZoneId: 47765
                },
                {
                  id: 'prod_RULpoEZ5q9g4k5',
                  name: 'Turkey 3GB',
                  label: 'LOCAL',
                  description:
                    'Turkey 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 970,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'AVEA Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '04'
                        },
                        {
                          mcc: '286',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['TURIS', 'TURAC']
                    },
                    {
                      networkId: 971,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Turkcell Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['TURTC', 'TURTK']
                    },
                    {
                      networkId: 972,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Vodafone Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['TURTS']
                    }
                  ],
                  locationZoneId: 47765
                },
                {
                  id: 'prod_RULpQ6jDj2J9Pd',
                  name: 'Turkey 5GB',
                  label: 'LOCAL',
                  description:
                    'Turkey 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 970,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'AVEA Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '04'
                        },
                        {
                          mcc: '286',
                          mnc: '03'
                        }
                      ],
                      tadigs: ['TURIS', 'TURAC']
                    },
                    {
                      networkId: 971,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Turkcell Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '01'
                        }
                      ],
                      tadigs: ['TURTC', 'TURTK']
                    },
                    {
                      networkId: 972,
                      continent: 'Asia',
                      countryCode: 90,
                      countryName: 'Turkey',
                      countryIso2: 'tr',
                      utcOffset: '+03:00',
                      operatorName: 'Vodafone Turkey',
                      mccMncs: [
                        {
                          mcc: '286',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['TURTS']
                    }
                  ],
                  locationZoneId: 47765
                },
                {
                  id: 'prod_RULpgZMfsMgbgZ',
                  name: 'United Arab Emirates',
                  label: 'LOCAL',
                  description:
                    'United Arab Emirates 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfa2F2YUxMZ01TbFE4RGpwUm9EeU5FWFg500mScia8Ck',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 997,
                      continent: 'Asia',
                      countryCode: 971,
                      countryName: 'United Arab Emirates',
                      countryIso2: 'ae',
                      utcOffset: '+04:00',
                      operatorName: 'Etisalat UAE',
                      mccMncs: [
                        {
                          mcc: '424',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ARETC']
                    }
                  ],
                  locationZoneId: 47780
                },
                {
                  id: 'prod_RULpKBVvex2cHp',
                  name: 'United Arab Emirates 10GB',
                  label: 'LOCAL',
                  description:
                    'United Arab Emirates 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 997,
                      continent: 'Asia',
                      countryCode: 971,
                      countryName: 'United Arab Emirates',
                      countryIso2: 'ae',
                      utcOffset: '+04:00',
                      operatorName: 'Etisalat UAE',
                      mccMncs: [
                        {
                          mcc: '424',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ARETC']
                    }
                  ],
                  locationZoneId: 47780
                },
                {
                  id: 'prod_RULpw9avUhab1y',
                  name: 'United Arab Emirates 20GB',
                  label: 'LOCAL',
                  description:
                    'United Arab Emirates 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 997,
                      continent: 'Asia',
                      countryCode: 971,
                      countryName: 'United Arab Emirates',
                      countryIso2: 'ae',
                      utcOffset: '+04:00',
                      operatorName: 'Etisalat UAE',
                      mccMncs: [
                        {
                          mcc: '424',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ARETC']
                    }
                  ],
                  locationZoneId: 47780
                },
                {
                  id: 'prod_RULpNNdfe80qX0',
                  name: 'United Arab Emirates 3GB',
                  label: 'LOCAL',
                  description:
                    'United Arab Emirates 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 997,
                      continent: 'Asia',
                      countryCode: 971,
                      countryName: 'United Arab Emirates',
                      countryIso2: 'ae',
                      utcOffset: '+04:00',
                      operatorName: 'Etisalat UAE',
                      mccMncs: [
                        {
                          mcc: '424',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ARETC']
                    }
                  ],
                  locationZoneId: 47780
                },
                {
                  id: 'prod_RULptyN2MDXbhJ',
                  name: 'United Arab Emirates 5GB',
                  label: 'LOCAL',
                  description:
                    'United Arab Emirates 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 997,
                      continent: 'Asia',
                      countryCode: 971,
                      countryName: 'United Arab Emirates',
                      countryIso2: 'ae',
                      utcOffset: '+04:00',
                      operatorName: 'Etisalat UAE',
                      mccMncs: [
                        {
                          mcc: '424',
                          mnc: '02'
                        }
                      ],
                      tadigs: ['ARETC']
                    }
                  ],
                  locationZoneId: 47780
                },
                {
                  id: 'prod_RULo4pMqJ9FGQk',
                  name: 'United Kingdom',
                  label: 'LOCAL',
                  description:
                    'United Kingdom 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfM2FMV3JZMmpJT2Jsa3RFZjVNVTZoaTNs00wFEcxj8L',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 1024,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'EE UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['GBRME', 'GBROR']
                    },
                    {
                      networkId: 1007,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'H3G UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '94'
                        },
                        {
                          mcc: '234',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['GBRHU']
                    },
                    {
                      networkId: 1015,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'O2 UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '10'
                        },
                        {
                          mcc: '234',
                          mnc: '02'
                        },
                        {
                          mcc: '234',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['GBRCN']
                    },
                    {
                      networkId: 1025,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '91'
                        },
                        {
                          mcc: '234',
                          mnc: '15'
                        }
                      ],
                      tadigs: ['GBRVF']
                    }
                  ],
                  locationZoneId: 47783
                },
                {
                  id: 'prod_RULoEARiwtbiFu',
                  name: 'United Kingdom 10GB',
                  label: 'LOCAL',
                  description:
                    'United Kingdom 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1024,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'EE UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['GBRME', 'GBROR']
                    },
                    {
                      networkId: 1007,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'H3G UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '94'
                        },
                        {
                          mcc: '234',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['GBRHU']
                    },
                    {
                      networkId: 1015,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'O2 UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '10'
                        },
                        {
                          mcc: '234',
                          mnc: '02'
                        },
                        {
                          mcc: '234',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['GBRCN']
                    },
                    {
                      networkId: 1025,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '91'
                        },
                        {
                          mcc: '234',
                          mnc: '15'
                        }
                      ],
                      tadigs: ['GBRVF']
                    }
                  ],
                  locationZoneId: 47783
                },
                {
                  id: 'prod_RULoaTu1uwm8R7',
                  name: 'United Kingdom 20GB',
                  label: 'LOCAL',
                  description:
                    'United Kingdom 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1024,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'EE UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['GBRME', 'GBROR']
                    },
                    {
                      networkId: 1007,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'H3G UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '94'
                        },
                        {
                          mcc: '234',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['GBRHU']
                    },
                    {
                      networkId: 1015,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'O2 UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '10'
                        },
                        {
                          mcc: '234',
                          mnc: '02'
                        },
                        {
                          mcc: '234',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['GBRCN']
                    },
                    {
                      networkId: 1025,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '91'
                        },
                        {
                          mcc: '234',
                          mnc: '15'
                        }
                      ],
                      tadigs: ['GBRVF']
                    }
                  ],
                  locationZoneId: 47783
                },
                {
                  id: 'prod_RULokIGGuY0uDd',
                  name: 'United Kingdom 3GB',
                  label: 'LOCAL',
                  description:
                    'United Kingdom 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 9.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1024,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'EE UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['GBRME', 'GBROR']
                    },
                    {
                      networkId: 1007,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'H3G UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '94'
                        },
                        {
                          mcc: '234',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['GBRHU']
                    },
                    {
                      networkId: 1015,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'O2 UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '10'
                        },
                        {
                          mcc: '234',
                          mnc: '02'
                        },
                        {
                          mcc: '234',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['GBRCN']
                    },
                    {
                      networkId: 1025,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '91'
                        },
                        {
                          mcc: '234',
                          mnc: '15'
                        }
                      ],
                      tadigs: ['GBRVF']
                    }
                  ],
                  locationZoneId: 47783
                },
                {
                  id: 'prod_RULoHvVGtOmOvO',
                  name: 'United Kingdom 5GB',
                  label: 'LOCAL',
                  description:
                    'United Kingdom 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 15.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1024,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'EE UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '30'
                        }
                      ],
                      tadigs: ['GBRME', 'GBROR']
                    },
                    {
                      networkId: 1007,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'H3G UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '94'
                        },
                        {
                          mcc: '234',
                          mnc: '20'
                        }
                      ],
                      tadigs: ['GBRHU']
                    },
                    {
                      networkId: 1015,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'O2 UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '10'
                        },
                        {
                          mcc: '234',
                          mnc: '02'
                        },
                        {
                          mcc: '234',
                          mnc: '11'
                        }
                      ],
                      tadigs: ['GBRCN']
                    },
                    {
                      networkId: 1025,
                      continent: 'Europe',
                      countryCode: 44,
                      countryName: 'United Kingdom',
                      countryIso2: 'gb',
                      utcOffset: '+00:00',
                      operatorName: 'Vodafone UK',
                      mccMncs: [
                        {
                          mcc: '234',
                          mnc: '91'
                        },
                        {
                          mcc: '234',
                          mnc: '15'
                        }
                      ],
                      tadigs: ['GBRVF']
                    }
                  ],
                  locationZoneId: 47783
                },
                {
                  id: 'prod_RULpASe5OLlNoD',
                  name: 'United States of America',
                  label: 'LOCAL',
                  description:
                    'United States Of America 1GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 3.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl:
                    'MDB8YWNjdF8xUVhQNHZHajlXOXU0NjVBfGZsX2xpdmVfbTJ0MDJscGJJTm9tY0hSMm1YSHdIY1B000VVV9CIij',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 1036,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'AT&T USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '680'
                        },
                        {
                          mcc: '310',
                          mnc: '70'
                        },
                        {
                          mcc: '310',
                          mnc: '560'
                        },
                        {
                          mcc: '310',
                          mnc: '410'
                        },
                        {
                          mcc: '310',
                          mnc: '380'
                        },
                        {
                          mcc: '310',
                          mnc: '150'
                        },
                        {
                          mcc: '310',
                          mnc: '980'
                        },
                        {
                          mcc: '310',
                          mnc: '280'
                        },
                        {
                          mcc: '310',
                          mnc: '41'
                        }
                      ],
                      tadigs: ['USACG', 'USAPB']
                    },
                    {
                      networkId: 1042,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'Verizon USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '13'
                        },
                        {
                          mcc: '310',
                          mnc: '281'
                        },
                        {
                          mcc: '310',
                          mnc: '486'
                        },
                        {
                          mcc: '311',
                          mnc: '270'
                        },
                        {
                          mcc: '310',
                          mnc: '286'
                        },
                        {
                          mcc: '310',
                          mnc: '275'
                        },
                        {
                          mcc: '311',
                          mnc: '480'
                        },
                        {
                          mcc: '310',
                          mnc: '12'
                        },
                        {
                          mcc: '310',
                          mnc: '485'
                        },
                        {
                          mcc: '310',
                          mnc: '110'
                        },
                        {
                          mcc: '310',
                          mnc: '285'
                        },
                        {
                          mcc: '310',
                          mnc: '274'
                        },
                        {
                          mcc: '310',
                          mnc: '390'
                        },
                        {
                          mcc: '310',
                          mnc: '279'
                        },
                        {
                          mcc: '310',
                          mnc: '484'
                        },
                        {
                          mcc: '310',
                          mnc: '910'
                        },
                        {
                          mcc: '310',
                          mnc: '284'
                        },
                        {
                          mcc: '310',
                          mnc: '489'
                        },
                        {
                          mcc: '310',
                          mnc: '273'
                        },
                        {
                          mcc: '310',
                          mnc: '289'
                        },
                        {
                          mcc: '310',
                          mnc: '04'
                        },
                        {
                          mcc: '310',
                          mnc: '278'
                        },
                        {
                          mcc: '310',
                          mnc: '483'
                        },
                        {
                          mcc: '310',
                          mnc: '890'
                        },
                        {
                          mcc: '310',
                          mnc: '283'
                        },
                        {
                          mcc: '310',
                          mnc: '488'
                        },
                        {
                          mcc: '310',
                          mnc: '272'
                        },
                        {
                          mcc: '310',
                          mnc: '288'
                        },
                        {
                          mcc: '310',
                          mnc: '277'
                        },
                        {
                          mcc: '310',
                          mnc: '482'
                        },
                        {
                          mcc: '310',
                          mnc: '590'
                        },
                        {
                          mcc: '310',
                          mnc: '282'
                        },
                        {
                          mcc: '310',
                          mnc: '487'
                        },
                        {
                          mcc: '310',
                          mnc: '271'
                        },
                        {
                          mcc: '310',
                          mnc: '287'
                        },
                        {
                          mcc: '310',
                          mnc: '276'
                        },
                        {
                          mcc: '310',
                          mnc: '481'
                        },
                        {
                          mcc: '311',
                          mnc: '48'
                        }
                      ],
                      tadigs: ['USAK4', 'USAKU', 'USAVZ']
                    }
                  ],
                  locationZoneId: 47786
                },
                {
                  id: 'prod_RULp1307FIQFSc',
                  name: 'United States of America 10GB',
                  label: 'LOCAL',
                  description:
                    'United States Of America 10GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 21.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1036,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'AT&T USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '680'
                        },
                        {
                          mcc: '310',
                          mnc: '70'
                        },
                        {
                          mcc: '310',
                          mnc: '560'
                        },
                        {
                          mcc: '310',
                          mnc: '410'
                        },
                        {
                          mcc: '310',
                          mnc: '380'
                        },
                        {
                          mcc: '310',
                          mnc: '150'
                        },
                        {
                          mcc: '310',
                          mnc: '980'
                        },
                        {
                          mcc: '310',
                          mnc: '280'
                        },
                        {
                          mcc: '310',
                          mnc: '41'
                        }
                      ],
                      tadigs: ['USACG', 'USAPB']
                    },
                    {
                      networkId: 1042,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'Verizon USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '13'
                        },
                        {
                          mcc: '310',
                          mnc: '281'
                        },
                        {
                          mcc: '310',
                          mnc: '486'
                        },
                        {
                          mcc: '311',
                          mnc: '270'
                        },
                        {
                          mcc: '310',
                          mnc: '286'
                        },
                        {
                          mcc: '310',
                          mnc: '275'
                        },
                        {
                          mcc: '311',
                          mnc: '480'
                        },
                        {
                          mcc: '310',
                          mnc: '12'
                        },
                        {
                          mcc: '310',
                          mnc: '485'
                        },
                        {
                          mcc: '310',
                          mnc: '110'
                        },
                        {
                          mcc: '310',
                          mnc: '285'
                        },
                        {
                          mcc: '310',
                          mnc: '274'
                        },
                        {
                          mcc: '310',
                          mnc: '390'
                        },
                        {
                          mcc: '310',
                          mnc: '279'
                        },
                        {
                          mcc: '310',
                          mnc: '484'
                        },
                        {
                          mcc: '310',
                          mnc: '910'
                        },
                        {
                          mcc: '310',
                          mnc: '284'
                        },
                        {
                          mcc: '310',
                          mnc: '489'
                        },
                        {
                          mcc: '310',
                          mnc: '273'
                        },
                        {
                          mcc: '310',
                          mnc: '289'
                        },
                        {
                          mcc: '310',
                          mnc: '04'
                        },
                        {
                          mcc: '310',
                          mnc: '278'
                        },
                        {
                          mcc: '310',
                          mnc: '483'
                        },
                        {
                          mcc: '310',
                          mnc: '890'
                        },
                        {
                          mcc: '310',
                          mnc: '283'
                        },
                        {
                          mcc: '310',
                          mnc: '488'
                        },
                        {
                          mcc: '310',
                          mnc: '272'
                        },
                        {
                          mcc: '310',
                          mnc: '288'
                        },
                        {
                          mcc: '310',
                          mnc: '277'
                        },
                        {
                          mcc: '310',
                          mnc: '482'
                        },
                        {
                          mcc: '310',
                          mnc: '590'
                        },
                        {
                          mcc: '310',
                          mnc: '282'
                        },
                        {
                          mcc: '310',
                          mnc: '487'
                        },
                        {
                          mcc: '310',
                          mnc: '271'
                        },
                        {
                          mcc: '310',
                          mnc: '287'
                        },
                        {
                          mcc: '310',
                          mnc: '276'
                        },
                        {
                          mcc: '310',
                          mnc: '481'
                        },
                        {
                          mcc: '311',
                          mnc: '48'
                        }
                      ],
                      tadigs: ['USAK4', 'USAKU', 'USAVZ']
                    }
                  ],
                  locationZoneId: 47786
                },
                {
                  id: 'prod_RULp48jrNdCDQl',
                  name: 'United States of America 20GB',
                  label: 'LOCAL',
                  description:
                    'United States Of America 20GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 32.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1036,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'AT&T USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '680'
                        },
                        {
                          mcc: '310',
                          mnc: '70'
                        },
                        {
                          mcc: '310',
                          mnc: '560'
                        },
                        {
                          mcc: '310',
                          mnc: '410'
                        },
                        {
                          mcc: '310',
                          mnc: '380'
                        },
                        {
                          mcc: '310',
                          mnc: '150'
                        },
                        {
                          mcc: '310',
                          mnc: '980'
                        },
                        {
                          mcc: '310',
                          mnc: '280'
                        },
                        {
                          mcc: '310',
                          mnc: '41'
                        }
                      ],
                      tadigs: ['USACG', 'USAPB']
                    },
                    {
                      networkId: 1042,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'Verizon USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '13'
                        },
                        {
                          mcc: '310',
                          mnc: '281'
                        },
                        {
                          mcc: '310',
                          mnc: '486'
                        },
                        {
                          mcc: '311',
                          mnc: '270'
                        },
                        {
                          mcc: '310',
                          mnc: '286'
                        },
                        {
                          mcc: '310',
                          mnc: '275'
                        },
                        {
                          mcc: '311',
                          mnc: '480'
                        },
                        {
                          mcc: '310',
                          mnc: '12'
                        },
                        {
                          mcc: '310',
                          mnc: '485'
                        },
                        {
                          mcc: '310',
                          mnc: '110'
                        },
                        {
                          mcc: '310',
                          mnc: '285'
                        },
                        {
                          mcc: '310',
                          mnc: '274'
                        },
                        {
                          mcc: '310',
                          mnc: '390'
                        },
                        {
                          mcc: '310',
                          mnc: '279'
                        },
                        {
                          mcc: '310',
                          mnc: '484'
                        },
                        {
                          mcc: '310',
                          mnc: '910'
                        },
                        {
                          mcc: '310',
                          mnc: '284'
                        },
                        {
                          mcc: '310',
                          mnc: '489'
                        },
                        {
                          mcc: '310',
                          mnc: '273'
                        },
                        {
                          mcc: '310',
                          mnc: '289'
                        },
                        {
                          mcc: '310',
                          mnc: '04'
                        },
                        {
                          mcc: '310',
                          mnc: '278'
                        },
                        {
                          mcc: '310',
                          mnc: '483'
                        },
                        {
                          mcc: '310',
                          mnc: '890'
                        },
                        {
                          mcc: '310',
                          mnc: '283'
                        },
                        {
                          mcc: '310',
                          mnc: '488'
                        },
                        {
                          mcc: '310',
                          mnc: '272'
                        },
                        {
                          mcc: '310',
                          mnc: '288'
                        },
                        {
                          mcc: '310',
                          mnc: '277'
                        },
                        {
                          mcc: '310',
                          mnc: '482'
                        },
                        {
                          mcc: '310',
                          mnc: '590'
                        },
                        {
                          mcc: '310',
                          mnc: '282'
                        },
                        {
                          mcc: '310',
                          mnc: '487'
                        },
                        {
                          mcc: '310',
                          mnc: '271'
                        },
                        {
                          mcc: '310',
                          mnc: '287'
                        },
                        {
                          mcc: '310',
                          mnc: '276'
                        },
                        {
                          mcc: '310',
                          mnc: '481'
                        },
                        {
                          mcc: '311',
                          mnc: '48'
                        }
                      ],
                      tadigs: ['USAK4', 'USAKU', 'USAVZ']
                    }
                  ],
                  locationZoneId: 47786
                },
                {
                  id: 'prod_RULpl0B6pYFfx1',
                  name: 'United States of America 3GB',
                  label: 'LOCAL',
                  description:
                    'United States Of America 3GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 10.99,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1036,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'AT&T USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '680'
                        },
                        {
                          mcc: '310',
                          mnc: '70'
                        },
                        {
                          mcc: '310',
                          mnc: '560'
                        },
                        {
                          mcc: '310',
                          mnc: '410'
                        },
                        {
                          mcc: '310',
                          mnc: '380'
                        },
                        {
                          mcc: '310',
                          mnc: '150'
                        },
                        {
                          mcc: '310',
                          mnc: '980'
                        },
                        {
                          mcc: '310',
                          mnc: '280'
                        },
                        {
                          mcc: '310',
                          mnc: '41'
                        }
                      ],
                      tadigs: ['USACG', 'USAPB']
                    },
                    {
                      networkId: 1042,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'Verizon USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '13'
                        },
                        {
                          mcc: '310',
                          mnc: '281'
                        },
                        {
                          mcc: '310',
                          mnc: '486'
                        },
                        {
                          mcc: '311',
                          mnc: '270'
                        },
                        {
                          mcc: '310',
                          mnc: '286'
                        },
                        {
                          mcc: '310',
                          mnc: '275'
                        },
                        {
                          mcc: '311',
                          mnc: '480'
                        },
                        {
                          mcc: '310',
                          mnc: '12'
                        },
                        {
                          mcc: '310',
                          mnc: '485'
                        },
                        {
                          mcc: '310',
                          mnc: '110'
                        },
                        {
                          mcc: '310',
                          mnc: '285'
                        },
                        {
                          mcc: '310',
                          mnc: '274'
                        },
                        {
                          mcc: '310',
                          mnc: '390'
                        },
                        {
                          mcc: '310',
                          mnc: '279'
                        },
                        {
                          mcc: '310',
                          mnc: '484'
                        },
                        {
                          mcc: '310',
                          mnc: '910'
                        },
                        {
                          mcc: '310',
                          mnc: '284'
                        },
                        {
                          mcc: '310',
                          mnc: '489'
                        },
                        {
                          mcc: '310',
                          mnc: '273'
                        },
                        {
                          mcc: '310',
                          mnc: '289'
                        },
                        {
                          mcc: '310',
                          mnc: '04'
                        },
                        {
                          mcc: '310',
                          mnc: '278'
                        },
                        {
                          mcc: '310',
                          mnc: '483'
                        },
                        {
                          mcc: '310',
                          mnc: '890'
                        },
                        {
                          mcc: '310',
                          mnc: '283'
                        },
                        {
                          mcc: '310',
                          mnc: '488'
                        },
                        {
                          mcc: '310',
                          mnc: '272'
                        },
                        {
                          mcc: '310',
                          mnc: '288'
                        },
                        {
                          mcc: '310',
                          mnc: '277'
                        },
                        {
                          mcc: '310',
                          mnc: '482'
                        },
                        {
                          mcc: '310',
                          mnc: '590'
                        },
                        {
                          mcc: '310',
                          mnc: '282'
                        },
                        {
                          mcc: '310',
                          mnc: '487'
                        },
                        {
                          mcc: '310',
                          mnc: '271'
                        },
                        {
                          mcc: '310',
                          mnc: '287'
                        },
                        {
                          mcc: '310',
                          mnc: '276'
                        },
                        {
                          mcc: '310',
                          mnc: '481'
                        },
                        {
                          mcc: '311',
                          mnc: '48'
                        }
                      ],
                      tadigs: ['USAK4', 'USAKU', 'USAVZ']
                    }
                  ],
                  locationZoneId: 47786
                },
                {
                  id: 'prod_RULpwZsWVpj9hs',
                  name: 'United States of America 5GB',
                  label: 'LOCAL',
                  description:
                    'United States Of America 5GB, Valid for 30 days after first connecting to the supported network.',
                  validityDays: 30,
                  price: 16.49,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: true,
                  operators: [
                    {
                      networkId: 1036,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'AT&T USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '680'
                        },
                        {
                          mcc: '310',
                          mnc: '70'
                        },
                        {
                          mcc: '310',
                          mnc: '560'
                        },
                        {
                          mcc: '310',
                          mnc: '410'
                        },
                        {
                          mcc: '310',
                          mnc: '380'
                        },
                        {
                          mcc: '310',
                          mnc: '150'
                        },
                        {
                          mcc: '310',
                          mnc: '980'
                        },
                        {
                          mcc: '310',
                          mnc: '280'
                        },
                        {
                          mcc: '310',
                          mnc: '41'
                        }
                      ],
                      tadigs: ['USACG', 'USAPB']
                    },
                    {
                      networkId: 1042,
                      continent: 'North America',
                      countryCode: 1,
                      countryName: 'United States',
                      countryIso2: 'us',
                      utcOffset: '-06:00',
                      operatorName: 'Verizon USA',
                      mccMncs: [
                        {
                          mcc: '310',
                          mnc: '13'
                        },
                        {
                          mcc: '310',
                          mnc: '281'
                        },
                        {
                          mcc: '310',
                          mnc: '486'
                        },
                        {
                          mcc: '311',
                          mnc: '270'
                        },
                        {
                          mcc: '310',
                          mnc: '286'
                        },
                        {
                          mcc: '310',
                          mnc: '275'
                        },
                        {
                          mcc: '311',
                          mnc: '480'
                        },
                        {
                          mcc: '310',
                          mnc: '12'
                        },
                        {
                          mcc: '310',
                          mnc: '485'
                        },
                        {
                          mcc: '310',
                          mnc: '110'
                        },
                        {
                          mcc: '310',
                          mnc: '285'
                        },
                        {
                          mcc: '310',
                          mnc: '274'
                        },
                        {
                          mcc: '310',
                          mnc: '390'
                        },
                        {
                          mcc: '310',
                          mnc: '279'
                        },
                        {
                          mcc: '310',
                          mnc: '484'
                        },
                        {
                          mcc: '310',
                          mnc: '910'
                        },
                        {
                          mcc: '310',
                          mnc: '284'
                        },
                        {
                          mcc: '310',
                          mnc: '489'
                        },
                        {
                          mcc: '310',
                          mnc: '273'
                        },
                        {
                          mcc: '310',
                          mnc: '289'
                        },
                        {
                          mcc: '310',
                          mnc: '04'
                        },
                        {
                          mcc: '310',
                          mnc: '278'
                        },
                        {
                          mcc: '310',
                          mnc: '483'
                        },
                        {
                          mcc: '310',
                          mnc: '890'
                        },
                        {
                          mcc: '310',
                          mnc: '283'
                        },
                        {
                          mcc: '310',
                          mnc: '488'
                        },
                        {
                          mcc: '310',
                          mnc: '272'
                        },
                        {
                          mcc: '310',
                          mnc: '288'
                        },
                        {
                          mcc: '310',
                          mnc: '277'
                        },
                        {
                          mcc: '310',
                          mnc: '482'
                        },
                        {
                          mcc: '310',
                          mnc: '590'
                        },
                        {
                          mcc: '310',
                          mnc: '282'
                        },
                        {
                          mcc: '310',
                          mnc: '487'
                        },
                        {
                          mcc: '310',
                          mnc: '271'
                        },
                        {
                          mcc: '310',
                          mnc: '287'
                        },
                        {
                          mcc: '310',
                          mnc: '276'
                        },
                        {
                          mcc: '310',
                          mnc: '481'
                        },
                        {
                          mcc: '311',
                          mnc: '48'
                        }
                      ],
                      tadigs: ['USAK4', 'USAKU', 'USAVZ']
                    }
                  ],
                  locationZoneId: 47786
                },
                {
                  id: 'prod_RULpFTNe79licG',
                  name: 'Vietnam',
                  label: 'LOCAL',
                  description: 'Vietnam ',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 1134,
                      continent: 'Asia',
                      countryCode: 84,
                      countryName: 'Vietnam',
                      countryIso2: 'vn',
                      utcOffset: '+07:00',
                      operatorName: 'Viettel Vietnam',
                      mccMncs: [
                        {
                          mcc: '452',
                          mnc: '08'
                        },
                        {
                          mcc: '452',
                          mnc: '04'
                        },
                        {
                          mcc: '452',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['VNMVT']
                    }
                  ],
                  locationZoneId: 47801
                },
                {
                  id: 'prod_RULpItmZwJ8r0P',
                  name: 'Vietnam 10GB',
                  label: 'LOCAL',
                  description: 'Vietnam 10GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 1.073741824e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 1134,
                      continent: 'Asia',
                      countryCode: 84,
                      countryName: 'Vietnam',
                      countryIso2: 'vn',
                      utcOffset: '+07:00',
                      operatorName: 'Viettel Vietnam',
                      mccMncs: [
                        {
                          mcc: '452',
                          mnc: '08'
                        },
                        {
                          mcc: '452',
                          mnc: '04'
                        },
                        {
                          mcc: '452',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['VNMVT']
                    }
                  ],
                  locationZoneId: 47801
                },
                {
                  id: 'prod_RULpKghPmuZwCe',
                  name: 'Vietnam 20GB',
                  label: 'LOCAL',
                  description: 'Vietnam 20GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 2.147483648e10,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 1134,
                      continent: 'Asia',
                      countryCode: 84,
                      countryName: 'Vietnam',
                      countryIso2: 'vn',
                      utcOffset: '+07:00',
                      operatorName: 'Viettel Vietnam',
                      mccMncs: [
                        {
                          mcc: '452',
                          mnc: '08'
                        },
                        {
                          mcc: '452',
                          mnc: '04'
                        },
                        {
                          mcc: '452',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['VNMVT']
                    }
                  ],
                  locationZoneId: 47801
                },
                {
                  id: 'prod_RULpi1V5qxkWfa',
                  name: 'Vietnam 3GB',
                  label: 'LOCAL',
                  description: 'Vietnam 3GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 3.221225472e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 1134,
                      continent: 'Asia',
                      countryCode: 84,
                      countryName: 'Vietnam',
                      countryIso2: 'vn',
                      utcOffset: '+07:00',
                      operatorName: 'Viettel Vietnam',
                      mccMncs: [
                        {
                          mcc: '452',
                          mnc: '08'
                        },
                        {
                          mcc: '452',
                          mnc: '04'
                        },
                        {
                          mcc: '452',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['VNMVT']
                    }
                  ],
                  locationZoneId: 47801
                },
                {
                  id: 'prod_RULpUNatndSbxA',
                  name: 'Vietnam 5GB',
                  label: 'LOCAL',
                  description: 'Vietnam 5GB',
                  validityDays: 30,
                  price: 0.0,
                  currency: 'usd',
                  iconUrl: null,
                  colorHex: '#ffffff',
                  icon: '',
                  backgroundColorHex: '#0976ba',
                  backgroundImageUrl: '',
                  data: 5.36870912e9,
                  hideDestinations: false,
                  operators: [
                    {
                      networkId: 1134,
                      continent: 'Asia',
                      countryCode: 84,
                      countryName: 'Vietnam',
                      countryIso2: 'vn',
                      utcOffset: '+07:00',
                      operatorName: 'Viettel Vietnam',
                      mccMncs: [
                        {
                          mcc: '452',
                          mnc: '08'
                        },
                        {
                          mcc: '452',
                          mnc: '04'
                        },
                        {
                          mcc: '452',
                          mnc: '06'
                        }
                      ],
                      tadigs: ['VNMVT']
                    }
                  ],
                  locationZoneId: 47801
                }
              ]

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

                const showSuggestions = (query: string = '') => {
                  if (query.length < 2) {
                    dropdownList.classList.add('hidden')
                    return
                  }

                  // const filtered = products.filter((product: Product) =>
                  //   product.name.toLowerCase().includes(query.toLowerCase())
                  // )
                  const filtered = products.filter(product => {
                    const searchQuery = query.toLowerCase()

                    const operator = product.operators?.[0]

                    if (!operator) return false

                    // Check if query matches countryName or countryIso2
                    return (
                      operator.countryName
                        ?.toLowerCase()
                        .includes(searchQuery) ||
                      operator.countryIso2?.toLowerCase().includes(searchQuery)
                    )
                  })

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
                      dropdownList.classList.add('hidden')

                      // Open product page in new tab
                      if (productId) {
                        window.open(
                          `https://portal.whoopgo.com/plan/${productId}`,
                          '_blank'
                        )
                      }
                    })
                  })
                }

                let timeoutId: number

                // Debounced input handler
                searchInput.addEventListener('input', e => {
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
                        <span style="
                          font-size: 56px; 
                          font-style: normal; 
                          font-weight: 800;
                          line-height: 120%;
                          letter-spacing: -1.68px; 
                          color: black;">What's the point of</span> 
                        <span style="
                          font-size: 56px; 
                          font-style: normal; 
                          font-weight: 800;
                          line-height: 120%;
                          letter-spacing: -1.68px; 
                          color: #E16D38;">going to Spain</span> 
                        <span style="
                          font-size: 56px; 
                          font-style: normal; 
                          font-weight: 800; /* Bold for strong emphasis */
                          line-height: 120%;
                          letter-spacing: -1.68px; 
                          color: black;">if nobody knows?</span>
                  `,
                    subtitle: `
                          <span style="
                            font-size: 24px;
                            font-style: normal;
                            font-weight: 400;
                            line-height: 130%;
                            letter-spacing: -0.48px;
                            color: black;">Post. DM. Share. Text.</span><br>
                          <span style="
                            font-size: 24px;
                            font-style: normal;
                            font-weight: 400;
                            line-height: 130%;
                            letter-spacing: -0.48px;
                            color: black;">Do it all with </span>
                          <span style="
                            font-size: 24px;
                            font-style: normal;
                            font-weight: 600;
                            line-height: 130%;
                            letter-spacing: -0.48px;
                            color: black;">Whoop </span>
                          <span style="
                            font-size: 24px;
                            font-style: normal;
                            font-weight: 600;
                            line-height: 130%;
                            color: #E16D38;">e</span><span style="
                            font-size: 24px;
                            font-style: normal;
                            font-weight: 600;
                            line-height: 130%;
                            color: black;">Sim Data.</span>
                `
                  },

                  {
                    title: `
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: black;">Facetime from</span> 
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: #E16D38;">France</span>
                            `,
                    subtitle: `
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 400; 
                                line-height: 120%; 
                                color: black;">Go ahead! You're on the</span> 
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                color: black;">Worldwide</span> 
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                color: #E16D38;">eSIM</span> 
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 400; 
                                line-height: 120%; 
                                color: black;">from</span> 
                                <svg width="258" height="76" viewBox="0 0 258 76" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                                <rect width="258" height="76" fill="url(#pattern0_6234_2434)"/>
                                <defs>
                                <pattern id="pattern0_6234_2434" patternContentUnits="objectBoundingBox" width="1" height="1">
                                <use xlink:href="#image0_6234_2434" transform="matrix(0.00363671 0 0 0.0123457 -0.00186621 0)"/>
                                </pattern>
                                <image id="image0_6234_2434" width="276" height="81" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARQAAABRCAYAAAATklkSAAAACXBIWXMAAAsSAAALEgHS3X78AAAWmklEQVR4nO2df3hU1ZnHv8EMSWYymZkkEIIxmeQmgZACAbKNtlUGNWrrutK6wV9bia1c++OpSFfXtrursbpqd1vRrW119JGwrYuW1YbVaitqB9uKdFNIgMiPMMkAkRAgkxluJiEkkP3jnoFhmB/n3HtmJoTzeZ558uTOuec9k8z93vOe877vTRsfH4dAIBDwYEqqByAQCCYPQlAEAgE3hKAIBAJuCEERCATcEIIiEAi4IQRFIBBwQwiKQCDghhAUgUDADSEoAoGAG+mpHoBAIEguiizZADQAeM/sdHfx7FsIikBwkaDIUhmAh6CKiQ1APQAhKAKBgB5FlhoAyACuDXurjLctISgCwSSEuDUyeUUTDhtvu0JQBIJJhCJLi6CKSNCticUi3vaFoAgEkwBFloIiEu7WxELMUFhQZMludro9qR6HQJAIKN2aWHCfoUz2OJQ2RZaaUz0IgYAniiwtUmTpBQBeAE9B++Iq9xnKZBcUC4DliizZUz0QgYAjT0GdlehGkSUWFykuk11QgjSlegACAUfeS/UAonGxCIqYpQgmE3/l2BfXdZSLRVAAMUsRTB54CgrXdZSLSVDELEUwKTA73QPgJypihqKDplQPQCDgBC9B4Rp+f7EJipilCCYLvJL6hKDo5JlUD0Ag4AC3nR6ShcyFi1FQblZkyZHqQQgEejA73TwXZoWg6KQp1QMQCDjAa5bCbWH2YhWUxWKWIpgE8JylcGFSJwfGoQmAI8VjEExM7OQViivpowCsAGoiHHeRnxNu6/hiFpTFiiw5zE63K9UDEaSUms6ewVuO+UauGBwetRzqP5HrDZw0bDvguyzYwJplGFxktx3Jt0wdMmWm+wtsWR1VdvM68BUZKwBHR7f/rv19Q+bR0dMlvsDoJe/vOnLO+kboWCzyByOzO/8LWdt/i9P9R/XY5hbcljY+Ps6rrwmHIkvxPtwms9PtSMZYBBMK+y6P8v2eo4GF27p9pW/vOZq3JTBCfXKRIR0NZXmBz8/O655TYjlUOtP0EIA2jWNxbN078ODBvqGKd3f0Vbx8wMt0cp0pA9+sNqA2348Zrv/A6Z5uTYMwO91pmk4M42IXFABYEmmWosiSFapLFGnK2QagjWetFWKvhrysEZp4AHgSOaNSZClo3x6liQvq5/ZdoPatHd3+l3cfUBb99MPuYhYRiUaRIR0r5s7ov37hjL2G9ClPzrHnvEl5qqN9n++JNz7qKf/vzmPTekbHdI/j8QWZuCqtFdnvrNbSRS6JwNVFTEEhX/L7Gfp7Jt4/m6FP2r4aEfkCBIBHKOycM0shi7VNABZTnNtOxtlM0fY8QsbfCGA+w6kbALQAaNF7cSuytBRA8GWhPK0d6sX9jF5RTZb9o76TP9juHljx2Nt77TyEJBKrZhUEbr3ysu3zy60/QHR3yNp9KPDz37UevuG7H3Vzr0dyu20Kmq42IPeVb2F8aIjl1Hqz06171yieoDgA/IGhv0fNTndTrAaKLDWB7kJfa3a6G+P01QhgDd3QYrIE6qzjGQDLNZy/H0Aj7eyBCIlWW6H4ST9xxTfCGBqhCmeJzjGsBdDEKixJtG/tPhR4bfX/7v3ci57+bJ22qPj4ntrO+eXWyghv1bTu9r70ww17Fm0cCCTMfr3NhOeuHoPtxUaW05aZne71em3H3DYmF4ifoT8Hpza8+4pHE9Q7itYLvATAH8hFEhNFlu6H6r7oFRNAvaM/ArUynYPmBEWWahRZaoMqxHovZkD9HN3kRjHR7Ftbd3vfW/nL7dclS0wAYEA5eST82Cee4zdt+OOnv779le0JFRMA2DgQQNMHoxj84iqW07gEt9HEobQw9BfTTSB3ZhpXAgBKKPJuHJR9xWMx2FyOaKyJJiqKLFlJOcrVoJ/a0xIUtJhpBWRsLvD5rOE8oshSG/kfTwT7NZu2HdmSjAs4lDpTBnJMhi2hx3qPnfh2d+/gmtt+u6tC71oJLesGTuMvmIcpedNoT5mQgoI4d8pY7zG1J2LD4w7HmzVkcfEM5EvuAp9ZSSxWRquhG+Ie8hazUOYD8IR//mTbH/7xLVdu2nbktXve+KQyWRdwkHnTsgcXVtpCF2ZrNrUfefjvN3ySl9SBAHhg62l4Hd+hbZ40QXEx9unQ+F4klnLsK5k0h/3uQmLuypFYHi4qHNeaaLAAcIXOLpNpP81otBz67Df+kAoxAYBrqqf34uw1Y23d7f3N3Rv3Tk/6QAD0jI6hJ7MSaUYjTfPkCApZ7NvA0KdD43uJ7iuZzCe7FyBuSLLEJMhyslYT3IpNlpgEsYDMbMmMNWn2la88hlWbsy/RIyYNBTl4dGFR//OO8q7nHeVdP72yrLehIAdFhvhxoJZsw5n1k/Z9vrdvf2W7XcsYigzpWDWrIPC8o7zra8W5WroAAPxi6zhGy6+gacpFUKjiUMiXk3Zz2292us/zo8kdS0vUzQKz031e0JAiSx5MTJcnyFqoMxWWXTLeLCFjSNXfaS1U4U+K/ZEljfjxwDV49gDTdikAVURuvbxoZ2Fe1oFcc8Y6e6HxT1AXzwESit/R7b/PczhQ8cKH+z8TaV2myJCOdXfO+2Xt7Ny7OnsGH3vi9V0rX+31m1nH8vTnSgeumpvvqi61/BBAm6d36B+O+U88dvsr2+1ahHLvkj5YX3+Ypmmt3ixm2tD7FtALikWRpZoIIuCgHtX5553T1wRePwnFgdTPolqQ2DWLeCR6zegMU/Km4c+Zi5nFpMiQjueXVnmKC0y/qijK/tcozTwAPNWlFld1qQULKnLf/OdXdiwOF4srco2onZ37MgD7J93+W7WIyZr6yiPzJOs9oQFy9kLjr+yFxp3/8nn7699w7WOeSRwZmho1UCsM3XExVNnGZI+/naFfB+UxGiKto2jtK5mUIPWil0oxSSoHb3gCD2w9zXROvc2Et1bUtl+zqGBBDDE5j5n5mTd9+3ppb/jxa6qmdwFo6+j2P73a1VXBNBioYlJaaGqIEm3bNrfMspu1TwBAVg5tS91JgizlC1h2exyUx2iItM0cKRyeF/sB3A3VXVhAfq5NoL1I9lcRu6Xk5ypyPBn4ATyLcz//l5G8vwGz/dN1N6O5IxMs7sANudnHn/3qvHWzirNrADBHG1+ab1zTUHDuhVpSYOwFYG3dMzCfNRr3tkKLsmhWrrNuTt6H0drkmjPWhdukoWc4i/kcrbBkG7eALsIVCBMPsjCo+W4dISvYEaWpXtoBOCJEnboUWXIhsYuLfqgRn+GxJB6QMHPGtSwtbIAa8RvpAmshC8zNSNwisyb7+8uX4tl36F2depsJjzdUvV8603SH1oEW5mf+9r4vlt99m2/kTP5LjsmwvaPb//Tjf/YwuyUP/F3lwXizJHuhcWeRNSuAvuMmLWOm4FoAP9LTAfUMhayJ0N4lLWGxCA6WQUXgjNtDYjoS9YVeGi2EneTrbEqQXUAVspiBaeT9uxNkf63Z6Y76+Yn9Nqj/Sxb3N6H2hy9fhh9vzaQ2UmRIx5PL5nxSXWr5ip7BAvDUzs6t/dLlhfXB18JK22OewwHm4LVVswoCaWlp36No2jar0NynbbhUJGcNJQStbo8jSptU9BWNdop8lOYE2V4VaScrEkTYHuVsvz1e3lSIfR/UZMYJYd8r1WN933FqQ09dW36gutRyI+sAaeg9duLO1z7u+QzreV+54tLdDFnKzEzLOkXbVPcaCmuBJReAlZRtHThbYd7BaCec+YosWcmXSW9f0aC5oF0JsLs/3swkAs9AzdjmtejKklEOs9PdpsjSWvDbxdFkf2zeNct/7TaDNt2soSAHfzM7twVnt4NrXNuOPDc0cmqYabQRmG7NsJmNU9NZxA1Q3a8Mw5TXKJs7/tLlZXanMoaPUbdVZMmmp4wBk6CYne4WRZb8oPsiO4AzgU08vvgOqDMkB4e+IuGJ18DsdHsUWeJtt5n1BLPT7VNkqQV8Luj9Gmus8MiW1mXfO++W5U++TZ+7+nWHfW9xgfHMOuAOt6/+6Xfdn+eR6/PqjVWd2cZRA+t5d9ReemSuZH2Rtr0ywh6Hkm1kuswXQUfxay1FqmndnuA6ioOiLU0k7lLG9ZNE+PmJwKXxPKYcK972aV20BNr3HBiiCikHoCbtlc7M/h1CdnQGh09dzytxsG5OXvaG/zuUz3rejNzMTlDuMrXu9n5ts5c9aC9jmKo85HtQSxjoqomiRVBcDG0doBOUJo59BWlmaHshwqtqmkfHuTxEW6t9x5pdGdSN76vLDxQXGM/ZIRscHuXiMhYZ0jEjL7PwnU/9zCUSsrPSqZ8AODo2PpN1wbehIAczev4Y7e0BqLs6ktnprk94PZQosC7MxitX0E7udvG+nCVgWwzkdQcXTEC27h1YwbJeUW49eRznipd954HjBTzGcl1hDg73n+jVcrHXzs59g7a9VxlhHu+ds8cxtu+8yWQXgHuhCsn3zE43r8easgsKWRil3T69maKNi/ykEQCa/gDVL/dQtk01lFHR52HnZF9PkCCP7XtN9o8H2GYXmYHec+b9nt6hL4RWttfD1dXTD+zo8n3Ket6CYutB0Be3dvy+vc/OaqMw7WhoKcj1UEs9Sman2xlt8VWRpWsVWbqW1Rag/UFfPO/+rrCfPLiQZieOJJ/HpZ9gNnWq7Pu9/lm0bRsKclDqb20NPeZVRm5n3ZGJRl7O1IOH+k8wpwTnmqaOgtLl27p34EFWl6rOlAGbf88JAN+DOhuJuUaiyJKsyFIrgI0AGlhsBZkwgsK5mnszx74STWOsKmeRIO15XdAWmtKVEUilfevJQR99NBuANGPOjtDfWWc4sai8LCfNGzjJvMNzySVpJyibWnv7h4tZXapls7IHLrv1H6vMTvePork1iiyVKbL0kCJLXgAv4GwsiqaYFE2CoiFZMBrtYZGRPCJR/Rx3IJKBBezPWm4C38S/JhZRI6EAPDOJmeyPvfufjW92jTPdrdOvu++c78T+vqFClvOj0VCQA4spfbsW96lshokqm3GH27dCS8DcZ+eVdCHKDIi4NS8AcAN4CudHySZPUAguHedG64PHzOdCcneCrKS9S5N2tMGFtJSAclZHQgF4/42Z7I9u3/S4TnuOgcBoWUNBDsJfNEWUQrmqMr/XlJX+ey2D6Px0kGbf2zoyevpbrO7ZCnve4KX5xnNyzxRZshG3xg3VrZFj9aHIErOo6HkUaTP0f7HDv5gunf1F6vNCIViLtilSPgu5gzeBv5gEuZlUo2+MNsMj6ybNSExZBHr746eZkuM2e4fQ0e2/r7rU4iKHPPffUrEkvN3h/hPL5Ze2NfYM0LsWJdONn0LjFn7f8RMWqIvrnmhtOrr9Lz+wvsPO2vddjpI9hfmZPwNUtwaqeMhgy9dZBMbnJ2sWFBL+vB86sojD101In7SRuNFwxW0xcVkJdU2lBern8ED9wjnA9iAsrcwHsE2RpQ1Qdx9c5HjQfqJLWVLbL7ekAZRpcj2jYzjmG6kOOeRBhIt4QBltYg10y84y+AH4tGQB/6l7IO/LPYNfj5ZlvMPte3DdhwevYy2FEJydKLLUAHVxVdMCKzQkC+p9WLoL2n3paOslLtBvD4ezIVGPyUwiFqh/06RVO4vAzeRFW64iqfbHOrdjfjlb+s1P3nVXVlyW8+bM/MyborXpGxhmuh7qTBnIt2ZsRjALeE8fU57NxoEADh0dWlZRlP0ThM1ydrh9D27Z7V21ek8fk0gVGdJxT226P/sH1d+F/jqxzOUM9KyhAPrcCxfjcRouVHcnUbA8pO2CoiiLTVA2DgTw3JudS3Z5FBeixPCwLtR+rsgaqCjKfh0A8i1T2WPiATzy1p7Kjm7/n3F2+3xp+z7fRy9u7H74O3/sYl44/rclpUelt1ddCj5Fp5O6hsKaLBiOK8pxlvq1tH2mik2gf7AZb/xQg8ZakPyq+wnHBj8AttCP1Xv6TOu7+hevmDuj9QtV+b2+wOjh0hnZhu7Dg6PGjEuy3t91hOkirCvPPQQSmJZrzugDwLwTsyUwgqUvb5vTUJb31qxCc99furxl7/YeZ6o+F+S2QotyefW0dadf7f5b8BEUG2v2sV6XB9DookSLOyEZvVrWZmjqmSQbF3mlwnVoJH/LRjKGSVVfdua+N7Gy+JvMRal7RsfwyNaePGztyYMGAQgl9JEZ9hmm39TbTNdoSTbsGR3D6j19JlaXKZR6mwn/dPPsrcUFxpUKMAecHosBxuxjvS4PoM3NiJdd7NLQZ7OGcxIOeXh8MmvSAupD61uI/TYw1hu5EBjd/hEaq2njwvhTZEg/J7GvMD/zlXuvKtmZqrE8dkvV5iq7ORhsqCtjOAwmtydVguLS+T6vc5ICqUaWLFF5lohYqP1mJK50ZMoo3PcWVhbTlzDgScgjM4L45pZZP6i3Jarca2SKDOn4n+U1m+eXW7+Eswu7mgskRYBppqNbUMiuCmvUrEvn++Hsn+jRsURUeJduDMUP4G6z0x1xNkJEZQESu1C7AWqF+qQwZcsGfPszXtSZ6MsY8CL4yIzQY8UFxkeeXDbnk2SNod5mwgffqdsbJiYAY+wIT3jMUAA2dyNuaLyG0P4LYneHzByWgP8jMTZBLXLdHMd+G9QdDt6zJT/UurhLiatF+/l0p2/Y3vg+frH41CnWCFe9zMzL9OL8gDZfdanlzl99cfaBRNt/dGFR/7NfnbfusulZs8LHoffpf1BnOE6oCYX3spzIS1BYLmgX53ax7LPcjWnjV3T1aXa6XWan2w7VBdErLO1QZyUOhiLXPjJbWgK2Z1ZHwg911mUPq4vbRDmWGnK+1lmTf3xo6NFy30fSWytq25PhbhQZ0vHowqJ+m3nqrihN2oqmZX311RurOhMhcnWmDHx8T23nsiuL74/zGBAtotKFs5nJ92qpk0L1bGMaSNg4TYJXG03wGQk1p6mV4YsRqm0HZd0Q2mxn3n2SRLul5EWzs9UOVWybebh55PME7dNscfuJ/RYALdH+lzTPnjY73WmkrRVq8axGxN/iPmM/bEZm7T4U+Pn72/ocP/r4QKGeh6WHU2RIxx0V+Ue/UJW/v/xSc2fpTNO/I34dk5rW3d6XfvZ7d6WWR5KGU2fKwIPXSjvnllk/IHVxY15DJPEvZq5OCOsBOPWWfwQ4CopAP2Ei6gh5qw3qF4hKjHWOIXhjCL1BeIIv2q15sl0d88FoQUEJOy9o246zws1i3755Z/9Lh/qHK9Z+fLBYyzZukSEd1xXm4Orq6QfycqYeLLBldVTZzb8AfTGkM+xw+x5Uhsbuequ1t3R9V7+JRejqTBlYXGI7ev2CGX3TbJktkSJqo6HI0kNQs4ijEXRrnDwrtglBESQMRZZ8iBH/EklQOGLd4fatGBw+db1XGSk45j9p3NOrFPT4hs/zi8gCK0oKjL0ZhktOWLOnuqvs5nXgu3NY09Htf3h/35B5eORU5eDw2Fh4IF1pnvFo2fRsJd8ydciUme7PMRm2LKy0/RIahIxUXNsY4a2/QhWS9XoelxENISiChKHIUhNiBPUlWFAiEc0tD84Ak0kkl94HDeIRCUWWbAC8IYeCIsIzRuU8hKAIEgZxXzyIMktJgaBcVJC6J0Eh4ebWxEIIiiChxJqlCEGZfPDaNhYIovFM/CaCyYIQFEFCIbtSyc5lEqQIISiCZNCU6gEIkoMQFEHCIbEjYpZyESAERZAsmlI9AEHiEYIiSApklsLjuUuCCYwQFEEyaUr1AASJ5f8BJ6Zio/sEGfkAAAAASUVORK5CYII="/>
                                </defs>
                                </svg>
                           
                            `
                  },

                  {
                    title: `
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: #E16D38;">Pics</span> 
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: black;">or it didn't happen.</span>
                            `,
                    subtitle: `
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 400; 
                                line-height: 120%; 
                                color: black;">Post. Share. Text. every vacay pic with</span> 
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                color: #E16D38;">Worldwide eSIM.</span>
                            `
                  },
                  {
                    title: `
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: black;">Tell your</span> 
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: #E16D38;">Taiwan Tales.</span> 
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: black;">In real time.</span>
                            `,
                    subtitle: `
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 400; 
                                line-height: 120%; 
                                color: black;">Post. Share. Text. Affordable Data. Any Device.</span>
                              <br>
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                color: #E16D38;">Anywhere You Travel.</span>
                            `
                  },
                  {
                    title: `
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: black;">Show your followers</span> 
                              <br>
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: black;">there's more to</span>
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: #E16D38;">Mexico</span>
                              <span style=" 
                                font-size: 56px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                letter-spacing: -1.68px; 
                                color: black;">than just tacos.</span>
                            `,
                    subtitle: `
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                color: black;">Whoop Go!</span>
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 400; 
                                line-height: 120%; 
                                color: black;"> Affordable Data. Any Device.</span>
                              <br>
                              <span style=" 
                                font-size: 24px; 
                                font-style: normal; 
                                font-weight: 800; 
                                line-height: 120%; 
                                color: black;">Anywhere You Travel.</span>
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
