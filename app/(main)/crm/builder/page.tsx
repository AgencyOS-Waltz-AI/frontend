'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useCRM } from '@/context/crm-context/CRMContext';
import Chatbot from './chatbox/Chatbot';
import { templateChatFlow } from './chatbox/utils/templateChatFlow';
import { getTemplateVariables } from '@/lib/crm-services';

const GrapesEditor = dynamic(() => import('./[templateId]/GrapesEditor'), {
  ssr: false
})

export default function BuilderPage() {
  const { crmState } = useCRM()
  const [isChatbotVisible, setIsChatbotVisible] = useState(true);  // Changed from isChatbotOpen

  const [content, setContent] = useState('')
  const [isEditRequest, setIsEditRequest] = useState(false)
  const [templateVariables, setTemplateVariables] = useState([]) // Optional if you want to use the response
  const [isTemplateReady, setIsTemplateReady] = useState(false)



  useEffect(() => {
    fetchTemplateVariables()
  }, [])

  const fetchTemplateVariables = async () => {
    try {
      const variables = await getTemplateVariables()
      setTemplateVariables(variables) // Store or use it however needed
      console.log('Template Variables:', variables)
      setIsTemplateReady(true)

    } catch (error) {
      console.error('Failed to fetch template variables', error)
    }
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
          title: "Walter AI",
          initialOpen: isChatbotVisible,
          showNewMessage: true,
          showHistory: true,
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
