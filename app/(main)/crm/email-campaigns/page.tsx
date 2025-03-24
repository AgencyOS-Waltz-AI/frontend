'use client'

import React from 'react'
import CampaignPageTable from '@/components/crm/table/columns/campaigns'
import { CampaignsHeader } from '@/components/crm/ComaignsHeader'

export default function CompaignsPage() {
  return (
    <div className='p-6'>
      <CampaignsHeader />
      <CampaignPageTable />
    </div>
  )
}
