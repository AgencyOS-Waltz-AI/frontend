'use client'

import { useRef, useEffect, useCallback, useState } from 'react'
import type { Editor } from 'grapesjs'
import useFetchTags from '@/hooks/business-logic-hooks/useFetchTags'
import createFetchTagsCallback from './utils/createFetchTagsCallback'
import { initializeEditor } from './utils/editorConfig'
import { setupEditorUI } from './utils/editorUI'

import 'grapesjs/dist/css/grapes.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

// Define extended Editor interface with custom properties
import { CustomFieldOption } from '@/app/builderV2/_components/types'
import { EditorProps } from './types'
import { getSingleEmailCampaignTemplates } from '@/lib/crm-services';
import { useParams } from 'next/navigation';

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

export default function GrapesEditor({
  content,
  onSave,
  onEditorInitialized,
  compaignEdit
}: EditorProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const editorRef = useRef<Editor | null>(null)
  const initPromiseRef = useRef<Promise<void> | null>(null)

  const cleanupSaveRef = useRef<(() => void) | null>(null)
  const [customFields, setCustomFields] = useState<CustomFieldOption[]>([])
  const placeholderFields = useRef<CustomFieldOption[]>([
    { label: 'Loading...', value: '' }
  ])
  const editorPath =
    typeof window !== 'undefined' ? window.location.pathname : ''

  // Add change tracking state
  const [changeCount, setChangeCount] = useState(0)
  const [editorInitialized, setEditorInitialized] = useState(false)
  const params = useParams()
  const { tags, isLoading } = useFetchTags()
  const fetchTagsCallback = useCallback(
    () => createFetchTagsCallback(tags),
    [tags, isLoading]
  )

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
  }, [changeCount, editorInitialized])

  const loadTemplateContent = useCallback(async () => {
    if (!editorRef.current) {
      console.warn('Editor not initialized');
      return;
    }
  
    try {
      const editor = editorRef.current;
      editor.loadProjectData({});
      editor.Components.clear();
  
      // Check if we have a template ID in the URL params
      const templateId = Array.isArray(params?.templateId) 
      ? params?.templateId[0] 
      : params?.templateId;
      if (templateId) {
        // Fetch template directly from API
        const templateDetail = await getSingleEmailCampaignTemplates({
          id: templateId as string
        });
  
        if (templateDetail?.content?.templateContent) {
          let content = templateDetail.content.templateContent;
          
          // Parse the content if it's a string
          if (typeof content === 'string') {
            content = JSON.parse(content);
          }
  
          // Load the content into the editor
          if (content) {
            // Load styles if available
            if (content.styles) {
              editor.setStyle(content.styles);
            }
            
            // Load pages and components
            if (content.pages && Array.isArray(content.pages)) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const mainPage = content.pages.find((p:any) => p.type === 'main');
              if (mainPage?.frames?.[0]?.component) {
                editor.setComponents(mainPage.frames[0].component.components || []);
              }
            } else if (content.components) {
              editor.setComponents(content.components);
            }
          }
        } else {
          console.warn('No template content found in API response');
        }
      }
      // No else clause - we don't fall back to localStorage
    } catch (error) {
      console.error('Error loading template content:', error);
    }
  }, [editorRef, compaignEdit, params?.templateId]);

  /* ───────────── initialise ONCE ───────────── */
  useEffect(() => {
    if (!hostRef.current || initPromiseRef.current) return

    initPromiseRef.current = (async () => {
      const editor = await initializeEditor(
        hostRef.current!,
        fetchTagsCallback,
        undefined,
        placeholderFields.current // don't block editor load
      )
      editorRef.current = editor

      // Call the callback with the editor instance
      if (onEditorInitialized) {
        onEditorInitialized(editor)
      }

      setupEditorUI(editor, onSave)

      loadTemplateContent()
      const form = editorRef.current.DomComponents.getType('form')
      const traits = form?.model.prototype.defaults.traits

      // Set editor as initialized after a short delay
      setTimeout(() => {
        setEditorInitialized(true)
      }, 800)
    })()

    return () => {}
  }, [content, customFields])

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
    </>
  )
}
