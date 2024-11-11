'use client'

import React, { useEffect, useRef } from 'react'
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
import customHeaderPlugin from './customHeaderPlugin.tsx'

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

  useEffect(() => {
    if (!window || editorRef.current) return

    if (document.readyState === 'complete') {
      initEditor()
    } else {
      window.addEventListener('load', initEditor)
      return () => window.removeEventListener('load', initEditor)
    }

    function initEditor() {
      const container = document.getElementById('gjs')
      if (!container) return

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
          customHeaderPlugin,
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
    }

    return () => {
      editorRef.current?.destroy()
      editorRef.current = null
    }
  }, [landingPageId, landingPageDetails])

  return (
    <div className='h-full w-full'>
      <div id='gjs' className='h-full w-full' />
    </div>
  )
}
