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
// import gjsPresetWebpage from 'grapesjs-preset-webpage'
// import gjsForms from 'grapesjs-plugin-forms'
// import swiperComponent from './_components/swiper'
import flexboxPlugin, { FLEXBOX_PLUGIN_ID } from './_components/FlexboxPlugin'
import { initializeStyleManager } from './_components/StyleManager'
import swiperPlugin from './_components/swiper'
import plugin from 'grapesjs-tailwind'
import presetNewsletter from 'grapesjs-preset-newsletter'
import debounce from 'lodash/debounce'
import {
  markLandingPageAsEnhanced,
  saveLandingPage,
  GrapesProjectData,
  saveCustomPage,
  getLandingPageDataById,
  getAllPagesByLandingId,
  updatePageName,
  deletePage,
  getPageDataById,
  duplicatePage
} from './_actions/actions'
import AIPlugin from './_components/AIPlugin/AIPlugin'
import { useToast } from '@/hooks/use-toast'
import { v4 as uuid } from 'uuid'
import FormPlugin from './_components/FormsPlugin'
import { templates } from './templates'
import { landingPageService } from '@/lib/ai-generation-axios'
import { createHeatMap, updateMotomoSite } from '@/lib/services'
import { AddIdHsrToPage, getAgencyUserForm } from '@/lib/queries'
import { formatUtmValueForPrompt } from './_components/AIPlugin/AIConstants'
import { useRouter } from 'next/navigation'
import Loading from '@/components/ui/loading'
import { blockTypes, landingPageWithPages } from './_actions/types'
import { WhoopGoBlockManager } from './blocks/whoopgo'
import GrapejsDropers from './_components/GrapejsDropers'
import useFetchUser from '@/hooks/useFetchUser'
import { optimizeImage } from './utils/browserImageOptimizer'
import { JsonValue } from '@prisma/client/runtime/library'
import buttonsPlugin from './_components/ButtonsPlugin'
import customImagePlugin from './_components/CustomImagePlugIn/customImagePlugin'
import videoPlugin from './_components/VideoPlugin'
import SettingsPlugin from './_components/SettingsPlugin/SettingsPlugin'
import useFetchTags from '@/hooks/business-logic-hooks/useFetchTags'
import { StripeButtonPlugin } from './blocks/stripe'
import customFormPlugin from './blocks/custom-form'
import { saveToLocalStorage } from '@/lib/local-storage'
// import rtePlugin from './_components/RTEPlugin'
import rulersPlugin from './_components/RulersPlugin'
import { addItem } from '@/lib/dexie'
import {
  addSafariCompatibilityStyles,
  fixSafariSVGIcons
} from './utils/safariCompatibility'
import { injectResponsiveStyles } from './utils/responsiveStyles'
import SectionEditPlugin from './SectionEditPlugin'
import AIEditPlugin from '@/lib/ai-edit-plugin'
import { applyAllTooltips, createTooltip } from './utils/tooltips'
import { formatTimeAgo } from '@/utils/formDataConverter'
import { createClient } from '@/utils/supabase/client'
import { getCurrentUser } from '@/app/(main)/agency/(auth)/actions'
import StyleBgPlugin from './_components/StyleBgPlugin'
import HeadingPlugin from './_components/HeaderPlugin'
import PricingTextPlugin from './_components/PricingTextPlugin'
import ListItemPlugin from './_components/ListItemPlugin'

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
  html?: string
  openSignupModal: () => void
  currentGeneratedPage?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setPage?: (data: any) => void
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

interface StyleValues {
  width?: string
  height?: string
  maxWidth?: string
  minHeight?: string
  'margin-top'?: string
  'margin-right'?: string
  'margin-bottom'?: string
  'margin-left'?: string
  'padding-top'?: string
  'padding-right'?: string
  'padding-bottom'?: string
  'padding-left'?: string
  [key: string]: string | undefined // Allow for additional string properties
}

type ComputedStyleProperty = keyof Omit<
  CSSStyleDeclaration,
  | 'length'
  | 'parentRule'
  | 'getPropertyPriority'
  | 'getPropertyValue'
  | 'item'
  | 'removeProperty'
  | 'setProperty'
>

interface SectionAttributes {
  'data-section-position'?: string
  'data-section-type'?: string
  'data-is-section'?: string
  'data-block-id'?: string
  'data-section-name'?: string
  tagName: string
  [key: string]: string | undefined
}

interface TagObject {
  emailCampaignTagId: string
  tagName: string
}

type mode = 'dark' | 'light'
let currentMode: mode = 'light'
let componentId = ''

