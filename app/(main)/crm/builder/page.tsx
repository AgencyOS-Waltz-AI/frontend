'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import "@copilotkit/react-ui/styles.css";
import { useCRM } from '@/context/crm-context/CRMContext';

const GrapesEditor = dynamic(() => import('./[templateId]/GrapesEditor'), {
  ssr: false
})

export default function BuilderPage() {
  const { crmState } = useCRM()

  return (
    <div className='h-screen w-full'>
      <GrapesEditor 
      templateFromScratch={true}
      isShowingCopilotSidebar={crmState.isShowingCopilotSidebar} />
    </div>
  )
}
