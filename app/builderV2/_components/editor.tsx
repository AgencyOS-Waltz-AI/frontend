'use client'

import { useRef, useEffect, useCallback, useState } from 'react'
import type { Editor } from 'grapesjs'
import useFetchTags from '@/hooks/business-logic-hooks/useFetchTags'
import createFetchTagsCallback from './utils/createFetchTagsCallback'
import { setupEditorSave } from './utils/editorSave'
import { initializeEditor, loadEditorData } from './utils/editorConfig'
import {
  setupDropdownMenu,
  setupEditorUI,
  ensureResponsiveStructure
} from './utils/editorUI'
import { fetchCustomFields } from './utils/api'
import { registerFieldComponents } from './blocks/forms/components/field'
import { injectResponsiveStyles } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/utils/responsiveStyles'

import 'grapesjs/dist/css/grapes.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import {
  deletePage,
  duplicatePage,
  getAllPagesByLandingId,
  getPageDataById,
  saveCustomPage
} from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions'
import { CustomFieldOption, EditorProps, PageData } from './types'
import { addPagesPanel } from './utils/addPagesPanel'
import { ProModal } from '@/components/shared/ProModal'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'
import { getRegionBasedBaseUrlFromUserRegion } from '@/utils/urls'
import { getFromLocalStorage, saveToLocalStorage } from '@/lib/local-storage'
import type { Component } from 'grapesjs'
import { v4 as uuid } from 'uuid'
import { toast, useToast } from '@/hooks/use-toast'
import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
// Define extended Editor interface with custom properties
interface ExtendedEditor extends Editor {
  allPages?: { success: boolean; data?: PageData[]; error?: string }
  selectedDropdownPage?: string
}

interface Trait {
  get(property: string): string
  set(property: string, value: string): void
}

interface AgencyUser {
  id: string
  userId: string
  agencyId: string
}

