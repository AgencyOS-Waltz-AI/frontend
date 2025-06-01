import React from 'react'
import { ContactAddedToListSettings } from '@/types/journeyNodeConfigs'
import { Header } from '../components/Header'
import { ListSelector } from './ListSelector'
import { InfoBox } from '../components/InfoBox'
import { Footer } from '../components/Footer'
import { useContactListSettings } from './useContactListSettings'

interface ContactAddedToListConfigProps {
  nodeId: string
  initialSettings?: ContactAddedToListSettings
  onClose: () => void
}

export const ContactAddedToListConfig = ({
  nodeId,
  initialSettings,
  onClose
}: ContactAddedToListConfigProps) => {
  const {
    settings,
    handleListChange,
    handleSave,
    handleCancel
  } = useContactListSettings(nodeId, initialSettings)

  const handleCloseClick = () => {
    handleCancel()
    onClose()
  }

  const handleSaveClick = () => {
    handleSave()
    onClose()
  }

  return (
    <div className='flex h-full flex-col'>
      <Header
        nodeId={nodeId}
        title='Contact added to list'
        icon='/images/user-add.svg'
        onClose={handleCloseClick}
      />

      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Kick off this journey whenever a contact is added to a specific
            list.
          </p>

          <div className='space-y-4'>
            <ListSelector
              value={settings?.listIds || []}
              onChange={handleListChange}
            />
            <InfoBox message='This trigger only considers the contacts added to the list after the Journey is activated.' />
          </div>
        </div>
      </div>

      <Footer
        onClose={handleCloseClick}
        onSave={handleSaveClick}
      />
    </div>
  )
}
