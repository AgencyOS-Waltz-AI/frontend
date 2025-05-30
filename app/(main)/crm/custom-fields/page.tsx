'use client'

import React, { useState } from 'react'
import CustomFieldsPage from '@/components/crm/table/columns/customFields'
import { CustomFieldsHeader } from '@/components/crm/CustomFieldsHeader'

export default function TagsPage() {
  const [activeModal, setActiveModal] = useState<
    'create' | 'delete' | 'update' | null
  >(null)

  const toggleModal = (
    modal: 'create' | 'delete' | 'update' | null
  ) => {
    setActiveModal(prev => (prev === modal ? null : modal)) // Close if already open
  }

  return (
    <div className='p-6'>
      <CustomFieldsHeader toggleModal={toggleModal} />
      <CustomFieldsPage toggleModal={toggleModal} activeModal={activeModal} />
    </div>
  )
}
