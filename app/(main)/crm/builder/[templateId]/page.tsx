'use client'
import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import {
  getSingleEmailCampaign,
  getSingleEmailCampaignTemplates,
  getTemplateVariables
} from '@/lib/crm-services'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useSearchParams } from 'next/navigation'
import Chatbot from '../chatbox/Chatbot'
import { templateChatFlow } from '../chatbox/utils/templateChatFlow'

const GrapesEditor = dynamic(() => import('./GrapesEditor'), {
  ssr: false
})

type Props = {
  params: {
    templateId: string | number
  }
}

export default function BuilderPage({ params }: Props) {
  const { crmState } = useCRM()
  const searchParams = useSearchParams()
  const campaign = searchParams.get('campaign')
  const [templateDetail, setTemplateDetail] = React.useState(null)
  const [compaignEdit, setCompaignEdit] = React.useState(false)
  const [isChatbotVisible, setIsChatbotVisible] = useState(false);  // Changed from isChatbotOpen

  const [content, setContent] = useState('')
  const [isEditRequest, setIsEditRequest] = useState(false)
  const [templateVariables, setTemplateVariables] = useState([]) // Optional if you want to use the response
    const [isTemplateReady, setIsTemplateReady] = useState(false)
  



  useEffect(() => {
    if (campaign === 'true') {
      onGetCampaignDetail()
      setCompaignEdit(true)
    } else {
      onGetTemplateDetail()
    }
    fetchTemplateVariables()
  }, [])

  const fetchTemplateVariables = async () => {
    try {
      const variables = await getTemplateVariables()
    setTemplateVariables(variables)
      console.log('Template Variables:', variables)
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
      console.log(error, 'error')
    }
  }

  const onGetTemplateDetail = async () => {
    const response = await getSingleEmailCampaignTemplates({
      id: params.templateId
    })

    setTemplateDetail(response)
  }

  return (
    <div className='h-screen w-full'>
       {isTemplateReady && (
      <GrapesEditor
        html={content}
        setIsEditRequest={setIsEditRequest}
        setContent={setContent}
        // templatesDetail here is compaign detail
        templateVariables={templateVariables}
        templatesDetail={templateDetail}
        templateFromScratch={false}
        isShowingCopilotSidebar={crmState.isShowingCopilotSidebar}
        compaignEdit={compaignEdit}
      />
    )}
      <Chatbot
        config={{
          title: "Walter AI",
          initialOpen: isChatbotVisible,
          showNewMessage: true,
          showHistory: true,
        }}
        setIsOpenState={setIsChatbotVisible}  // Add this prop
        flowHandler={templateChatFlow}
        initialData={{
          content
        }}
        setContent={setContent}
        isEditRequest={isEditRequest}
      // selectedFolderName={selectedFolderName}

      />
    </div>
  )
}
