'use client'

import { useRef, useEffect, useCallback, useState } from 'react'
import type { Editor } from 'grapesjs'
import useFetchTags from '@/hooks/business-logic-hooks/useFetchTags'
import createFetchTagsCallback from './utils/createFetchTagsCallback'
import { setupEditorSave } from './utils/editorSave'
import { initializeEditor, loadEditorData } from './utils/editorConfig'
import { setupEditorUI } from './utils/editorUI'

import 'grapesjs/dist/css/grapes.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { getAllPagesByLandingId } from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/builder/[landingPageId]/_actions/actions'
import { EditorProps, PageData } from './types'
import { addPagesPanel } from './utils/addPagesPanel'

export default function GrapesEditor({
  content,
  landingPageId,
  subaccountId,
  openSignupModal,
  currentGeneratedPage,
  landingPageDetails,

  // content,
  // landingDomain,
  // siteName,
  // siteId,
  // landingPageId,
  // subaccountId,
  // landingId,
  // landingPageDetails,
  // html,
  // // openSignupModal,
  // currentGeneratedPage,
  // setPage,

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
  const [currentPage, setCurrentPage] = useState<PageData | null>(
    // landingPageDetails.Page[0]
    landingPageDetails?.Page[0]
      ? {
          ...landingPageDetails.Page[0],
          tagName: landingPageDetails?.Page[0].tagName || null // Ensure proper null handling
        }
      : null
  )
  const isPageSwitching = useRef(false)

  const { tags, isLoading } = useFetchTags()
  const fetchTagsCallback = useCallback(createFetchTagsCallback(tags), [
    tags,
    isLoading
  ])

  /* ───────────── initialise ONCE ───────────── */
  useEffect(() => {
    if (!hostRef.current || initPromiseRef.current) return
    if (!hostRef.current || initPromiseRef.current) return
    if (!hostRef.current || initPromiseRef.current) return

    initPromiseRef.current = (async () => {
      const editor = await initializeEditor(
        hostRef.current!,
        landingPageId,
        currentGeneratedPage,
        fetchTagsCallback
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
    })()

    return () => {}
  }, [landingPageId, subaccountId, currentGeneratedPage, content])

  useEffect(() => {
    return () => {
      if (cleanupSaveRef.current) {
        cleanupSaveRef.current()
        cleanupSaveRef.current = null
      }

      // initPromiseRef.current?.then(() => {
      //   editorRef.current?.destroy();
      //   editorRef.current = null;
      // });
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

  return <div ref={hostRef} className='h-screen w-full' />
}
