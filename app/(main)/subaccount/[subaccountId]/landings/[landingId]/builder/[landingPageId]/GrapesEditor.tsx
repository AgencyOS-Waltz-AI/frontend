'use client'
import React, { useEffect, useRef, useCallback } from 'react'
// import type { BlockProperties, Component, Editor } from 'grapesjs'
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
import { blockTypes } from './_actions/types'

interface GrapesEditorProps {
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

// Add at the top of the file, outside the component
let currentDraggedBlockId: string = ''

// Add this at the top level of your file, outside the component
const currentDraggedBlock: {
  id: string
  label: string
} | null = null

export default function GrapesEditor({
  landingPageId,
  landingPageDetails,
  subaccountId,
  landingId
}: GrapesEditorProps) {
  const editorRef = useRef<Editor | null>(null)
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
          // presetNewsletter,
          editor => AIPlugin(editor, { createEnhancedContent })
        ],
        // pluginsOpts: {
        //   [plugin]: {
        //     /* Tailwind plugin options */
        //   }
        // },
        storageManager: {
          type: 'none',
          autoload: false,
          autosave: false,
          stepsBeforeSave: 1
        },
        canvas: {
          styles: [
            'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css'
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

      const blockManager = editorRef.current.BlockManager

      templates.forEach(template => {
        blockManager.add(template.id, {
          label: template.label,
          category: template.category,
          content: template.content,
          attributes: template.attributes
        })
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
                    name: landingPageDetails.name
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
          component.removeClass('object-cover')
          // Only add object-contain if it's not a template image, not an SVG, and not a basic image block
          if (
            !classes.includes('template-image') &&
            !type.includes('svg') &&
            blockId !== 'image'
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
          component.removeClass('object-cover')
          // Only add object-contain if it's not a template image, not an SVG, and not a basic image block
          if (
            !classes.includes('template-image') &&
            !type.includes('svg') &&
            blockId !== 'image'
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
          img:not(.template-image):not([type*="svg"]):not([data-block-id="image"]).object-contain {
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
        // if (!blockId) return
        if (!blockId) {
          currentDraggedBlockId = ''
          return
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
          const blockName = currentDraggedBlock?.id?.split('-')[0] || 'Unknown'
          component.addAttributes({
            'data-block-id': currentDraggedBlock?.id || '',
            'data-is-section': 'true',
            'data-section-name':
              blockName.charAt(0).toUpperCase() + blockName.slice(1),
            'data-section-description': `${currentDraggedBlock?.id || 'Unknown'} section`
          })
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
    }
  }, [
    landingPageId,
    landingPageDetails,
    createEnhancedContent,
    handleBackNavigation
  ])

  return (
    <div className='h-full w-full'>
      <div id='gjs' className='h-full w-full' />
    </div>
  )
}
// 'use client'
// import React, { useEffect, useRef, useCallback } from 'react'
// import type { BlockProperties, Editor } from 'grapesjs'
// import grapesjs from 'grapesjs'
// import 'grapesjs/dist/css/grapes.min.css'
// import type { LandingPage } from '@prisma/client'
// // import gjsPresetWebpage from 'grapesjs-preset-webpage'
// // import gjsForms from 'grapesjs-plugin-forms'
// import plugin from 'grapesjs-tailwind'
// import presetNewsletter from 'grapesjs-preset-newsletter'
// import debounce from 'lodash/debounce'
// import {
//   markLandingPageAsEnhanced,
//   saveLandingPage,
//   GrapesProjectData
// } from './_actions/actions'
// import AIPlugin from './_components/AIPlugin/AIPlugin'
// import { toast } from '@/components/ui/use-toast'
// import { v4 as uuid } from 'uuid'
// import FormPlugin from './_components/FormsPlugin'
// import { templates } from './templates'
// import { landingPageService } from '@/lib/ai-generation-axios'
// import { createHeatMap, updateMotomoSite } from '@/lib/services'
// import { AddIdHsrToLandingPage } from '@/lib/queries'
// import { formatUtmValueForPrompt } from './_components/AIPlugin/AIConstants'
// interface GrapesEditorProps {
//   landingPageId: string
//   subaccountId: string
//   landingPageDetails: LandingPage
//   siteId: number
//   siteName: string
//   landingId: string
// }
// interface PageComponent {
//   type: string
//   components?: unknown[]
//   [key: string]: unknown
// }
// interface PageFrame {
//   component: {
//     type: string
//     components: PageComponent[]
//     [key: string]: unknown
//   }
// }
// interface Page {
//   id: string
//   type: string
//   frames: PageFrame[]
// }
// // interface ProjectData {
// //   pages?: Page[]
// //   components?: unknown[]
// //   styles?: unknown[]
// //   assets?: unknown[]
// // }
// export default function GrapesEditor({
//   landingPageId,
//   landingPageDetails,
//   subaccountId,
//   landingId
// }: GrapesEditorProps) {
//   const editorRef = useRef<Editor | null>(null)
//   // Create a ref to store the URLs that can be accessed by event listeners
//   const publishedUrlsRef = useRef<{
//     url: string | null
//     utmUrl: string | null
//   }>({
//     url: null,
//     utmUrl: null
//   })
//   const createEnhancedContent = useCallback(
//     async (prompt: string, utmParams?: Record<string, string>) => {
//       try {
//         toast({
//           description: 'Generating content...',
//           duration: 3000
//         })
//         const currentContent = editorRef.current?.getProjectData()
//         if (!currentContent) {
//           throw new Error('No editor content available')
//         }
//         // Convert UTM params to string
//         const utmParamsString = utmParams ? JSON.stringify(utmParams) : null
//         console.log('Using UTM params:', utmParamsString)
//         // Initial save with new UTM params
//         await saveLandingPage(landingPageId, currentContent, utmParamsString)
//         // Create UTM-based prompt if UTM params exist
//         const utmPrompt = utmParams
//           ? `Optimize the landing page for the following campaign parameters:
//              - Campaign Name: ${formatUtmValueForPrompt(utmParams.utm_campaign)}
//              - Content Type: ${formatUtmValueForPrompt(utmParams.utm_content)}
//              - Marketing Medium: ${formatUtmValueForPrompt(utmParams.utm_medium)}
//              - Traffic Source: ${formatUtmValueForPrompt(utmParams.utm_source)}
//              - Target Keywords: ${formatUtmValueForPrompt(utmParams.utm_term)}`
//           : ''
//         // Determine final prompt based on what user provided
//         let finalPrompt: string
//         if (prompt && utmPrompt) {
//           // Both prompts provided - combine them
//           finalPrompt = `${prompt.trim()}\n\nAdditionally, ${utmPrompt}`
//         } else if (prompt) {
//           // Only textarea prompt
//           finalPrompt = prompt.trim()
//         } else if (utmPrompt) {
//           // Only UTM parameters
//           finalPrompt = utmPrompt
//         } else {
//           throw new Error('Please provide either a prompt or UTM parameters')
//         }
//         // Send to AI generation endpoint
//         const aiData = await landingPageService.generateAIContent({
//           landing_page_id: landingPageDetails.landingPageId,
//           fetch_already_generated: false,
//           prompt: finalPrompt
//         })
//         if (!aiData?.aiContentJson) {
//           throw new Error('No AI content received')
//         }
//         // Update editor content
//         if (editorRef.current) {
//           try {
//             const aiContent =
//               typeof aiData.aiContentJson === 'string'
//                 ? JSON.parse(aiData.aiContentJson)
//                 : aiData.aiContentJson
//             // Extract the components from the pages structure
//             const mainFrame = aiContent.pages[0].frames[0]
//             const components = mainFrame.component.components || []
//             // Clear existing content first
//             editorRef.current.Components.clear()
//             // Set new content
//             editorRef.current.setComponents(components)
//             // Save the changes
//             await saveLandingPage(
//               landingPageId,
//               editorRef.current.getProjectData(),
//               utmParams ? JSON.stringify(utmParams) : undefined // Keep UTM params when saving
//             )
//             // Mark as AI enhanced only after successful generation
//             await markLandingPageAsEnhanced(landingPageId)
//             toast({
//               description: 'Content generated successfully!',
//               duration: 3000
//             })
//           } catch (error) {
//             console.error('Error setting editor content:', error)
//             throw error
//           }
//         }
//         // After successful AI generation, save again with the same UTM params
//         if (editorRef.current) {
//           const updatedContent = editorRef.current.getProjectData()
//           await saveLandingPage(landingPageId, updatedContent, utmParamsString)
//           // Update local state
//           landingPageDetails.utmParams = utmParamsString
//           console.log('Updated landing page with new content and UTM params:', {
//             landingPageId,
//             utmParams: utmParamsString
//           })
//         }
//         toast({
//           description: 'Content generated and saved successfully!',
//           duration: 3000
//         })
//       } catch (error) {
//         console.error('AI Generation Error:', error)
//         toast({
//           variant: 'destructive',
//           description:
//             error instanceof Error
//               ? error.message
//               : 'Failed to generate content',
//           duration: 5000
//         })
//       }
//     },
//     [landingPageId, landingPageDetails]
//   )
//   useEffect(() => {
//     console.log('Initializing editor for landingPage:', {
//       id: landingPageId,
//       content: landingPageDetails?.content
//     })
//     if (!editorRef.current) {
//       // Clear localStorage only after we've retrieved the content
//       // const clearLocalStorage = () => {
//       //   const keysToRemove = Object.keys(localStorage).filter(
//       //     key =>
//       //       key.startsWith('gjs-') ||
//       //       key.startsWith('gjsModel-') ||
//       //       key.startsWith('gjsStyle-')
//       //   )
//       //   keysToRemove.forEach(key => localStorage.removeItem(key))
//       //   console.log('Cleared localStorage keys:', keysToRemove)
//       // }
//       // clearLocalStorage()
//       console.log('Creating new editor instance')
//       editorRef.current = grapesjs.init({
//         container: '#gjs',
//         height: '100%',
//         fromElement: false,
//         panels: { defaults: [] }, // Avoid default panels
//         plugins: [
//           editor => {
//             const wrappedPresetNewsletter = (editor: Editor) => {
//               const category = 'Basic'
//               const bm = editor.BlockManager
//               // Store original add method with binding
//               const originalAdd = bm.add.bind(bm)
//               // Override add method
//               bm.add = (id: string, opts: BlockProperties) => {
//                 return originalAdd(id, { ...opts, category })
//               }
//               presetNewsletter(editor, {
//                 // blocks: [
//                 //   'sect100',
//                 //   'sect50',
//                 //   'sect30',
//                 //   'sect37',
//                 //   'button',
//                 //   'divider',
//                 //   'text',
//                 //   'text-sect',
//                 //   'image',
//                 //   'link',
//                 //   'ink-block',
//                 //   'quote',
//                 //   'grid-items',
//                 //   'list-items'
//                 // ],
//                 useCustomTheme: true,
//                 showBlocksOnLoad: true
//               })
//               // Restore original add method
//               bm.add = originalAdd
//             }
//             return wrappedPresetNewsletter(editor)
//           },
//           editor => FormPlugin(editor),
//           // gjsPresetWebpage,
//           plugin,
//           // presetNewsletter,
//           editor => AIPlugin(editor, { createEnhancedContent })
//         ],
//         // pluginsOpts: {
//         //   [plugin]: {
//         //     /* Tailwind plugin options */
//         //   }
//         // },
//         storageManager: {
//           type: 'none',
//           autoload: false,
//           autosave: false,
//           stepsBeforeSave: 1
//         },
//         canvas: {
//           styles: [
//             'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css'
//           ]
//         }
//       })
//       // Load content immediately after editor initialization
//       if (landingPageDetails?.content) {
//         try {
//           console.log('Loading content for landing page:', {
//             id: landingPageId,
//             rawContent: landingPageDetails.content
//           })
//           const content =
//             typeof landingPageDetails.content === 'string'
//               ? JSON.parse(landingPageDetails.content)
//               : landingPageDetails.content
//           console.log('Parsed content:', content)
//           if (content) {
//             // First clear any existing content
//             editorRef.current.setComponents([])
//             editorRef.current.setStyle([])
//             // Then load the new content
//             if (content.pages) {
//               console.log('Loading content from pages structure')
//               const mainPage = content.pages.find(
//                 (p: Page) => p.type === 'main'
//               )
//               if (mainPage?.frames?.[0]?.component) {
//                 console.log('Setting components from main page')
//                 editorRef.current.setComponents(
//                   mainPage.frames[0].component.components || []
//                 )
//               }
//             } else if (content.components) {
//               console.log('Loading content from components directly')
//               editorRef.current.setComponents(content.components)
//             }
//             if (content.styles) {
//               console.log('Setting styles')
//               editorRef.current.setStyle(content.styles)
//             }
//             console.log('Content loaded successfully')
//           }
//         } catch (err) {
//           console.error('Error loading content:', err)
//         }
//       } else {
//         console.log('No content available for landing page:', landingPageId)
//       }
//       editorRef.current.DomComponents.addType('toggle-menu', {
//         isComponent: function (el) {
//           if (el && typeof el === 'object' && 'getAttribute' in el) {
//             return el.getAttribute('data-gjs-type') === 'toggle-menu'
//           }
//           return false
//         },
//         model: {
//           defaults: {
//             traits: [],
//             script: function () {
//               const toggleMenu = function () {
//                 const mobileMenu = document.getElementById('mobile-menu')
//                 if (mobileMenu) {
//                   mobileMenu.classList.toggle('hidden')
//                 }
//               }
//               const el = this as unknown as HTMLElement
//               el.addEventListener('click', toggleMenu)
//             }
//           }
//         }
//       })
//       // Assign unique class names to new components
//       editorRef.current.on('component:add', component => {
//         const uniqueClass = `custom-class-${uuid()}`
//         component.addClass(uniqueClass)
//       })
//       const blockManager = editorRef.current.BlockManager
//       templates.forEach(template => {
//         blockManager.add(template.id, {
//           label: template.label,
//           category: template.category,
//           content: template.content,
//           attributes: template.attributes
//         })
//       })
//       // Create and add the publish panel content
//       const publishPanelContainer = document.createElement('div')
//       publishPanelContainer.id = 'publish-panel'
//       publishPanelContainer.innerHTML = `
//          <div class="gjs-blocks-c">
//            <h2 style="margin-bottom: 20px">Publish Settings</h2>
//            <p style="margin-bottom: 10px">Configure your publishing options</p>
//            <div style="margin-bottom: 15px">
//              <label class="flex items-center gap-2">
//                <input type="checkbox" />
//                Enable publishing
//              </label>
//            </div>
//          </div>
//        `
//       document
//         .querySelector('.gjs-pn-views-container')
//         ?.appendChild(publishPanelContainer)
//       // Hide publish panel content initially
//       const publishContent =
//         publishPanelContainer.querySelector('.gjs-blocks-c')
//       if (publishContent) {
//         ;(publishContent as HTMLElement).style.display = 'none'
//       }
//       // Add the panel button
//       editorRef.current.Panels.addButton('views', {
//         id: 'publish-btn',
//         className: 'gjs-pn-btn',
//         label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24">
//            <path
//              fill="currentColor"
//              d="M5 4v2h14V4H5zm0 10h4v6h6v-6h4l-7-7-7 7z"
//              clipRule="evenodd"
//              fillRule="evenodd"
//            />
//          </svg>`,
//         command: {
//           run: function (editor: Editor) {
//             const btn = editor.Panels.getButton('views', 'publish-btn')
//             btn?.set('active', true)
//             const viewsContainer = editor
//               .getContainer()
//               ?.querySelector('.gjs-pn-views-container')
//             if (!viewsContainer) return
//             const existingPanel = viewsContainer.querySelector('#publish-panel')
//             if (existingPanel) {
//               ;(existingPanel as HTMLElement).style.display = 'block'
//               return
//             }
//             const publishPanel = document.createElement('div')
//             publishPanel.id = 'publish-panel'
//             publishPanel.className = 'gjs-block-category gjs-open'
//             publishPanel.innerHTML = `
//                <div class="gjs-blocks-c p-4">
//                  <h2 class="text-lg font-bold mb-2">Staging</h2>
//                  <p class="text-sm mb-4 text-pretty text-left">Configure an environment to review changes privately or with public URLs.</p>
//                  <div class="mb-4">
//                    <label class="block text-sm font-medium mb-1 text-left">Your domain</label>
//                    <div class="relative">
//                      <input
//                        type="text"
//                        class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-slate-900"
//                        placeholder="your-site"
//                        id="staging-domain"
//                      />
//                      <span class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">.waltz-io</span>
//                    </div>
//                    <p class="text-xs text-gray-500 mt-1 text-left text-pretty">Must be alphanumeric (A-Z, 0-9) with dashes between words.</p>
//                  </div>
//                 <button
//                  id="publish-staging-btn"
//                   class="mb-2 w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
//                 >
//                   Publish to Staging
//                 </button>
//                 <button
//                   id="preview-staging-btn"
//                   class=" w-full bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2"
//                 >
//                   <span>View Staging Site</span>
//                   <div id="staging-loader" class="hidden w-4 h-4 border-2 border-gray-300 border-t-white rounded-full animate-spin"></div>
//                 </button>
//                </div>
//              `
//             viewsContainer.appendChild(publishPanel)
//             // Add input validation and event listeners
//             const inputs = publishPanel.querySelectorAll('input')
//             inputs.forEach(input => {
//               input.addEventListener('input', e => {
//                 const target = e.target as HTMLInputElement
//                 target.value = target.value.replace(/[^a-zA-Z0-9-]/g, '-')
//               })
//             })
//             // Add publish and preview functionality
//             const publishStagingBtn = publishPanel.querySelector(
//               '#publish-staging-btn'
//             )
//             const viewStagingBtn = publishPanel.querySelector(
//               '#preview-staging-btn'
//             )
//             if (publishStagingBtn) {
//               publishStagingBtn.addEventListener('click', async () => {
//                 const domain = (
//                   document.querySelector('#staging-domain') as HTMLInputElement
//                 ).value
//                 if (!domain) {
//                   toast({
//                     variant: 'destructive',
//                     description: 'Please enter a domain name'
//                   })
//                   return
//                 }
//                 try {
//                   // Show loading state
//                   const viewStagingBtn = document.querySelector(
//                     '#preview-staging-btn'
//                   ) as HTMLButtonElement
//                   const loader = document.querySelector('#staging-loader')
//                   if (viewStagingBtn && loader) {
//                     viewStagingBtn.disabled = true
//                     loader.classList.remove('hidden')
//                     viewStagingBtn.style.opacity = '0.5'
//                   }
//                   // Log publishing data
//                   console.log(
//                     'Publishing with siteId:',
//                     landingPageDetails.siteId
//                   )
//                   toast({
//                     description: 'Publishing to staging...',
//                     duration: 3000
//                   })
//                   // Single API call that handles everything
//                   const response = await landingPageService.publishTemplate({
//                     landingPageId: landingPageDetails.landingPageId,
//                     subdomain: domain.trim(),
//                     siteId: landingPageDetails.siteId,
//                     name: landingPageDetails.name
//                   })
//                   // if (response?.url?.cloudfrontUrl) {
//                   //   setPublishedUrl(response.url.cloudfrontUrl)
//                   //   await updateMotomoSite(
//                   //     landingPageDetails.siteId,
//                   //     landingPageDetails.name,
//                   //     'UTC',
//                   //     response.url.cloudfrontUrl
//                   //   )
//                   //   const createHeatMapResponse = await
//                   //createHeatMap(
//                   //     landingPageDetails.siteId,
//                   //     landingPageDetails.name,
//                   //     response.url.cloudfrontUrl
//                   //   )
//                   //   await AddIdHsrToLandingPage(
//                   //     landingPageDetails.landingPageId,
//                   //     createHeatMapResponse?.idSiteHsr || -1
//                   //   )
//                   //   toast({
//                   //     description: 'Successfully published to
//                   //     staging',
//                   //     duration: 3000
//                   //   })
//                   // }
//                   console.log('Publish response:', response)
//                   // Store both URLs
//                   // setPublishedUrls({
//                   // Store URLs in the ref instead of state
//                   publishedUrlsRef.current = {
//                     url: response.url || null,
//                     utmUrl: response.utmUrl || null
//                   }
//                   // Update Matomo and create heatmap with the base URL
//                   await updateMotomoSite(
//                     landingPageDetails.siteId,
//                     landingPageDetails.name,
//                     'UTC',
//                     response.url
//                   )
//                   const createHeatMapResponse = await createHeatMap(
//                     landingPageDetails.siteId,
//                     landingPageDetails.name,
//                     response.url
//                   )
//                   await AddIdHsrToLandingPage(
//                     landingPageDetails.landingPageId,
//                     createHeatMapResponse?.idSiteHsr || -1
//                   )
//                   toast({
//                     description: 'Successfully published to staging',
//                     duration: 3000
//                   })
//                 } catch (error) {
//                   console.error('Publishing failed:', error)
//                   toast({
//                     variant: 'destructive',
//                     description:
//                       error instanceof Error
//                         ? error.message
//                         : 'Failed to publish to staging',
//                     duration: 5000
//                   })
//                 } finally {
//                   // Hide loader after completion
//                   const viewStagingBtn = document.querySelector(
//                     '#preview-staging-btn'
//                   ) as HTMLButtonElement
//                   const loader = document.querySelector('#staging-loader')
//                   if (loader) {
//                     loader.classList.add('hidden')
//                   }
//                   if (viewStagingBtn) {
//                     viewStagingBtn.disabled = false
//                     viewStagingBtn.style.opacity = '1'
//                   }
//                 }
//               })
//             }
//             if (viewStagingBtn) {
//               viewStagingBtn.addEventListener('click', () => {
//                 const domain = (
//                   document.querySelector('#staging-domain') as HTMLInputElement
//                 )?.value
//                 if (!domain) {
//                   toast({
//                     variant: 'destructive',
//                     description: 'Please enter a domain name',
//                     duration: 3000
//                   })
//                   return
//                 }
//                 //Custom URL takes too long to open, for now we will
//                 // expose cloudfront url for demonstration purposes
//                 // // const customUrl = `https://${domain.trim()}-1.app.
//                 // dev.waltz-ai.com/LP/${domain.trim()}/1/index.html`
//                 // // const customUrl = `https://d32zozai5e5gjo.
//                 // cloudfront.net/LP/${domain.trim()}/1/index.html`
//                 // const customUrl = `https://${domain.trim()}.dev.
//                 // waltz-ai.com/1`
//                 // window.open(customUrl, '_blank')?.focus()
//                 // Log available URLs from the ref
//                 console.log('Available URLs:', publishedUrlsRef.current)
//                 //  // Log available URLs
//                 //  console.log('Available URLs:', {
//                 //   utmUrl: publishedUrls.utmUrl,
//                 //   baseUrl: publishedUrls.url
//                 // })
//                 // // Open UTM URL if available, otherwise use base URL
//                 // const urlToOpen = publishedUrls.utmUrl ||
//                 // publishedUrls.url
//                 // Use URLs from the ref
//                 const urlToOpen =
//                   publishedUrlsRef.current.utmUrl ||
//                   publishedUrlsRef.current.url
//                 if (!urlToOpen) {
//                   toast({
//                     variant: 'destructive',
//                     description:
//                       'No published URL available. Please publish the page first.',
//                     duration: 3000
//                   })
//                   return
//                 }
//                 window.open(urlToOpen, '_blank')?.focus()
//               })
//             }
//           },
//           stop: function (editor: Editor) {
//             const btn = editor.Panels.getButton('views', 'publish-btn')
//             btn?.set('active', false)
//             const publishPanel = editor
//               .getContainer()
//               ?.querySelector('#publish-panel')
//             if (publishPanel) {
//               ;(publishPanel as HTMLElement).style.display = 'none'
//             }
//           }
//         },
//         active: false
//       })
//       // Setup autosave to database only
//       const autoSave = debounce(async () => {
//         if (!editorRef.current) return
//         try {
//           console.log('Autosaving started...')
//           const projectData =
//             editorRef.current.getProjectData() as GrapesProjectData
//           // Get current UTM params from landingPageDetails
//           const currentUtmParams = landingPageDetails.utmParams
//           const saveResult = await saveLandingPage(
//             landingPageId,
//             projectData,
//             currentUtmParams
//           )
//           if (saveResult.success && saveResult.data) {
//             console.log('Autosave completed successfully')
//             // Update local state if UTM params changed
//             if (saveResult.data.utmParams !== landingPageDetails.utmParams) {
//               landingPageDetails.utmParams = saveResult.data.utmParams
//             }
//           } else {
//             console.error('Autosave failed:', saveResult.error)
//           }
//         } catch (error) {
//           console.error('Error autosaving:', error)
//         }
//       }, 3000)
//       editorRef.current.on(
//         'component:update component:add component:remove',
//         // component => {
//         //   console.log('Editor change detected:', {
//         //     type: component.get('type'),
//         //     event: 'change',
//         //     timestamp: new Date().toISOString()
//         //   })
//         //   autoSave()
//         // }
//         () => autoSave()
//       )
//       // Add the Save button
//       editorRef.current.Panels.addButton('options', [
//         {
//           id: 'save-button',
//           className: 'gjs-pn-btn',
//           // attributes: { title: 'Save Page' },
//           label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24">
//               <path fill="currentColor" d="M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z"></path>
//           </svg>`,
//           command: async (editor: Editor) => {
//             try {
//               const btn = editor.Panels.getButton('options', 'save-button')
//               btn?.set('active', true)
//               console.log('Manual save started...')
//               const projectData = editor.getProjectData() as GrapesProjectData
//               console.log('Project data prepared for manual save')
//               const saveResult = await saveLandingPage(
//                 landingPageId,
//                 projectData,
//                 landingPageDetails.utmParams
//               )
//               console.log('Save operation completed, checking result...')
//               if (saveResult.success && saveResult.data) {
//                 console.log('Manual save successful:', {
//                   landingPageId,
//                   utmParams: saveResult.data.utmParams
//                 })
//                 // Update local state if UTM params changed
//                 if (
//                   saveResult.data.utmParams !== landingPageDetails.utmParams
//                 ) {
//                   landingPageDetails.utmParams = saveResult.data.utmParams
//                   console.log('UTM params updated in local state')
//                 }
//                 toast({
//                   title: 'Success',
//                   description: 'Page saved successfully!',
//                   duration: 2000,
//                   className: 'border-green-500'
//                 })
//               } else {
//                 console.error('Manual save failed with result:', saveResult)
//                 throw new Error('Failed to save page')
//               }
//               setTimeout(() => {
//                 btn?.set('active', false)
//                 console.log('Save button state reset')
//               }, 1000)
//             } catch (error) {
//               console.error('Error in manual save:', error)
//               toast({
//                 title: 'Error',
//                 description: 'Failed to save page',
//                 variant: 'destructive',
//                 duration: 3000
//               })
//             } finally {
//               console.log('Manual save operation completed')
//             }
//           },
//           active: false
//         },
//         {
//           id: 'back-button',
//           className: 'gjs-pn-btn',
//           // attributes: { title: 'Go Back' },
//           // <path fill="currentColor" d="M11 21l-9-9 9-9v6h12v6H11z"/>
//           label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24">
//               <path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path>
//           </svg>`,
//           command: (editor: Editor) => {
//             const btn = editor.Panels.getButton('options', 'back-button')
//             btn?.set('active', true)
//             window.location.href = `/subaccount/${subaccountId}/landings/${landingId}/landings`
//           },
//           active: false
//         }
//       ])
//       const editor = editorRef.current
//       // Remove object-cover class from all images when components are loaded
//       editor.on('component:loaded', component => {
//         if (component.get('type') === 'image') {
//           // eslint-disable-next-line @typescript-eslint/no-unused-vars
//           const classes = component.getClasses()
//           component.removeClass('object-cover')
//           component.addClass('object-contain')
//         }
//       })
//       // Also handle new components being added
//       editor.on('component:add', component => {
//         if (component.get('type') === 'image') {
//           // eslint-disable-next-line @typescript-eslint/no-unused-vars
//           const classes = component.getClasses()
//           component.removeClass('object-cover')
//           component.addClass('object-contain')
//         }
//       })
//       // Update the CSS to ensure proper image fitting
//       editor.Canvas.getDocument().head.insertAdjacentHTML(
//         'beforeend',
//         `
//         <style>
//           img.object-contain {
//             object-fit: contain !important;
//             width: 100%;
//             height: 100%;
//           }
//         </style>
//         `
//       )
//     }
//     // Cleanup
//     return () => {
//       console.log('Cleaning up editor for landing page:', landingPageId)
//       if (editorRef.current) {
//         editorRef.current.destroy()
//         editorRef.current = null
//       }
//     }
//   }, [landingPageId, landingPageDetails, createEnhancedContent])
//   return (
//     <div className='h-full w-full'>
//       <div id='gjs' className='h-full w-full' />
//     </div>
//   )
// }
