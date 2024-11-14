'use client'

import React, { useEffect, useRef, useState } from 'react'
import grapesjs from 'grapesjs'
import type { Editor } from 'grapesjs'
import 'grapesjs/dist/css/grapes.min.css'
import type { LandingPage } from '@prisma/client'
import gjsPresetWebpage from 'grapesjs-preset-webpage'
import gjsForms from 'grapesjs-plugin-forms'
import plugin from 'grapesjs-tailwind'
import presetNewsletter from 'grapesjs-preset-newsletter'
import debounce from 'lodash/debounce'
import { saveLandingPage } from '../_actions/actions'
import AIPlugin from './AIPlugin/AIPlugin'
import api, { publishSite, previewSite as fetchPreviewSite } from '@/lib/axios'
import { useBuilder } from '@/providers/builder/builder-provider'
import { toast } from '@/components/ui/use-toast'

interface GrapesEditorProps {
  landingPageId: string
  subaccountId: string
  landingPageDetails: LandingPage
}

export default function GrapesEditor({
  landingPageId,
  landingPageDetails
}: GrapesEditorProps) {
  const editorRef = useRef<Editor | null>(null)
  const isInitialized = useRef(false)
  const [aiContentToggler, setaiContentToggler] = useState(false)
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null)
  const { dispatch } = useBuilder()

  const createEnhancedContent = async () => {
    try {
      const [res] = await Promise.all([
        api.post('/landing-page/generate', {
          landingPageId: landingPageDetails.landingPageId,
          fetchAlreadyGenerated: false
        })
      ])
      const aiData = res.data
      landingPageDetails.aiContentJson = aiData?.aiContentJson
      /* eslint-disable @typescript-eslint/no-explicit-any */
    } catch (error: any) {
      console.log(error?.message)
    }
  }

  const switchToAiContent = async () => {
    const toggler = !aiContentToggler
    setaiContentToggler(() => !aiContentToggler)
    dispatch({
      type: 'LOAD_DATA',
      payload: {
        /* eslint-disable @typescript-eslint/no-explicit-any */
        elements: toggler
          ? (landingPageDetails.aiContentJson as any)
          : JSON.parse(landingPageDetails.content || '[]'),
        withLive: false
      }
    })
  }

  const setupPublishPanelListeners = (editor: Editor) => {
    // const stagingBtn = editor
    //   .getContainer()
    //   ?.querySelector('#publish-staging-btn')
    // const stagingPreviewBtn = editor
    //   .getContainer()
    //   ?.querySelector('#preview-staging-btn')
    const stagingDomainInput = editor
      .getContainer()
      ?.querySelector('#staging-domain') as HTMLInputElement

    // Add input validation for domains
    const setupDomainInput = (input: HTMLInputElement) => {
      if (!input) return

      input.addEventListener('input', e => {
        const target = e.target as HTMLInputElement
        target.value = target.value.replace(/[^a-zA-Z0-9-]/g, '-')
      })
    }

    setupDomainInput(stagingDomainInput)
  }

  useEffect(() => {
    if (!window || editorRef.current) return

    function initEditor() {
      // Prevent multiple initializations
      if (!window || editorRef.current || isInitialized.current) return

      const container = document.getElementById('gjs')
      if (!container) return

      isInitialized.current = true

      const editor = grapesjs.init({
        container: '#gjs',
        height: '100vh',
        width: 'auto',
        storageManager: {
          type: 'local',
          autosave: false,
          autoload: true,
          stepsBeforeSave: 1,
          options: {
            local: {
              key: `grapesjs_content_${landingPageId}`
            }
          }
        },
        fromElement: true,
        components: landingPageDetails.content
          ? JSON.parse(landingPageDetails.content).components
          : '',
        style: landingPageDetails.content
          ? JSON.parse(landingPageDetails.content).styles
          : '',
        plugins: [
          gjsPresetWebpage,
          presetNewsletter,
          gjsForms,
          plugin,
          editor =>
            AIPlugin(editor, { createEnhancedContent, switchToAiContent })
        ],
        pluginsOpts: {
          'grapesjs-preset-webpage': {
            blocks: ['link-block', 'quote', 'text-basic']
          },
          'grapesjs-preset-newsletter': {
            tableStyle: false,
            blocks: {
              sect100: { category: 'Basic', label: 'Section 100%' },
              sect50: { category: 'Basic', label: 'Section 50%' },
              sect30: { category: 'Basic', label: 'Section 30%' },
              sect37: { category: 'Basic', label: 'Section 37%' },
              button: { category: 'Basic', label: 'Button' },
              divider: { category: 'Basic', label: 'Divider' },
              text: { category: 'Basic', label: 'Text' },
              'text-sect': { category: 'Basic', label: 'Text Section' },
              image: { category: 'Basic', label: 'Image' },
              quote: { category: 'Basic', label: 'Quote' },
              'grid-items': { category: 'Basic', label: 'Grid Items' },
              'list-items': { category: 'Basic', label: 'List Items' }
            },
            useCustomTheme: true,
            resetStyleManager: false,
            customStyleManager: {
              clearProperties: true
            }
          },
          'grapesjs-plugin-forms': (editor: Editor) => gjsForms(editor, {}),
          'grapesjs-tailwind': {}
        }
      })

      editorRef.current = editor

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
      editor.Panels.addButton('views', {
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

                <div className="flex flex-col gap-2 w-full">
                  <button
                    id="publish-staging-btn"
                    class="mb-2 w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Publish to Staging
                  </button>
                  <button
                    id="preview-staging-btn"
                    class="w-full bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    View Staging Site
                  </button>
                </div>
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
                  const projectData = editor.getProjectData()
                  console.log('Publishing with data:', { projectData, domain })

                  const result = await publishSite(projectData, domain)
                  console.log('Publish result:', result)

                  if (result?.url) {
                    setPublishedUrl(result.url)
                    toast({
                      variant: 'default',
                      description: 'Successfully published to staging'
                    })
                  }
                } catch (error) {
                  console.error('Publishing failed:', error)
                  const errorMessage =
                    error instanceof Error
                      ? error.message
                      : 'Failed to publish to staging'
                  toast({
                    variant: 'destructive',
                    description: errorMessage
                  })
                }
              })
            }

            if (viewStagingBtn) {
              viewStagingBtn.addEventListener('click', async () => {
                const domain = (
                  document.querySelector('#staging-domain') as HTMLInputElement
                ).value
                if (!domain) {
                  toast({
                    variant: 'destructive',
                    description: 'Please enter a domain name first'
                  })
                  return
                }

                if (publishedUrl) {
                  window.open(publishedUrl, '_blank')
                } else {
                  try {
                    const previewData = await fetchPreviewSite(domain)
                    if (previewData?.url) {
                      window.open(previewData.url, '_blank')
                    }
                  } catch (error: any) {
                    console.error('Previewing failed:', error)
                    toast({
                      variant: 'destructive',
                      description: error.message || 'Failed to preview site'
                    })
                  }
                }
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

      const autoSave = debounce(async () => {
        if (!editorRef.current) return

        const content = {
          components: editorRef.current.getComponents(),
          styles: editorRef.current.getStyle()
        }

        const contentString = JSON.stringify(content)

        try {
          localStorage.setItem(
            `grapesjs_content_${landingPageId}`,
            contentString
          )
        } catch (error) {
          console.error('Error saving to localStorage:', error)
        }

        try {
          await saveLandingPage(landingPageId, contentString)
        } catch (error) {
          console.error('Error autosaving:', error)
        }
      }, 3000)

      editorRef.current.on(
        'component:update component:add component:remove',
        () => {
          autoSave()
        }
      )

      setupPublishPanelListeners(editor)
    }

    if (document.readyState === 'complete') {
      initEditor()
    } else {
      const handleLoad = () => {
        initEditor()
        window.removeEventListener('load', handleLoad)
      }
      window.addEventListener('load', handleLoad)
    }

    return () => {
      if (editorRef.current) {
        // Clean up event listeners
        const publishBtn = editorRef.current
          .getContainer()
          ?.querySelector('#publish-staging-btn')
        const previewBtn = editorRef.current
          .getContainer()
          ?.querySelector('#preview-staging-btn')

        publishBtn?.removeEventListener('click', () => {})
        previewBtn?.removeEventListener('click', () => {})

        editorRef.current.destroy()
        editorRef.current = null
        isInitialized.current = false
      }
    }
  }, [landingPageId, landingPageDetails])

  return (
    <div className='h-full w-full'>
      <div id='gjs' className='h-full w-full' />
    </div>
  )
}
