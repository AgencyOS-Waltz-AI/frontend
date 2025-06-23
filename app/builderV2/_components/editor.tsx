'use client'

import { useRef, useEffect, useCallback, useState } from 'react'
import type { Editor } from 'grapesjs'
import useFetchTags from '@/hooks/business-logic-hooks/useFetchTags'
import createFetchTagsCallback from './utils/createFetchTagsCallback'
import { setupEditorSave } from './utils/editorSave'
import { initializeEditor, loadEditorData } from './utils/editorConfig'
import { setupDropdownMenu, setupEditorUI } from './utils/editorUI'
import { fetchCustomFields } from './utils/api'

import 'grapesjs/dist/css/grapes.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { getAllPagesByLandingId, getPageDataById, saveCustomPage } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions'
import { CustomFieldOption, EditorProps, PageData } from './types'
import { v4 as uuid } from 'uuid';
import { toast } from '@/hooks/use-toast'

// Define extended Editor interface with custom properties
interface ExtendedEditor extends Editor {
  allPages?: { success: boolean; data?: PageData[]; error?: string }
  selectedDropdownPage?: string
}
import { ProModal } from '@/components/shared/ProModal'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'

export default function GrapesEditor({
  content,
  landingPageId,
  subaccountId,
  openSignupModal,
  currentGeneratedPage,
  landingPageDetails,
  onEditorInitialized,
  onPublish
}: EditorProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const editorRef = useRef<Editor | null>(null)
  const initPromiseRef = useRef<Promise<void> | null>(null)
  const currentPageRef = useRef<{ pageId: string | undefined }>({
    pageId: currentGeneratedPage
  })
  const cleanupSaveRef = useRef<(() => void) | null>(null)
  const [customFields, setCustomFields] = useState<CustomFieldOption[]>([])
  const placeholderFields = useRef<CustomFieldOption[]>([
    { label: 'Loading...', value: '' }
  ])
  const { plan } = useSubscription()
  const isPro = plan?.toLowerCase().includes('pro') || false
  const [proModalOpen, setProModalOpen] = useState(false)
  const editorPath = typeof window !== 'undefined' ? window.location.pathname : '';

  const [currentPage, setCurrentPage] = useState<PageData | null>(
    landingPageDetails?.Page[0]
      ? {
          ...landingPageDetails.Page[0],
          tagName: landingPageDetails?.Page[0].tagName || null
        }
      : null
  )
  const isPageSwitching = useRef(false)

  // Add change tracking state
  const [changeCount, setChangeCount] = useState(0)
  const [editorInitialized, setEditorInitialized] = useState(false)

  const { tags, isLoading } = useFetchTags()
  const fetchTagsCallback = useCallback(
    () => createFetchTagsCallback(tags),
    [tags, isLoading]
  )

  // Load custom fields from separate service
  // useEffect(() => {
  //   const loadCustomFields = async () => {
  //     const fields = await fetchCustomFields()
  //     setCustomFields(fields)
  //   }

  //   loadCustomFields()
  // }, [])

  useEffect(() => {
    if (customFields.length && editorRef.current) {
      const domc = editorRef.current.DomComponents

      const updateTraitOptions = (type: string) => {
        const typeDef = domc.getType(type)
        if (!typeDef) return

        const modelDefaults = typeDef.model.prototype.defaults
        const traits = modelDefaults.traits

        if (!traits) return

        modelDefaults.traits = traits.map((trait: { name?: string }) => {
          if (typeof trait === 'object' && trait.name === 'name_label') {
            return {
              ...trait,
              options: customFields
            }
          }
          return trait
        })
      }

      // Update the registered component types
      updateTraitOptions('input')
      updateTraitOptions('textarea')
      updateTraitOptions('select')

      // Also update components already in canvas
      editorRef.current
        ?.getWrapper()
        ?.components()
        ?.forEach(component => {
          if (
            ['input', 'textarea', 'select'].includes(
              component.get('type') ?? ''
            )
          ) {
            component.get('traits')?.forEach(trait => {
              if (trait.get('name') === 'name_label') {
                trait.set('options', customFields)
              }
            })
          }
        })
    }
  }, [customFields])

  // Handle meaningful change with counter
  const handleMeaningfulChange = useCallback(async () => {
    if (!editorInitialized) return

    const newCount = changeCount + 1
    setChangeCount(newCount)

    // Store editor data in IndexedDB after each meaningful change
    if (editorRef.current) {
      try {
        // Import the helper function and addItem
        const { getCompleteProjectData } = await import(
          './utils/getCompleteProjectData'
        )
        const { addItem } = await import('@/lib/dexie')

        // Get complete project data and store it
        const completeProjectData = getCompleteProjectData(editorRef.current)
        if (completeProjectData) {
          await addItem('grapesEditor_content', completeProjectData)
        }
      } catch (error) {
        console.error('Failed to save to IndexedDB:', error)
      }
    }

    // After 5 changes, show the signup modal
    if (newCount >= 5 && openSignupModal) {
      openSignupModal()
    }
  }, [changeCount, editorInitialized, openSignupModal])

  const saveCustom = async (pages: PageData[], onComplete?: () => void) => {
    console.log('saveCustom', pages)
    try {
      isPageSwitching.current = true
      if (cleanupSaveRef.current) {
        console.log("====== if ======")
        cleanupSaveRef.current()
        cleanupSaveRef.current = null
      }
      let newPageNumber = 1
      while (
        pages.some(page => page.pageName === `Custom Page ${newPageNumber}`)
      ) {
        newPageNumber++
      }
  
      const customPageName = `Custom Page ${newPageNumber}` 
      console.log("===== customPageName",customPageName)
      const homePage = (Array.isArray(pages) ? pages : []).find(
        p =>
          p.pageName.toLowerCase() === 'home' ||
          p.pageName.toLowerCase() === 'index.html'
      )
      if (!homePage || !homePage.pageId) {
        throw new Error('Home page not found')
      }
  
      const homePageData = await getPageDataById(
        homePage.pageId
      )

      if (!homePageData?.success || !homePageData.data) {
        throw new Error('Failed to load home page content')
      }

      const homeContent =
        typeof homePageData.data.contentJson === 'string'
          ? JSON.parse(homePageData.data.contentJson)
          : homePageData.data.contentJson
      const projectData = JSON.parse(JSON.stringify(homeContent))
      const homeComponents =
        projectData.pages?.[0]?.frames?.[0]?.component
          ?.components
      if (
        !Array.isArray(homeComponents) ||
        homeComponents.length === 0
      ) {
        throw new Error('Invalid home page structure')
      }

      let headerComponent = null
      let navbarComponent = null
      let footerComponent = null
      for (let i = 0; i < homeComponents.length; i++) {
        const comp = homeComponents[i]
        if (comp.classes &&
          comp.classes.includes('header-section')) {
            headerComponent = comp
          break
        }
      }

      for (let i = 0; i < homeComponents.length; i++) {
        const comp = homeComponents[i]
        if (
          comp.tagName === 'meta' ||
          comp.tagName === 'title' ||
          comp.tagName === 'link'
        ) {
          continue
        }
  
        if (comp.tagName === 'section') {
          navbarComponent = comp
          break
        }
      }

      for (let i = homeComponents.length - 1; i >= 0; i--) {
        const comp = homeComponents[i]
        if (
          comp.attributes &&
          (comp.attributes.id === 'footer' ||
            (comp.classes &&
              comp.classes.includes('footer-section')))
        ) {
          footerComponent = comp
          break
        }
      }

      if (!footerComponent) {
        for (let i = homeComponents.length - 1; i >= 0; i--) {
          const comp = homeComponents[i]
          if (comp.tagName === 'section') {
            footerComponent = comp
            break
          }
        }
      }

      const newComponents = []
                  
      // Add meta components
      for (let i = 0; i < homeComponents.length; i++) {
        const comp = homeComponents[i]
        if (
          comp.tagName === 'meta' ||
          comp.tagName === 'title' ||
          comp.tagName === 'link'
        ) {
          newComponents.push(JSON.parse(JSON.stringify(comp)))
        }
      }

      if (headerComponent) {
        newComponents.push(JSON.parse(JSON.stringify(headerComponent)))
      }
  
      // Add navbar if exists
      if (navbarComponent) {
        newComponents.push(JSON.parse(JSON.stringify(navbarComponent)))
      }
      const dragDropContainer = {
        tagName: 'section',
        attributes: {
          id: 'custom-content-area',
          'data-section-type': 'content',
          'data-is-section': 'true',
          'data-section-name': 'Content Section',
          'data-block-id': ''
        },
        classes: [
          'section-50',
          'content-section',
          'drag-drop-zone'
        ],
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
          'z-index': '10 !important'
        },
        components: [
          {
            tagName: 'div',
            attributes: { class: 'container' },
            components: [
              {
                tagName: 'div',
                attributes: {
                  class: 'row justify-content-center'
                },
                components: [
                  {
                    tagName: 'div',
                    attributes: {
                      class: 'col-md-10 text-center'
                    },
                    components: [
                      {
                        type: 'text',
                        tagName: 'h2',
                        content:
                          'Drag & Drop to Build Your Custom Page',
                        style: {
                          'font-size': '28px',
                          'font-weight': '700',
                          color: '#334155',
                          'margin-bottom': '20px'
                        }
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
      newComponents.push(dragDropContainer)

      if (footerComponent) {
        newComponents.push(JSON.parse(JSON.stringify(footerComponent)))
      }
      const newProjectData = {
        pages: [
          {
            id: uuid(),
            type: 'main',
            frames: [
              {
                component: {
                  type: 'default-component',
                  components: newComponents,
                  stylable: []
                }
              }
            ]
          }
        ],
        assets: [],
        styles: [],
        css: '',
        html: ''
      }
      editorRef.current?.Components.clear();
      editorRef.current?.setComponents(
        newProjectData.pages[0].frames[0].component.components || []
      )
      const { getCompleteProjectData } = await import('./utils/getCompleteProjectData')

      const finalProjectData = getCompleteProjectData(
        editorRef.current as Editor
      )
      if (!finalProjectData) {
        throw new Error('Failed to get project data')
      }

      const result = await saveCustomPage(
        landingPageDetails?.landingPageId || '',
        finalProjectData,
        customPageName,
        landingPageDetails?.utmParams || null,
        '',
        ''
      )
      if (result?.success) {
        toast({
          description: 'Custom page created successfully!',
          duration: 2000,
          className: 'border-green-500'
        })

        const newPage = result?.page

        if (landingPageId && editorRef.current) {
          console.log('====== landingPageId ======', newPage?.pageId)
          cleanupSaveRef.current = setupEditorSave(
            editorRef.current,
            landingPageId,
            newPage?.pageId
          )
        }

        if (newPage) {
          // Set as active page
          setCurrentPage(newPage)
          currentPageRef.current = { pageId: newPage.pageId }
          setTimeout(() => {
            isPageSwitching.current = false
          }, 500)
        }

        // Fetch updated pages and refresh dropdown
        const updatedPages = await getAllPagesByLandingId(landingPageDetails?.landingPageId || '')
        if(editorRef.current){
          // Remove the old dropdown button if it exists
          const oldBtn = editorRef.current.Panels.getButton('commands', 'device-dropdown')
          if (oldBtn) {
            editorRef.current.Panels.removeButton('commands', 'device-dropdown')
          }
          // Set the selectedDropdownPage to the new page
          (editorRef.current as ExtendedEditor).selectedDropdownPage = newPage?.pageName
          // Re-setup the dropdown menu with the updated pages
          setupDropdownMenu(editorRef.current, saveCustom, updatedPages, undefined, undefined, landingPageId)

          // Re-run the full UI setup to restore custom UI
          setupEditorUI(
            editorRef.current,
            openSignupModal,
            onPublish,
            updatedPages,
            saveCustom,
            undefined,
            undefined,
            landingPageId
          )
        }
        
        if (onComplete) onComplete()
      }
    }
    catch (error){
      console.error('Error creating custom page:', error)
      toast({
        variant: 'destructive',
        description:
          error instanceof Error
            ? error.message
            : 'Failed to create custom page',
        duration: 3000
      })
      isPageSwitching.current = false
    }
  }

  

  /* ───────────── initialise ONCE ───────────── */
  useEffect(() => {
    console.log("============== useEffect ==============")
    if (!hostRef.current || initPromiseRef.current) return

    const win = window as typeof window & {
      gjsIsPro?: boolean
      gjsOpenProModal?: () => void
    }

    win.gjsIsPro = isPro
    win.gjsOpenProModal = () => setProModalOpen(true)

    initPromiseRef.current = (async () => {
      const editor = await initializeEditor(
        hostRef.current!,
        landingPageId,
        currentGeneratedPage,
        fetchTagsCallback,
        undefined,
        placeholderFields.current, // don't block editor load
        openSignupModal
      )
      editorRef.current = editor

      // Call the callback with the editor instance
      if (onEditorInitialized) {
        onEditorInitialized(editor)
      }

      
      const allPages = await getAllPagesByLandingId(landingPageId || '')
      if (allPages?.success) {
        console.log("allPages.data",allPages.data)
      }

      setupEditorUI(editor, openSignupModal, onPublish, allPages, saveCustom, undefined, undefined, landingPageId)

      if (currentGeneratedPage) {
        console.log("========== currentGeneratedPage ======",currentGeneratedPage)
        const currentPageNameLower = currentGeneratedPage.trim().toLowerCase()
        const allPages = await getAllPagesByLandingId(landingPageId || '')
        
        if (allPages?.success) {
          const existingPage = allPages.data?.find(
            (page: PageData) =>
              page.pageName.trim().toLowerCase() === currentPageNameLower
          )
          console.log("====== existingPage =====",existingPage)
          await loadEditorData(editor, existingPage, content)

          if (landingPageId) {
            cleanupSaveRef.current = setupEditorSave(
              editorRef.current,
              landingPageId,
              existingPage?.pageId
            )
          }
        } else {
          console.error('Failed to load pages')
        }
      } else {
        // If no specific page is provided, try to load the home page
        const allPages = await getAllPagesByLandingId(landingPageId || '')
        if (allPages?.success) {
          const homePage = allPages.data?.find(
            (page: PageData) =>
              page.pageName.toLowerCase() === 'home' ||
              page.pageName.toLowerCase() === 'index.html'
          )

          if (homePage) {
            await loadEditorData(editor, homePage, content)
            if (landingPageId) {
              cleanupSaveRef.current = setupEditorSave(
                editorRef.current,
                landingPageId,
                homePage.pageId
              )
            }
            setCurrentPage(homePage)
          }
        }
      }



      const form = editorRef.current.DomComponents.getType('form')
      const traits = form?.model.prototype.defaults.traits

      // Set editor as initialized after a short delay
      setTimeout(() => {
        setEditorInitialized(true)
      }, 800)
    })()

    return () => {}
  }, [landingPageId, subaccountId, currentGeneratedPage, content, customFields])

  // Set up change tracking system
  useEffect(() => {
    if (!editorRef.current || !editorInitialized) return

    const editor = editorRef.current

    // Track state to avoid duplicate events
    const state = {
      dragging: false,
      styling: false,
      editing: false,
      lastActionTime: 0
    }

    // Debounce timers
    const timers = {
      content: null as NodeJS.Timeout | null,
      style: null as NodeJS.Timeout | null
    }

    const DEBOUNCE_TIME = 500

    // Record a change with debouncing
    const recordChange = () => {
      const now = Date.now()
      if (now - state.lastActionTime > DEBOUNCE_TIME) {
        handleMeaningfulChange()
        state.lastActionTime = now
      }
    }

    // Event handlers for different types of changes
    const handlers = {
      drag: {
        start: () => {
          state.dragging = true
        },
        stop: () => {
          if (state.dragging) {
            recordChange()
            state.dragging = false
          }
        }
      },

      content: () => {
        if (state.dragging) return
        state.editing = true

        if (timers.content) clearTimeout(timers.content)
        timers.content = setTimeout(() => {
          if (state.editing) {
            recordChange()
            state.editing = false
          }
        }, DEBOUNCE_TIME)
      },

      style: () => {
        if (state.dragging) return
        state.styling = true

        if (timers.style) clearTimeout(timers.style)
        timers.style = setTimeout(() => {
          if (state.styling) {
            recordChange()
            state.styling = false
          }
        }, DEBOUNCE_TIME)
      },

      direct: () => {
        if (!state.dragging) recordChange()
      }
    }

    // Map events to handlers
    const eventMap = {
      'block:drag:start': handlers.drag.start,
      'component:drag:start': handlers.drag.start,
      'component:drag': handlers.drag.start,
      'block:drag:stop': handlers.drag.stop,
      'component:drag:stop': handlers.drag.stop,
      'component:drag:end': handlers.drag.stop,
      'component:update:content': handlers.content,
      'style:update': handlers.style,
      'styleManager:change': handlers.style,
      'component:styleUpdate': handlers.style,
      'component:update:style': handlers.style,
      'component:update:position': handlers.style,
      'component:add': handlers.direct,
      'component:remove': handlers.direct,
      'component:move': handlers.direct,
      'asset:add': handlers.direct,
      'trait:update': handlers.direct
    }

    // Register all event handlers
    Object.entries(eventMap).forEach(([event, handler]) => {
      editor.on(event, handler)
    })

    // Clean up event handlers when component unmounts
    return () => {
      if (editor) {
        Object.entries(eventMap).forEach(([event, handler]) => {
          editor.off(event, handler)
        })

        // Clear timers
        if (timers.content) clearTimeout(timers.content)
        if (timers.style) clearTimeout(timers.style)
      }
    }
  }, [editorRef.current, editorInitialized, handleMeaningfulChange])

  useEffect(() => {
    return () => {
      if (cleanupSaveRef.current) {
        cleanupSaveRef.current()
        cleanupSaveRef.current = null
      }
    }
  }, [])
  

  /* Update current page reference when it changes */
  useEffect(() => {
    if (currentGeneratedPage) {
      currentPageRef.current = { pageId: currentGeneratedPage }
    }
  }, [currentGeneratedPage])

  useEffect(() => {
    if (!content) return
    ;(async () => {
      await initPromiseRef.current // wait until editor exists
      editorRef.current?.setComponents(content, { clearStyles: true })
    })()
  }, [content])

  return (
    <>
      <div ref={hostRef} className='h-screen w-full' />
      <ProModal
        open={proModalOpen}
        onOpenChange={setProModalOpen}
        title='Stripe payment integration'
        imageSrc='/images/proplan/upgrade-stripe.png'
        redirectURL={editorPath}
      />
    </>
  )
}
