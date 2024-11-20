'use client'

import React, { useEffect, useRef, useCallback } from 'react'
import type { Editor } from 'grapesjs'
import grapesjs from 'grapesjs'
import 'grapesjs/dist/css/grapes.min.css'
import type { LandingPage } from '@prisma/client'
import gjsPresetWebpage from 'grapesjs-preset-webpage'
import gjsForms from 'grapesjs-plugin-forms'
import plugin from 'grapesjs-tailwind'
import presetNewsletter from 'grapesjs-preset-newsletter'
import debounce from 'lodash/debounce'
import { saveLandingPage } from './_actions/actions'
import AIPlugin from './_components/AIPlugin/AIPlugin'
import api from '@/lib/axios'
import { toast } from '@/components/ui/use-toast'
// import axios from 'axios'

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
  // const [publishedUrl, setPublishedUrl] = useState<string | null>(null)

  const createEnhancedContent = useCallback(
    async (prompt: string) => {
      try {
        toast({
          description: 'Generating content...',
          duration: 3000
        })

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
          const components = aiData.aiContentJson.components || []
          const styles = aiData.aiContentJson.styles || []

          try {
            // Clear existing content first
            editorRef.current.Components.clear()
            // Set new content
            editorRef.current.setComponents(components)
            editorRef.current.setStyle(styles)

            // Save the changes
            await saveLandingPage(
              landingPageId,
              JSON.stringify({ components, styles })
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
        fromElement: false,
        plugins: [
          gjsPresetWebpage,
          gjsForms,
          plugin,
          presetNewsletter,
          editor => AIPlugin(editor, { createEnhancedContent })
        ],
        pluginsOpts: {
          [plugin]: {
            /* Tailwind plugin options */
          }
        },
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
        } catch (error) {
          console.error('Error loading initial content:', error)
        }
      }

      // Setup autosave
      const autoSave = debounce(async () => {
        if (!editorRef.current) return

        try {
          const components = editorRef.current.getComponents()
          const styles = editorRef.current.getStyle()
          await saveLandingPage(
            landingPageId,
            JSON.stringify({ components, styles })
          )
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
    }
  }, [landingPageId, landingPageDetails, createEnhancedContent])

  return (
    <div className='h-full w-full'>
      <div id='gjs' className='h-full w-full' />
    </div>
  )
}
