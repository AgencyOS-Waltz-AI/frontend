'use client'
import React, { useEffect } from 'react'
import dynamic from 'next/dynamic'
import {
  getSingleEmailCampaign,
  getSingleEmailCampaignTemplates
} from '@/lib/crm-services'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useSearchParams } from 'next/navigation'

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


  useEffect(() => {
    if (campaign === 'true') {  
      onGetCampaignDetail()
      setCompaignEdit(true)
    } else {
      onGetTemplateDetail()
    }
  }, [])
  const onGetCampaignDetail = async () => {
    try {
      const response = await getSingleEmailCampaign({
        campaign_id: params.templateId || ''
      })
      if (response) {
        console.log(response, 'campaignDetail')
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
      <GrapesEditor
        // templatesDetail here is compaign detail
        templatesDetail={templateDetail}
        templateFromScratch={false}
        isShowingCopilotSidebar={crmState.isShowingCopilotSidebar}
        compaignEdit={compaignEdit}
      />
    </div>
  )
}