// Add at the top of the file, outside the component
let currentDraggedBlockId: string = ''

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
  landingPageId,
  landingPageDetails,
  subaccountId,
  landingId,
  openSignupModal,
  html,
  currentGeneratedPage,
  setPage
}: GrapesEditorProps) {
  const editorRef = useRef<Editor | null>(null)
  const selectedTagsRef = useRef<TagObject[]>([])
  const [isLoadingNewTheme, setisLoadingNewTheme] = useState(false)
  const [isHtmlEmpty, setIsHtmlEmpty] = useState(false)
  const [changeCount, setChangeCount] = useState(0)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [editorInitialized, setEditorInitialized] = useState(false)
  const agencyIdRef = useRef<string | null>(null)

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
    email: string
  }

  interface AgencyUser {
    id: string
    userId: string
    agencyId: string
  }

  interface PageData {
    landingPageId: string
    createdAt: Date
    updatedAt: Date | null
    siteHsrId: number
    pageId: string
    pageName: string
    pageDescription: string
    contentJson: JsonValue
    status: boolean
    funnelId: number | null
    pagePath: string | null
    aiContentJson?: JsonValue
    aiEnhanced?: boolean | null
    conversionGoal?: number
    tagName?: string | null // Update to allow null
  }

  const router = useRouter()
  const { getUser } = useFetchUser()
  const { tags, isLoading } = useFetchTags()

  const agencyUserRef = useRef<AgencyUser | null>(null)
  // const [user, setUser] = useState<User | null>(null)
  const userRef = useRef<User | null>(null)
  const [currentPage, setCurrentPage] = useState<PageData | null>(
    // landingPageDetails.Page[0]
    landingPageDetails?.Page[0]
      ? {
          ...landingPageDetails.Page[0],
          tagName: landingPageDetails?.Page[0].tagName || null // Ensure proper null handling
        }
      : null
  )

  const currentPageRef = useRef<PageData | null>(
    landingPageDetails?.Page[0]
      ? {
          ...landingPageDetails.Page[0],
          tagName: landingPageDetails.Page[0].tagName || null // Ensure proper null handling
        }
      : null
  )
  // const currentPageRef = useRef<PageData | null>(landingPageDetails.Page[0])
  const isPageSwitching = useRef(false)
  const [lastAutosaveTime, setLastAutosaveTime] = useState<Date | null>(null)
  const lastAutosaveTimeRef = useRef<Date | null>(null)

  useEffect(() => {
    if (editorRef.current && !currentGeneratedPage) {
      setIsHtmlEmpty(true)
      editorRef.current.setComponents(html || '')
    }
  }, [html])

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getUser()
        if (userData) {
          setIsLoggedIn(true)
        }
        userRef.current = userData as User
      } catch (error) {
        console.error('Error fetching user:', error)
      }
    }
    fetchUser()
  }, [])

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userResponse = await getCurrentUser()
        const agencyId = userResponse.data?.Agency?.id
        agencyIdRef.current = agencyId || null

        if (agencyIdRef.current && editorRef.current) {
          customImagePlugin(editorRef.current, agencyIdRef.current)
        }
      } catch (error) {
        console.error('Error fetching user:', error)
      }
    }
    fetchUser()
  }, [editorRef])

  useEffect(() => {
    const refreshSession = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase.auth.getSession()

        if (data?.session) {
          await supabase.auth.refreshSession()
        }
      } catch (error) {
        console.error('Error refreshing session:', error)
      }
    }

    refreshSession()
    const interval = setInterval(refreshSession, 600000)

    return () => clearInterval(interval)
  }, [])

  // Move the ref to the top level of the component, outside any effects
  const isProcessingRef = useRef(false)

  useEffect(() => {
    // Check if editor is ready and we have content to save
    if (!editorRef.current || !html) return

    const autoSave = async () => {
      // Guard against concurrent executions
      if (isProcessingRef.current) {
        console.log('Save operation already in progress, skipping')
        return
      }

      isProcessingRef.current = true

      try {
        // If not logged in, prompt signup
        if (!subaccountId) {
          openSignupModal()
          return
        }

        // Ensure we have a valid page name
        if (!currentGeneratedPage?.trim()) {
          console.error('Cannot save page: Missing page name')
          return
        }

        // Normalize the page name for consistent comparison
        const currentPageNameLower = currentGeneratedPage.trim().toLowerCase()

        // Get all pages first to check if current page exists
        const allPages = await getAllPagesByLandingId(landingPageId || '')
        if (!allPages?.success) {
          console.error('Failed to load pages')
          return
        }

        // Find if page already exists - use strict equality for better matching
        const existingPage = allPages.data?.find(
          (page: PageData) =>
            page.pageName.trim().toLowerCase() === currentPageNameLower
        )

        console.log(
          `Page check: ${currentPageNameLower} - Exists: ${!!existingPage}`
        )

        if (existingPage) {
          // UPDATE EXISTING PAGE
          console.log(
            `Updating existing page: ${existingPage.pageName} (${existingPage.pageId})`
          )

          // Set this page as active first
          setCurrentPage(existingPage)
          currentPageRef.current = existingPage
          editorRef.current?.setComponents(html || '')
          const projectData = getCompleteProjectData(
            editorRef.current as Editor
          )
          if (!projectData) {
            console.error('Failed to get project data')
            return
          }
          // Update the page content
          const result = await saveLandingPage(
            landingPageId || '',
            existingPage.pageId,
            projectData
          )

          console.log('Update result:', result.success ? 'Success' : 'Failed')
        } else {
          // CREATE NEW PAGE
          console.log(`Creating new page: ${currentGeneratedPage}`)

          // Create new page
          editorRef.current?.setComponents(html || '')
          const projectData = getCompleteProjectData(
            editorRef.current as Editor
          )
          if (!projectData) {
            console.error('Failed to get project data')
            return
          }
          const response = await saveCustomPage(
            landingPageId || '',
            projectData,
            currentGeneratedPage,
            null, // utmParams
            '', // subDomain
            '' // Empty pageId to create new
          )

          if (response?.success) {
            console.log('Page created successfully')

            // Fetch the newly created page
            const updatedPagesResult = await getAllPagesByLandingId(
              landingPageId || ''
            )

            if (updatedPagesResult?.success) {
              // Find the newly created page
              const allUpdatedPages = updatedPagesResult.data

              // Sort by creation date descending to get the most recent page first
              const sortedPages = [...(allUpdatedPages || [])].sort(
                (a, b) =>
                  new Date(b.createdAt).getTime() -
                  new Date(a.createdAt).getTime()
              )

              // Find the newly created page by name (use the most recent if multiple)
              const newPage = sortedPages.find(
                (page: PageData) =>
                  page.pageName.trim().toLowerCase() === currentPageNameLower
              )

              if (newPage) {
                console.log(
                  `Setting active page to: ${newPage.pageName} (${newPage.pageId})`
                )

                // Set as active page
                setCurrentPage(newPage)
                currentPageRef.current = newPage

                // // Update the page content
                // const result = await saveLandingPage(
                //   landingPageId || '',
                //   newPage.pageId,
                //   projectData
                // );

                // Update UI after a short delay to ensure DOM is ready
                setTimeout(() => {
                  document.querySelectorAll('[data-page-id]').forEach(el => {
                    el.classList.remove('bg-[#4C515C]')
                  })

                  const activePageElement = document.querySelector(
                    `[data-page-id="${newPage.pageId}"]`
                  )
                  if (activePageElement) {
                    activePageElement.classList.add('bg-[#4C515C]')
                  }
                }, 200)
              }
            }

            // Refresh pages list
            await refreshPagesList()
          } else {
            console.error('Failed to create page:', response?.error)
          }
        }
      } catch (error) {
        console.error('Error in auto-save:', error)
      } finally {
        // Always reset the processing flag
        isProcessingRef.current = false
      }
    }

    autoSave()

    // Fix the dependency array - don't include ref.current values
  }, [html, subaccountId, landingPageId, currentGeneratedPage])

  const [pagesData, setPagesData] = useState<PageData[]>([])
  const refreshPagesList = async () => {
    try {
      const pagesResponse = await getAllPagesByLandingId(landingPageId || '')

      if (pagesResponse?.success && Array.isArray(pagesResponse.data)) {
        // Update your pages state/context with the new data
        // setPagesData(pagesResponse?.data?.map(page => page.pageName));
        setPagesData(pagesResponse?.data)

        // This assumes you have a state variable to hold pages data
        // If not, you'll need to add: const [pagesData, setPagesData] = useState([]);
      }
    } catch (error) {
      console.error('Error refreshing pages list:', error)
    }
  }

  useEffect(() => {
    if (setPage) setPage(currentPage)
  }, [currentPage])

  useEffect(() => {
    const fetchAgencyUser = async () => {
      try {
        const { agencyUser } = await getAgencyUserForm()
        saveToLocalStorage('agencyUserId', agencyUser?.id)
        agencyUserRef.current = agencyUser as AgencyUser
      } catch (error) {
        console.error('Error fetching user:', error)
      }
    }
    fetchAgencyUser()
  }, [])

  const handleMeaningfulChange = useCallback(async () => {
    if (!editorInitialized) return

    const newCount = changeCount + 1
    setChangeCount(newCount)

    if (!isLoggedIn && newCount > 5) {
      if (editorRef.current) {
        try {
          const compeleteProjectData = getCompleteProjectData(editorRef.current)
          await addItem('grapesEditor_content', compeleteProjectData)
        } catch (error) {
          console.error('Failed to save HTML to IndexedDB:', error)
        }
      }
      openSignupModal()
      if (editorRef.current) {
        editorRef.current.UndoManager.undo()
      }
    }
  }, [changeCount, isLoggedIn, editorInitialized, openSignupModal])

  // const setupFormFieldNames = useCallback(() => {
  //   if (!editorRef.current) return

  //   const formElements =
  //     editorRef.current?.DomComponents.getWrapper()?.find('input, textarea') ||
  //     []
  //   formElements.forEach(component => {
  //     const type =
  //       component.getAttributes()?.type ||
  //       component.get('tagName')?.toLowerCase()
  //     const currentName = component.getAttributes()?.name

  //     if (currentName && currentName !== 'name') return

  //     let fieldName = ''
  //     switch (type) {
  //       case 'text':
  //         fieldName = 'userName'
  //         break
  //       case 'email':
  //         fieldName = 'email'
  //         break
  //       case 'password':
  //         fieldName = 'password'
  //         break
  //       case 'number':
  //         fieldName = 'numericValue'
  //         break
  //       case 'tel':
  //         fieldName = 'phoneNumber'
  //         break
  //       case 'date':
  //         fieldName = 'date'
  //         break
  //       case 'textarea':
  //         fieldName = 'message'
  //         break
  //       default:
  //         fieldName = type
  //     }

  //     component.addAttributes({
  //       name: fieldName,
  //       id: fieldName
  //     })

  //     const parent = component.parent()
  //     if (parent) {
  //       const label = parent.find('label')[0]
  //       if (label) {
  //         label.addAttributes({ for: fieldName })
  //       }
  //     }
  //   })
  // }, [])

  const setupFormFieldNames = useCallback(() => {
    if (!editorRef.current) return;
  
    const formElements = editorRef.current?.DomComponents.getWrapper()?.find('form input, form textarea') || [];
    formElements.forEach(component => {
      const type = component.getAttributes()?.type || component.get('tagName')?.toLowerCase();
      const currentName = component.getAttributes()?.name;
  
      if (currentName && currentName !== 'name') return;
  
      let fieldName = '';
      switch (type) {
        case 'text': fieldName = 'userName'; break;
        case 'email': fieldName = 'email'; break;
        case 'password': fieldName = 'password'; break;
        case 'number': fieldName = 'numericValue'; break;
        case 'tel': fieldName = 'phoneNumber'; break;
        case 'date': fieldName = 'date'; break;
        case 'textarea': fieldName = 'message'; break;
        default: fieldName = type;
      }
  
      component.addAttributes({
        name: fieldName,
        id: fieldName
      });
  
      const parent = component.parent();
      if (parent) {
        const label = parent.find('label')[0];
        if (label) {
          label.addAttributes({ for: fieldName });
        }
      }
    });
  }, []);

  editorRef?.current?.on('canvas:update', () => {
    setupFormFieldNames()
  })
  editorRef?.current?.on('component:add', () => {
    setupFormFieldNames()
  })

  useEffect(() => {
    if (!editorRef.current || !editorInitialized) return

    const editor = editorRef.current
    // console.log('Setting up change tracking system')

    const state = {
      dragging: false,
      styling: false,
      editing: false,
      lastActionTime: 0
    }
    const timers = {
      content: null as NodeJS.Timeout | null,
      style: null as NodeJS.Timeout | null
    }
    const DEBOUNCE_TIME = 500

    const recordChange = () => {
      const now = Date.now()
      if (now - state.lastActionTime > DEBOUNCE_TIME) {
        handleMeaningfulChange()
        state.lastActionTime = now
      }
    }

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

    Object.entries(eventMap).forEach(([event, handler]) => {
      editor.on(event, handler)
    })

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

  // useEffect(() => {
  //   if (!editorRef.current || !editorInitialized) return

  //   const editor = editorRef.current
  //   console.log('Setting up change tracking system')

  //   const activeOperation = {
  //     dragging: false,
  //     styling: false,
  //     editing: false,
  //     lastActionTime: 0
  //   }

  //   const DEBOUNCE_TIME = 500
  //   let contentEditTimer: NodeJS.Timeout | null = null
  //   let styleUpdateTimer: NodeJS.Timeout | null = null

  //   const handleDragStart = () => {
  //     activeOperation.dragging = true
  //   }

  //   const handleDragStop = () => {
  //     if (activeOperation.dragging) {
  //       handleMeaningfulChange()
  //       activeOperation.dragging = false
  //     }
  //   }

  //   const handleContentUpdate = () => {
  //     if (!activeOperation.dragging) {
  //       activeOperation.editing = true

  //       if (contentEditTimer) clearTimeout(contentEditTimer)

  //       contentEditTimer = setTimeout(() => {
  //         if (activeOperation.editing) {
  //           handleMeaningfulChange()
  //           activeOperation.editing = false
  //         }
  //       }, DEBOUNCE_TIME)
  //     }
  //   }

  //   const handleStyleChange = () => {
  //     if (!activeOperation.dragging) {
  //       activeOperation.styling = true

  //       if (styleUpdateTimer) clearTimeout(styleUpdateTimer)

  //       styleUpdateTimer = setTimeout(() => {
  //         if (activeOperation.styling) {
  //           handleMeaningfulChange()
  //           activeOperation.styling = false
  //         }
  //       }, DEBOUNCE_TIME)
  //     }
  //   }

  //   const handleComponentAdd = () => {
  //     if (!activeOperation.dragging) {
  //       handleMeaningfulChange()
  //     }
  //   }

  //   const handleComponentRemove = () => {
  //     handleMeaningfulChange()
  //   }

  //   const handleAssetAdd = () => {
  //     handleMeaningfulChange()
  //   }

  //   const handleTraitUpdate = () => {
  //     handleMeaningfulChange()
  //   }

  //   editor.on('block:drag:start', handleDragStart)
  //   editor.on('component:drag:start', handleDragStart)
  //   editor.on('block:drag:stop', handleDragStop)
  //   editor.on('component:drag:stop', handleDragStop)
  //   editor.on('component:update:content', handleContentUpdate)
  //   editor.on('component:styleUpdate', handleStyleChange)
  //   editor.on('component:update:style', handleStyleChange)
  //   editor.on('component:update:position', handleStyleChange)
  //   editor.on('component:move', handleComponentAdd)
  //   editor.on('component:drag', handleDragStart)
  //   editor.on('component:drag:end', handleDragStop)
  //   editor.on('style:update', handleStyleChange)
  //   editor.on('styleManager:change', handleStyleChange)
  //   editor.on('component:add', handleComponentAdd)
  //   editor.on('component:remove', handleComponentRemove)
  //   editor.on('asset:add', handleAssetAdd)
  //   editor.on('trait:update', handleTraitUpdate)

  //   return () => {
  //     if (editor) {
  //       editor.off('block:drag:start', handleDragStart)
  //       editor.off('component:drag:start', handleDragStart)
  //       editor.off('block:drag:stop', handleDragStop)
  //       editor.off('component:drag:stop', handleDragStop)
  //       editor.off('component:update:content', handleContentUpdate)
  //       editor.off('component:styleUpdate', handleStyleChange)
  //       editor.off('component:update:style', handleStyleChange)
  //       editor.off('component:update:position', handleStyleChange)
  //       editor.off('component:move', handleComponentAdd)
  //       editor.off('component:drag', handleDragStart)
  //       editor.off('component:drag:end', handleDragStop)
  //       editor.off('style:update', handleStyleChange)
  //       editor.off('styleManager:change', handleStyleChange)
  //       editor.off('component:add', handleComponentAdd)
  //       editor.off('component:remove', handleComponentRemove)
  //       editor.off('asset:add', handleAssetAdd)
  //       editor.off('trait:update', handleTraitUpdate)

  //       if (contentEditTimer) clearTimeout(contentEditTimer)
  //       if (styleUpdateTimer) clearTimeout(styleUpdateTimer)
  //     }
  //   }
  // }, [editorRef.current, editorInitialized, handleMeaningfulChange])

  useEffect(() => {
    const timer = setTimeout(() => {
      // console.log('Running initialization callback')
      if (!editorInitialized) {
        editorRef.current?.UndoManager.clear()
        setChangeCount(0)
        setEditorInitialized(true)
        // console.log('Editor initialized, ready for auto-save to trigger')
      }
    }, 800)

    return () => clearTimeout(timer)
  }, [editorInitialized])

  useEffect(() => {
    lastAutosaveTimeRef.current = lastAutosaveTime
  }, [lastAutosaveTime])

  useEffect(() => {
    // console.log('landingPageDetails.Page[0]', landingPageDetails?.Page[0])
    if (
      Array.isArray(landingPageDetails?.Page) &&
      landingPageDetails?.Page.length > 0
    ) {
      setCurrentPage(landingPageDetails?.Page[0])
    } else {
      setCurrentPage(null)
    }
  }, [landingPageDetails])

  useEffect(() => {
    // console.log('currentPageRef useeffect func')
    currentPageRef.current = currentPage
  }, [currentPage])

  const fetchTagsCallback = useCallback(async () => {
    // console.log('fetchTagsCallback called with:', { tags, isLoading })
    try {
      if (tags && tags.length > 0) {
        const transformedTags = tags.map(tag => ({
          value: tag.id,
          label: tag.name
        }))
        // console.log('Transformed tags:', transformedTags)
        return transformedTags
      }
      // console.log('No tags available to transform')
      return []
    } catch (error) {
      console.error('Error processing tags:', error)
      return []
    }
  }, [tags, isLoading])

  const createEnhancedContent = useCallback(
    async (prompt: string, utmParams?: Record<string, string>) => {
      try {
        toast({
          description: 'Generating content...',
          duration: 3000
        })

        if (!editorRef.current || !currentPageRef.current) {
          throw new Error('Editor or current page not available')
        }

        const editor = editorRef.current
        const currentPage = currentPageRef.current

        const currentContent = getCompleteProjectData(editor)
        if (!currentContent) {
          throw new Error('No editor content available')
        }

        const utmParamsString = utmParams ? JSON.stringify(utmParams) : null
        // console.log('Starting AI generation with UTM params:', utmParamsString)

        // console.log('before save 1', currentPage.pageId)
        const initialSave = await saveLandingPage(
          landingPageId || '',
          currentPage.pageId,
          currentContent,
          utmParamsString
        )
        // console.log('Initial save result:', initialSave)

        const utmPrompt = utmParams
          ? `Optimize the landing page for the following campaign parameters:
             - Campaign Name: ${formatUtmValueForPrompt(utmParams.utm_campaign)}
             - Content Type: ${formatUtmValueForPrompt(utmParams.utm_content)}
             - Marketing Medium: ${formatUtmValueForPrompt(utmParams.utm_medium)}
             - Traffic Source: ${formatUtmValueForPrompt(utmParams.utm_source)}
             - Target Keywords: ${formatUtmValueForPrompt(utmParams.utm_term)}`
          : ''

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

        const aiData = await landingPageService.generateAIContent({
          landing_page_id: landingPageDetails?.landingPageId || '',
          page_id: currentPage.pageId,
          fetch_already_generated: false,
          prompt: finalPrompt
        })

        if (!aiData?.aiContentJson) {
          throw new Error('No AI content received')
        }

        if (editorRef.current) {
          try {
            const aiContent =
              typeof aiData.aiContentJson === 'string'
                ? JSON.parse(aiData.aiContentJson)
                : aiData.aiContentJson

            editor.Components.clear()

            if (aiContent.pages?.[0]?.frames?.[0]?.component?.components) {
              editor.setComponents(
                aiContent.pages[0].frames[0].component.components
              )
            }

            const projectData = getCompleteProjectData(editor)
            if (!projectData) {
              throw new Error('Failed to get project data')
            }

            if (!landingPageId || !currentPageRef?.current?.pageId) {
              return
            }

            const finalSaveResult = await saveLandingPage(
              landingPageId,
              currentPageRef.current?.pageId,
              projectData,
              utmParamsString
            )
            // console.log('Final save result:', finalSaveResult)

            if (utmParamsString && landingPageDetails) {
              landingPageDetails.utmParams = utmParamsString
            }

            await markLandingPageAsEnhanced(landingPageId)

            editor.UndoManager.clear()
            editor.StorageManager.store({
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

  const latestRequest = { controller: new AbortController() }

  const loadPageContent = useCallback(
    async (pageId: string) => {
      try {
        if (!editorRef.current) return

        // console.log(`Start loading Page ID: ${pageId}`)

        isPageSwitching.current = true

        latestRequest.controller.abort()
        latestRequest.controller = new AbortController()
        const { signal } = latestRequest.controller

        let page = await getPageDataById(pageId)

        if (!page) {
          // console.log(`Fetching latest pages from server...`)

          const updatedPagesResult = await getAllPagesByLandingId(
            landingPageId || ''
          )

          if (signal.aborted) return

          const updatedPages = updatedPagesResult?.data || []
          const foundPage = updatedPages.find(p => p.pageId === pageId)
          page = foundPage
            ? { success: true, data: foundPage }
            : { success: false, error: 'Page not found' }
        }

        if (!page) {
          console.warn('Page not found:', pageId)
          return
        }

        setCurrentPage(prevPage =>
          prevPage?.pageId === page?.data?.pageId
            ? prevPage
            : {
                ...(page?.data as PageData),
                tagName: page?.data?.tagName || null
              }
        )

        requestIdleCallback(() => {
          if (!editorRef.current) return

          const content =
            typeof page?.data?.contentJson === 'string'
              ? JSON.parse(page?.data?.contentJson)
              : page?.data?.contentJson

          // console.log('Applying page content:', content)

          editorRef.current.Components.clear()

          if (content?.pages) {
            const mainPage = content?.pages.find((p: Page) => p.type === 'main')
            if (mainPage?.frames?.[0]?.component) {
              editorRef.current.setComponents(
                mainPage.frames[0].component.components || []
              )
            }
          } else if (content?.components) {
            editorRef.current.setComponents(content?.components)
          }

          if (content?.styles) {
            editorRef.current.setStyle(content.styles)
          }

          // Delay setting `isLoadingPageContentRef.current = false` to avoid instant triggering
          setTimeout(() => {
            isPageSwitching.current = false
            // console.log('Page fully loaded, autoSave re-enabled.')
          }, 500) // Slight delay to avoid rapid re-triggers
        })

        // console.log(`Page ${pageId} loaded successfully.`)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          // console.log(`Load for Page ID ${pageId} was aborted.`)
          return
        }
        console.error('Error loading page content:', error)
        toast({
          variant: 'destructive',
          description: 'Failed to load page content',
          duration: 3000
        })
      }
    },
    [editorRef]
  )

  const handleDeletePage = async (pageId: string) => {
    try {
      const result = await deletePage(pageId)
      if (!result?.success) throw new Error(result?.error)

      //  Immediately clear editor content
      if (editorRef?.current) {
        editorRef?.current.Components.clear()
        editorRef?.current.Css.clear()
      }

      const deletedPageElement = document.querySelector(
        `[data-page-id="${pageId}"]`
      )
      deletedPageElement?.remove()

      //  Fetch updated pages list after deletion
      const updatedPagesResult = await getAllPagesByLandingId(
        landingPageId || ''
      )
      if (!updatedPagesResult?.success)
        throw new Error('Failed to fetch updated pages')

      const updatedPages = updatedPagesResult?.data

      // refreshPagesPanel();

      // Find the next page to select
      let nextPage = null
      if (updatedPages && updatedPages?.length > 0) {
        const deletedPageIndex = updatedPages?.findIndex(
          p => p.pageId === pageId
        )

        if (deletedPageIndex !== -1) {
          if (updatedPages[deletedPageIndex + 1]) {
            nextPage = updatedPages[deletedPageIndex + 1] // Select next page in list
          } else if (updatedPages[deletedPageIndex - 1]) {
            nextPage = updatedPages[deletedPageIndex - 1] // Select previous page if last one deleted
          } else {
            nextPage = updatedPages[0] // Fallback to first page
          }
        } else {
          nextPage = updatedPages[0] // Default to first page if deleted page not found
        }
      }

      if (nextPage) {
        setCurrentPage(nextPage as unknown as PageData)

        //Call the passed callback function to refresh the panel

        setTimeout(() => {
          // Highlight the correct selected page in UI
          document.querySelectorAll('[data-page-id]').forEach(el => {
            el.classList.remove('bg-[#4C515C]')
          })

          const activePageElement = document.querySelector(
            `[data-page-id="${nextPage.pageId}"]`
          )
          if (activePageElement) {
            activePageElement.classList.add('bg-[#4C515C]')
          }
        }, 100) // Delay to ensure DOM updates

        await loadPageContent(nextPage?.pageId) //  Load correct page content
      } else {
        // No more pages left, reset current page
        setCurrentPage(null)
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        description:
          error instanceof Error ? error?.message : 'Failed to delete page',
        duration: 3000
      })
    }
  }

  const handleBackNavigation = useCallback(() => {
    router.push(`/subaccount/${subaccountId}/landings/${landingId}/landings`)
  }, [router, subaccountId, landingId])

  const windowEventListener = (e: MessageEvent) => {
    if (e.origin === window.location.origin && e?.data?.componentId) {
      if (!editorRef.current) return

      const editor = editorRef.current
      setisLoadingNewTheme(true)

      // Clear existing components properly
      editor.Components.clear()
      editor.Styles.clear()

      const blockManager = editor.BlockManager
      const blocks = editor.BlockManager.getAll()

      // Get the toggle button type from the data attribute
      const toggleType = e.data.toggleType
      let targetTemplate

      // Determine which template to switch to based on the toggle type
      if (toggleType === 'saas') {
        // Handle SaaS template toggle
        if (currentMode === 'light') {
          targetTemplate = 'simple-saas-templates-dark'
        } else {
          targetTemplate = 'simple-saas-templates'
        }
      } else if (toggleType === 'business') {
        // Handle Business template toggle
        if (currentMode === 'light') {
          targetTemplate = 'simple-template-dark'
        } else {
          targetTemplate = 'simple-template'
        }
      } else {
        // Fallback to detecting template based on blocks if toggleType not provided
        const saasBlock = blocks.find(
          b =>
            b.get('id') === 'simple-saas-templates' ||
            b.get('id') === 'simple-saas-templates-dark'
        )

        const simpleBlock = blocks.find(
          b =>
            b.get('id') === 'simple-template' ||
            b.get('id') === 'simple-template-dark'
        )

        if (saasBlock) {
          targetTemplate =
            currentMode === 'light'
              ? 'simple-saas-templates-dark'
              : 'simple-saas-templates'
        } else if (simpleBlock) {
          targetTemplate =
            currentMode === 'light' ? 'simple-template-dark' : 'simple-template'
        }
      }

      const block = blockManager.get(targetTemplate as string)
      if (block) {
        try {
          editor.addComponents(block.get('content'))
          componentId = block.get('id') || componentId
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
        setisLoadingNewTheme(false)
      }

      // Toggle mode after successful template change
      currentMode = currentMode === 'dark' ? 'light' : 'dark'
    }
  }

  useEffect(() => {
    // console.log('Initializing editor for landingPage:', {
    //   id: landingPageId,
    //   // pageId: page?.pageId,
    //   // content: page?.contentJson
    //   pageId: currentPageRef.current?.pageId,
    //   content: currentPageRef.current?.contentJson
    // })

    const getTimeAgo = (time: Date | string) => {
      try {
        const timeDate = typeof time === 'string' ? new Date(time) : time
        const seconds = Math.floor((Date.now() - timeDate.getTime()) / 1000)
        return seconds === 0
          ? 'Last autosave was just now'
          : `Last autosave was ${seconds} sec ago`
      } catch (error) {
        // console.log('error in getTimeAgo', error)
        return 'Last autosave was just now'
      }
    }

    const updateSaveButtonTooltip = (time: Date | number) => {
      const timeElement = document.getElementById('autosave-time')
      if (timeElement) {
        if (typeof time === 'number') {
          timeElement.textContent =
            time === 0
              ? 'Last autosave was just now'
              : `Last autosave was ${time} sec ago`
        } else {
          timeElement.textContent = getTimeAgo(time)
        }
      }
    }
    const transformedTags = async () => {
      return tags.map(tag => ({
        value: tag.id,
        label: tag.name
      }))
    }

    if (!editorRef?.current) {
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
      // console.log('Creating new editor instance')

      editorRef.current = grapesjs.init({
        container: '#gjs',
        height: '100%',
        fromElement: false,
        panels: { defaults: [] }, // Avoid default panel
        // dragMode: 'translate', // 'translate', 'absolute'
        selectorManager: {
          componentFirst: true
        },
        plugins: [
          // Move flexboxPlugin to be first in the list
          flexboxPlugin,
          buttonsPlugin,
          AIEditPlugin,
          SectionEditPlugin,
          videoPlugin,
          HeadingPlugin,
          editor => customFormPlugin(editor, fetchTagsCallback),
          // rtePlugin,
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
                blocks: [
                  // 'sect100',
                  // 'sect50',
                  // 'sect30',
                  // 'sect37',
                  // 'button',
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
          editor => FormPlugin(editor),
          // gjsPresetWebpage,
          plugin,
          swiperPlugin,
          // swiperComponent,
          // presetNewsletter,
          rulersPlugin,
          editor => AIPlugin(editor, { createEnhancedContent }),
          editor =>
            SettingsPlugin(editor, {
              onSelectionChange: values => {
                if (values.length > 0) {
                  const selectedTagId = values[0]
                  // Handle the selected tag here
                  // console.log('Selected tag ID:', selectedTagId)
                  saveToLocalStorage('emailCampaignTagId', selectedTagId)
                }
              },
              fetchTags: transformedTags
            }),
          editor => customImagePlugin(editor, agencyIdRef.current ?? undefined),
          editor => new StripeButtonPlugin(editor),
          StyleBgPlugin, // Add the StyleBgPlugin to enable background editing
          ListItemPlugin // Initialize the list item plugin
        ],

        pluginsOpts: {
          // [plugin]: {
          //   /* Tailwind plugin options */
          // }
          // [rtePlugin as unknown as symbol]: {
          //   stylePrefix: 'gjs-',
          //   darkColorPicker: true
          // },
          [FLEXBOX_PLUGIN_ID]: {
            flexGrid: true,
            stylePrefix: 'flexbox-',
            addBasicStyle: true,
            category: 'Layout',
            blocks: ['column1', 'column2', 'column3', 'column3-7'],
            rowHeight: 75, // Explicitly set the row height
            labelColumn1: '1 Column',
            labelColumn2: '2 Columns',
            labelColumn3: '3 Columns',
            labelColumn37: '2 Columns 3/7'
          },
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
        // Configure RTE
        // richTextEditor: {
        //   custom: true
        // }
      })

      // Fix pricing blocks p to be editable
      PricingTextPlugin(editorRef.current);

      editorRef.current?.on('load', () => {
        // Add null check for editorRef.current
        if (!editorRef.current) return
        // Initialize style manager with new sectors
        initializeStyleManager(editorRef.current)

        // Fix Panel icons visibility for Safari
        addSafariCompatibilityStyles()
        fixSafariSVGIcons()

        // Apply tooltips after the editor is fully loaded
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
      })

      // Inject responsive styles when component mounts
      injectResponsiveStyles()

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
                  { name: 'lead', value: 'Lead' },
                  { name: 'customer', value: 'Customer' },
                  { name: 'prospect', value: 'Prospect' }
                ],
                value: 'Lead'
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
                  disabled: true,
                  hidden: true
                }
              },
              {
                type: 'text',
                name: 'page_id',
                label: 'Page Id',
                value: currentPageRef.current?.pageId,
                attributes: {
                  disabled: true,
                  hidden: true
                }
              },
              {
                type: 'text',
                name: 'agency_user_id',
                label: 'Agency User Id',
                value: agencyUserRef.current?.id,
                attributes: {
                  disabled: true,
                  hidden: true
                }
              },
              {
                type: 'async-select',
                name: 'tag',
                label: 'Tags'
              }
            ],
            attributes: {
              'data-section-id': uuid(),
              'data-is-section': 'true',
              role: 'form',
              'aria-label': 'Lead form',
              tagName: 'Form Section'
              // email_campaign_tag_id: getFromLocalStorage('emailCampaignTagId')
              //  'data-tag-name': 'Form Section' // Add tagName for form components
            },
            script: function () {
              function onInit() {
                function showToast(message: string, isSuccess: true | false) {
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
                    : '#f44336'
                  toast.style.fontSize = '14px'

                  document.body.appendChild(toast)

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
                  // console.log(
                  //   formData,
                  //   jsonData,
                  //   form.getAttribute('landing_page_id')
                  // )
                  try {
                    const savedTags = form.getAttribute('data-tags') || '[]'
                    const parsedTags = JSON.parse(savedTags)

                    const request_body = {
                      landingPageId: form.getAttribute('landing_page_id'),
                      pageId: form.getAttribute('page_id'),
                      typeOf: form.getAttribute('form_type') || 'Lead',
                      userEmail: jsonData.email || '',
                      formData: jsonData,
                      agencyUserId: form.getAttribute('agency_user_id'),
                      lpSource: form.getAttribute('lpSource') || 'notprovided',
                      formName,
                      // sectionId,
                      tags: parsedTags
                    }
                    fetch(
                      `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/form/submit`,
                      {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(request_body)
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
                        console.log(error)
                      })
                    form.reset()
                  } catch (error) {
                    showToast('Error occurred while saving data', false)
                    console.log(error)
                  }
                }
                const forms = document.querySelectorAll('form[type="Lead"]')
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
      // if (form) {
      // Get the actual DOM element of the form component
      // form.view.__super__.events.submit = handleFormSubmit
      // console.log(form.view.__super__.events.submit);
      // }

      // Load content immediately after editor initialization
      if (currentPageRef.current?.contentJson) {
        try {
          // console.log('Loading content for landing page:', {
          //   id: landingPageId,
          //   pageId: currentPageRef.current.pageId,
          //   rawContent: currentPageRef.current.contentJson
          // })

          const content =
            typeof currentPageRef.current.contentJson === 'string'
              ? JSON.parse(currentPageRef.current.contentJson)
              : currentPageRef.current.contentJson

          // console.log('Parsed content:', content)

          if (content) {
            // First clear any existing content
            // editorRef.current.setComponents([])
            // editorRef.current.setStyle([])

            // Then load the new content
            if (content?.pages) {
              // console.log('Loading content from pages structure')
              const mainPage = content?.pages.find(
                (p: Page) => p.type === 'main'
              )
              if (mainPage?.frames?.[0]?.component) {
                // console.log('Setting components from main page')
                editorRef.current.setComponents(
                  mainPage.frames[0].component.components || []
                )
              }
            } else if (content?.components) {
              // console.log('Loading content from components directly')
              editorRef.current.setComponents(content.components)
            }

            if (content?.styles) {
              // console.log('Setting styles')
              editorRef.current.setStyle(content.styles)
            }

            // console.log('Content loaded successfully')
          }
        } catch (err) {
          console.error('Error loading content:', err)
        }
      } else {
        // console.log('No content available for landing page:', landingPageId)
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

      editorRef.current.DomComponents.addType('theme-toggle-saas', {
        isComponent: function (el) {
          if (el && typeof el === 'object' && 'getAttribute' in el) {
            return el.getAttribute('data-gjs-type') === 'theme-toggle-saas'
          }
          return false
        },
        model: {
          defaults: {
            traits: [],
            script: function () {
              const toggleTheme = () => {
                window.parent.postMessage({
                  componentId: this.getAttribute('id'),
                  toggleType: 'saas'
                })
              }
              this.removeEventListener('click', toggleTheme)
              this.addEventListener('click', toggleTheme)
            }
          }
        }
      })

      editorRef.current.DomComponents.addType('theme-toggle-business', {
        isComponent: function (el) {
          if (el && typeof el === 'object' && 'getAttribute' in el) {
            return el.getAttribute('data-gjs-type') === 'theme-toggle-business'
          }
          return false
        },
        model: {
          defaults: {
            traits: [],
            script: function () {
              const toggleTheme = () => {
                window.parent.postMessage({
                  componentId: this.getAttribute('id'),
                  toggleType: 'business'
                })
              }
              this.removeEventListener('click', toggleTheme)
              this.addEventListener('click', toggleTheme)
            }
          }
        }
      })

      window.addEventListener('message', windowEventListener)

      // editorRef.current.DomComponents.addType('toggle-menu', {
      //   isComponent: function (el) {
      //     if (el && typeof el === 'object' && 'getAttribute' in el) {
      //       return el.getAttribute('data-gjs-type') === 'toggle-menu'
      //     }
      //     return false
      //   },
      //   model: {
      //     defaults: {
      //       traits: [],
      //       script: function () {
      //         const toggleMenu = function () {
      //           const mobileMenu = document.getElementById('mobile-menu')
      //           if (mobileMenu) {
      //             mobileMenu.classList.toggle('hidden')
      //           }
      //         }

      //         const el = this as unknown as HTMLElement
      //         el.addEventListener('click', toggleMenu)
      //       }
      //     }
      //   }
      // })

      // Assign unique class names to new components
      editorRef.current.on('component:add', component => {
        const uniqueClass = `custom-class-${uuid()}`
        const blockId = component.get('type')
        const tagName = blockTypes[blockId]?.tagName || 'Section Block'
        component.addClass(uniqueClass)

        const currentAttributes = component.getAttributes()
        // Only add data-section-name if it doesn't already exist
        const attributes: SectionAttributes = {
          tagName: tagName
        }

        // Only set data-section-name if it's not already set
        if (!currentAttributes['data-section-name']) {
          attributes['data-section-name'] = tagName
        }

        component.addClass(uniqueClass)
        component.addAttributes(attributes)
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

      new StripeButtonPlugin(editorRef.current)

      new WhoopGoBlockManager(editorRef.current)

      const blockManager = editorRef.current.BlockManager

      // 1. Set up caching mechanism for templates
      const templateCache = new Map();

      // 2. Register template blocks with minimal content
      templates.forEach(template => {
        // Store the full template content in cache
        templateCache.set(template.id, template.content);
        
        // Register block with placeholder content
        blockManager.add(template.id, {
          label: template.label,
          category: template.category,
          content: `<div class="template-placeholder" data-template-id="${template.id}"></div>`,
          attributes: {
            ...template.attributes,
            tagName: blockTypes[template.id]?.tagName || 'Template Section Block',
            'data-section-name': blockTypes[template.id]?.tagName || 'Template Section Block',
            'data-template-id': template.id
          }
        });
      });
      
      editorRef.current.on('block:drag:start', block => {
        const templateId = block.get('attributes')?.['data-template-id'];
        if (templateId && templateCache.has(templateId)) {
          // Set up the actual content for this drag operation
          block.set('content', `<div class="template-placeholder" data-template-id="${templateId}"></div>`);
        }
      });
      
      // When a template is dropped, start progressive rendering
      editorRef.current.on('component:add', component => {
        const templateId = component.getAttributes?.()?.['data-template-id'];
        
        if (templateId && templateCache.has(templateId)) {
          // Create a unique identifier for this specific template instance
          const templateInstanceId = `template-${Date.now()}`;
          
          // IMPORTANT: Create and append the loader BEFORE any template processing
          // This ensures it appears immediately when the component is added
          const loadingEl = document.createElement('div');
          loadingEl.id = `template-loading-${templateInstanceId}`;
          loadingEl.style.position = 'fixed';
          loadingEl.style.top = '0';
          loadingEl.style.left = '0';
          loadingEl.style.width = '100%';
          loadingEl.style.height = '100%';
          loadingEl.style.zIndex = '100000';
          loadingEl.style.pointerEvents = 'all';
          loadingEl.innerHTML = `
            <div class="fixed inset-0 flex items-center justify-center" style="background-color: rgba(0,0,0,0.7);">
              <div class="bg-black/80 p-4 rounded-lg flex items-center">
                <div class="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <div class="ml-3 text-white font-medium text-base">Loading template...</div>
              </div>
            </div>
          `;
          
          document.body.appendChild(loadingEl);
          
          // Force browser to render the loader immediately
          void loadingEl.offsetWidth;
          
          // Mark this component with the template instance ID 
          component.addAttributes({ 'data-template-instance': templateInstanceId });
          
          // Schedule the template processing in the next event loop tick
          // This gives the browser time to render the loader first
          setTimeout(() => {
            // Get template content and prepare it
            const fullContent = templateCache.get(templateId);
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = fullContent;
            
            const sections = tempDiv.querySelectorAll('section, header, footer');
            const sectionElements = sections.length > 0 ? Array.from(sections) : [tempDiv];
            
            const wrapperHtml = `<div id="template-wrapper-${templateInstanceId}" 
                                     data-template-instance="${templateInstanceId}" 
                                     class="template-wrapper">
                                 </div>`;
            
            // Replace the component with our wrapper
            component.replaceWith(wrapperHtml);
            component.set('replaced', true);
            
            // Wait a bit to ensure the wrapper is properly in the DOM
            setTimeout(() => {
              const wrapperElement = editorRef?.current?.Components?.getWrapper()?.find(
                `#template-wrapper-${templateInstanceId}`
              )?.[0];
              
              if (!wrapperElement) {
                console.error("Couldn't find wrapper element");
                removeLoader(templateInstanceId);
                return;
              }
              
              let sectionsAdded = 0;
              
              function renderNextSection() {
                if (sectionsAdded >= sectionElements.length) {
                  // All done - remove the loader
                  removeLoader(templateInstanceId);
                  return;
                }
                
                const section = sectionElements[sectionsAdded];
                const sectionHtml = section.outerHTML || section.innerHTML;
                
                const wrappedHtml = sectionHtml.replace(/<(section|header|footer)([^>]*)>/g, 
                    `<$1$2 data-template-instance="${templateInstanceId}">`);
                
                wrapperElement?.append(wrappedHtml);
                
                sectionsAdded++;
                
                // Schedule the next section render
                setTimeout(() => {
                  scrollToSection(templateInstanceId);
                  setTimeout(renderNextSection, 300);
                }, 150);
              }
              
              function removeLoader(instanceId: string) {
                try {
                  const loader = document.getElementById(`template-loading-${instanceId}`);
                  if (loader && loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                  }
                } catch (err) {
                  console.error("Error removing loader:", err);
                }
              }
              
              function scrollToSection(instanceId: string) {
                const frame = editorRef?.current?.Canvas.getFrameEl();
                if (!frame || !frame.contentDocument || !frame.contentWindow) return;
                
                const sections = Array.from(
                  frame.contentDocument.querySelectorAll(`[data-template-instance="${instanceId}"]`)
                );
                
                if (sections.length === 0) return;
                
                const lastSection = sections[sections.length - 1] as HTMLElement;
                
                lastSection.style.transition = 'box-shadow 0.5s ease-in-out';
                lastSection.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.5)';
                
                setTimeout(() => {
                  lastSection.style.boxShadow = 'none';
                }, 1000);
                
                frame.contentWindow.scrollTo({
                  top: lastSection.offsetTop - 80,
                  behavior: 'smooth'
                });
              }
              
              // Start rendering the sections
              renderNextSection();
            }, 50);
          }, 10); // Very small delay to ensure loader is displayed first
        }
      });
      
      // Also clean up on window close
      window.addEventListener('beforeunload', () => {
        document.querySelectorAll('[id^="template-loading-"]').forEach(el => {
          document.body.removeChild(el);
        });
      });      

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

      editorRef.current.Panels.addButton('views', {
        id: 'pages-btn',
        className: 'gjs-pn-btn',
        label: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M7.49935 1.875C5.31322 1.875 3.54102 3.64721 3.54102 5.83333V14.1667C3.54102 16.3528 5.31322 18.125 7.49935 18.125H12.4993C14.6855 18.125 16.4577 16.3528 16.4577 14.1667V7.21405C16.4577 6.16423 16.0406 5.15741 15.2983 4.41508L13.9176 3.03437C13.1753 2.29204 12.1685 1.875 11.1186 1.875H7.49935ZM6.04102 7.5C6.04102 7.15482 6.32084 6.875 6.66602 6.875H9.99935C10.3445 6.875 10.6243 7.15482 10.6243 7.5C10.6243 7.84518 10.3445 8.125 9.99935 8.125H6.66602C6.32084 8.125 6.04102 7.84518 6.04102 7.5ZM6.04102 10.8333C6.04102 10.4882 6.32084 10.2083 6.66602 10.2083H13.3327C13.6779 10.2083 13.9577 10.4882 13.9577 10.8333C13.9577 11.1785 13.6779 11.4583 13.3327 11.4583H6.66602C6.32084 11.4583 6.04102 11.1785 6.04102 10.8333ZM6.04102 14.1667C6.04102 13.8215 6.32084 13.5417 6.66602 13.5417H13.3327C13.6779 13.5417 13.9577 13.8215 13.9577 14.1667C13.9577 14.5118 13.6779 14.7917 13.3327 14.7917H6.66602C6.32084 14.7917 6.04102 14.5118 6.04102 14.1667Z" fill="currentColor"/>
        </svg>`,
        command: {
          run: function (editor: Editor) {
            const btn = editor.Panels.getButton('views', 'pages-btn')
            btn?.set('active', true)

            const viewsContainer = editor
              .getContainer()
              ?.querySelector('.gjs-pn-views-container')

            if (!viewsContainer) return

            const existingPanel = viewsContainer.querySelector('#pages-panel')
            if (existingPanel) {
              ;(existingPanel as HTMLElement).style.display = 'block'
              return
            }

            const pagesPanel = document.createElement('div')
            pagesPanel.id = 'pages-panel'
            pagesPanel.className = 'gjs-block-category gjs-open'

            const showPagesPanel = () => {
              // Loading state
              pagesPanel.innerHTML = `
              <div class="w-full bg-[#383D48]">
                <div class="border-b border-[#363d52]">
                  <div class="flex items-center justify-between p-2">
                    <span class="text-white font-inter text-base font-bold">Pages</span>
                    ${createTooltip(
                      `<button id="add-page-btn" class="text-white hover:text-[#1E90FF] text-lg font-medium px-2 opacity-50 cursor-not-allowed" disabled>+</button>`,
                      'Add new Page',
                      'right'
                    )}
                  </div>
                </div>
                
                <div id="new-page-input" class="hidden px-2 py-1 border-b border-[1px] border-[#4C515C]">
                  <input 
                    type="text" 
                    class="w-full bg-[#4C515C] text-white px-3 py-1.5 text-sm focus:outline-none border border-[#4a5169] focus:border-[#5a6179] rounded-sm opacity-50 cursor-not-allowed"
                    placeholder="Enter page name"
                    pattern="[a-zA-Z0-9-]+"
                    disabled
                  />
                </div>
            
                <div id="pages-list" class="opacity-50">
                  
                  <div class="group flex items-center justify-between p-2 border-b border-[1px] border-[#4C515C]">
                    <span class="text-white font-inter text-[14px] font-medium">Loading pages....</span>
                    <div class="modal-btn">
                    ${createTooltip(
                      `<button class="options-btn text-gray-400 p-1   cursor-not-allowed" disabled>
                        <svg width="16" height="16" viewBox="0 0 24 24"   fill="currentColor">
                          <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                        </svg>
                      </button>`,
                      'Actions',
                      'right'
                    )}
                    </div>
                  </div>
                </div>
              </div>
              `
              getAllPagesByLandingId(landingPageId || '').then(pagesResult => {
                const pages = pagesResult?.success ? pagesResult?.data : []

                // Loaded state
                pagesPanel.innerHTML = `
                  <div class="w-full bg-[#383D48]">
                    <div class="border-b border-[#363d52]">
                      <div class="flex items-center justify-between p-2">
                        <span class="text-white font-inter text-base font-bold">Pages</span>
                        ${createTooltip(
                          `<button id="add-page-btn" class="text-white hover:text-[#1E90FF] text-lg font-medium px-2">+</button>`,
                          'Add new Page',
                          'right'
                        )}
                      </div>
                    </div>
                    
                    <div id="new-page-input" class="hidden px-2 py-1 border-b border-[1px] border-[#4C515C]">
                      <input 
                        type="text" 
                        class="w-full bg-[#4C515C] text-white px-3 py-1.5 text-sm focus:outline-none border border-green-500 focus:border-green-500 rounded-sm"
                        placeholder="Enter page name"
                      />  
                    </div>

                    <div id="pages-list">
                      ${(Array.isArray(pages) ? pages : [])
                        .map(
                          page => `
                            <div class="group flex items-center justify-between p-2 hover:bg-[#4C515C] cursor-pointer border-b border-[1px] border-[#4C515C] page-item" data-page-id="${page.pageId}">
                              <span class="page-name text-white font-inter text-[14px] font-medium pl-1 flex items-center">${page?.pageName}</span>
                              <div class="flex items-center">
                                <span class="${page.publishedStatus ? 'text-green-500' : 'text-red-500'} text-xs mr-2 status">
                                  ${page.publishedStatus ? '● Published' : '● Not Published'}
                                </span>
                                <div class="modal-btn transition-opacity">
                                  ${createTooltip(
                                    `<button class="options-btn text-gray-400 hover:text-white p-1" data-page-id="${page?.pageId}">
                                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                                      </svg>
                                    </button>`,
                                    'Actions',
                                    'right'
                                  )}
                                </div>
                              </div>
                            </div>
                          `
                        )
                        .join('')}
                        
                      <!-- Add Custom Page+ Button -->
                      <div id="custom-page-pill" class="custom-page-pill group flex items-center justify-between p-2 hover:bg-[#4C515C] cursor-pointer border-b border-[1px] border-[#4C515C]">
                        <span class="text-blue-400 font-inter text-[14px] font-medium pl-1 flex items-center">
                          <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                          </svg>
                          Custom Page
                        </span>
                      </div>
                    </div>
                  </div>
                `
                if (currentPage) {
                  const activePageElement = pagesPanel.querySelector(
                    `[data-page-id="${currentPage?.pageId}"]`
                  )
                  if (activePageElement) {
                    activePageElement.classList.add('bg-[#4C515C]')
                  }
                }

                const customPagePill =
                  pagesPanel.querySelector('#custom-page-pill')
                if (customPagePill) {
                  customPagePill.addEventListener('click', async () => {
                    try {
                      isPageSwitching.current = true;
                      
                      const existingCustomPages = Array.from(
                        document.querySelectorAll('.page-name')
                      )
                        .filter(el => el.textContent?.includes('Custom Page'))
                        .map(el => el.textContent?.trim() || '')
                  
                      let newPageNumber = 1
                      while (
                        existingCustomPages.includes(
                          `Custom Page ${newPageNumber}`
                        )
                      ) {
                        newPageNumber++
                      }
                  
                      const customPageName = `Custom Page ${newPageNumber}`
                  
                      const pillText = customPagePill.querySelector('span')
                      if (!pillText) return
                      const originalText = pillText.innerHTML
                      pillText.innerHTML = `
                        <svg class="w-4 h-4 mr-2 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating...
                      `
                  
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
                  
                      const projectData = JSON.parse(
                        JSON.stringify(homeContent)
                      )
                  
                      const homeComponents =
                        projectData.pages?.[0]?.frames?.[0]?.component
                          ?.components
                  
                      if (
                        !Array.isArray(homeComponents) ||
                        homeComponents.length === 0
                      ) {
                        throw new Error('Invalid home page structure')
                      }
                  
                      let navbarComponent = null
                      let footerComponent = null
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
                          console.log('Found navbar component:', comp)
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
                            console.log('Using last section as footer:', comp)
                            break
                          }
                        }
                      }
                  
                      const newComponents = []
                  
                      for (let i = 0; i < homeComponents.length; i++) {
                        const comp = homeComponents[i]
                        if (
                          comp.tagName === 'meta' ||
                          comp.tagName === 'title' ||
                          comp.tagName === 'link'
                        ) {
                          newComponents.push(comp)
                        }
                      }
                  
                      if (navbarComponent) {
                        newComponents.push(navbarComponent)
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
                        newComponents.push(footerComponent)
                      }
                  
                      if (projectData.pages?.[0]?.frames?.[0]?.component) {
                        projectData.pages[0].frames[0].component.components =
                          newComponents
                      }
                  
                      editorRef.current?.Components.clear();
                      
                      editorRef.current?.setComponents(
                        projectData.pages[0].frames[0].component.components ||
                          []
                      )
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
                        const newPage = result?.page;
                        if (newPage) {
                          // Set as active page
                          setCurrentPage(newPage)
                          currentPageRef.current = newPage
                        }
                        showPagesPanel()
                        await refreshPagesList()
                        setTimeout(() => {
                          isPageSwitching.current = false;
                        }, 500);
                      } else {
                        throw new Error(
                          (result?.error as string) ||
                            'Failed to create custom page'
                        )
                      }
                    } catch (error) {
                      console.error('Error creating custom page:', error)
                      toast({
                        variant: 'destructive',
                        description:
                          error instanceof Error
                            ? error.message
                            : 'Failed to create custom page',
                        duration: 3000
                      })
                  
                      const pillText = customPagePill.querySelector('span')
                      if (!pillText) return
                      pillText.innerHTML = `
                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                        </svg>
                        Custom Page
                      `
                      // Make sure to reset page switching flag in case of error
                      isPageSwitching.current = false;
                    }
                  })
                }

                let currentPageId: string | null = null
                // Handle clicking a page to load its content

                document.querySelectorAll('[data-page-id]').forEach(element => {
                  element.addEventListener('click', async () => {
                    const pageId = element.getAttribute('data-page-id')

                    // Skip if clicking current page or no pageId
                    if (!pageId || pageId === currentPageId) {
                      // console.log('1 Already on this page, skipping load')
                      return
                    }

                    // Update currentPageId
                    currentPageId = pageId

                    // Reference to Add Page Button & Input
                    const addPageBtn = document.querySelector(
                      '#add-page-btn'
                    ) as HTMLButtonElement
                    const newPageInput = document.querySelector(
                      '#new-page-input'
                    ) as HTMLDivElement
                    const pageNameInput = newPageInput?.querySelector(
                      'input'
                    ) as HTMLInputElement

                    // Disable all page items
                    const allPageItems =
                      document.querySelectorAll('[data-page-id]')
                    allPageItems.forEach(el => {
                      const element = el as HTMLElement
                      element.classList.add('disabled', 'cursor-not-allowed')
                      element.style.pointerEvents = 'none'
                    })

                    // Keep options buttons clickable
                    document.querySelectorAll('.options-btn').forEach(btn => {
                      btn.classList.remove('cursor-not-allowed')
                      ;(btn as HTMLElement).style.pointerEvents = 'auto'
                    })

                    // Disable Add Page Input & Button
                    if (addPageBtn) {
                      addPageBtn.classList.add(
                        'cursor-not-allowed',
                        'opacity-50'
                      )
                      addPageBtn.disabled = true
                    }
                    if (pageNameInput) {
                      pageNameInput.classList.add(
                        'cursor-not-allowed',
                        'opacity-50'
                      )
                      pageNameInput.disabled = true
                    }

                    // Add spinner
                    const pageNameElement = element.querySelector('.page-name')
                    const existingSpinner =
                      element.querySelector('.loading-spinner')
                    if (pageNameElement && !existingSpinner) {
                      const spinner = document.createElement('span')
                      spinner.className =
                        'loading-spinner ml-2 inline-block animate-spin'
                      spinner.innerHTML = `
                          <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        `
                      pageNameElement.appendChild(spinner)
                    }

                    try {
                      // console.log('Loading new page:', pageId)
                      await loadPageContent(pageId)
                      // Update highlighting
                      document
                        .querySelectorAll('[data-page-id]')
                        .forEach(el => el.classList.remove('bg-[#4C515C]'))
                      element.classList.add('bg-[#4C515C]')
                    } catch (error) {
                      console.error('Error loading page:', error)
                      currentPageId = null // Reset on error
                      toast({
                        variant: 'destructive',
                        description: 'Failed to load page content',
                        duration: 3000
                      })
                    } finally {
                      // Delay cleanup
                      setTimeout(() => {
                        const spinner =
                          element.querySelector('.loading-spinner')
                        if (spinner) spinner.remove()

                        // Re-enable all page items
                        const allPageItems =
                          document.querySelectorAll('[data-page-id]')
                        allPageItems.forEach(el => {
                          const element = el as HTMLElement
                          element.classList.remove(
                            'disabled',
                            'cursor-not-allowed'
                          )
                          element.style.pointerEvents = 'auto'
                        })

                        // Ensure options buttons remain clickable
                        document
                          .querySelectorAll('.options-btn')
                          .forEach(btn => {
                            btn.classList.remove('cursor-not-allowed')
                            ;(btn as HTMLElement).style.pointerEvents = 'auto'
                          })

                        // Re-enable Add Page Button & Input
                        if (addPageBtn) {
                          addPageBtn.classList.remove(
                            'cursor-not-allowed',
                            'opacity-50'
                          )
                          addPageBtn.disabled = false
                        }
                        if (pageNameInput) {
                          pageNameInput.classList.remove(
                            'cursor-not-allowed',
                            'opacity-50'
                          )
                          pageNameInput.disabled = false
                        }
                      }, 3000)
                    }
                  })
                })

                // Add new page handler
                const addPageBtn = pagesPanel.querySelector('#add-page-btn')
                const newPageInput = pagesPanel.querySelector(
                  '#new-page-input'
                ) as HTMLDivElement
                const pageNameInput = newPageInput.querySelector('input')

                addPageBtn?.addEventListener('click', () => {
                  newPageInput.classList.remove('hidden')
                  pageNameInput?.focus()
                })

                // Add input validation for special characters
                // pageNameInput?.addEventListener('input', e => {
                //   const input = e.target as HTMLInputElement
                //   // Only allow alphanumeric and hyphen characters
                //   input.value = input.value.replace(/[^a-zA-Z0-9-]/g, '')
                // })
                pageNameInput?.addEventListener('keypress', async e => {
                  if (e.key === 'Enter') {
                    const pageName = pageNameInput.value.trim().toLowerCase()

                    // Check if input is empty
                    if (!pageName) {
                      toast({
                        variant: 'destructive',
                        description: 'Please enter a page name',
                        duration: 3000
                      })
                      return
                    }

                    // Check character limit
                    if (pageName.length > 100) {
                      toast({
                        variant: 'destructive',
                        description: 'Page name cannot exceed 100 characters',
                        duration: 3000
                      })
                      return
                    }

                    try {
                      // Show loading state
                      pageNameInput.disabled = true
                      // const projectData = editorRef.current?.getProjectData() as GrapesProjectData
                      // const defaultContent = initialContent as GrapesProjectData;
                      const defaultGrapesProjectData: GrapesProjectData = {
                        pages: [
                          {
                            id: 'default-page-id',
                            type: 'main',
                            frames: [
                              {
                                component: {
                                  type: 'default-component',
                                  components: [],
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

                      const result = await saveCustomPage(
                        landingPageDetails?.landingPageId || '',
                        // projectData,
                        defaultGrapesProjectData,
                        pageName,
                        landingPageDetails?.utmParams || null
                      )

                      if (result?.success) {
                        pageNameInput.value = ''
                        newPageInput.classList.add('hidden')

                        toast({
                          description: 'Page created successfully!',
                          duration: 2000,
                          className: 'border-green-500'
                        })

                        // Refresh the panel to show all pages including the new one
                        showPagesPanel()
                      } else {
                        throw new Error(
                          (result?.error as string) || 'Failed to create page'
                        )
                      }
                    } catch (error) {
                      console.error('Error creating page:', error)
                      toast({
                        variant: 'destructive',
                        description:
                          error instanceof Error
                            ? error.message
                            : 'Failed to create page',
                        duration: 3000
                      })
                    } finally {
                      pageNameInput.disabled = false
                    }
                  }
                })

                document.addEventListener('click', e => {
                  const target = e.target as HTMLElement
                  if (
                    !newPageInput.contains(target) &&
                    !addPageBtn?.contains(target)
                  ) {
                    newPageInput.classList.add('hidden')
                  }
                })

                document.querySelectorAll('.options-btn').forEach(btn => {
                  btn.addEventListener(
                    'click',
                    e => {
                      e.stopImmediatePropagation()
                      e.stopPropagation()
                      e.preventDefault()

                      const optionsBtn = e.currentTarget as HTMLElement
                      const rect = optionsBtn.getBoundingClientRect()
                      const pageId = optionsBtn.getAttribute('data-page-id')

                      if (pageId) {
                        const modal = createPageOptionsModal(
                          pageId,
                          rect.right,
                          rect.top
                        )
                        document.body.appendChild(modal)
                      }
                    },
                    { capture: true }
                  ) // Use capture phase
                })

                pagesPanel.addEventListener('click', async e => {
                  const target = e.target as HTMLElement
                  if (
                    target.closest('.options-btn') ||
                    target.closest('.page-options-modal')
                  ) {
                    e.stopImmediatePropagation()
                    e.stopPropagation()
                    e.preventDefault()
                    return
                  }

                  const pageElement = target.closest('[data-page-id]')
                  const isRenameInput =
                    target.classList.contains('rename-input')

                  if (isRenameInput) {
                    e.stopPropagation()
                    return
                  }

                  // Prevent selecting another page while loading
                  if (
                    !pageElement ||
                    pageElement.classList.contains('loading') ||
                    isRenameInput
                  )
                    return

                  const pageId = pageElement.getAttribute('data-page-id')
                  if (!pageId || pageId === currentPageId) {
                    // console.log('2 Already on this page, skipping load')
                    return
                  }

                  // Update currentPageId
                  currentPageId = pageId

                  // Reference to Add Page Button & Input
                  const addPageBtn = document.querySelector(
                    '#add-page-btn'
                  ) as HTMLButtonElement
                  const newPageInput = document.querySelector(
                    '#new-page-input'
                  ) as HTMLDivElement
                  const pageNameInput = newPageInput?.querySelector(
                    'input'
                  ) as HTMLInputElement

                  // Disable page selection & add loading states
                  const allPageItems =
                    document.querySelectorAll('[data-page-id]')
                  allPageItems.forEach(el => {
                    const element = el as HTMLElement
                    element.classList.add('disabled', 'cursor-not-allowed')
                    element.style.pointerEvents = 'none'
                  })

                  // Keep options buttons clickable
                  document.querySelectorAll('.options-btn').forEach(btn => {
                    btn.classList.remove('cursor-not-allowed')
                    ;(btn as HTMLElement).style.pointerEvents = 'auto'
                  })

                  // Disable Add Page Input & Button
                  if (addPageBtn) {
                    addPageBtn.classList.add('cursor-not-allowed', 'opacity-50')
                    addPageBtn.disabled = true
                  }
                  if (pageNameInput) {
                    pageNameInput.classList.add(
                      'cursor-not-allowed',
                      'opacity-50'
                    )
                    pageNameInput.disabled = true
                  }

                  // Add loading spinner
                  const pageNameElement =
                    pageElement.querySelector('.page-name')
                  const existingSpinner =
                    pageElement.querySelector('.loading-spinner')
                  if (pageNameElement && !existingSpinner) {
                    const spinner = document.createElement('span')
                    spinner.className =
                      'loading-spinner ml-2 inline-block animate-spin'
                    spinner.innerHTML = `
                      <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    `
                    pageNameElement.appendChild(spinner)
                  }

                  try {
                    await loadPageContent(pageId)

                    // Update active selection (highlighting)
                    document.querySelectorAll('[data-page-id]').forEach(el => {
                      el.classList.remove('bg-[#4C515C]')
                    })
                    pageElement.classList.add('bg-[#4C515C]')
                  } catch (error) {
                    console.error('Error loading page:', error)
                    toast({
                      variant: 'destructive',
                      description: 'Failed to load page content',
                      duration: 3000
                    })
                  } finally {
                    setTimeout(() => {
                      const spinner =
                        pageElement.querySelector('.loading-spinner')
                      if (spinner) spinner.remove()

                      // Re-enable all page items
                      const allPageItems =
                        document.querySelectorAll('[data-page-id]')
                      allPageItems.forEach(el => {
                        const element = el as HTMLElement
                        element.classList.remove(
                          'disabled',
                          'cursor-not-allowed'
                        )
                        element.style.pointerEvents = 'auto'
                      })

                      // Re-enable Add Page Button & Input
                      if (addPageBtn) {
                        addPageBtn.classList.remove(
                          'cursor-not-allowed',
                          'opacity-50'
                        )
                        addPageBtn.disabled = false
                      }
                      if (pageNameInput) {
                        pageNameInput.classList.remove(
                          'cursor-not-allowed',
                          'opacity-50'
                        )
                        pageNameInput.disabled = false
                      }
                    }, 3000)
                  }
                })
              })
            }

            const createPageOptionsModal = (
              pageId: string,
              x: number,
              y: number
            ) => {
              const existingModal = document.querySelector(
                '.page-options-modal'
              )
              existingModal?.remove()

              const modal = document.createElement('div')
              modal.className =
                'page-options-modal fixed bg-[#2E333E] border border-[#363d52] rounded-md shadow-lg z-50'
              modal.style.right = `35px`
              modal.style.top = `${y}px`

              modal.innerHTML = `
                <div class="flex flex-col items-start w-[100px] rounded-lg bg-[#242934]">
                  <button class="w-full px-3 py-2 text-sm text-white hover:bg-[#363d52] text-left first:rounded-t-lg border-b border-[#2E333E]" data-action="rename">
                    Rename
                  </button>
                   <button class="w-full px-3 py-2 text-sm text-white hover:bg-[#363d52] text-left first:rounded-t-lg border-b border-[#2E333E]" data-action="duplicate">
                    Duplicate
                  </button>
                  <button class="w-full px-3 py-2 text-sm text-red-400 hover:bg-[#363d52] text-left last:rounded-b-lg border-b border-[#2E333E]" data-action="delete">
                    Delete
                  </button>
                </div>
              `

              modal.addEventListener('click', async e => {
                const target = e.target as HTMLElement
                const action = target.getAttribute('data-action')

                switch (action) {
                  case 'rename': {
                    const pageElement = document.querySelector(
                      `[data-page-id="${pageId}"] .page-name`
                    ) as HTMLElement

                    if (pageElement) {
                      const currentName = pageElement.textContent?.trim() || ''
                      const input = document.createElement('input')
                      input.type = 'text'
                      input.value = currentName
                      input.className =
                        'rename-input bg-[#4C515C] border border-[#2E6CFF] text-white px-2 py-1 rounded-[4px] focus:outline-none w-[90%]'
                      pageElement.replaceWith(input)
                      input.focus()

                      // input.addEventListener('input', e => {
                      //   const input = e.target as HTMLInputElement
                      //   input.value = input.value.replace(/[^a-zA-Z0-9-]/g, '')
                      // })

                      input.addEventListener('blur', async () => {
                        const newName = input.value.trim()

                        // Prevent unnecessary API calls if name remains unchanged
                        if (!newName || newName === currentName) {
                          input.replaceWith(pageElement)
                          return
                        }

                        if (newName && newName !== currentName) {
                          try {
                            const result = await updatePageName(pageId, newName)
                            if (result?.success) {
                              const span = document.createElement('span')
                              span.className =
                                'page-name text-white font-inter text-[14px] font-medium'
                              span.textContent = newName

                              //Preserve Active Page Highlight (Don't Refresh Panel)
                              span.dataset.pageId = pageId
                              input.replaceWith(span)

                              toast({
                                description: 'Page renamed successfully',
                                duration: 2000,
                                className: 'border-green-500'
                              })

                              //Maintain the currently selected page (no reset)
                              if (currentPage?.pageId === pageId) {
                                document
                                  .querySelectorAll('[data-page-id]')
                                  .forEach(el => {
                                    el.classList.remove('bg-[#4C515C]')
                                  })
                                const activePageElement =
                                  document.querySelector(
                                    `[data-page-id="${pageId}"]`
                                  )
                                if (activePageElement) {
                                  activePageElement.classList.add(
                                    'bg-[#4C515C]'
                                  )
                                }
                              }
                            } else {
                              throw new Error(result?.error)
                            }
                          } catch (error) {
                            toast({
                              variant: 'destructive',
                              description:
                                error instanceof Error
                                  ? error.message
                                  : 'Failed to rename page',
                              duration: 3000
                            })
                            input.replaceWith(pageElement)
                          }
                        } else {
                          input.replaceWith(pageElement)
                        }
                      })

                      input.addEventListener('keypress', e => {
                        if (e.key === 'Enter') {
                          // console.log(
                          //   'Enter pressed while renaming, preventing reload!'
                          // )
                          e.preventDefault()
                          e.stopPropagation()
                          input.blur()
                        }
                      })
                    }
                    break
                  }

                  case 'duplicate': {
                    try {
                      // Disable other options
                      const renameBtn = modal.querySelector(
                        '[data-action="rename"]'
                      ) as HTMLButtonElement
                      const deleteBtn = modal.querySelector(
                        '[data-action="delete"]'
                      ) as HTMLButtonElement
                      const duplicateBtn = modal.querySelector(
                        '[data-action="duplicate"]'
                      ) as HTMLButtonElement

                      renameBtn.disabled = true
                      deleteBtn.disabled = true
                      duplicateBtn.disabled = true

                      // Add disabled styles
                      ;[renameBtn, deleteBtn, duplicateBtn].forEach(btn => {
                        btn.classList.add('opacity-50', 'cursor-not-allowed')
                      })
                      // Find the original page element to get the current name
                      const pageElement = document.querySelector(
                        `[data-page-id="${pageId}"] .page-name`
                      ) as HTMLElement

                      if (!pageElement) {
                        throw new Error('Page element not found')
                      }

                      // Add loading state
                      const spinner = document.createElement('span')
                      spinner.className =
                        'loading-spinner ml-2 inline-block animate-spin'
                      spinner.innerHTML = `
                        <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      `
                      pageElement.appendChild(spinner)
                      modal.remove()

                      const result = await duplicatePage(pageId)

                      if (result?.success) {
                        toast({
                          description: 'Page duplicated successfully!',
                          duration: 2000,
                          className: 'border-green-500'
                        })

                        // Refresh the pages panel to show the new page
                        showPagesPanel()
                      } else {
                        throw new Error(
                          result?.error || 'Failed to duplicate page'
                        )
                      }
                    } catch (error) {
                      console.error('Error duplicating page:', error)
                      toast({
                        variant: 'destructive',
                        description:
                          error instanceof Error
                            ? error.message
                            : 'Failed to duplicate page',
                        duration: 3000
                      })
                    } finally {
                      // Remove spinner if it exists
                      const spinner = document.querySelector(
                        `[data-page-id="${pageId}"] .loading-spinner`
                      )
                      if (spinner) {
                        spinner.remove()
                      }
                      // Close the options modal
                      modal.remove()
                    }
                    break
                  }

                  case 'delete': {
                    modal.remove() // Remove options modal
                    const deleteModal = document.createElement('div')
                    deleteModal.className =
                      'fixed inset-0 bg-black/50 flex items-center justify-center z-50'
                    deleteModal.innerHTML = `
                      <div class="bg-white rounded-[16px] p-6 w-[560px] h-[180px] relative">
                        <div class="flex justify-between items-center mb-4">
                          <h3 class="text-black font-inter text-[18px] font-bold leading-[24px]">Delete Page</h3>
                          <button class="text-[#868484] hover:text-[#666] p-1 rounded-full" id="close-modal">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                              <path fill-rule="evenodd" clip-rule="evenodd" d="M5.46967 5.46967C5.76256 5.17678 6.23744 5.17678 6.53033 5.46967L12 10.9393L17.4697 5.46967C17.7626 5.17678 18.2374 5.17678 18.5303 5.46967C18.8232 5.76256 18.8232 6.23744 18.5303 6.53033L13.0607 12L18.5303 17.4697C18.8232 17.7626 18.8232 18.2374 18.5303 18.5303C18.2374 18.8232 17.7626 18.8232 17.4697 18.5303L12 13.0607L6.53033 18.5303C6.23744 18.8232 5.76256 18.8232 5.46967 18.5303C5.17678 18.2374 5.17678 17.7626 5.46967 17.4697L10.9393 12L5.46967 6.53033C5.17678 6.23744 5.17678 5.76256 5.46967 5.46967Z" fill="currentColor"/>
                            </svg>
                          </button>
                        </div>
                        
                        <p class="text-gray-600 mb-6">Are you sure you want to delete this page?</p>
                        
                        <div class="flex justify-end gap-3">
                          <button 
                            class="inline-flex h-[48px] px-6 justify-center items-center gap-2 rounded-[40px] border border-[#2E6CFF] text-[#2E6CFF] hover:bg-[#2E6CFF]/5" 
                            id="cancel-delete"
                          >
                            Cancel
                          </button>
                          <button 
                            class="inline-flex h-[48px] px-6 justify-center items-center gap-2 rounded-[40px] bg-[#FF2E2E] text-white hover:bg-[#FF2E2E]/90 disabled:opacity-50 disabled:cursor-not-allowed" 
                            id="confirm-delete"
                          >
                            <span>Delete Page</span>
                            <svg class="animate-spin h-4 w-4 hidden" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                    `

                    // Get references to buttons
                    const closeBtn = deleteModal.querySelector('#close-modal')
                    const cancelBtn =
                      deleteModal.querySelector('#cancel-delete')
                    const confirmBtn =
                      deleteModal.querySelector('#confirm-delete')
                    const deleteButtonText = confirmBtn?.querySelector('span')
                    const spinner = confirmBtn?.querySelector('svg')

                    // Close modal handlers
                    const closeModal = () => deleteModal.remove()
                    closeBtn?.addEventListener('click', closeModal)
                    cancelBtn?.addEventListener('click', closeModal)

                    // Click outside to close
                    deleteModal.addEventListener('click', e => {
                      if (e.target === deleteModal) {
                        closeModal()
                      }
                    })

                    // Delete confirmation handler
                    confirmBtn?.addEventListener('click', async () => {
                      try {
                        ;(confirmBtn as HTMLButtonElement).disabled = true
                        if (deleteButtonText)
                          deleteButtonText.textContent = 'Deleting...'
                        if (spinner) spinner.classList.remove('hidden')
                        await handleDeletePage(pageId)
                        toast({
                          description: 'Page deleted successfully',
                          duration: 2000,
                          className: 'border-green-500'
                        })
                        closeModal()
                        // showPagesPanel()
                      } catch (error) {
                        toast({
                          variant: 'destructive',
                          description:
                            error instanceof Error
                              ? error.message
                              : 'Failed to delete page',
                          duration: 3000
                        })
                        ;(confirmBtn as HTMLButtonElement).disabled = false
                        if (deleteButtonText)
                          deleteButtonText.textContent = 'Delete Page'
                        if (spinner) spinner.classList.add('hidden')
                      }
                    })

                    document.body.appendChild(deleteModal)
                    break
                  }
                }

                if (action !== 'delete') {
                  modal.remove()
                }
              })

              const closeModal = (e: MouseEvent) => {
                if (!modal.contains(e.target as Node)) {
                  modal.remove()
                  document.removeEventListener('click', closeModal)
                }
              }

              setTimeout(() => {
                document.addEventListener('click', closeModal)
              }, 0)

              return modal
            }

            showPagesPanel()
            viewsContainer.appendChild(pagesPanel)
          },
          stop: function (editor: Editor) {
            const btn = editor.Panels.getButton('views', 'pages-btn')
            btn?.set('active', false)
            const pagesPanel = editor
              .getContainer()
              ?.querySelector('#pages-panel')
            if (pagesPanel) {
              ;(pagesPanel as HTMLElement).style.display = 'none'
            }
          }
        },
        active: false
        // togglable: false,
        // onClick: () => {
        //   const panelWidth = '30%' // Assume new width after expansion
        //   const canvas = document.querySelector('.gjs-cv-canvas')
        //   if (canvas) {
        //     ;(canvas as HTMLElement).style.width = `calc(100% - ${panelWidth})`
        //   }
        // }
      })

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

            // const existingPanel = viewsContainer.querySelector('#publish-panel')
            // if (existingPanel) {
            //   ;(existingPanel as HTMLElement).style.display = 'block'
            //   return
            // }

            const existingPanel = viewsContainer.querySelector('#publish-panel')
            if (existingPanel) {
              existingPanel.remove()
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

            const showPublishPanel = (preserveUrls = false) => {
              const currentSubPath =
                (document.querySelector('#sub-path') as HTMLInputElement)
                  ?.value || ''

              const publishPanel = document.querySelector('#publish-panel')
              if (!preserveUrls) {
                publishedUrlsRef.current = {
                  url: null,
                  utmUrl: null
                }
              }
              if (publishPanel) {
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
                getAllPagesByLandingId(
                  landingPageDetails?.landingPageId || ''
                ).then(pagesResult => {
                  const pages = pagesResult?.success ? pagesResult?.data : []
                  const unpublishedCount =
                    pages?.filter(page => !page.publishedStatus).length || 0

                  // Fetch landing page data
                  getLandingPageDataById(
                    landingPageDetails?.landingPageId || ''
                  )
                    .then(landingPageData => {
                      const data = landingPageData?.data
                      if (!data) return

                      const {
                        userDomain,
                        allocatedDomain,
                        certAttached,
                        allocatedDomainPublishedAt
                      } = data
                      const hasCustomDomain = userDomain
                      const hasAllocatedDomain = allocatedDomain
                      const placeholderText = `${formatClientName(userRef.current?.email)}-${formatPageName(landingPageDetails?.name || '')}`
                      // const currentPagePath = currentPageRef.current?.pagePath || "";
                      // console.log("currentPagePath", currentPagePath)

                      getPageDataById(
                        currentPageRef.current?.pageId || ''
                      ).then(pageData => {
                        const currentPagePath = pageData?.data?.pagePath || ''

                        // Update the sub-path input with the page path
                        const subPathInput = document.querySelector(
                          '#sub-path'
                        ) as HTMLInputElement
                        if (subPathInput) {
                          subPathInput.value = currentSubPath
                            ? currentSubPath
                            : currentPagePath
                          subPathInput.placeholder = '/sitename'
                        }
                      })

                      // Setup event listeners after HTML is inserted
                      publishPanel.innerHTML = `
                    <div class="gjs-blocks-c p-4">
                      <div id="publish-panel-content">
                        <h2 class="text-lg font-bold mb-4 text-white text-left">Publish Website</h2>
                        <div class="h-[1px] bg-gray-600 mb-4 mx-[-16px] w-[117%]"></div>
                        <div id="publish-notification-bar">
                          ${
                            unpublishedCount > 0
                              ? `
                              <div class="flex items-center gap-2 bg-[#1E1E1E] rounded-md p-3 mb-4">
                                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M12 9V13M12 17H12.01M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21Z" stroke="#3B82F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                  </svg>
                                  <span class="text-white text-sm">You have unpublished <a href="#" class="text-[#3B82F6] underline">${unpublishedCount} pages</a></span>
                              </div>
                          `
                              : ''
                          }
                        </div>
                        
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

                        ${
                          allocatedDomainPublishedAt
                            ? `
                            <div class="flex items-center gap-2 mb-4 mt-2">
                              <span class="inline-block w-3 h-3 rounded-full bg-green-500"></span>
                              <span class="text-green-500 text-sm">Published ${formatTimeAgo(allocatedDomainPublishedAt)}</span>
                            </div>
                          `
                            : ''
                        }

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
                          disabled
                        > 
                          Preview Site
                        </button>
                      </div>
                    </div>
                  `
                      if (unpublishedCount > 0) {
                        setTimeout(() => {
                          const unpublishedPagesLink =
                            publishPanel.querySelector(
                              '.text-\\[\\#3B82F6\\].underline'
                            ) ||
                            publishPanel.querySelector(
                              'a.text-\\[\\#3B82F6\\]'
                            ) ||
                            publishPanel.querySelector(
                              'a[class*="text-[#3B82F6]"]'
                            )

                          if (unpublishedPagesLink) {
                            unpublishedPagesLink.addEventListener(
                              'click',
                              e => {
                                e.preventDefault()
                                e.stopPropagation()

                                const publishBtn = editor.Panels.getButton(
                                  'views',
                                  'publish-btn'
                                )
                                publishBtn?.set('active', false)

                                const publishPanelEl = editor
                                  .getContainer()
                                  ?.querySelector('#publish-panel')
                                if (publishPanelEl) {
                                  ;(
                                    publishPanelEl as HTMLElement
                                  ).style.display = 'none'
                                }

                                const pagesBtn = editor.Panels.getButton(
                                  'views',
                                  'pages-btn'
                                )
                                if (pagesBtn) {
                                  pagesBtn.set('active', true)
                                  editor.runCommand('pages-btn')
                                }
                              }
                            )
                          }
                        }, 100)
                      }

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

                      if (
                        publishedUrlsRef.current?.url ||
                        publishedUrlsRef.current?.utmUrl
                      ) {
                        // console.log(
                        //   'Enabling viewStagingBtn after successful publish.'
                        // )
                        viewStagingBtn.disabled = false
                      } else {
                        // console.log(
                        //   'No URL found, keeping viewStagingBtn disabled.'
                        // )
                        viewStagingBtn.disabled = true
                      }

                      subPathInput?.addEventListener(
                        'input',
                        updateSavedSubPath
                      )

                      if (domainInput instanceof HTMLInputElement) {
                        domainInput.addEventListener('input', () => {
                          const value = domainInput.value.trim()

                          // Disable publish button if input is empty
                          if (!value) {
                            publishBtn.disabled = true
                            return
                          }

                          // Enable publish button only if there's a valid value
                          if (
                            !hasCustomDomain ||
                            (hasCustomDomain && certAttached)
                          ) {
                            publishBtn.disabled = false
                          }
                        })

                        // Initial validation
                        const initialValue = domainInput.value.trim()
                        if (!initialValue) {
                          publishBtn.disabled = true
                        }
                      }

                      if (!hasCustomDomain) {
                        document
                          .querySelector('#add-domain-btn')
                          ?.addEventListener('click', showAddDomainPanel)
                      }

                      // Copy button handler
                      copyButton?.addEventListener('click', async () => {
                        try {
                          const pageValue = subPathInput.value
                            .trim()
                            .toLowerCase()
                          const domainValue = domainInput.value.trim()

                          const latestPagePath =
                            currentPageRef.current?.pagePath || pageValue
                          subPathInput.value = pageValue ?? latestPagePath

                          // Check both inputs
                          if (!pageValue && !domainValue) {
                            toast({
                              variant: 'destructive',
                              description:
                                'Please enter both site name and subdomain',
                              duration: 3000
                            })
                            return
                          }

                          if (!pageValue) {
                            toast({
                              variant: 'destructive',
                              description: 'Please enter a subdomain',
                              duration: 3000
                            })
                            return
                          }

                          if (!domainValue) {
                            toast({
                              variant: 'destructive',
                              description: 'Please enter a site name',
                              duration: 3000
                            })
                            return
                          }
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
                            )
                              // ).replace('.waltz-ai.com', '') + '.waltz-ai.com' // Replace to wz.tc
                              .replace(
                                `.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`,
                                ''
                              ) + `.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`
                          if (!pageName && !websiteURL) {
                            toast({
                              variant: 'destructive',
                              description:
                                'Please enter either page name or website URL',
                              duration: 3000
                            })
                            return
                          }

                          publishBtn.disabled = true
                          copyButton.disabled = true
                          // Show loading state
                          copyButton.innerHTML = `
                          <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                       `

                          // console.log(
                          //   'payload saveCustomPage',
                          //   landingPageDetails?.landingPageId || '',
                          //   projectData,
                          //   pageName,
                          //   landingPageDetails?.utmParams || null,
                          //   websiteURL
                          // )

                          const result = await saveCustomPage(
                            landingPageDetails?.landingPageId || '',
                            projectData,
                            pageName,
                            landingPageDetails?.utmParams || null,
                            websiteURL,
                            currentPageRef.current?.pageId
                          )

                          // console.log('result saveCustomPage', result)

                          if (result?.success) {
                            // Refresh the publish panel to show updated data
                            showPublishPanel(false)

                            toast({
                              description: 'Page saved successfully',
                              duration: 2000,
                              className: 'border-green-500'
                            })
                          } else {
                            toast({
                              variant: 'destructive',
                              description:
                                (result?.error as string) ||
                                'Failed to save page',
                              duration: 3000
                            })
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
                          publishBtn.disabled = false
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
                              window.getComputedStyle(element).display ===
                              'none'
                            )
                          }
                          const isHidden = isElementHidden(dropdown)
                          dropdown.classList.toggle('hidden')

                          if (isHidden) {
                            // Position the dropdown below the input
                            const inputRect =
                              domainInput.getBoundingClientRect()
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
                                viewStagingBtn.disabled = false
                              } else {
                                handleCustomDomainSelection()
                              }
                            } else {
                              publishBtn.disabled = true
                              viewStagingBtn.disabled = true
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
                        viewStagingBtn.disabled = true
                        try {
                          const response =
                            await landingPageService.updateCertificate({
                              landing_page_id:
                                landingPageDetails?.landingPageId || ''
                            })
                          // console.log('response updateCertificate==>>', response)
                          const certStatus = response?.results?.[0]

                          if (!certStatus) {
                            toast({
                              variant: 'destructive',
                              description: 'Invalid response format',
                              duration: 3000
                            })
                          }

                          if (certStatus.certificate_status === 'ISSUED') {
                            toast({
                              description: 'Certificate is ready',
                              duration: 3000
                            })
                            publishBtn.disabled = false
                            viewStagingBtn.disabled = false
                          } else if (
                            certStatus.certificate_status ===
                            'PENDING_VALIDATION'
                          ) {
                            toast({
                              variant: 'destructive',
                              description:
                                certStatus.message ||
                                'Certificate is still in review',
                              duration: 3000
                            })
                          } else if (certStatus.error) {
                            // throw new Error(certStatus.error);
                            toast({
                              variant: 'destructive',
                              description:
                                certStatus.error ||
                                'Certificate is still in review',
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
                          ? // ? domainInput.value.replace('.waltz-ai.com', '')
                            // : domainInput.value.endsWith('.waltz-ai.com')
                            //   ? domainInput.value.replace('.waltz-ai.com', '')
                            //   : `${domainInput.value.replace(/[^a-zA-Z0-9-]/g, '').replace('.waltz-ai.com', '')}`
                            domainInput.value.replace(
                              `.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`,
                              ''
                            )
                          : domainInput.value.endsWith(
                                `.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`
                              )
                            ? domainInput.value.replace(
                                `.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`,
                                ''
                              )
                            : `${domainInput.value.replace(/[^a-zA-Z0-9-]/g, '').replace(`.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`, '')}`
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

                        // console.log('publishTemplate api payload', {
                        //   subdomain,
                        //   landingPageId: landingPageDetails?.landingPageId || '',
                        //   // pageId: page?.pageId || '',
                        //   // funnelName: page?.pageName,
                        //   pageId: currentPageRef.current?.pageId || '',
                        //   funnelName: currentPageRef.current?.pageName,
                        //   siteId: landingPageDetails?.siteId || 0,
                        //   pagePath: subPathInput.value.toLowerCase(),
                        //   customDomain: isCustomDomain
                        // })
                        landingPageService
                          .purifySection({
                            page_id: currentPageRef.current?.pageId || '',
                            purificationType: 'context'
                          })
                          .then(purifyResponse => {
                            // console.log('Purify response:', purifyResponse)

                            return landingPageService
                              .publishTemplate({
                                subdomain,
                                landingPageId:
                                  landingPageDetails?.landingPageId || '',
                                // pageId: page?.pageId || '',
                                // funnelName: page?.pageName,
                                pageId: currentPageRef.current?.pageId || '',
                                funnelName: currentPageRef.current?.pageName,
                                siteId: landingPageDetails?.siteId || 0,
                                pagePath: subPathInput.value.toLowerCase(),
                                customDomain: isCustomDomain
                              })
                              .then(response => {
                                // console.log(
                                //   'publishTemplate api response',
                                //   response
                                // )
                                if (
                                  response.message ===
                                  'Template published successfully!'
                                ) {
                                  publishedUrlsRef.current = {
                                    url: response.url || null,
                                    utmUrl: response.utmUrl || null
                                  }

                                  if (response.url) {
                                    const projectData =
                                      editorRef.current?.getProjectData() as GrapesProjectData
                                    const subPath = subPathInput.value
                                      .trim()
                                      .toLowerCase()
                                    const websiteURL =
                                      (hasAllocatedDomain
                                        ? allocatedDomain || domainInput.value
                                        : domainInput.value || placeholderText
                                      )
                                        // ).replace('.waltz-ai.com', '') + '.waltz-ai.com' // replace with wz.tx
                                        .replace(
                                          /\.waltz-ai\.com|\.wz\.tc|\.\${process\.env\.NEXT_PUBLIC_SHORT_DOMAIN}/g,
                                          ''
                                        ) +
                                      `.${process.env.NEXT_PUBLIC_SHORT_DOMAIN}`

                                    if (subPath) {
                                      ;(async () => {
                                        await saveCustomPage(
                                          landingPageDetails?.landingPageId ||
                                            '',
                                          projectData,
                                          subPath,
                                          landingPageDetails?.utmParams || null,
                                          websiteURL,
                                          currentPageRef.current?.pageId
                                        )
                                      })()
                                    }
                                    // console.log(
                                    //   'saveLandingPage, updateMotomoSite,createHeatMap  payload',
                                    //   landingPageId,
                                    //   currentPageRef.current?.pageId || '',
                                    //   projectData,
                                    //   landingPageDetails?.utmParams || null,
                                    //   response.url,
                                    //   landingPageDetails?.siteId || 0,
                                    //   landingPageDetails?.name || '',
                                    //   currentPageRef.current?.pageName
                                    // )
                                    return Promise.all([
                                      saveLandingPage(
                                        landingPageDetails?.landingPageId || '',
                                        // page?.pageId || '',
                                        currentPageRef.current?.pageId || '',
                                        projectData,
                                        landingPageDetails?.utmParams || null,
                                        response.url
                                      ),
                                      updateMotomoSite(
                                        landingPageDetails?.siteId || 0,
                                        landingPageDetails?.name || '',
                                        'UTC',
                                        response.url
                                      ),
                                      createHeatMap(
                                        landingPageDetails?.siteId || 0,
                                        // page?.pageName || '',
                                        currentPageRef.current?.pageName || '',
                                        response.url,
                                        currentPageRef.current?.pageId || ''
                                      )
                                        .then(createHeatMapResponse => {
                                          // console.log(
                                          //   'createHeatMapResponse',
                                          //   createHeatMapResponse
                                          // )
                                          return AddIdHsrToPage(
                                            currentPageRef.current?.pageId ||
                                              '',
                                            createHeatMapResponse?.idSiteHsr ||
                                              -1
                                          )
                                        })
                                        .then(addIdHsrResponse => {
                                          // console.log(
                                          //   'AddIdHsrToPage Response:',
                                          //   addIdHsrResponse
                                          // )
                                          // console.log(
                                          //   'All operations completed successfully.'
                                          // )
                                          if (
                                            publishedUrlsRef.current.url ||
                                            publishedUrlsRef.current.utmUrl
                                          ) {
                                            // console.log(
                                            //   'Enabling viewStagingBtn after successful publish.'
                                            // )
                                            viewStagingBtn.disabled = false // Explicitly enable button here
                                          }
                                          showPublishPanel(true)
                                          // viewStagingBtn.disabled = false;
                                        }),
                                      // Update pages panel content if it's visible
                                      getAllPagesByLandingId(
                                        landingPageId || ''
                                      ).then(pagesResult => {
                                        if (pagesResult?.success) {
                                          // Also update DOM if panel is visible
                                          const pagesList =
                                            document.querySelector(
                                              '#pages-panel'
                                            )
                                          if (pagesList) {
                                            const items =
                                              pagesList.querySelectorAll(
                                                '.page-item'
                                              )
                                            items.forEach(item => {
                                              const pageId =
                                                item.getAttribute(
                                                  'data-page-id'
                                                )
                                              if (
                                                pageId ===
                                                currentPageRef.current?.pageId
                                              ) {
                                                const statusSpan =
                                                  item.querySelector('.status')
                                                if (statusSpan) {
                                                  statusSpan.classList.remove(
                                                    'text-red-500'
                                                  )
                                                  statusSpan.classList.add(
                                                    'text-green-500'
                                                  )
                                                  statusSpan.textContent =
                                                    '● Published'
                                                }
                                              }
                                            })
                                          }
                                        }
                                      })
                                    ])
                                  }
                                } else {
                                  // console.log('in else block')

                                  throw new Error(
                                    response.message || 'Failed to publish'
                                  )
                                }
                              })
                              .then(() => {
                                // console.log('in then block')

                                if (
                                  publishedUrlsRef?.current?.url ||
                                  publishedUrlsRef?.current?.utmUrl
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
                                // console.log(
                                //   'in finally block',
                                //   viewStagingBtn.disabled
                                // )
                                publishBtn.disabled = false
                                // viewStagingBtn.disabled = false
                                // Ensure view button is enabled if a URL is available
                                toast({
                                  description: 'Published successfully',
                                  duration: 3000
                                })

                                if (
                                  publishedUrlsRef.current?.url ||
                                  publishedUrlsRef.current?.utmUrl
                                ) {
                                  // console.log(
                                  //   'Enabling viewStagingBtn after successful publish.'
                                  // )
                                  viewStagingBtn.disabled = false
                                } else {
                                  // console.log(
                                  //   'No URL found, keeping viewStagingBtn disabled.'
                                  // )
                                  viewStagingBtn.disabled = true
                                }
                                publishBtn.innerHTML = 'Publish'
                                viewStagingBtn.innerHTML = 'Preview Site'
                                // console.log(
                                //   'in finally block after',
                                //   viewStagingBtn.disabled
                                // )
                              })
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
                              viewStagingBtn.disabled = true
                              const response =
                                await landingPageService.updateCertificate({
                                  landing_page_id:
                                    landingPageDetails?.landingPageId || ''
                                })
                              const certStatus = response?.results?.[0]

                              if (!certStatus) {
                                toast({
                                  variant: 'destructive',
                                  description:
                                    'Failed to get certificate status',
                                  duration: 3000
                                })
                                return
                              }

                              if (certStatus.certificate_status === 'ISSUED') {
                                domainInput.value = userDomain
                                toast({
                                  description: 'Certificate is ready',
                                  duration: 3000
                                })
                                publishBtn.disabled = false
                                // viewStagingBtn.disabled = false
                              } else if (
                                certStatus.certificate_status ===
                                'PENDING_VALIDATION'
                              ) {
                                toast({
                                  variant: 'destructive',
                                  description:
                                    certStatus.message ||
                                    'Certificate is still in review',
                                  duration: 3000
                                })
                                publishBtn.disabled = true
                                viewStagingBtn.disabled = true
                              } else if (certStatus.error) {
                                toast({
                                  variant: 'destructive',
                                  description:
                                    certStatus.error ||
                                    'Certificate validation failed',
                                  duration: 3000
                                })
                                publishBtn.disabled = true
                                viewStagingBtn.disabled = true
                              }
                            } catch (error) {
                              console.error(
                                'Error checking certificate status:',
                                error
                              )
                              toast({
                                variant: 'destructive',
                                description:
                                  'Failed to check certificate status',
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
                // document
                //   .querySelector('#back-to-publish')
                //   ?.addEventListener('click', showPublishPanel)
                document
                  .querySelector('#back-to-publish')
                  ?.addEventListener('click', () => showPublishPanel(false))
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
                          landing_page_id:
                            landingPageDetails?.landingPageId || '',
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
                      // console.log('errorMessage', errorMessage)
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
                  showPublishPanel(false)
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

                    const response = await landingPageService.updateCertificate(
                      {
                        landing_page_id: landingPageDetails?.landingPageId || ''
                      }
                    )
                    // console.log('response22===>>', response)
                    const certStatus = response?.results?.[0]

                    if (!certStatus) {
                      toast({
                        variant: 'destructive',
                        description: 'Failed to get certificate status',
                        duration: 3000
                      })
                      return
                    }

                    if (certStatus.certificate_status === 'ISSUED') {
                      toast({
                        description: 'Certificate is ready',
                        duration: 3000
                      })
                    } else if (
                      certStatus.certificate_status === 'PENDING_VALIDATION'
                    ) {
                      toast({
                        variant: 'destructive',
                        description:
                          certStatus.message ||
                          'Certificate is still in review',
                        duration: 3000
                      })
                    } else if (certStatus.error) {
                      toast({
                        variant: 'destructive',
                        description:
                          certStatus.error || 'Certificate validation failed',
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
                  showPublishPanel(false)
                })

              document
                .querySelector('#use-this-domain-btn')
                ?.addEventListener('click', () => {
                  document.body.removeChild(modal)
                  // showPublishWithDomainPanel(savedDomainName)
                  showPublishPanel(false)
                })
            }

            showPublishPanel(false)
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

      // const saveWithComponentTypes = async () => {
      //   if (!editorRef.current) return

      //   try {
      //     const editor = editorRef.current
      //     const projectData = editor.getProjectData() as GrapesProjectData

      //     const componentTypes = editor.DomComponents.getTypes()
      //       .map(type => {
      //         const defaults = editor.DomComponents.getType(type.id)?.model
      //           ?.prototype?.defaults
      //         if (!defaults) return null

      //         return {
      //           name: type.id,
      //           ...(defaults.script && { script: defaults.script.toString() }),
      //           ...(Array.isArray(defaults.traits) && {
      //             traits: defaults.traits.map((trait: string | Trait) =>
      //               typeof trait === 'string'
      //                 ? trait
      //                 : {
      //                     type: trait.type,
      //                     name: trait.name,
      //                     options: trait.options
      //                   }
      //             )
      //           }),
      //           ...(defaults.tagName && { tag: defaults.tagName }),
      //           ...(defaults.void && { void: defaults.void }),
      //           ...(defaults.attributes && {
      //             attributes: Object.fromEntries(
      //               Object.entries(defaults.attributes).filter(
      //                 ([, value]) => typeof value === 'string'
      //               )
      //             )
      //           }),
      //           ...(Array.isArray(defaults.classes) && {
      //             defaultClasses: defaults.classes
      //           })
      //         }
      //       })
      //       .filter(Boolean)

      //     const enhancedProjectData = {
      //       ...projectData,
      //       componentTypes: JSON.parse(JSON.stringify(componentTypes))
      //     }
      //     console.log("before save 3")

      //     // if(!landingPageId || !page?.pageId){
      //     //   return
      //     // }

      //     return await saveLandingPage(
      //       landingPageId,
      //       page?.pageId || '',
      //       enhancedProjectData,
      //       landingPageDetails.utmParams
      //     )
      //   } catch (error) {
      //     console.error('Failed to serialize project data:', error)
      //   }
      // }

      const saveWithComponentTypes = async () => {
        if (!editorRef.current || !currentPageRef.current) return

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

          // console.log(
          //   'Saving content for:',
          //   currentPageRef.current.pageName,
          //   'pageid',
          //   currentPageRef.current.pageId
          // )

          if (!landingPageId || !currentPageRef?.current?.pageId) {
            return
          }

          // console.log(
          //   'calling the savelandingpage after componenttype',
          //   saveWithComponentTypes
          // )

          return await saveLandingPage(
            landingPageId,
            currentPageRef.current.pageId, //Ensure latest page ID is used
            enhancedProjectData,
            landingPageDetails?.utmParams || null
          )
        } catch (error) {
          console.error('Failed to serialize project data:', error)
          hideLoader()
        }
      }

      const showLoader = () => {
        if (!document.getElementById('autosave-loader')) {
          // Create text element
          const textElement = document.createElement('div')
          textElement.id = 'autosave-loader'
          textElement.textContent =
            'Auto-saving in progress... You can continue dragging, dropping, and editing.'
          textElement.style.backgroundColor = '#000'
          textElement.style.color = '#fff'
          textElement.style.padding = '10px 20px'
          textElement.style.borderRadius = '8px'
          textElement.style.fontSize = '0.8rem'
          textElement.style.position = 'fixed'
          textElement.style.bottom = '20px'
          textElement.style.left = '50%'
          textElement.style.transform = 'translateX(-50%)'
          textElement.style.zIndex = '1000'

          document.body.appendChild(textElement)
        }
      }

      const hideLoader = () => {
        const loaderElement = document.getElementById('autosave-loader')
        if (loaderElement) {
          document.body.removeChild(loaderElement)
        }
      }
      // Setup autosave to database
      const autoSave = debounce(async () => {
        if (!editorRef.current) return
        if (isHtmlEmpty) return
        if (isProcessingRef.current) return
        try {
          showLoader()
          // console.log('Autosaving started...')
          const saveResult = await saveWithComponentTypes()

          if (saveResult?.success) {
            // Capture and update the last autosave timestamp
            const saveTime = new Date()
            setLastAutosaveTime(saveTime)
            updateSaveButtonTooltip(saveTime)
            // await deleteItem(1)
            // console.log('Autosave completed successfully')
            toast({
              description: 'Autosave completed successfully',
              duration: 2000,
              className: 'border-green-500'
            })
          } else {
            console.error('Autosave failed:', saveResult?.error)
          }
        } catch (error) {
          console.error('Auto-save failed:', error)
          toast({
            variant: 'destructive',
            description: 'Failed to auto-save page.',
            duration: 3000
          })
        } finally {
          hideLoader()
        }
      }, 5000) // Debounce for 5 seconds

      // component:remove

      editorRef.current.on(
        'canvas:update component:drag:stop component:update:properties style:update component:drag:end component:update:position block:drag:stop',
        () => {
          if (isPageSwitching.current || isProcessingRef.current) {
            console.log('Skipping autosave during page switch')
            return
          }
          // console.log('Editor change detected:', {
          //   type: component.get('type'),
          //   event: 'change',
          //   timestamp: new Date().toISOString()
          // })
          autoSave()
        }
        // () => autoSave()
      )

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
              <div class="absolute top-[36px] right-0 hidden group-hover:block bg-white p-4 rounded-xl shadow-lg z-[10000] min-w-[250px] text-left">
                <div class="absolute -top-1.5 right-2.5 w-3 h-3 bg-white rotate-45 shadow-t-lg"></div>
                <div class="relative bg-white rounded-xl">
                  <div class="text-[16px] font-semibold text-[#1a1a1a]">Autosave is on</div>
                  <div class="h-[1px] bg-[#e5e5e5] my-2"></div>
                  <div class="text-[14px] text-[#666]" id="autosave-time">
                    ${lastAutosaveTime ? getTimeAgo(lastAutosaveTime) : 'Auto save is starting...'}
                  </div>
                </div>
              </div>
            </div>
          `,

          command: async (editor: Editor) => {
            try {
              const btn = editor.Panels.getButton('options', 'save-button')
              btn?.set('active', true)

              // console.log('Manual save started...')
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

      const initializeSearchFunctionality = (iframeDocument: Document) => {
        const script = document.createElement('script')
        script.type = 'text/javascript'
        script.textContent = `
          (function() {
            const fetchProducts = async () => {
              try {
                const response = await fetch('${process.env.NEXT_PUBLIC_BACKEND_API_URL}/landing-page/whoopgo-products');
                const products = await response.json();
                window.cachedProducts = products;
              } catch (error) {
                console.error('Error pre-loading products:', error);
              }
            };
      
            fetchProducts();
      
            const initSearchHandler = () => {
              const searchInput = document.querySelector('input[name="destination"]');
              const dropdownList = document.getElementById('dropdown-list');
              const suggestionsList = document.getElementById('suggestions');
      
              if (!searchInput || !dropdownList || !suggestionsList) {
                setTimeout(initSearchHandler, 100);
                return;
              }
      
              const handleClickOutside = (e) => {
                const target = e.target;
                if (!searchInput.contains(target) && !dropdownList.contains(target)) {
                  dropdownList.classList.add('hidden');
                }
              };
      
              document.removeEventListener('click', handleClickOutside);
              document.addEventListener('click', handleClickOutside);
      
              const showSuggestions = async (query = '') => {
                if (query.length < 2) {
                  dropdownList.classList.add('hidden');
                  return;
                }
      
                if (!window.cachedProducts) {
                  await fetchProducts();
                }
      
                suggestionsList.innerHTML = '';
                const products = window.cachedProducts?.data || [];
      
                const filtered = products.filter(product => {
                  const searchQuery = query.toLowerCase();
                  const operator = product.operators?.[0];
                  if (!operator) return false;
                  return operator.countryName?.toLowerCase().includes(searchQuery) || 
                         operator.countryIso2?.toLowerCase().includes(searchQuery);
                });
      
                if (!filtered.length) {
                  dropdownList.classList.add('hidden');
                  return;
                }
      
                const suggestionsHTML = filtered.map(product => 
                  '<li class="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-700" data-product-id="' + 
                  product.id + '">' + 
                  product.name + 
                  '<p class="text-sm text-gray-500">' + 
                  product.description + 
                  '</p></li>'
                ).join('');
      
                suggestionsList.innerHTML = suggestionsHTML;
      
                dropdownList.classList.remove('hidden');
      
                suggestionsList.querySelectorAll('li').forEach(li => {
                  li.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const productId = li.getAttribute('data-product-id');
                    if (productId) {
                      window.open('https://portal.whoopgo.com/plan/' + productId, '_blank');
                    }
                    dropdownList.classList.add('hidden');
                  });
                });
              };
      
              let timeoutId;
              searchInput.addEventListener('input', e => {
                e.preventDefault();
                clearTimeout(timeoutId);
                const value = e.target.value;
                timeoutId = setTimeout(() => {
                  if (value.length >= 2) {
                    showSuggestions(value);
                  } else {
                    dropdownList.classList.add('hidden');
                  }
                }, 300);
              });
      
              document.addEventListener('click', e => {
                const target = e.target;
                if (!searchInput.contains(target) && !dropdownList.contains(target)) {
                  dropdownList.classList.add('hidden');
                }
              });
            };
      
            initSearchHandler();
          })();
        `

        iframeDocument.body.appendChild(script)
      }

      editor.on('load', () => {
        const iframe = editor.Canvas.getFrameEl()
        if (!iframe) return

        const iframeDocument = iframe.contentDocument
        if (!iframeDocument) return

        const input = iframeDocument.querySelector(
          'input[data-gjs-type="search-with-dropdown"]'
        )
        if (!input) return

        initializeSearchFunctionality(iframeDocument)
      })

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
                // console.log('sectionName==> 5248', sectionName)
                const blockId =
                  component.get('blockId') || component.get('type')
                const tagName = blockTypes[blockId]?.tagName || 'Section Block'

                if (hasWhoopGoComponents) {
                  if (
                    sectionName &&
                    /^(whoopgo-|saas- |simple-saas-|other-template-)/.test(
                      sectionName
                    )
                  ) {
                    const templateType = sectionName.split('-')[0]
                    const newAttributes: SectionAttributes = {
                      'data-section-position': (index + 1).toString(),
                      'data-section-type': templateType,
                      'data-is-section': 'true',
                      'data-block-id': blockId,
                      tagName: `${templateType.charAt(0).toUpperCase() + templateType.slice(1)} ${tagName}`
                    }
                    // Preserve existing data-section-name if it exists
                    if (sectionName) {
                      newAttributes['data-section-name'] = sectionName
                    }
                    component.addAttributes(newAttributes)
                  }
                } else {
                  if (attributes['attribute-for-section'] !== 'true') {
                    const newAttributes: SectionAttributes = {
                      'data-section-position': (index + 1).toString(),
                      'data-section-type': component.get('type'),
                      'data-is-section': 'true',
                      'data-block-id': blockId,
                      tagName: tagName
                    }
                    // Preserve existing data-section-name if it exists
                    if (attributes['data-section-name']) {
                      newAttributes['data-section-name'] =
                        attributes['data-section-name']
                    }
                    component.addAttributes(newAttributes)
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
            'map',
            'link-button',
            'image-button',
            'modal-button',
            'accordion-button'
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

      function findParentTable(component: Component) {
        let parent = component.parent()
        while (parent) {
          if (parent.get('tagName')?.toLowerCase() === 'table') {
            return parent
          }
          parent = parent.parent()
        }
        return null
      }

      editor.on('component:select', (component: Component) => {
        if (component.get('tagName')?.toLowerCase() === 'td') {
          if (component.get('type') !== 'table-cell') {
            component.set('type', 'table-cell')
          }

          const el = component.getEl()
          if (el) {
            const computedStyles = window.getComputedStyle(el)

            const tableCellProperties = [
              { attr: 'width', styleProp: 'width' },
              { attr: 'height', styleProp: 'height' },
              { attr: 'maxWidth', styleProp: 'maxWidth' },
              { attr: 'minHeight', styleProp: 'minHeight' },
              { attr: 'margin-top', styleProp: 'margin-top' },
              { attr: 'margin-right', styleProp: 'margin-right' },
              { attr: 'margin-bottom', styleProp: 'margin-bottom' },
              { attr: 'margin-left', styleProp: 'margin-left' },
              { attr: 'padding-top', styleProp: 'padding-top' },
              { attr: 'padding-right', styleProp: 'padding-right' },
              { attr: 'padding-bottom', styleProp: 'padding-bottom' },
              { attr: 'padding-left', styleProp: 'padding-left' }
            ]

            const currentValues: StyleValues = {}

            tableCellProperties.forEach(({ attr, styleProp }) => {
              const value = computedStyles[styleProp as ComputedStyleProperty]
              let processedValue: string | undefined = undefined

              if (typeof value === 'string') {
                processedValue = value.endsWith('px')
                  ? value.replace('px', '')
                  : value
              }
              currentValues[attr] = processedValue
            })

            component.setAttributes(currentValues)
          }

          ;[
            'width',
            'height',
            'maxWidth',
            'minHeight',
            'margin-top',
            'margin-right',
            'margin-bottom',
            'margin-left',
            'padding-top',
            'padding-right',
            'padding-bottom',
            'padding-left'
          ].forEach(prop => {
            component.off(`change:attributes:${prop}`)
          })

          const properties = [
            { attr: 'width', styleProp: 'width' },
            { attr: 'height', styleProp: 'height' },
            { attr: 'maxWidth', styleProp: 'maxWidth' },
            { attr: 'minHeight', styleProp: 'minHeight' },
            { attr: 'margin-top', styleProp: 'margin-top' },
            { attr: 'margin-right', styleProp: 'margin-right' },
            { attr: 'margin-bottom', styleProp: 'margin-bottom' },
            { attr: 'margin-left', styleProp: 'margin-left' },
            { attr: 'padding-top', styleProp: 'padding-top' },
            { attr: 'padding-right', styleProp: 'padding-right' },
            { attr: 'padding-bottom', styleProp: 'padding-bottom' },
            { attr: 'padding-left', styleProp: 'padding-left' }
          ]

          properties.forEach(({ attr, styleProp }) => {
            component.on(`change:attributes:${attr}`, (comp: Component) => {
              const newValue = comp.getAttributes()[attr]
              comp.setStyle({ [styleProp]: `${newValue}px` })
            })

            const newValue = component.getAttributes()[attr]
            if (newValue !== undefined) {
              component.setStyle({ [styleProp]: `${newValue}px` })
            }
          })

          const tableComponent = findParentTable(component)
          if (tableComponent) {
            tableComponent.setStyle({
              tableLayout: 'fixed'
            })
          }
        }
      })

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
          'image-button',
          'modal-button',
          'accordion-button'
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
      editor.DomComponents.addType('search-with-dropdown', {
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
                    // `https://api-dev.waltz-ai.com/nd/landing-page/whoopgo-products` //NEXT_PUBLIC_BACKEND_API_URL=https://api-dev.waltz-ai.com/nd
                    `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/landing-page/whoopgo-products`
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

      editor.TraitManager.addType('async-select', {
        createInput({ trait, component }) {
          const container = document.createElement('div')
          container.className = 'tag-container'

          // Selected tags display container
          const selectedTagsDiv = document.createElement('div')
          selectedTagsDiv.className = 'selected-tags-container'
          selectedTagsDiv.style.display = 'flex'
          selectedTagsDiv.style.flexWrap = 'wrap'
          selectedTagsDiv.style.gap = '4px'
          selectedTagsDiv.style.marginBottom = '8px'

          // Function to render selected tags
          const renderSelectedTags = () => {
            selectedTagsDiv.innerHTML = ''
            selectedTagsRef.current.forEach(tag => {
              const tagEl = document.createElement('div')
              tagEl.className = 'selected-tag'
              tagEl.style.backgroundColor = 'rgb(71 85 105)'
              tagEl.style.padding = '2px 8px'
              tagEl.style.borderRadius = '4px'
              tagEl.style.display = 'flex'
              tagEl.style.alignItems = 'center'
              tagEl.style.gap = '4px'

              const tagText = document.createElement('span')
              tagText.textContent = tag.tagName
              tagText.style.color = 'white'

              const deleteBtn = document.createElement('span')
              deleteBtn.textContent = '×'
              deleteBtn.style.color = 'white'
              deleteBtn.style.cursor = 'pointer'
              deleteBtn.style.marginLeft = '4px'

              deleteBtn.onclick = () => {
                const updatedTags = selectedTagsRef.current.filter(
                  t => t.emailCampaignTagId !== tag.emailCampaignTagId
                )
                selectedTagsRef.current = updatedTags
                component.addAttributes({
                  'data-tags': JSON.stringify(updatedTags)
                })
                renderSelectedTags()
              }

              tagEl.appendChild(tagText)
              tagEl.appendChild(deleteBtn)
              selectedTagsDiv.appendChild(tagEl)
            })
          }

          // Custom dropdown container
          const dropdownContainer = document.createElement('div')
          dropdownContainer.className = 'custom-dropdown'
          dropdownContainer.style.position = 'relative'
          dropdownContainer.style.backgroundColor = '#1f2937'
          dropdownContainer.style.color = '#fff'
          dropdownContainer.style.padding = '8px'
          dropdownContainer.style.borderRadius = '4px'
          dropdownContainer.style.cursor = 'pointer'
          dropdownContainer.style.userSelect = 'none'
          dropdownContainer.style.border = '1px solid #374151'

          const dropdownText = document.createElement('div')
          dropdownText.className = 'dropdown-text'
          dropdownText.style.color = '#9ca3af'
          dropdownText.style.display = 'flex'
          dropdownText.style.alignItems = 'center'
          dropdownText.style.justifyContent = 'space-between'

          // Text label
          const textSpan = document.createElement('span')
          textSpan.textContent = 'Select a tag'

          // Arrow
          const arrow = document.createElement('span')
          arrow.innerHTML = '&#9662;'
          arrow.style.marginLeft = '8px'
          arrow.style.fontSize = '12px'
          arrow.style.color = '#9ca3af'

          dropdownText.appendChild(textSpan)
          dropdownText.appendChild(arrow)

          const dropdownMenu = document.createElement('div')
          dropdownMenu.className = 'dropdown-menu'
          dropdownMenu.style.position = 'absolute'
          dropdownMenu.style.top = '100%'
          dropdownMenu.style.left = '0'
          dropdownMenu.style.right = '0'
          dropdownMenu.style.backgroundColor = '#1f2937'
          dropdownMenu.style.border = '1px solid #374151'
          dropdownMenu.style.zIndex = '999'
          dropdownMenu.style.display = 'none'
          dropdownMenu.style.maxHeight = '150px'
          dropdownMenu.style.overflowY = 'auto'

          dropdownContainer.addEventListener('click', e => {
            e.stopPropagation()
            dropdownMenu.style.display =
              dropdownMenu.style.display === 'none' ? 'block' : 'none'
          })

          document.addEventListener('click', () => {
            dropdownMenu.style.display = 'none'
          })

          // Fetch and populate dropdown
          fetchTagsCallback()
            .then(tags => {
              tags.forEach(tag => {
                const item = document.createElement('div')
                item.textContent = tag.label
                item.style.padding = '8px'
                item.style.cursor = 'pointer'
                item.style.color = '#fff'
                item.addEventListener('mouseover', () => {
                  item.style.backgroundColor = '#374151'
                })
                item.addEventListener('mouseout', () => {
                  item.style.backgroundColor = 'transparent'
                })
                item.addEventListener('click', () => {
                  const exists = selectedTagsRef.current.some(
                    t => t.emailCampaignTagId === tag.value
                  )
                  if (!exists) {
                    const newTag = {
                      emailCampaignTagId: tag.value,
                      tagName: tag.label
                    }
                    const updatedTags = [...selectedTagsRef.current, newTag]
                    selectedTagsRef.current = updatedTags
                    component.addAttributes({
                      'data-tags': JSON.stringify(updatedTags)
                    })
                    renderSelectedTags()
                  }
                  dropdownMenu.style.display = 'none'
                })
                dropdownMenu.appendChild(item)
              })
            })
            .catch(err => {
              console.error('Error loading tags:', err)
              const errorItem = document.createElement('div')
              errorItem.textContent = 'Error loading tags'
              errorItem.style.color = 'red'
              dropdownMenu.appendChild(errorItem)
            })

          // Load from component attribute
          const savedTags = component.get('attributes')?.['data-tags'] || '[]'
          try {
            selectedTagsRef.current = JSON.parse(savedTags)
          } catch (e) {
            selectedTagsRef.current = savedTags
              .split(',')
              .map((tag: string) => tag.trim())
              .filter(Boolean)
              .map((tagName: string) => ({
                emailCampaignTagId: tagName,
                tagName: tagName
              }))
          }

          renderSelectedTags()

          dropdownContainer.appendChild(dropdownText)
          dropdownContainer.appendChild(dropdownMenu)

          container.appendChild(selectedTagsDiv)
          container.appendChild(dropdownContainer)

          return container
        }
      })

      // Add the custom picture component type
      editor.DomComponents.addType('custom-picture', {
        model: {
          defaults: {
            tagName: 'picture',
            traits: [
              { type: 'asset-image', label: 'WebP Source', name: 'webpSrc' },
              { type: 'asset-image', label: 'JPEG Source', name: 'jpegSrc' },
              { type: 'asset-image', label: 'Fallback Img', name: 'imgSrc' },
              { type: 'text', label: 'Alt', name: 'alt' }
            ],
            components: [
              {
                tagName: 'source',
                attributes: { srcset: '', type: 'image/webp' }
              },
              {
                tagName: 'source',
                attributes: { srcset: '', type: 'image/jpeg' }
              },
              { tagName: 'img', attributes: { src: '', alt: '' } }
            ]
          },
          init() {
            this.listenTo(
              this,
              'change:webpSrc change:jpegSrc change:imgSrc change:alt',
              this.updateSources
            )
            this.updateSources()
          },
          updateSources() {
            const comps = this.get('components')
            const attrs = this.getAttributes()
            if (comps && comps.length >= 3) {
              comps.at(0).addAttributes({ srcset: attrs.webpSrc || '' })
              comps.at(1).addAttributes({ srcset: attrs.jpegSrc || '' })
              comps.at(2).addAttributes({
                src: attrs.imgSrc || '',
                alt: attrs.alt || ''
              })
            }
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

      // editor.on('panel:resize', panel => {
      //   if (panel.get('id') === 'pages-btn') {
      //     const isExpanded = panel.get('expanded')
      //     const newCanvasWidth = isExpanded
      //       ? 'calc(100% - 30%)'
      //       : 'calc(100% - 16%)'
      //     const canvas = document.querySelector('.gjs-cv-canvas')
      //     if (canvas) {
      //       ;(canvas as HTMLElement).style.width = newCanvasWidth
      //     }
      //   }
      // })
    }

    const interval = setInterval(() => {
      if (lastAutosaveTimeRef.current) {
        const timeDiff = Math.floor(
          (Date.now() - lastAutosaveTimeRef.current.getTime()) / 1000
        )
        updateSaveButtonTooltip(timeDiff)
      }
    }, 5000) // Update every 5 seconds
    // Cleanup
    return () => {
      clearInterval(interval)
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
    handleBackNavigation,
    fetchTagsCallback,
    tags,
    pagesData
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