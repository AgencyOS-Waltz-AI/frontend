'use client'
import React, { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import {
  getSingleEmailCampaign,
  getSingleEmailCampaignTemplates,
  getTemplateVariables,
  updateEmailCampaign,
  updateTemplate
} from '@/lib/crm-services'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useRouter, useSearchParams } from 'next/navigation'
import Chatbot from '../../builderV2/chatbot/Chatbot'
import { Editor } from 'grapesjs'
import { GrapesProjectData } from '../../builderV2/_components/types/grapes'
import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
import { useToast } from '@/hooks/use-toast'
import { MainLoader } from '@/components/ui/loading_'
import { exportEmailHtml } from '@/utils/utils'
import { useIsMobile } from '@/hooks/use-mobile'
import BackDrop from '@/components/ui/BackDrop'

const GrapesEditor = dynamic(
  () => import('../../builderV2/_components/editor'),
  {
    ssr: false
  }
)

interface TraitOption {
  id: string
  name: string
}

interface Trait {
  type: string
  name: string
  options?: TraitOption[]
}

type Props = {
  params: {
    templateId: string | number
  }
}

export default function BuilderPage({ params }: Props) {
  const { crmState } = useCRM()
  const { toast } = useToast()
  const router = useRouter()
  const isMobile = useIsMobile()

  const searchParams = useSearchParams()
  const campaign = searchParams.get('campaign')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [templateDetail, setTemplateDetail] = React.useState<any | null>(null)
  const [compaignEdit, setCompaignEdit] = React.useState(false)

  const [content, setContent] = useState('')
  const [templateVariables, setTemplateVariables] = useState([]) // Optional if you want to use the response
  const [isTemplateReady, setIsTemplateReady] = useState(false)

  const editorRef = useRef<Editor | null>(null)

  const handleEditorInitialized = (editor: Editor) => {
    editorRef.current = editor
  }

  // Create a function to get the editor instance
  const getEditorInstance = () => editorRef.current

  useEffect(() => {
    if (campaign === 'true') {
      onGetCampaignDetail()
      setCompaignEdit(true)
    } else {
      onGetTemplateDetail()
    }
    fetchTemplateVariables()
  }, [])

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

  const fetchTemplateVariables = async () => {
    try {
      const variables = await getTemplateVariables()
      setTemplateVariables(variables)
      // console.log('Templates Variables:', variables)
      setIsTemplateReady(true)
    } catch (error) {
      console.error('Failed to fetch template variables', error)
    }
  }

  const onGetCampaignDetail = async () => {
    try {
      const response = await getSingleEmailCampaign({
        campaign_id: params.templateId || ''
      })
      if (response) {
        setTemplateDetail(response)
      }
    } catch (error) {
      console.error(error, 'error')
    }
  }

  const onGetTemplateDetail = async () => {
    const response = await getSingleEmailCampaignTemplates({
      id: params.templateId
    })
    setTemplateDetail(response)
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
      if (compaignEdit) {
        return await updateEmailCampaign({
          campaign_id: templateDetail?.id,
          formData: {
            ...templateDetail,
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
      return await updateTemplate(templateDetail?.id, {
        agencyUserId: currentUser?.agencyUserId.id || '',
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
        router.push(`/crm/email-campaigns/campaign-form/${saveResult?.id}`)
      } else {
        hideLoader()
        throw new Error('Failed to save template')
      }
    } catch (error) {
      console.error('Error in manual save:', error)
      hideLoader()
      toast({
        title: 'Error',
        description: 'Failed to save template',
        variant: 'destructive',
        duration: 3000
      })
    }
  }

  if (!templateDetail || !isTemplateReady) {
    return (
      <div className='fixed inset-0 z-[9999] flex h-screen w-full items-center justify-center bg-white'>
        <MainLoader />
      </div>
    )
  }

  if (isMobile) {
    return (
      <BackDrop
        description='Email template builder is not supported on mobile devices. Please use a desktop or tablet device.'
        buttonText='Go To CRM'
        linkRoute='/crm/email-campaigns'
      />
    )
  }

  return (
    <div className='h-screen w-full'>
      {isTemplateReady && (
        <GrapesEditor
          content={content}
          onEditorInitialized={handleEditorInitialized}
          onSave={handleSaveTemplate}
          templateVariables={templateVariables}
          templatesDetail={templateDetail}
          templateFromScratch={false}
          compaignEdit={compaignEdit}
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
