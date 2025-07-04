'use client'

import React, { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { useCRM } from '@/context/crm-context/CRMContext'
import Chatbot from '../builderV2/chatbot/Chatbot'
import { createTemplate, getTemplateVariables } from '@/lib/crm-services'
import { MainLoader } from '@/components/ui/loading_'
import { Editor } from 'grapesjs'
import { GrapesProjectData } from '../builderV2/_components/types/grapes'
import { getAgencyUser } from '../../agency/(auth)/helper'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'

const GrapesEditor = dynamic(() => import('../builderV2/_components/editor'), {
  ssr: false
})

interface TraitOption {
  id: string
  name: string
}

interface Trait {
  type: string
  name: string
  options?: TraitOption[]
}

export default function BuilderPage() {
  const { crmState, crmDispatch } = useCRM()
  const { toast } = useToast()
  const router = useRouter()

  const [content, setContent] = useState('')
  const [templateVariables, setTemplateVariables] = useState([]) // Optional if you want to use the response
  const [isTemplateReady, setIsTemplateReady] = useState(false)

  const editorRef = useRef<Editor | null>(null)

  // Create a function to get the editor instance
  const getEditorInstance = () => editorRef.current

  // Callback for when editor is initialized
  const handleEditorInitialized = (editor: Editor) => {
    editorRef.current = editor
  }

  useEffect(() => {
    const existingLoader = document.getElementById('global-navigation-loader')
    if (existingLoader) {
      existingLoader.remove()
    }

    fetchTemplateVariables()
  }, [])

  useEffect(() => {
    if (isTemplateReady) {
      crmDispatch({ type: 'SET_BUILDER_LOADING', payload: false })
    }
  }, [isTemplateReady, crmDispatch])

  const fetchTemplateVariables = async () => {
    try {
      const variables = await getTemplateVariables()
      setTemplateVariables(variables) // Store or use it however needed
      setIsTemplateReady(true)
    } catch (error) {
      console.error('Failed to fetch template variables', error)
      crmDispatch({ type: 'SET_BUILDER_LOADING', payload: false })
    }
  }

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
      const currentUser = await getAgencyUser()
      const templateContent = JSON.stringify(content)
      let html = editor.getHtml()
      let css = editor.getCss()

      html = JSON.stringify(html)
      css = JSON.stringify(css)
      return await createTemplate({
        agencyUserId: currentUser?.agencyUserId?.id || '',
        name: crmState.templateName || '',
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
    }
  }

  const handleSaveTemplate = async () => {
    try {
      showLoader()
      const saveResult = await saveWithComponentTypes()

      if (saveResult) {
        toast({
          title: 'Success',
          description: 'Templates saved successfully!',
          duration: 2000,
          className: 'border-green-500'
        })
        hideLoader()
        const checkFromTempaltePage = localStorage.getItem("fromTempalatePage");
        if (checkFromTempaltePage) {
          router.push(`/crm/email-templates`)
        } else {
          router.push(`/crm/email-campaigns/campaign-form/${saveResult?.id}`)
        }
        localStorage.removeItem("fromTempalatePage")
      } else {
        hideLoader()
        throw new Error('Failed to save template')
      }
    } catch (error) {
      hideLoader()
      console.error('Error in manual save:', error)
      toast({
        title: 'Error',
        description: 'Failed to save template',
        variant: 'destructive',
        duration: 3000
      })
    }
  }

  if (!isTemplateReady) {
    return (
      <div className='fixed inset-0 z-[9999] flex h-screen w-full items-center justify-center bg-white'>
        <MainLoader />
      </div>
    )
  }
  return (
    <div className='h-screen w-full'>
      {isTemplateReady && (
        <GrapesEditor
          html={content}
          content={content}
          onEditorInitialized={handleEditorInitialized}
          onSave={handleSaveTemplate}
          templateFromScratch={true}
        />
      )}
      <Chatbot
        setContent={setContent}
        config={{
          title: `Walter AI`,
          initialOpen: true,
          showNewMessage: true,
          showHistory: true
        }}
        getEditorInstance={getEditorInstance}
      />
    </div>
  )
}
