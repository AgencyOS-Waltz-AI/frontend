'use client'

import React, { useState } from 'react'
import TagsPageTable from '@/components/crm/table/columns/tags'
import { TagsHeader } from '@/components/crm/TAGsHeader'

export default function TagsPage() {
  const [activeModal, setActiveModal] = useState<
    'create' | 'delete' | 'rename' | 'bulk' | null
  >(null)

  const toggleModal = (modal: 'create' | 'delete' | 'rename' | 'bulk' | null) => {
    setActiveModal(prev => (prev === modal ? null : modal)) // Close if already open
  }

  return (
    <div className='p-6'>
      <TagsHeader toggleModal={toggleModal} />
      <TagsPageTable toggleModal={toggleModal} activeModal={activeModal} />
    </div>
  )
}
