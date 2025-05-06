'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useCRM } from '@/context/crm-context/CRMContext'
import Chatbot from './chatbox/Chatbot'
import { templateChatFlow } from './chatbox/utils/templateChatFlow'
import { getTemplateVariables } from '@/lib/crm-services'

const GrapesEditor = dynamic(() => import('./[templateId]/GrapesEditor'), {
  ssr: false
})

export default function BuilderPage() {
  const { crmState, crmDispatch } = useCRM()
  const [isChatbotVisible, setIsChatbotVisible] = useState(true) // Changed from isChatbotOpen

  const [content, setContent] = useState('')
  const [isEditRequest, setIsEditRequest] = useState(false)
  const [templateVariables, setTemplateVariables] = useState([]) // Optional if you want to use the response
  const [isTemplateReady, setIsTemplateReady] = useState(false)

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

  if (crmState.isLoadingBuilder || !isTemplateReady) {
    return (
      <div className='fixed inset-0 z-[9999] flex h-screen w-full items-center justify-center bg-white'>
        <div className='h-32 w-32 animate-spin rounded-full border-b-2 border-t-2 border-blue-500'></div>
      </div>
    )
  }

  return (
    <div className='h-screen w-full'>
      {isTemplateReady && (
        <GrapesEditor
          html={content}
          setContent={setContent}
          setIsEditRequest={setIsEditRequest}
          templateFromScratch={true}
          templateVariables={templateVariables}
          isShowingCopilotSidebar={crmState.isShowingCopilotSidebar}
        />
      )}
      <Chatbot
        config={{
          title: 'Walter AI',
          initialOpen: isChatbotVisible,
          showNewMessage: true,
          showHistory: true
        }}
        setIsOpenState={setIsChatbotVisible}
        flowHandler={templateChatFlow}
        initialData={{
          content
        }}
        setContent={setContent}
        isEditRequest={isEditRequest}
      />
    </div>
  )
  // return (
  //   <div className='h-screen w-full'>
  //     <GrapesEditor
  //       html={content}
  //       setContent={setContent}
  //       setIsEditRequest={setIsEditRequest}
  //       templateFromScratch={true}
  //       templateVariables={templateVariables}
  //       isShowingCopilotSidebar={crmState.isShowingCopilotSidebar} />
  //     <Chatbot
  //       config={{
  //         title: "Walter AI",
  //         initialOpen: isChatbotVisible,
  //         showNewMessage: true,
  //         showHistory: true,
  //       }}
  //       setIsOpenState={setIsChatbotVisible}  // Add this prop
  //       flowHandler={templateChatFlow}
  //       initialData={{
  //         content
  //       }}
  //       setContent={setContent}
  //       isEditRequest={isEditRequest}
  //     // selectedFolderName={selectedFolderName}

  //     />
  //   </div>
  // )
}
