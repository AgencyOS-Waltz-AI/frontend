'use client'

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
import rulersPlugin from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/RulersPlugin'

// import flexboxPlugin, {
// FLEXBOX_PLUGIN_ID
// } from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/FlexboxPlugin'
// import { initializeStyleManager } from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/StyleManager'
import swiperPlugin from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/swiper'
import plugin from 'grapesjs-tailwind'
import presetNewsletter from 'grapesjs-preset-newsletter'
// import debounce from 'lodash/debounce'
import { GrapesProjectData } from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions'

import { useToast } from '@/hooks/use-toast'
import { v4 as uuid } from 'uuid'
import FormPlugin from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/FormsPlugin'
// import { templates } from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/templates'
import { useRouter } from 'next/navigation'
import Loading from '@/components/ui/loading'
import {
  blockTypes,
  landingPageWithPages
} from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/types'
// import { WhoopGoBlockManager } from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/blocks/whoopgo'
// import GrapejsDropers from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/GrapejsDropers'
import useFetchUser from '@/hooks/useFetchUser'
import { optimizeImage } from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/utils/browserImageOptimizer'
// import { JsonValue } from '@prisma/client/runtime/library'
// import buttonsPlugin from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/ButtonsPlugin'
import videoPlugin from '../../../subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/VideoPlugin'
// import { CopilotSidebar } from '@copilotkit/react-ui'
// import {
//   CustomAssistantMessage,
//   CustomUserMessage,
//   Header
// } from '@/utils/copilot'
import {
  createTemplate,
  updateEmailCampaign,
  updateTemplate
} from '@/lib/crm-services'

import { useCRM } from '@/context/crm-context/CRMContext'

import { exportEmailHtml } from '@/utils/utils'

import AIEditPlugin from '@/lib/ai-edit-plugin'
import GrapejsDropers from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_components/GrapejsDropers'
import { applyAllTooltips } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/utils/tooltips'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import { getAxiosApiClientByUser } from '@/lib/axiosInstance'
import { getRegionBasedBaseUrlFromUserRegion } from '@/utils/urls'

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
  landingDomain?: string
  landingPageId?: string
  subaccountId?: string
  landingPageDetails?: landingPageWithPages
  siteId?: number
  siteName?: string
  landingId?: string
  isShowingCopilotSidebar?: boolean
  templateFromScratch: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  templatesDetail?: any
  compaignEdit?: boolean
  html: string
  setIsEditRequest: React.Dispatch<React.SetStateAction<boolean>>
  setContent: React.Dispatch<React.SetStateAction<string>>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  templateVariables: any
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

// interface StyleValues {
//   width?: string
//   height?: string
//   maxWidth?: string
//   minHeight?: string
//   'margin-top'?: string
//   'margin-right'?: string
//   'margin-bottom'?: string
//   'margin-left'?: string
//   'padding-top'?: string
//   'padding-right'?: string
//   'padding-bottom'?: string
//   'padding-left'?: string
//   [key: string]: string | undefined // Allow for additional string properties
// }

// type ComputedStyleProperty = keyof Omit<
//   CSSStyleDeclaration,
//   | 'length'
//   | 'parentRule'
//   | 'getPropertyPriority'
//   | 'getPropertyValue'
//   | 'item'
//   | 'removeProperty'
//   | 'setProperty'
// >

type mode = 'dark' | 'light'
let currentMode: mode = 'light'
// let componentId = ''
let currentDraggedBlockId: string = ''

