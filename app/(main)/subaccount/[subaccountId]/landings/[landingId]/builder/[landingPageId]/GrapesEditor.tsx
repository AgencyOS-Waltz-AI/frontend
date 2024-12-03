'use client'
import React, { useEffect, useRef, useCallback, useState } from 'react'
import type { BlockProperties, ComponentDefinition, Editor } from 'grapesjs'
import grapesjs from 'grapesjs'
import 'grapesjs/dist/css/grapes.min.css'
import type { LandingPage } from '@prisma/client'
// import gjsPresetWebpage from 'grapesjs-preset-webpage'
import gjsForms from 'grapesjs-plugin-forms'
import plugin from 'grapesjs-tailwind'
import presetNewsletter from 'grapesjs-preset-newsletter'
import debounce from 'lodash/debounce'
import { saveLandingPage } from './_actions/actions'
import AIPlugin from './_components/AIPlugin/AIPlugin'
// import { aiService } from '@/lib/axios'
import { toast } from '@/components/ui/use-toast'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { publishTemplate } from '@/lib/ai-generation-axios'
import api from '@/lib/ai-generation-axios'
import { createHeatMap, updateMotomoSite } from '@/lib/services'
import { AddIdHsrToLandingPage } from '@/lib/queries'
import { templates } from './templates'

interface GrapesEditorProps {
  landingPageId: string
  subaccountId: string
  landingPageDetails: LandingPage
  siteId: number
  siteName: string
}

