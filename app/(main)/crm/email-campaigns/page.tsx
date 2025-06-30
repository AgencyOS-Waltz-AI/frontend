'use client'

import React from 'react'
import CampaignPageTable from '@/components/crm/table/columns/campaigns'
import { CampaignsHeader } from '@/components/crm/ComaignsHeader'
// import { FilterProvider } from '@/context/crm-context/UniFiedFilterContext'

export default function CompaignsPage() {
  return (
    // <FilterProvider>
    <div className='p-6'>
      <CampaignsHeader />
      <CampaignPageTable />
    </div>
    // </FilterProvider>
  )
}
