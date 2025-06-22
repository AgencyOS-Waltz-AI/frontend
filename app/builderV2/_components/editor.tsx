'use client'

import { useRef, useEffect, useCallback, useState } from 'react'
import type { Editor } from 'grapesjs'
import useFetchTags from '@/hooks/business-logic-hooks/useFetchTags'
import createFetchTagsCallback from './utils/createFetchTagsCallback'
import { setupEditorSave } from './utils/editorSave'
import { initializeEditor, loadEditorData } from './utils/editorConfig'
import { setupEditorUI } from './utils/editorUI'
import { fetchCustomFields } from './utils/api'

import 'grapesjs/dist/css/grapes.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { getAllPagesByLandingId } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions'
import { CustomFieldOption, EditorProps, PageData } from './types'
import { addPagesPanel } from './utils/addPagesPanel'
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
  useEffect(() => {
    const loadCustomFields = async () => {
      const fields = await fetchCustomFields()
      setCustomFields(fields)
    }

    loadCustomFields()
  }, [])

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

  /* ───────────── initialise ONCE ───────────── */
  useEffect(() => {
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
        placeholderFields.current // don't block editor load
      )
      editorRef.current = editor

      // Call the callback with the editor instance
      if (onEditorInitialized) {
        onEditorInitialized(editor)
      }

      setupEditorUI(editor, openSignupModal, onPublish)

      if (currentGeneratedPage) {
        const currentPageNameLower = currentGeneratedPage.trim().toLowerCase()
        const allPages = await getAllPagesByLandingId(landingPageId || '')

        if (allPages?.success) {
          const existingPage = allPages.data?.find(
            (page: PageData) =>
              page.pageName.trim().toLowerCase() === currentPageNameLower
          )
          await loadEditorData(editor, existingPage, content)

          if (landingPageId) {
            cleanupSaveRef.current = setupEditorSave(
              editor,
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
                editor,
                landingPageId,
                homePage.pageId
              )
            }
            setCurrentPage(homePage)
          }
        }
      }

      if (landingPageId) {
        addPagesPanel(
          editor,
          landingPageId,
          currentPage,
          setCurrentPage,
          cleanupSaveRef,
          isPageSwitching
        )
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