export default function GrapesEditor({
  landingPageId,
  landingPageDetails
}: GrapesEditorProps) {
  const editorRef = useRef<Editor | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null)

  const createEnhancedContent = useCallback(
    async (prompt: string) => {
      try {
        toast({
          description: 'Generating content...',
          duration: 3000
        })

        // Get current editor content
        const currentContent = editorRef.current?.getProjectData()

        // Save current content
        await saveLandingPage(landingPageId, currentContent)

        // Send to AI generation endpoint
        const res = await api.post('/landing-page/generate', {
          landingPageId: landingPageDetails.landingPageId,
          fetchAlreadyGenerated: false,
          prompt
        })

        const aiData = res?.data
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
            const mainFrame = aiContent.pages[0].frames[0]
            const components = mainFrame.component.components || []

            // Clear existing content first
            editorRef.current.Components.clear()

            // Set new content
            editorRef.current.setComponents(components)

            // Save the changes
            await saveLandingPage(
              landingPageId,
              editorRef.current.getProjectData()
            )

            toast({
              description: 'Content generated successfully!',
              duration: 3000
            })
          } catch (error) {
            console.error('Error setting editor content:', error)
            throw error
          }
        }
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
    [landingPageDetails.landingPageId, landingPageId]
  )

  useEffect(() => {
    if (!editorRef.current) {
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
          editor => {
            const wrappedGJSForms = (editor: Editor) => {
              const category = 'Forms'
              const bm = editor.BlockManager
              const originalAdd = bm.add.bind(bm)

              editor.on('component:selected', component => {
                // Find the parent form component
                let formComponent = component

                if (formComponent) {
                  const isFirstClick = !formComponent.get('_wasClicked')

                  if (isFirstClick) {
                    formComponent.set('_wasClicked', true)
                    while (
                      formComponent &&
                      formComponent.get('type') !== 'form'
                    ) {
                      formComponent = formComponent.parent()
                    }
                    editor.select(formComponent)
                  } else {
                    formComponent.set('_wasClicked', false)
                    editor.select(component)
                  }
                }
              })

              bm.add = (id: string, opts: BlockProperties) => {
                let options = { ...opts }

                if (opts?.label === 'Form') {
                  options = {
                    ...opts,
                    content: {
                      ...(opts.content as ComponentDefinition),
                      components: (
                        (opts?.content as ComponentDefinition)
                          ?.components as ComponentDefinition[]
                      )?.map((item: ComponentDefinition) => {
                        if (
                          Array.isArray(item?.components) &&
                          typeof item?.components?.[0] !== 'string' &&
                          item?.components?.[0]?.components === 'Gender'
                        ) {
                          return [
                            {
                              type: 'label',
                              components: 'Gender'
                            },
                            {
                              type: 'radio',
                              attributes: {
                                value: 'M',
                                name: 'gender'
                              }
                            },
                            {
                              type: 'label',
                              components: 'M'
                            },
                            {
                              type: 'radio',
                              attributes: {
                                value: 'F',
                                name: 'gender'
                              }
                            },
                            {
                              type: 'label',
                              components: 'F'
                            }
                          ] as ComponentDefinition[]
                        }

                        return item
                      }) as ComponentDefinition[]
                    } as ComponentDefinition
                  }
                }

                return originalAdd(id, { ...options, category })
              }

              gjsForms(editor, {})
              bm.add = originalAdd
            }
            return wrappedGJSForms(editor)
          },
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
          type: 'local',
          autoload: true,
          autosave: true,
          stepsBeforeSave: 1
        },
        canvas: {
          styles: [
            'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css'
          ]
        }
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
                  const viewStagingBtn = document.querySelector(
                    '#preview-staging-btn'
                  ) as HTMLButtonElement
                  const loader = document.querySelector('#staging-loader')

                  if (viewStagingBtn && loader) {
                    viewStagingBtn.disabled = true
                    loader.classList.remove('hidden')
                    viewStagingBtn.style.opacity = '0.5'
                  }

                  const projectData = editor.getProjectData()
                  toast({
                    description: 'Publishing to staging...',
                    duration: 3000
                  })

                  const response = await publishTemplate({
                    projectData,
                    subdomain: domain.trim(),
                    siteId: landingPageDetails.siteId
                  })

                  if (response?.url?.cloudfrontUrl) {
                    setPublishedUrl(response.url.cloudfrontUrl)
                    await updateMotomoSite(
                      landingPageDetails.siteId,
                      landingPageDetails.name,
                      'UTC',
                      response.url.cloudfrontUrl
                    )
                    const createHeatMapResponse = await createHeatMap(
                      landingPageDetails.siteId,
                      landingPageDetails.name,
                      response.url.cloudfrontUrl
                    )
                    await AddIdHsrToLandingPage(
                      landingPageDetails.landingPageId,
                      createHeatMapResponse?.idSiteHsr || -1
                    )
                    toast({
                      description: 'Successfully published to staging',
                      duration: 3000
                    })
                  }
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
                //Custom URL takes too long to open, for now we will expose cloudfront url for demonstration purposes
                // const customUrl = `https://${domain.trim()}-1.app.dev.waltz-ai.com/LP/${domain.trim()}/1/index.html`
                // const customUrl = `https://d32zozai5e5gjo.cloudfront.net/LP/${domain.trim()}/1/index.html`
                const customUrl = `https://${domain.trim()}.dev.waltz-ai.com/1`
                window.open(customUrl, '_blank')?.focus()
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

      // Load initial content if available
      if (landingPageDetails.content) {
        try {
          if (typeof landingPageDetails.content === 'string') {
            const content = JSON.parse(landingPageDetails.content)
            if (content && typeof content === 'object') {
              editorRef.current.setComponents(content.components || [])
              editorRef.current.setStyle(content.styles || [])
            }
          }
        } catch (err) {
          console.error('Error loading initial content:', err)
        }
      }

      // Setup autosave
      const autoSave = debounce(async () => {
        if (!editorRef.current) return

        try {
          const content = editorRef.current.getProjectData()

          await saveLandingPage(landingPageId, content)
        } catch (error) {
          console.error('Error autosaving:', error)
        }
      }, 3000)

      editorRef.current.on(
        'component:update component:add component:remove',
        autoSave
      )
    }

    return () => {
      editorRef.current?.destroy()
      editorRef.current = null
      const keysToRemove = Object.keys(localStorage).filter(
        key =>
          key.startsWith('gjs-') ||
          key.startsWith('gjsModel-') ||
          key.startsWith('gjsStyle-')
      )

      keysToRemove.forEach(key => localStorage.removeItem(key))
    }
  }, [landingPageId, landingPageDetails, createEnhancedContent])

  return (
    <div className='h-full w-full'>
      <div id='gjs' className='h-full w-full' />
    </div>
  )
}