interface RequestBody {
  typeOf: string
  userEmail: string
  formData: Record<string, string>
  agencyUserId: string
  lpSource: string
  formName: string
  tags: unknown[] // If you know the tag structure, replace unknown[] with the correct type
}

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
  const agencyUserRef = useRef<AgencyUser | null>(null)
  const cleanupSaveRef = useRef<(() => void) | null>(null)
  const [customFields, setCustomFields] = useState<CustomFieldOption[]>([])
  const placeholderFields = useRef<CustomFieldOption[]>([])
  const { plan } = useSubscription()
  const isPro = plan?.toLowerCase().includes('pro') || false
  const [proModalOpen, setProModalOpen] = useState(false)
  const editorPath =
    typeof window !== 'undefined' ? window.location.pathname : ''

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

  useEffect(() => {
    const loadCustomFields = async () => {
      try {
        const fields = await fetchCustomFields()

        if (Array.isArray(fields) && fields.length > 0) {
          // Set custom fields directly
          setCustomFields(fields)
        }
      } catch (error) {
        console.error('Error fetching custom fields:', error)
        // Set empty array in case of error
        setCustomFields([])
      }
    }
    loadCustomFields()
  }, [])

  useEffect(() => {
    const fetchAgencyUser = async () => {
      try {
        const agencyUser = getAgencyUser()
        saveToLocalStorage('agencyUserId', agencyUser?.agencyUserId?.id)
        // console.log(agencyUser)
        agencyUserRef.current = agencyUser?.agencyUserId as AgencyUser
      } catch (error) {
        console.error('Error fetching user:', error)
      }
    }
    fetchAgencyUser()
  }, [])

  // Replace the duplicate useEffect blocks with this consolidated version
  useEffect(() => {
    if (editorRef.current && customFields.length > 0) {
      const domc = editorRef.current.DomComponents
      const editor = editorRef.current

      // Map customFields to GrapesJS select format
      const selectOptions = customFields.map(opt => ({
        value: opt.value,
        name: opt.label
      }))

      registerFieldComponents(editorRef.current, customFields)

      // Improved function to set default value based on type
      const setDefaultValueBasedOnType = (component: Component) => {
        const componentType = component.get('type')

        // Special handling for textarea
        if (componentType === 'textarea') {
          const nameTrait = component
            .get('traits')
            ?.filter(
              trait =>
                trait.get('name') === 'name' ||
                trait.get('name') === 'name_label'
            )[0]

          if (nameTrait) {
            nameTrait.set('value', 'message')
            component.addAttributes({
              name: 'message',
              ...(nameTrait.get('name') === 'name_label'
                ? { name_label: 'message' }
                : {})
            })
          }
          return
        }

        // Handle input types
        if (componentType === 'input') {
          const type = component.get('attributes')?.type || 'text'
          const nameTraitKey = component
            .get('traits')
            ?.some(t => t.get('name') === 'name_label')
            ? 'name_label'
            : 'name'

          const nameTrait = component
            .get('traits')
            ?.filter(trait => trait.get('name') === nameTraitKey)[0]

          if (!nameTrait) return

          let fieldValue = ''

          if (type === 'email') {
            fieldValue = 'userEmail'
          } else if (type === 'text') {
            fieldValue = 'firstName'
          } else if (type === 'tel') {
            fieldValue = 'phoneNumber'
          }

          if (fieldValue) {
            nameTrait.set('value', fieldValue)

            // Set both name and name_label attributes if needed
            const attrs: { name: string; name_label?: string } = {
              name: fieldValue
            }
            if (nameTraitKey === 'name_label') {
              attrs.name_label = fieldValue
            }

            component.addAttributes(attrs)
          }
        }
      }

      // Add listener for component add event to set default values
      editor.on('component:add', component => {
        if (['input', 'textarea'].includes(component.get('type'))) {
          setTimeout(() => setDefaultValueBasedOnType(component), 0)
        }
      })

      // Add listener for type changes
      editor.on('trait:change', (component, traitName) => {
        if (traitName === 'type' && component.get('type') === 'input') {
          setTimeout(() => setDefaultValueBasedOnType(component), 0)
        }
      })

      // Update trait options for all form components
      const updateTraitOptions = (type: string) => {
        const typeDef = domc.getType(type)
        if (!typeDef) return

        const modelDefaults = typeDef.model.prototype.defaults
        const traits = modelDefaults.traits

        if (!traits) return

        modelDefaults.traits = traits.map((trait: { name?: string }) => {
          // Handle both name and name_label traits
          if (
            typeof trait === 'object' &&
            (trait.name === 'name' || trait.name === 'name_label')
          ) {
            if (selectOptions.length > 0) {
              return {
                ...trait,
                type: 'select',
                options: selectOptions
              }
            }
          }
          return trait
        })
      }

      // Update all form component types
      ;['input', 'textarea', 'select'].forEach(type => updateTraitOptions(type))

      // Process existing components in the canvas
      editorRef.current
        ?.getWrapper()
        ?.components()
        ?.forEach(component => {
          if (
            ['input', 'textarea', 'select'].includes(
              component.get('type') ?? ''
            )
          ) {
            let traitsChanged = false

            // Update both name and name_label traits if they exist
            component.get('traits')?.forEach(trait => {
              const traitName = trait.get('name')
              if (traitName === 'name' || traitName === 'name_label') {
                if (customFields.length > 0) {
                  trait.set('type', 'select')
                  trait.set('options', selectOptions)
                } else {
                  trait.set('type', 'text')
                  trait.set('options', undefined)
                }
                traitsChanged = true
              }
            })

            // Force trait UI to re-render if changed
            if (traitsChanged && component.view) {
              component.view.render()
            }

            // Set default values for existing components
            setDefaultValueBasedOnType(component)
          }
        })
    }
  }, [customFields, editorRef.current])

  // Remove duplicate useEffect blocks

  useEffect(() => {
    if (editorRef.current && customFields.length > 0) {
      const domc = editorRef.current.DomComponents
      const editor = editorRef.current

      // Map customFields to GrapesJS select format
      const selectOptions = customFields.map(opt => ({
        value: opt.value,
        name: opt.label
      }))

      registerFieldComponents(editorRef.current, customFields)

      // Function to set default value based on type
      const setDefaultValueBasedOnType = (component: Component) => {
        const type = component.get('attributes')?.type

        if (type === 'email') {
          // Find userEmail in customFields
          const userEmailField = customFields.find(
            field => field.value === 'userEmail'
          )
          if (userEmailField) {
            const nameTrait = component
              .get('traits')
              ?.filter((trait: Trait) => trait.get('name') === 'name')[0]
            if (nameTrait) {
              nameTrait.set('value', 'userEmail')
              component.addAttributes({ name: 'userEmail' })
            }
          }
        } else if (type === 'text') {
          // Check if it's the first text input (for firstName)
          const firstNameField = customFields.find(
            field => field.value === 'firstName'
          )
          if (firstNameField) {
            const nameTrait = component
              .get('traits')
              ?.filter((trait: Trait) => trait.get('name') === 'name')[0]
            if (nameTrait) {
              nameTrait.set('value', 'firstName')
              component.addAttributes({ name: 'firstName' })
            }
          }
        } else if (type === 'tel') {
          // Set default for phone fields
          const phoneField = customFields.find(
            field => field.value === 'phoneNumber'
          )
          if (phoneField) {
            const nameTrait = component
              .get('traits')
              ?.filter((trait: Trait) => trait.get('name') === 'name')[0]
            if (nameTrait) {
              nameTrait.set('value', 'phoneNumber')
              component.addAttributes({ name: 'phoneNumber' })
            }
          }
        }
      }

      // Add listener for component add event to set default values
      editor.on('component:add', component => {
        if (['input', 'textarea'].includes(component.get('type'))) {
          setTimeout(() => setDefaultValueBasedOnType(component), 0)
        }
      })

      // Add listener for type changes
      editor.on('trait:change', (component, traitName) => {
        if (traitName === 'type' && component.get('type') === 'input') {
          setTimeout(() => setDefaultValueBasedOnType(component), 0)
        }
      })

      const updateTraitOptions = (type: string) => {
        const typeDef = domc.getType(type)
        if (!typeDef) return

        const modelDefaults = typeDef.model.prototype.defaults
        const traits = modelDefaults.traits

        if (!traits) return

        modelDefaults.traits = traits.map((trait: { name?: string }) => {
          if (typeof trait === 'object' && trait.name === 'name') {
            if (selectOptions.length > 0) {
              return {
                ...trait,
                type: 'select',
                options: selectOptions
              }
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
            let traitsChanged = false
            component.get('traits')?.forEach(trait => {
              if (trait.get('name') === 'name') {
                if (customFields.length > 0) {
                  trait.set('type', 'select')
                  trait.set('options', selectOptions)
                } else {
                  trait.set('type', 'text')
                  trait.set('options', undefined)
                }
                traitsChanged = true
              }
            })
            // Force trait UI to re-render if changed
            if (traitsChanged && component.view) {
              component.view.render()
            }

            // Set default values for existing components
            setDefaultValueBasedOnType(component)
          }
        })
    }
  }, [customFields, editorRef.current])

  useEffect(() => {
    if (editorRef.current && editorInitialized) {
      const cssString = editorRef.current.getCss() || ''
      const frameHead = editorRef.current.Canvas.getDocument().head

      if (!cssString.includes('custom-form-container')) {
        const formStylesEl = document.createElement('style')

        import('./blocks/forms/styles').then(({ formStyles }) => {
          formStylesEl.innerHTML = formStyles
          frameHead.appendChild(formStylesEl)

          editorRef.current?.setStyle(cssString + '\n' + formStyles)
        })
      }
    }
  }, [editorInitialized])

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
    try {
      isPageSwitching.current = true
      if (cleanupSaveRef.current) {
        // console.log('====== if ======')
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
      // console.log('===== customPageName', customPageName)
      const homePage = (Array.isArray(pages) ? pages : []).find(
        p =>
          p.pageName.toLowerCase() === 'home' ||
          p.pageName.toLowerCase() === 'index.html'
      )
      if (!homePage || !homePage.pageId) {
        throw new Error('Home page not found')
      }

      const homePageData = await getPageDataById(homePage.pageId)
      if (!homePageData?.success || !homePageData.data) {
        throw new Error('Failed to load home page content')
      }
      const homeContent =
        typeof homePageData.data.contentJson === 'string'
          ? JSON.parse(homePageData.data.contentJson)
          : homePageData.data.contentJson
      const projectData = JSON.parse(JSON.stringify(homeContent))
      const homeComponents =
        projectData.pages?.[0]?.frames?.[0]?.component?.components
      if (!Array.isArray(homeComponents) || homeComponents.length === 0) {
        throw new Error('Invalid home page structure')
      }
      let headerComponent = null
      let navbarComponent = null
      let footerComponent = null
      for (let i = 0; i < homeComponents.length; i++) {
        const comp = homeComponents[i]
        if (comp.classes && comp.classes.includes('header-section')) {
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
            (comp.classes && comp.classes.includes('footer-section')))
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
        classes: ['section-50', 'content-section', 'drag-drop-zone'],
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
                        content: 'Drag & Drop to Build Your Custom Page',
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
      editorRef.current?.Components.clear()
      editorRef.current?.setComponents(
        newProjectData.pages[0].frames[0].component.components || []
      )
      const { getCompleteProjectData } = await import(
        './utils/getCompleteProjectData'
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
        const newPage = result?.page
        if (landingPageId && editorRef.current) {
          // console.log('====== landingPageId ======', newPage?.pageId)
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
        const updatedPages = await getAllPagesByLandingId(
          landingPageDetails?.landingPageId || ''
        )
        if (editorRef.current) {
          // Remove the old dropdown button if it exists
          const oldBtn = editorRef.current.Panels.getButton(
            'commands',
            'device-dropdown'
          )
          if (oldBtn) {
            editorRef.current.Panels.removeButton('commands', 'device-dropdown')
          }
          // Set the selectedDropdownPage to the new page

          ;(editorRef.current as ExtendedEditor).selectedDropdownPage =
            newPage?.pageName
          // Re-setup the dropdown menu with the updated pages
          setupDropdownMenu(
            editorRef.current,
            saveCustom,
            updatedPages,
            copyPage,
            removePage,
            undefined,
            undefined,
            landingPageId,
            toast
          )
          // Re-run the full UI setup to restore custom UI
          setupEditorUI(
            editorRef.current,
            openSignupModal,
            onPublish,
            updatedPages,
            saveCustom,
            copyPage,
            removePage,
            undefined,
            undefined,
            landingPageId,
            toast
          )
        }
        toast({
          variant: 'success',
          description: 'Custom page created successfully!',
          duration: 2000,
          className: 'border-green-500'
        })
        if (onComplete) onComplete()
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
      isPageSwitching.current = false
    }
  }

  const copyPage = async (pageId: string, onComplete?: () => void) => {
    try {
      const result = await duplicatePage(pageId)

      if (result?.success) {
        const newPage = result?.data
        if (landingPageId && editorRef.current) {
          // console.log('====== landingPageId ======', newPage?.pageId)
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
        const updatedPages = await getAllPagesByLandingId(
          landingPageDetails?.landingPageId || ''
        )
        if (editorRef.current) {
          // Remove the old dropdown button if it exists
          const oldBtn = editorRef.current.Panels.getButton(
            'commands',
            'device-dropdown'
          )
          if (oldBtn) {
            editorRef.current.Panels.removeButton('commands', 'device-dropdown')
          }
          // Set the selectedDropdownPage to the new page

          ;(editorRef.current as ExtendedEditor).selectedDropdownPage =
            newPage?.pageName
          // Re-setup the dropdown menu with the updated pages
          setupDropdownMenu(
            editorRef.current,
            saveCustom,
            updatedPages,
            copyPage,
            removePage,
            undefined,
            undefined,
            landingPageId,
            toast
          )
          // Re-run the full UI setup to restore custom UI
          setupEditorUI(
            editorRef.current,
            openSignupModal,
            onPublish,
            updatedPages,
            saveCustom,
            copyPage,
            removePage,
            undefined,
            undefined,
            landingPageId,
            toast
          )
        }
        toast({
          variant: 'success',
          description: 'Page duplicated successfully!',
          duration: 2000,
          className: 'border-green-500'
        })
        onComplete?.()
      }
    } catch (error) {
      console.error('Error duplicating page:', error)
      onComplete?.()
      toast({
        variant: 'destructive',
        description:
          error instanceof Error ? error.message : 'Failed to duplicate page',
        duration: 3000
      })
    }
  }

  const removePage = async (pageId: string, onComplete?: () => void) => {
    try {
      const result = await deletePage(pageId)

      if (result?.success) {
        // Fetch updated pages and refresh dropdown
        const updatedPages = await getAllPagesByLandingId(
          landingPageDetails?.landingPageId || ''
        )
        if (!updatedPages?.success || !updatedPages.data) {
          throw new Error('Failed to fetch updated pages list.')
        }
        if (editorRef.current) {
          // Remove the old dropdown button if it exists
          const oldBtn = editorRef.current.Panels.getButton(
            'commands',
            'device-dropdown'
          )
          if (oldBtn) {
            editorRef.current.Panels.removeButton('commands', 'device-dropdown')
          }
          // Set the selectedDropdownPage to the new page

          ;(editorRef.current as ExtendedEditor).selectedDropdownPage =
            updatedPages?.data[0]?.pageName || ''
          // Re-setup the dropdown menu with the updated pages
          setupDropdownMenu(
            editorRef.current,
            saveCustom,
            updatedPages,
            copyPage,
            removePage,
            undefined,
            undefined,
            landingPageId,
            toast
          )
          // Re-run the full UI setup to restore custom UI
          setupEditorUI(
            editorRef.current,
            openSignupModal,
            onPublish,
            updatedPages,
            saveCustom,
            copyPage,
            removePage,
            undefined,
            undefined,
            landingPageId,
            toast
          )
        }
        toast({
          variant: 'success',
          description: 'Page deleted successfully!',
          duration: 2000,
          className: 'border-green-500'
        })
        onComplete?.()
      }
    } catch (error) {
      console.error('Error deleting page:', error)
      onComplete?.()
      toast({
        variant: 'destructive',
        description:
          error instanceof Error ? error.message : 'Failed to delete page',
        duration: 3000
      })
    }
  }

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
        // console.log('allPages.data', allPages.data)
      }

      setupEditorUI(
        editor,
        openSignupModal,
        onPublish,
        allPages,
        saveCustom,
        copyPage,
        removePage,
        undefined,
        undefined,
        landingPageId,
        toast
      )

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

      editor.DeviceManager.add({
        name: 'Custom',
        width: '600px',
        widthMedia: '800px'
      })

      editor.setDevice('Mobile')
    })()

    return () => {}
  }, [landingPageId, subaccountId, currentGeneratedPage, content, customFields])

  useEffect(() => {
    if (!editorRef.current) return

    const editor = editorRef.current

    // Define the handler inside the effect
    const handleFormSubmit = async (event: Event) => {
      if (!(event.target instanceof HTMLFormElement)) return
      event.preventDefault()

      // Gather form data
      const form = event.target
      const inputs = form.querySelectorAll('input, textarea, select')
      const jsonData: Record<string, string> = {}

      inputs.forEach(input => {
        const element = input as
          | HTMLInputElement
          | HTMLTextAreaElement
          | HTMLSelectElement

        // Try to get name from name_label first, then fall back to name
        const nameLabel = element.getAttribute('name_label')?.trim()
        const nameValue = element.getAttribute('name')?.trim()
        const fieldName = nameLabel || nameValue // Use name_label if available, otherwise use name

        const type = element.getAttribute('type')

        // Handle radio buttons (only collect the checked one)
        if (type === 'radio') {
          if ((element as HTMLInputElement).checked && fieldName) {
            jsonData[fieldName] = element.value
          }
        } else if (fieldName) {
          jsonData[fieldName] = element.value
        }
      })

      // console.log('Form data collected:', jsonData) // Add this for debugging

      const agencyUserId = getFromLocalStorage('agencyUserId') || ''

      // console.log(agencyUserId, 'AGENCY USER ID')

      // Build request_body as in your form component
      const formContainer = form // or find the container as needed
      const formName =
        formContainer.getAttribute('Contact Form') || 'Multi Form'
      const request_body = {
        typeOf: formContainer.getAttribute('form_type') || 'Lead',
        userEmail: jsonData.email || jsonData.userEmail,
        formData: jsonData,
        agencyUserId: agencyUserId,
        lpSource: formContainer.getAttribute('lpSource') || 'notprovided',
        formName,
        tags: [] // handle tags if needed
      }

      // Show toast function (implement as needed)
      const showToast = (msg: string, success: boolean) => {
        alert(msg) // Replace with your toast logic
      }

      // Call the shared API function
      submitFormData(request_body, showToast, formContainer)
    }

    // Helper to attach to all forms
    const attachListeners = () => {
      const wrapper = editor.Canvas.getBody()
      const forms = wrapper.querySelectorAll('form')
      forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit, true)
      })
      return () => {
        forms.forEach(form => {
          form.removeEventListener('submit', handleFormSubmit, true)
        })
      }
    }

    // Attach listeners initially
    let cleanup = attachListeners()

    // Handler reference for component:add
    const onComponentAdd = () => {
      cleanup()
      cleanup = attachListeners()
    }

    // Re-attach listeners when components change
    editor.on('component:add', onComponentAdd)

    // Cleanup on unmount
    return () => {
      cleanup()
      editor.off('component:add', onComponentAdd)
    }
  }, [editorInitialized])

  async function submitFormData(
    request_body: RequestBody,
    showToast: (msg: string, success: boolean) => void,
    formContainer: HTMLElement
  ) {
    const baseUrl = await getRegionBasedBaseUrlFromUserRegion()

    fetch(`${baseUrl}/form/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request_body)
    })
      .then(response => {
        if (response.ok) {
          showToast(
            formContainer.getAttribute('success_message') ||
              'Data has been submitted',
            true
          )
        } else {
          showToast('Submission failed', false)
        }
      })
      .catch(() => {
        showToast('Submission failed', false)
      })
  }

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
    if (!editorRef.current || !editorInitialized) return

    const editor = editorRef.current
    let fetched = false

    const handleCustomFieldLoad = async () => {
      if (fetched) return
      fetched = true

      const fields = await fetchCustomFields()
      setCustomFields(fields)
    }

    const handleComponentInteraction = async (component: Component) => {
      if (!component) return
      const type = component.get('type')

      if (type === 'form') {
        await handleCustomFieldLoad()
      }
    }

    // Drag-and-drop event
    const onComponentAdd = (component: Component) => {
      handleComponentInteraction(component)
    }

    // Selecting component
    const onComponentSelected = (model: Component) => {
      handleComponentInteraction(model)
    }

    editor.on('component:add', onComponentAdd)
    editor.on('component:selected', onComponentSelected)

    return () => {
      editor.off('component:add', onComponentAdd)
      editor.off('component:selected', onComponentSelected)
    }
  }, [editorInitialized])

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

  useEffect(() => {
    if (!editorRef.current) return
    setTimeout(() => {
      if (editorRef.current) {
        ensureResponsiveStructure(editorRef.current)
      }
    }, 0)
  }, [content, editorInitialized])

  useEffect(() => {
    if (!editorRef.current) return
    const editor = editorRef.current

    const reinject = () => {
      ensureResponsiveStructure(editor)
      injectResponsiveStyles()
    }
    editor.on('change:device', reinject)
    editor.on('component:update', reinject)

    reinject()

    return () => {
      editor.off('change:device', reinject)
      editor.off('component:update', reinject)
    }
  }, [editorInitialized, content])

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