declare global {
  interface Window {
    copyToClipboard: (text: string) => void
  }
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function findComponentByEl(rootComp: any, el: any): Component | null {
  if (rootComp.view?.el === el || rootComp.view?.el?.contains(el)) {
    return rootComp
  }

  const children = rootComp.get('components') || []
  for (let i = 0; i < children.length; i++) {
    const found = findComponentByEl(children[i], el)
    if (found) return found
  }

  return null
}

export default function GrapesEditor({
  // landingDomain,
  landingPageId,
  // landingPageDetails,
  subaccountId,
  landingId,
  // isShowingCopilotSidebar,
  templatesDetail,
  templateFromScratch,
  compaignEdit,
  html,
  setIsEditRequest,
  setContent,
  templateVariables
  // siteName
}: GrapesEditorProps) {
  const editorRef = useRef<Editor | null>(null)
  const [isLoadingNewTheme, setisLoadingNewTheme] = useState(false)

  const { toast } = useToast()
  const { crmState } = useCRM()

  interface User {
    id: string
    email: string
  }

  // interface PageData {
  //   landingPageId: string
  //   createdAt: Date
  //   updatedAt: Date | null
  //   siteHsrId: number
  //   pageId: string
  //   pageName: string
  //   pageDescription: string
  //   contentJson: JsonValue
  //   status: boolean
  //   funnelId: number | null
  //   pagePath: string | null
  //   aiContentJson?: JsonValue
  //   aiEnhanced?: boolean | null
  //   conversionGoal?: number
  //   tagName?: string | null // Update to allow null
  // }

  const router = useRouter()
  const { getUser } = useFetchUser()
  const userRef = useRef<User | null>(null)

  // // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // const currentPageRef = useRef<any | null>(
  //   templatesDetail || null
  // )
  // const [lastAutosaveTime, setLastAutosaveTime] = useState<Date | null>(null)
  // const lastAutosaveTimeRef = useRef<Date | null>(null)

  // useEffect(() => {
  //   lastAutosaveTimeRef.current = lastAutosaveTime
  // }, [lastAutosaveTime])

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getUser()
        userRef.current = userData as User
      } catch (error) {
        console.error('Error fetching user:', error)
      }
    }

    fetchUser()
  }, [])

  const handleBackNavigation = useCallback(() => {
    router.push(`/crm/email-campaigns/templates`)
  }, [router, subaccountId, landingId])

  const windowEventListener = (e: MessageEvent) => {
    if (e.origin === window.location.origin && e?.data?.componentId) {
      if (!editorRef.current) return

      const editor = editorRef.current
      setisLoadingNewTheme(true)
      // console.log('Clearing editor content...', e.data?.componentId)

      // Clear existing components properly
      editor.Components.clear()
      editor.Styles.clear()

      // const blockManager = editor.BlockManager

      // const targetTemplate =
      //   currentMode === 'light'
      //     ? componentId + '-dark'
      //     : componentId?.split('-dark')[0]

      // console.log("targetTemplate01", targetTemplate)

      // const blocks = editor.BlockManager.getAll()
      // const saasBlock = blocks.find(
      //   b =>
      //     b.get('id') === 'simple-saas-templates' ||
      //     b.get('id') === 'simple-saas-templates-dark'
      // )

      // const simpleBlock = blocks.find(
      //   b =>
      //     b.get('id') === 'simple-template' ||
      //     b.get('id') === 'simple-template-dark'
      // )

      // let targetTemplate

      // if (saasBlock) {
      //   targetTemplate =
      //     currentMode === 'light'
      //       ? 'simple-saas-templates-dark'
      //       : 'simple-saas-templates'
      // } else if (simpleBlock) {
      //   targetTemplate =
      //     currentMode === 'light' ? 'simple-template' : 'simple-template-dark'
      // }

      // const block = blockManager.get(targetTemplate as string)
      // if (block) {
      //   console.log(`Adding ${targetTemplate} components...`)
      //   // Wrap in try-catch for better error handling
      //   try {
      //     // Remove setTimeout to avoid potential timing issues
      //     editor.addComponents(block.get('content'))
      //     componentId = block.get('id') || componentId
      //     console.log(`Successfully added ${targetTemplate} components`)
      //     setisLoadingNewTheme(false)
      //   } catch (error) {
      //     setisLoadingNewTheme(false)
      //     console.error(
      //       `Error adding components from ${targetTemplate}:`,
      //       error
      //     )
      //   }
      // } else {
      //   console.warn(`Template block '${targetTemplate}' not found`)
      //   setisLoadingNewTheme(false)
      // }

      // Toggle mode after successful template change
      currentMode = currentMode === 'dark' ? 'light' : 'dark'
      // console.log(`Switched to ${currentMode} mode`)
    }
  }

  const loadTemplateContent = useCallback(() => {
    const templateContent = localStorage.getItem('templateContent')

    if (!editorRef.current || templateContent === 'undefined') {
      console.warn('Editor not initialized or no template content available')
      return
    }
    // console.log(typeof templateContent, templateContent, 'templateConent')
    const templateData = JSON.parse(
      localStorage.getItem('templateContent') || '{}'
    )

    // console.log('Loading template data:', templateData)

    // Ensure content is in the correct format
    const content =
      typeof templateData === 'string' ? JSON.parse(templateData) : templateData

    const editor = editorRef?.current

    editor?.loadProjectData({})
    // console.log('Editor content loaded:', editor)
    // console.log(content, 'content')

    // console.log('Applying page content:', content)

    editor?.Components.clear()

    if (content) {
      // Then load the new content
      if (content?.pages) {
        // console.log('Loading content from pages structure')
        const mainPage = content?.pages.find((p: Page) => p.type === 'main')
        if (mainPage?.frames?.[0]?.component) {
          // console.log('Setting components from main page')
          editor?.setComponents(mainPage.frames[0].component.components || [])
        }
      } else if (content?.components) {
        // console.log('Loading content from components directly')
        editor?.setComponents(content.components)
      }

      if (content?.styles) {
        // console.log('Setting styles')
        editor?.setStyle(content.styles)
      }

      // console.log('Content loaded successfully')
    }

    // editor?.setComponents(content)

    // console.log('Template loaded successfully!')
  }, [editorRef, compaignEdit])

  useEffect(() => {
    // const getTimeAgo = (time: Date | string) => {
    //   try {
    //     const timeDate = typeof time === 'string' ? new Date(time) : time
    //     const seconds = Math.floor((Date.now() - timeDate.getTime()) / 1000)
    //     return seconds === 0
    //       ? 'Last autosave was just now'
    //       : `Last autosave was ${seconds} sec ago`
    //   } catch (error) {
    //     console.log('error in getTimeAgo', error)
    //     return 'Last autosave was just now'
    //   }
    // }

    // const updateSaveButtonTooltip = (time: Date | number) => {
    //   const timeElement = document.getElementById('autosave-time')
    //   if (timeElement) {
    //     if (typeof time === 'number') {
    //       timeElement.textContent =
    //         time === 0
    //           ? 'Last autosave was just now'
    //           : `Last autosave was ${time} sec ago`
    //     } else {
    //       timeElement.textContent = getTimeAgo(time)
    //     }
    //   }
    // }

    if (!editorRef?.current) {
      // console.log('Creating new editor instance')
      editorRef.current = grapesjs.init({
        container: '#gjs',
        height: '100%',
        fromElement: false,
        panels: { defaults: [] }, // Avoid default panel
        plugins: [
          // Move flexboxPlugin to be first in the list
          // flexboxPlugin,
          // buttonsPlugin,
          videoPlugin,
          // rtePlugin,
          AIEditPlugin,
          editor => {
            const wrappedPresetNewsletter = (editor: Editor) => {
              const category = 'Basic'
              const bm = editor.BlockManager

              // Store original add method with binding
              const originalAdd = bm.add.bind(bm)

              // Override add method to add blocks after flexbox blocks
              bm.add = (id: string, opts: BlockProperties) => {
                // Determine if this is a basic block from the flexbox plugin
                // const isBasicBlock = ['text', 'link', 'image', 'video', 'map'].includes(id)
                return originalAdd(id, {
                  ...opts,
                  category,
                  // Add a sort order to ensure newsletter blocks come after flexbox
                  attributes: {
                    ...opts.attributes,
                    // order: isBasicBlock ? 3 : 2  // Give basic blocks a higher order
                    order: 2
                  }
                })
              }

              presetNewsletter(editor, {
                inlineCss: true,
                blocks: [
                  // 'sect100',
                  // 'sect50',
                  // 'sect30',
                  // 'sect37',
                  // 'button',
                  'table',
                  'tr',
                  'td',
                  'a',
                  'divider',
                  'text',
                  'text-sect',
                  'image',
                  'link',
                  'link-block',
                  'quote',
                  'grid-items',
                  'list-items'
                ],
                useCustomTheme: true,
                showBlocksOnLoad: true
              })

              // Restore original add method
              // const style = document.createElement('style')
              // style.innerHTML = `
              //   span.gjs-pn-btn[title="View code"],
              //   span[title="View code"].gjs-pn-btn {
              //     display: none !important;
              //   }
              // `
              // document.head.appendChild(style)
              bm.add = originalAdd
            }
            return wrappedPresetNewsletter(editor)
          },
          editor => FormPlugin(editor, []),
          plugin,
          swiperPlugin,
          rulersPlugin
        ],

        pluginsOpts: {
          [plugin]: {
            /* Tailwind plugin options */
          },
          // [rtePlugin as unknown as symbol]: {
          //   stylePrefix: 'gjs-',
          //   darkColorPicker: true
          // },
          // [FLEXBOX_PLUGIN_ID]: {
          //   flexGrid: true,
          //   stylePrefix: 'flexbox-',
          //   addBasicStyle: true,
          //   category: 'Layout',
          //   blocks: ['column1', 'column2', 'column3', 'column3-7'],
          //   rowHeight: 75, // Explicitly set the row height
          //   labelColumn1: '1 Column',
          //   labelColumn2: '2 Columns',
          //   labelColumn3: '3 Columns',
          //   labelColumn37: '2 Columns 3/7'
          // },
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
        },
        assetManager: {
          // upload: 'https://your-upload-endpoint', // If we'll use external storage
          uploadFile: async (e: DragEvent | InputEvent) => {
            const files =
              (e as DragEvent).dataTransfer?.files ||
              ((e.target as HTMLInputElement)?.files as FileList)
            const optimizedImages = []

            for (let i = 0; i < files.length; i++) {
              const file = files[i]

              // Only process images
              if (!file.type.startsWith('image/')) {
                continue
              }

              try {
                const optimizedImage = await optimizeImage(file)

                optimizedImages.push({
                  src: optimizedImage.base64,
                  name: file.name,
                  type: 'image',
                  height: 0, // Will be set when loaded
                  width: 0 // Will be set when loaded
                })
              } catch (error) {
                console.error('Error optimizing image:', error)
              }
            }

            // Add optimized images to asset manager
            editor.AssetManager.add(optimizedImages)
          },
          // Optional: Add custom preview for assets
          embedAsBase64: true,
          dropzone: true,
          dropzoneContent: 'Drop images here or click to upload'
        }
      })
      // console.log('templateVariables', templateVariables)

      editorRef.current.on('load', () => {
        if (!editorRef.current) return

        const frame = editor.Canvas.getFrameEl()
        const doc = frame.contentDocument || frame?.contentWindow?.document

        // Create and style email dropdown
        if (!doc) {
          return
        }

        applyAllTooltips(editorRef.current)

        // Then handle pages panel setup after a short delay
        setTimeout(() => {
          const rulerButton = editorRef.current?.Panels.getButton(
            'options',
            'toggle-rulers'
          )
          if (rulerButton) {
            rulerButton.set('active', true) // The command is automatically run by the plugin's load handler
          }

          const pagesButton = editorRef.current?.Panels.getButton(
            'views',
            'pages-btn'
          )
          if (pagesButton) {
            pagesButton.set('active', true)
            pagesButton.trigger('run', editorRef.current)
          }
        }, 100)

        const emailList = doc.createElement('div')
        emailList.id = 'email-list'
        Object.assign(emailList.style, {
          display: 'none',
          position: 'absolute',
          background: '#fff',
          border: '1px solid #ccc',
          borderRadius: '6px',
          padding: '10px',
          maxHeight: '200px',
          overflowY: 'auto',
          zIndex: '10000',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        })

        doc.body.appendChild(emailList)

        const renderEmailList = (targetEl: HTMLElement) => {
          emailList.innerHTML = ''
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          templateVariables.forEach((email: any) => {
            const item = doc.createElement('div')
            item.textContent = email.name
            Object.assign(item.style, {
              padding: '5px 10px',
              cursor: 'pointer'
            })
            item.onmouseover = () => (item.style.background = '#f0f0f0')
            item.onmouseout = () => (item.style.background = '#fff')

            item.onclick = () => {
              emailList.style.display = 'none'

              let comp = editor.getSelected()
              if (!comp) return

              const type = comp.get('type')
              const el = comp.view?.el

              // If component is a <form>, try to find the focused element inside it
              if (type === 'form' && el) {
                // console.log('Form element:', el)

                const focused = el.querySelector(
                  'input:focus, textarea:focus, [contenteditable]:focus'
                )
                // console.log('Focused element:', focused)

                if (focused) {
                  const wrapper = editor.getWrapper()
                  const foundComp = findComponentByEl(wrapper, focused)
                  if (foundComp) {
                    comp = foundComp
                  } else {
                    console.warn(
                      'Focused element not linked to a GrapesJS component'
                    )
                    return
                  }
                } else {
                  console.warn('No focused input inside form to insert email')
                  return
                }
              }

              if (!comp) return

              const attr = comp.getAttributes()
              const elType = comp.get('type')
              const domEl = comp.view?.el
              const placeholder = `@${email.name}`
              const highlightedPlaceholder = `<span class="dynamic-placeholder">${placeholder}</span>`

              if (
                'value' in attr ||
                domEl instanceof HTMLInputElement ||
                domEl instanceof HTMLTextAreaElement
              ) {
                const currentVal =
                  attr.value ||
                  (domEl as HTMLInputElement | HTMLTextAreaElement).value ||
                  ''
                const newVal = currentVal.replace(/@[^ ]*$/, placeholder)
                comp.addAttributes({ value: newVal })
                if (domEl) (domEl as HTMLInputElement).value = newVal
              } else if (
                domEl?.isContentEditable ||
                typeof domEl?.innerHTML === 'string'
              ) {
                const currentContent = domEl.innerHTML
                const newContent = currentContent.replace(
                  /@[^ ]*$/,
                  highlightedPlaceholder
                )
                comp.components(newContent)
              } else {
                try {
                  const html = comp.toHTML()
                  const updated = html.replace(
                    /@[^ ]*$/,
                    highlightedPlaceholder
                  )
                  comp.components(updated)
                } catch (e) {
                  console.warn('Could not insert email in this component type.')
                }
              }
            }

            emailList.appendChild(item)
          })

          const rect = targetEl.getBoundingClientRect()
          emailList.style.top = `${rect.bottom + window.scrollY}px`
          emailList.style.left = `${rect.left + window.scrollX}px`
          emailList.style.display = 'block'
        }

        const insertAtCursor = (el: HTMLElement, text: string) => {
          const win = frame.contentWindow
          const sel = win?.getSelection()
          const range = sel?.getRangeAt(0)
          // console.log('range', range)

          if (range) {
            range.deleteContents()
            range.insertNode(doc.createTextNode(text))
            range.collapse(false)
            sel?.removeAllRanges()
            sel?.addRange(range)
          }
        }

        // Listen to keyup events inside canvas
        doc.addEventListener('keyup', (e: KeyboardEvent) => {
          const active = doc.activeElement as HTMLElement

          if (!active) return

          const isEditable =
            active.isContentEditable ||
            ['INPUT', 'TEXTAREA'].includes(active.tagName)

          if (!isEditable) return

          // Check if @ was typed
          if (e.key === '@') {
            renderEmailList(active)
          }
        })

        // Hide on outside click
        doc.addEventListener('click', e => {
          if (!emailList.contains(e.target as Node)) {
            emailList.style.display = 'none'
          }
        })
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
            attributes: {
              'data-section-id': uuid(), // Add unique section ID
              'data-is-section': 'true',
              role: 'form', // Accessibility
              'aria-label': 'Contact form', // Accessibility
              tagName: 'Form Section'
              //  'data-tag-name': 'Form Section' // Add tagName for form components
            },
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

                  const formNameForChecking = form.getAttribute('name')
                  // console.log('Form type:', formNameForChecking)
                  let sectionId = ''
                  const getParentSectionId = (element: HTMLElement): string => {
                    const currentSection = element.closest('section')
                    if (!currentSection) {
                      // console.log('No section found')
                      return ''
                    }

                    const parentSection =
                      currentSection.parentElement?.closest('section')
                    if (parentSection) {
                      const parentSectionId =
                        parentSection.getAttribute('data-section-id')
                      // console.log('Found parent section ID:', parentSectionId)
                      return parentSectionId || ''
                    }

                    const currentSectionId =
                      currentSection.getAttribute('data-section-id')
                    // console.log(
                    //   'No parent section, using current section ID:',
                    //   currentSectionId
                    // )
                    return currentSectionId || ''
                  }

                  if (formNameForChecking !== 'form') {
                    sectionId = getParentSectionId(form)

                    // console.log(
                    //   'Other form type - getting section ID from parent:',
                    //   sectionId
                    // )
                  } else {
                    sectionId = getParentSectionId(form)

                    if (!sectionId) {
                      sectionId = form.getAttribute('data-section-id') || ''
                      // console.log(
                      //   'Standard form type - no parent found, using form section ID:',
                      //   sectionId
                      // )
                    } else {
                      // console.log(
                      //   'Standard form type - using parent section ID:',
                      //   sectionId
                      // )
                    }
                  }
                  const formName = form.getAttribute('name')
                  if (!formName) {
                    showToast('Form Name is required', false)
                    return
                  }

                  try {
                    const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
                    fetch(`${baseUrl}/form/submit`, {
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
                    })
                      .then(response => {
                        if (response.ok) {
                          showToast(
                            form.getAttribute('message') ||
                              'Data has been submitted',
                            true
                          )
                        } else {
                          response.json().then(data => {
                            // console.log(data)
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
                        console.error(error)
                      })
                    form.reset()
                  } catch (error) {
                    showToast('Error occurred while saving data', false)
                    console.error(error)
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

      // GrapejsDropers(editorRef)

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
        const blockId = component.get('type')
        const tagName = blockTypes[blockId]?.tagName || 'Section Block'
        component.addClass(uniqueClass)
        component.addAttributes({
          tagName: tagName
          //'data-tag-name': tagName // Add tagName attribute
        })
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
            traits: []
            // attributes: { style: 'display: none;' }
          }
        }
      })

      // new WhoopGoBlockManager(editorRef.current)

      // const blockManager = editorRef.current.BlockManager

      // templates.forEach(template => {
      //   const tagName =
      //     blockTypes[template.id]?.tagName || 'Template Section Block'
      //   blockManager.add(template.id, {
      //     label: template.label,
      //     category: template.category,
      //     content: template.content,
      //     // attributes: template.attributes
      //     attributes: {
      //       ...template.attributes,
      //       tagName: tagName
      //       // 'data-tag-name': tagName // Add tagName to the template attributes
      //     }
      //   })
      // })

      // editorRef.current.on('block:drag:stop', component => {
      //   componentId = component?.ccid
      //   currentMode = component?.ccid?.includes('-dark') ? 'dark' : 'light'
      // })

      // Setup autosave to database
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

          const content = {
            ...projectData,
            componentTypes: JSON.parse(JSON.stringify(componentTypes))
          }

          // const templateContent =
          // const templateContent = inlineCSS(html, css)
          const currentUser = await getAgencyUserData()
          const templateContent = JSON.stringify(content)
          let html = editor.getHtml()
          let css = editor.getCss()

          if (compaignEdit) {
            // const contentHtml = exportEmailHtml(html, css)

            // html = JSON.stringify(html)
            // css = JSON.stringify(css)
            return await updateEmailCampaign({
              campaign_id: templatesDetail.id,
              formData: {
                ...templatesDetail,
                content: {
                  templateContent,
                  html,
                  css
                },
                contentHtml: {
                  html: html && css ? exportEmailHtml(html, css) : {}
                }
              }
            })
          }
          html = JSON.stringify(html)
          css = JSON.stringify(css)
          return templateFromScratch
            ? await createTemplate({
                agencyUserId: currentUser?.id || '',
                name: crmState.templateName || '',
                variables: {},
                content: {
                  templateContent,
                  html,
                  css
                },
                type: crmState.createCampaignTemplateType
              })
            : await updateTemplate(templatesDetail.id, {
                agencyUserId: currentUser?.id || '',
                name: templatesDetail.name || '',
                subject: templatesDetail.subject || '',
                variables: {},
                content: {
                  templateContent,
                  html,
                  css
                },
                type: crmState.createCampaignTemplateType
              })
        } catch (error) {
          console.error('Failed to serialize project data:', error)
          hideLoader()
        }
      }

      loadTemplateContent()
      // const showLoader = () => {
      //   if (!document.getElementById('autosave-loader')) {
      //     // Create text element
      //     const textElement = document.createElement('div')
      //     textElement.id = 'autosave-loader'
      //     textElement.textContent =
      //       'Auto-saving in progress... You can continue dragging, dropping, and editing.'
      //     textElement.style.backgroundColor = '#000'
      //     textElement.style.color = '#fff'
      //     textElement.style.padding = '10px 20px'
      //     textElement.style.borderRadius = '8px'
      //     textElement.style.fontSize = '0.8rem'
      //     textElement.style.position = 'fixed'
      //     textElement.style.bottom = '20px'
      //     textElement.style.left = '50%'
      //     textElement.style.transform = 'translateX(-50%)'
      //     textElement.style.zIndex = '1000'

      //     document.body.appendChild(textElement)
      //   }
      // }

      // const hideLoader = () => {
      //   const loaderElement = document.getElementById('autosave-loader')
      //   if (loaderElement) {
      //     document.body.removeChild(loaderElement)
      //   }
      // }
      const showLoader = () => {
        if (document.getElementById('grapesjs-loader')) return

        const loader = document.createElement('div')
        loader.id = 'grapesjs-loader'
        loader.style.position = 'fixed'
        loader.style.top = '0'
        loader.style.left = '0'
        loader.style.right = '0'
        loader.style.bottom = '0'
        loader.style.background = 'rgba(255,255,255,0.8)'
        loader.style.zIndex = '9999'
        loader.style.display = 'flex'
        loader.style.alignItems = 'center'
        loader.style.justifyContent = 'center'

        loader.innerHTML = `
          <div style="position: relative; width: 128px; height: 128px;">
            <div style="
              position: absolute;
              width: 64px; height: 64px;
              border-radius: 50%;
              background: #f97316;
              animation: bounceLeft 2.5s ease-in-out infinite;
            "></div>
            <div style="
              position: absolute;
              width: 64px; height: 64px;
              border-radius: 50%;
              background: white;
              left: 0;
              animation: bounceRight 2.5s ease-in-out infinite;
              box-shadow: 0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(255,255,255,0.2);
            "></div>
          </div>
          <style>
            @keyframes bounceLeft {
              0% { transform: translateX(0px);}
              20% { transform: translateX(72px);}
              45% { transform: translateX(72px);}
              65% { transform: translateX(0px);}
              90% { transform: translateX(0px);}
              100% { transform: translateX(0px);}
            }
            @keyframes bounceRight {
              0% { transform: translateX(72px);}
              20% { transform: translateX(0px);}
              45% { transform: translateX(0px);}
              65% { transform: translateX(72px);}
              90% { transform: translateX(72px);}
              100% { transform: translateX(72px);}
            }
          </style>
        `
        document.body.appendChild(loader)
      }
      const hideLoader = () => {
        const loader = document.getElementById('grapesjs-loader')
        if (loader) loader.remove()
      }

      // Setup autosave to database
      // const autoSave = debounce(async () => {
      //   if (!editorRef.current) return
      // if (isHtmlEmpty) return
      //   try {
      //     showLoader()
      //     console.log('Autosaving started...')
      //     const saveResult = await saveWithComponentTypes()

      //     if (saveResult?.success) {
      //       // Capture and update the last autosave timestamp
      //       const saveTime = new Date()
      //       setLastAutosaveTime(saveTime)
      //       updateSaveButtonTooltip(saveTime)
      //       console.log('Autosave completed successfully')
      //       toast({
      //         description: 'Autosave completed successfully',
      //         duration: 2000,
      //         className: 'border-green-500'
      //       })
      //     } else {
      //       console.error('Autosave failed:', saveResult?.error)
      //     }
      //   } catch (error) {
      //     console.error('Auto-save failed:', error)
      //     toast({
      //       variant: 'destructive',
      //       description: 'Failed to auto-save page.',
      //       duration: 3000
      //     })
      //   } finally {
      //     hideLoader()
      //   }
      // }, 5000) // Debounce for 5 seconds

      // editorRef.current.on(
      //   'component:update component:add component:remove',
      //   () => {
      //     autoSave()
      //   }
      // )

      // Add the Save button with manual save functionality
      editorRef.current.Panels.addButton('options', [
        {
          id: 'code-button',
          className: 'gjs-pn-btn',
          label: `<svg style="display: block; max-width: 22px" viewBox="0 0 24 24">
            <path fill="currentColor" d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"></path>
          </svg>`,
          command: async (editor: Editor) => {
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
        },
        {
          id: 'save-button',
          className: 'gjs-pn-btn',
          attributes: {
            title: 'Save'
          },
          label: `
            <div class="relative group">
              <svg class="block w-[22px]" viewBox="0 0 24 24">
                <path fill="currentColor" d="M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z"></path>
              </svg>
            </div>
          `,
          // label: `
          //   <div class="relative group">
          //     <svg class="block w-[22px]" viewBox="0 0 24 24">
          //       <path fill="currentColor" d="M17 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V7L17 3M19 19H5V5H16.17L19 7.83V19M12 12C10.34 12 9 13.34 9 15S10.34 18 12 18 15 16.66 15 15 13.66 12 12 12M6 6H15V10H6V6Z"></path>
          //     </svg>
          //     <div class="absolute top-[36px] right-0 hidden group-hover:block bg-white p-4 rounded-xl shadow-lg z-[10000] min-w-[250px] text-left">
          //       <div class="absolute -top-1.5 right-2.5 w-3 h-3 bg-white rotate-45 shadow-t-lg"></div>
          //       <div class="relative bg-white rounded-xl">
          //         <div class="text-[16px] font-semibold text-[#1a1a1a]">Autosave is on</div>
          //         <div class="h-[1px] bg-[#e5e5e5] my-2"></div>
          //         <div class="text-[14px] text-[#666]" id="autosave-time">
          //           ${lastAutosaveTime ? getTimeAgo(lastAutosaveTime) : 'Auto save is starting...'}
          //         </div>
          //       </div>
          //     </div>
          //   </div>
          // `,

          command: (editor: Editor) => {
            const btn = editor.Panels.getButton('options', 'save-button')

            // Prevent multiple clicks
            if (btn?.get('disabled')) return

            // Disable the save button
            btn?.set('disabled', true)
            btn?.set('active', true)

            // Show loader immediately
            showLoader()

            setTimeout(async () => {
              try {
                const saveResult = await saveWithComponentTypes()

                if (saveResult) {
                  localStorage.setItem('templateContent', '')
                  toast({
                    title: 'Success',
                    description: 'Templates saved successfully!',
                    duration: 2000,
                    className: 'border-green-500'
                  })

                  const url = compaignEdit
                    ? `/crm/email-campaigns/campaign-form/edit/${saveResult.id}`
                    : `/crm/email-campaigns/campaign-form/${saveResult.id}`

                  router.push(url)
                } else {
                  throw new Error('Failed to save template')
                }
              } catch (error) {
                console.error('Error in manual save:', error)
                toast({
                  title: 'Error',
                  description: 'Failed to save template',
                  variant: 'destructive',
                  duration: 3000
                })
              } finally {
                hideLoader()
                btn?.set('active', false)
                btn?.set('disabled', false) // Re-enable button after save
              }
            }, 50)
          }

          // command: async (editor: Editor) => {
          //   try {
          //     const btn = editor.Panels.getButton('options', 'save-button')
          //     btn?.set('active', true)

          //     // console.log('Manual save started...')
          //     const saveResult = await saveWithComponentTypes()

          //     if (saveResult) {
          //       localStorage.setItem('templateContent', '')
          //       toast({
          //         title: 'Success',
          //         description: 'Templates saved successfully!',
          //         duration: 2000,
          //         className: 'border-green-500'
          //       })
          //       if (compaignEdit) {
          //         router.push(
          //           `/crm/email-campaigns/campaign-form/edit/${saveResult.id}`
          //         )
          //       }
          //       else {
          //         router.push(
          //           `/crm/email-campaigns/campaign-form/${saveResult.id}`
          //         )
          //       }
          //     } else {
          //       throw new Error('Failed to save template')
          //     }

          //     setTimeout(() => {
          //       btn?.set('active', false)
          //     }, 1000)
          //   } catch (error) {
          //     console.error('Error in manual save:', error)
          //     toast({
          //       title: 'Error',
          //       description: 'Failed to save template',
          //       variant: 'destructive',
          //       duration: 3000
          //     })
          //   }
          // },
          // active: false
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
      // editor.Canvas.getDocument().head.insertAdjacentHTML(
      //   'beforeend',
      //   `
      //   <style>
      //     img:not(.template-image):not([type*="svg"]):not([data-block-id="image"]):not(.swiper-slide img).object-contain {
      //       object-fit: contain !important;
      //       width: 100%;
      //       height: 100%;
      //     }
      //   </style>
      //   `
      // )

      editorRef.current.on(
        'component:add component:remove component:move',
        () => {
          const wrapper = editorRef.current?.getWrapper()

          if (!wrapper) return

          const blocks = editorRef.current?.BlockManager.getAll() ?? []

          // Check for all template types
          const whoopgoBlocks = blocks.filter(block => {
            const blockId = block?.get('id') ?? ''
            return (
              blockId.startsWith('whoopgo-') ||
              blockId.startsWith('simple-saas-') ||
              blockId.startsWith('other-template-')
            ) // Add more prefixes as needed
          })
          // const otherthanwhoopgo = blocks.filter(
          //   block => block?.get('id')?.startsWith('simple-') ?? false
          // )
          // console.log('otherthanwhoopgo', otherthanwhoopgo)

          if (whoopgoBlocks && whoopgoBlocks.length > 0) {
            const hasWhoopGoComponents =
              wrapper.find(
                '[data-section-name^="whoopgo-"], [data-section-name^="saas-"], [data-section-name^="other-template-"]'
              ).length > 0
            const topLevelComponents = wrapper
              .components()
              .filter((comp: Component) => {
                const parent = comp.parent()
                // console.log('parent', parent)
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
                const blockId =
                  component.get('blockId') || component.get('type')
                const tagName = blockTypes[blockId]?.tagName || 'Section Block' // Get tagName from blockTypes

                if (hasWhoopGoComponents) {
                  if (
                    sectionName &&
                    /^(whoopgo-|saas- |simple-saas-|other-template-)/.test(
                      sectionName
                    )
                  ) {
                    const templateType = sectionName.split('-')[0]
                    component.addAttributes({
                      'data-section-position': (index + 1).toString(),
                      'data-section-type': templateType,
                      'data-is-section': 'true',
                      'data-block-id': blockId,
                      tagName: `${templateType.charAt(0).toUpperCase() + templateType.slice(1)} ${tagName}`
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
                      'data-block-id': blockId,
                      tagName: tagName
                      // 'data-tag-name': tagName // Add tagName for other components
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

        if (
          existingSectionName?.startsWith('whoopgo-') ||
          existingSectionName?.startsWith('saas-') ||
          existingSectionName?.startsWith('simple-saas-')
        ) {
          const templateType = existingSectionName.split('-')[0]
          component.addAttributes({
            'data-section-id': uuid(),
            'data-is-section': 'true',
            'data-section-name': existingSectionName,
            'data-section-type': templateType,
            tagName: `${templateType.charAt(0).toUpperCase() + templateType.slice(1)} Section`
            // 'data-tag-name': 'WhoopGo Section' // Add tagName for WhoopGo sections
          })

          // console.log(`WhoopGo ${componentTag} processed:`, existingSectionName)
        } else {
          // Get block ID and metadata

          const blockId = currentDraggedBlockId
          const componentType = component.get('type') as string // Force type as  string since we know it exists
          const blockMetadata = blockTypes[blockId] || blockTypes[componentType] // Remove empty object fallback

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
            'map',
            'link-button',
            'image-button'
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
              'data-is-section': 'true',
              tagName: blockMetadata?.tagName || 'Basic Block Section'
              // 'data-tag-name': blockMetadata?.tagName || 'Basic Block' // Add tagName for basic elements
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

            // const tagName = blockMetadata?.tagName || 'Section Block'

            component.addAttributes({
              'data-block-id': blockId,
              'data-section-name': sectionName,
              'data-section-id': uuid(),
              'data-section-description': sectionDescription,
              'data-section-type': blockId,
              'data-section-category': blockMetadata?.category || 'Sections',
              'data-is-section': 'true'
              // tagName: tagName
              // 'data-tag-name': tagName // Add tagName for complex blocks
            })
          }
        }
        // Update positions for all sections
        updateSectionPositions(editor)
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
          const isTemplateSection = sectionName
            ?.toLowerCase()
            .match(/(whoopgo-|saas- |simple-saas- |other-future-prefix-)/)

          if (isTemplateSection) {
            comp.addAttributes({
              'data-section-position': (index + 1).toString()
            })
          }
        })
      }

      // function findParentTable(component: Component) {
      //   let parent = component.parent()
      //   while (parent) {
      //     if (parent.get('tagName')?.toLowerCase() === 'table') {
      //       return parent
      //     }
      //     parent = parent.parent()
      //   }
      //   return null
      // }

      // editor.on('component:select', (component: Component) => {
      //   if (component.get('tagName')?.toLowerCase() === 'td') {
      //     if (component.get('type') !== 'table-cell') {
      //       component.set('type', 'table-cell')
      //     }

      //     const el = component.getEl()
      //     if (el) {
      //       const computedStyles = window.getComputedStyle(el)

      //       const tableCellProperties = [
      //         { attr: 'width', styleProp: 'width' },
      //         { attr: 'height', styleProp: 'height' },
      //         { attr: 'maxWidth', styleProp: 'maxWidth' },
      //         { attr: 'minHeight', styleProp: 'minHeight' },
      //         { attr: 'margin-top', styleProp: 'margin-top' },
      //         { attr: 'margin-right', styleProp: 'margin-right' },
      //         { attr: 'margin-bottom', styleProp: 'margin-bottom' },
      //         { attr: 'margin-left', styleProp: 'margin-left' },
      //         { attr: 'padding-top', styleProp: 'padding-top' },
      //         { attr: 'padding-right', styleProp: 'padding-right' },
      //         { attr: 'padding-bottom', styleProp: 'padding-bottom' },
      //         { attr: 'padding-left', styleProp: 'padding-left' }
      //       ]

      //       const currentValues: StyleValues = {}

      //       tableCellProperties.forEach(({ attr, styleProp }) => {
      //         const value = computedStyles[styleProp as ComputedStyleProperty]
      //         let processedValue: string | undefined = undefined

      //         if (typeof value === 'string') {
      //           processedValue = value.endsWith('px')
      //             ? value.replace('px', '')
      //             : value
      //         }
      //         currentValues[attr] = processedValue
      //       })

      //       component.setAttributes(currentValues)
      //     }

      //     ;[
      //       'width',
      //       'height',
      //       'maxWidth',
      //       'minHeight',
      //       'margin-top',
      //       'margin-right',
      //       'margin-bottom',
      //       'margin-left',
      //       'padding-top',
      //       'padding-right',
      //       'padding-bottom',
      //       'padding-left'
      //     ].forEach(prop => {
      //       component.off(`change:attributes:${prop}`)
      //     })

      //     const properties = [
      //       { attr: 'width', styleProp: 'width' },
      //       { attr: 'height', styleProp: 'height' },
      //       { attr: 'maxWidth', styleProp: 'maxWidth' },
      //       { attr: 'minHeight', styleProp: 'minHeight' },
      //       { attr: 'margin-top', styleProp: 'margin-top' },
      //       { attr: 'margin-right', styleProp: 'margin-right' },
      //       { attr: 'margin-bottom', styleProp: 'margin-bottom' },
      //       { attr: 'margin-left', styleProp: 'margin-left' },
      //       { attr: 'padding-top', styleProp: 'padding-top' },
      //       { attr: 'padding-right', styleProp: 'padding-right' },
      //       { attr: 'padding-bottom', styleProp: 'padding-bottom' },
      //       { attr: 'padding-left', styleProp: 'padding-left' }
      //     ]

      //     properties.forEach(({ attr, styleProp }) => {
      //       component.on(`change:attributes:${attr}`, (comp: Component) => {
      //         const newValue = comp.getAttributes()[attr]
      //         comp.setStyle({ [styleProp]: `${newValue}px` })
      //       })

      //       const newValue = component.getAttributes()[attr]
      //       if (newValue !== undefined) {
      //         component.setStyle({ [styleProp]: `${newValue}px` })
      //       }
      //     })

      //     const tableComponent = findParentTable(component)
      //     if (tableComponent) {
      //       tableComponent.setStyle({
      //         tableLayout: 'fixed'
      //       })
      //     }
      //   }
      // })

      // Track the currently dragged block ID
      editor.on('block:drag:start', (block: Block) => {
        const blockId = block.get('id')
        // console.log('blockId', blockId)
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
          'map',
          'link-button',
          'image-button'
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

        // console.log('Block drag started:', {
        //   id: currentDraggedBlockId,
        //   label: block.get('label'),
        //   // content: block.get('content')
        //   content: content,
        //   isBasicElement
        // })
      })

      // Make sure to clear the ID when drag ends
      editor.on('block:drag:stop', () => {
        // console.log('Block drag stopped, current ID:', currentDraggedBlockId)
        setTimeout(() => {
          currentDraggedBlockId = ''
          // console.log('Block ID cleared')
        }, 100)
      })

      // Add component:add event listener to set section attributes
      editorRef.current.on('component:add', (component: Component) => {
        if (component.get('tagName') === 'section') {
          const blockId = currentDraggedBlockId
          const blockType = blockTypes[blockId as keyof typeof blockTypes]

          if (blockType) {
            const blockTypeName = blockType.name
            const wrapper = editor.getWrapper()

            const existingSections =
              wrapper?.find(`[data-section-name*="${blockTypeName}"]`) || []

            const existingNumbers = existingSections
              .map(section => {
                const name = section.getAttributes()['data-section-name'] || ''
                const match = name.match(/\d+$/)
                return match ? parseInt(match[0], 10) : 0
              })
              .filter(num => !isNaN(num))

            const maxNumber = Math.max(0, ...existingNumbers)
            const nextNumber = maxNumber + 1

            const uniqueSectionName = `${blockTypeName} ${nextNumber}`

            component.set('attributes', {
              ...component.get('attributes'),
              'data-section-id': uuid(),
              'data-section-name': uniqueSectionName,
              'data-section-description': blockType.description,
              'data-section-category': blockType.category,
              'data-is-section': 'true',
              tagName: blockType.tagName || 'Section Block'
              // 'data-tag-name': blockType.tagName || 'Section Block' // Add tagName for sections
            })

            // console.log(
            //   `Added ${uniqueSectionName} (Next available number: ${nextNumber})`
            // )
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
                  const baseUrl = await getRegionBasedBaseUrlFromUserRegion()
                  const response = await fetch(
                    // `https://api-dev.waltz-ai.com/nd/landing-page/whoopgo-products`  // NEXT_PUBLIC_BACKEND_API_URL=https://api-dev.waltz-ai.com/nd
                    `${baseUrl}/landing-page/whoopgo-products`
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
                  // {
                  //   title: `
                  //       <span class="swiper-heading-title-dark">What's the point of</span><br>
                  //       <span class="swiper-heading-title-orange">going to Spain</span><br>
                  //       <span class="swiper-heading-title-dark">if nobody knows?</span>
                  //   `,
                  //   subtitle: `
                  //       <span class="swiper-subtitle-dark">Post. DM. Share. Text.</span><br>
                  //       <span class="swiper-subtitle-dark">Do it all with </span>
                  //       <span class="swiper-subtitle-bold">Whoop </span>
                  //       <span class="swiper-subtitle-orange">e</span><span class="swiper-subtitle-bold">Sim Data.</span>
                  //   `
                  // },
                  {
                    title: `
                        <span class="swiper-heading-title-dark">Visual evidence is essential to support any claim.</span>
                    `,
                    subtitle: `
                        <span class="swiper-subtitle-dark">Connect. Communicate. Collaborate. Share. Engage with your audience effectively.</span><br>
                    `
                  },
                  {
                    title: `
                        <span class="swiper-heading-title-dark">Visual evidence is essential to support any claim.</span>
                    `,
                    subtitle: `
                        <span class="swiper-subtitle-dark">Connect. Communicate. Collaborate. Share. Engage with your audience effectively.</span><br>
                    `
                  },
                  {
                    title: `
                        <span class="swiper-heading-title-dark">Visual evidence is essential to support any claim.</span>
                    `,
                    subtitle: `
                        <span class="swiper-subtitle-dark">Connect. Communicate. Collaborate. Share. Engage with your audience effectively.</span><br>
                    `
                  },
                  {
                    title: `
                        <span class="swiper-heading-title-dark">Visual evidence is essential to support any claim.</span>
                    `,
                    subtitle: `
                        <span class="swiper-subtitle-dark">Connect. Communicate. Collaborate. Share. Engage with your audience effectively.</span><br>
                    `
                  },
                  {
                    title: `
                        <span class="swiper-heading-title-dark">Visual evidence is essential to support any claim.</span>
                    `,
                    subtitle: `
                        <span class="swiper-subtitle-dark">Connect. Communicate. Collaborate. Share. Engage with your audience effectively.</span><br>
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

              // if (swiperWrapper) {
              //   ;(swiperWrapper as HTMLElement).style.transition =
              //     'transform 0.5s ease-in-out'
              // }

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
          // defaults: {
          //   styles: `
          //     .list-item {
          //       margin-left: 20px;
          //       position: relative;
          //       list-style: none;
          //     }
          //     .list-item::before {
          //       content: '•';
          //       color: #000;
          //       font-size: 20px;
          //       position: absolute;
          //       left: -20px;
          //       top: 50%;
          //       transform: translateY(-50%);
          //     }
          //   `
          // }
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
    // console.log(currentPageRef.current,"currentpageRef")
    // if (currentPageRef.current?.content) {
    //   try {
    //     console.log('Loading content for landing page:', {
    //       rawContent: currentPageRef.current.content
    //     })

    //     const content =
    //       typeof currentPageRef.current.content === 'string'
    //         ? JSON.parse(currentPageRef.current.content)
    //         : currentPageRef.current.content

    //     console.log('Parsed content:', content)

    //     if (content) {
    //       // First clear any existing content
    //       // editorRef.current.setComponents([])
    //       // editorRef.current.setStyle([])

    //       // Then load the new content
    //       if (content?.components) {
    //         console.log('Loading content from components directly')
    //         editorRef.current.setComponents(content.components)
    //       }

    //       if (content?.styles) {
    //         console.log('Setting styles')
    //         editorRef.current.setStyle(content.styles)
    //       }

    //       console.log('Content loaded successfully')
    //     }
    //   } catch (err) {
    //     console.error('Error loading content:', err)
    //   }
    // } else {
    //   console.log('No content available for landing page:', landingPageId)
    // }

    // const interval = setInterval(() => {
    //   if (lastAutosaveTimeRef.current) {
    //     const timeDiff = Math.floor(
    //       (Date.now() - lastAutosaveTimeRef.current.getTime()) / 1000
    //     )
    //     updateSaveButtonTooltip(timeDiff)
    //   }
    // }, 5000) // Update every 5 seconds
    // Cleanup
    return () => {
      // clearInterval(interval)
      // console.log('Cleaning up editor for landing page:', landingPageId)
      if (editorRef.current) {
        editorRef.current.destroy()
        editorRef.current = null
      }
      window.removeEventListener('message', windowEventListener)
    }
  }, [templatesDetail, handleBackNavigation])

  useEffect(() => {
    if (editorRef.current) {
      const isCanvasEmpty = editorRef.current.getComponents().length === 0

      if (!isCanvasEmpty) {
        const editorHtml = editorRef.current.getHtml()?.trim() || ''
        const editorCss = editorRef.current.getCss()?.trim() || ''

        // console.log("HTML:", editorHtml);
        // console.log("CSS:", editorCss);

        // Combine CSS and HTML into one string
        const fullHtml = `
      <style>
        ${editorCss}
      </style>
      ${editorHtml}
    `

        // console.log("Full HTML + CSS:", fullHtml);

        // Set combined content (you can replace this with your actual setter)
        setContent(fullHtml)

        // const responxe = exportEmailHtml(editorHtml, editorCss);

        // setContent(responxe);
        setIsEditRequest(true)
      } else {
        // console.log("Canvas is empty, content not set.");
      }
    }
  }, [editorRef.current])

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.setComponents(html || '')
    }
  }, [html])

  return (
    <>
      {isLoadingNewTheme && (
        <div className='absolute inset-0 z-50 flex h-full w-full items-center justify-center bg-slate-700 opacity-50'>
          <Loading />
          <p className='text-white'>Processing...</p>
        </div>
      )}

      {/* {isShowingCopilotSidebar ? (
        <CopilotSidebar
          defaultOpen={true} // Keeps the sidebar open by default
          Header={Header}
          labels={{
            title: 'Copilot',
            initial:
              'Hey, Gio! For better template creation, let's select campaign type!'
          }}
          UserMessage={CustomUserMessage}
          AssistantMessage={CustomAssistantMessage}
        ></CopilotSidebar>
      ) : (
        <CopilotSidebar
          defaultOpen={isShowingCopilotSidebar} // Keeps the sidebar open by default
          Header={Header}
          labels={{
            title: 'Copilot',
            initial:
              'Hey, Gio! For better template creation, let's select campaign type!'
          }}
          UserMessage={CustomUserMessage}
          AssistantMessage={CustomAssistantMessage}
        ></CopilotSidebar>
      )}
 */}

      <div className='h-full w-full'>
        <div id='gjs' className='h-full w-full'></div>
      </div>
    </>
  )
}
