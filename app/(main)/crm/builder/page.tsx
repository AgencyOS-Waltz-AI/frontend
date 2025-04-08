'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import { useCRM } from '@/context/crm-context/CRMContext';
import Chatbot from './chatbox/Chatbot';
import { templateChatFlow } from './chatbox/utils/templateChatFlow';

const GrapesEditor = dynamic(() => import('./[templateId]/GrapesEditor'), {
  ssr: false
})

export default function BuilderPage() {
  const { crmState } = useCRM()
  const [isChatbotVisible, setIsChatbotVisible] = useState(false);  // Changed from isChatbotOpen

  const [content, setContent] = useState('')
  const [isEditRequest, setIsEditRequest] = useState(false)


  return (
    <div className='h-screen w-full'>
      <GrapesEditor
        html={content}
        setContent={setContent}
        setIsEditRequest={setIsEditRequest}
        templateFromScratch={true}
        isShowingCopilotSidebar={crmState.isShowingCopilotSidebar} />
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
