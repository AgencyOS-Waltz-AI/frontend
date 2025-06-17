import React, { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { FilterGroup } from '../modals/contact-filters/types'
import { ContactFiltersModal } from '../modals/contact-filters/ContactFiltersModal'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { InfoBox } from '../components/InfoBox'
import Image from 'next/image'

interface DelayedAfterActionSettings {
  type: 'delayed_after_action'
  actionType: string
  delay: {
    duration: number
    unit: 'minutes' | 'hours' | 'days'
  }
  filterGroups?: FilterGroup[]
}

interface DelayedAfterActionConfigProps {
  nodeId: string
  initialSettings?: DelayedAfterActionSettings
  onClose: () => void
}

export const DelayedAfterActionConfig: React.FC<
  DelayedAfterActionConfigProps
> = ({ nodeId, initialSettings, onClose }) => {
  const { updateNodeSettings } = useJourney()
  // Keep track of original settings to support cancel
  const [originalSettings] = useState<DelayedAfterActionSettings>(
    initialSettings || {
      type: 'delayed_after_action' as const,
      actionType: 'SEND_EMAIL',
      delay: {
        duration: 1,
        unit: 'hours'
      }
    }
  )

  // Use state for current settings that might be changed
  const [settings, setSettings] = React.useState<DelayedAfterActionSettings>(
    initialSettings || {
      type: 'delayed_after_action',
      actionType: 'SEND_EMAIL',
      delay: {
        duration: 1,
        unit: 'hours'
      }
    }
  )

  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(nodeId, settings.filterGroups)

  const handleFiltersApply = (filters: FilterGroup[]) => {
    updateFiltersForNode(nodeId, filters)
    const newSettings = { ...settings, filterGroups: filters }
    setSettings(newSettings)
    setIsFiltersModalOpen(false)
  }

  const handleSettingsUpdate = (
    actionType: string,
    delayDuration: number,
    delayUnit: 'minutes' | 'hours' | 'days'
  ) => {
    const newSettings = {
      ...settings,
      actionType,
      delay: {
        duration: delayDuration,
        unit: delayUnit
      }
    }

    setSettings(newSettings)
  }

  // New function to handle deleting filters
  const handleDeleteFilters = () => {
    updateFiltersForNode(nodeId, [])
    const newSettings = { ...settings, filterGroups: [] }
    setSettings(newSettings)
    // Also update journey state
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'delayed_after_action',
      actionType: newSettings.actionType,
      delay: newSettings.delay,
      filterGroups: []
    })
  }

  const handleEditFiltersClick = () => {
    setIsFiltersModalOpen(true)
  }

  const handleSave = () => {
    // Save settings to backend
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'delayed_after_action',
      actionType: settings.actionType,
      delay: {
        duration: settings.delay.duration,
        unit: settings.delay.unit
      },
      filterGroups: settings.filterGroups
    })
    onClose()
  }

  const handleCancel = () => {
    // Reset to original settings when canceling
    setSettings(originalSettings)
    onClose()
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <Header
        title='Delayed After Action'
        icon='/images/calendar-alt.svg'
        onClose={handleCancel}
      />

      {/* Content */}
      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Triggers the next action after a specified delay following a
            previous action.
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Action type
              </label>
              <Select
                value={settings.actionType}
                onValueChange={value =>
                  handleSettingsUpdate(
                    value,
                    settings.delay.duration,
                    settings.delay.unit
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='SEND_EMAIL'>Send Email</SelectItem>
                  <SelectItem value='TAG_UNTAG'>Tag/Untag</SelectItem>
                  <SelectItem value='UNSUBSCRIBED'>Unsubscribe</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Delay duration
              </label>
              <div className='flex gap-3'>
                <input
                  type='number'
                  value={settings.delay.duration}
                  onChange={e =>
                    handleSettingsUpdate(
                      settings.actionType,
                      parseInt(e.target.value),
                      settings.delay.unit
                    )
                  }
                  min={1}
                  className='w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 focus:border-blue-500 focus:outline-none'
                />
                <Select
                  value={settings.delay.unit}
                  onValueChange={(value: 'minutes' | 'hours' | 'days') =>
                    handleSettingsUpdate(
                      settings.actionType,
                      settings.delay.duration,
                      value
                    )
                  }
                >
                  <SelectTrigger className='w-[180px]'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='minutes'>Minutes</SelectItem>
                    <SelectItem value='hours'>Hours</SelectItem>
                    <SelectItem value='days'>Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Contact Filters Section */}
            <div className='rounded-lg border border-gray-200 p-4'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <svg width='20' height='20' viewBox='0 0 20 20' fill='none'>
                    <path
                      d='M2.5 6.66667H17.5M6.66667 10H13.3333M9.16667 13.3333H10.8333'
                      stroke='currentColor'
                      strokeWidth='1.67'
                      strokeLinecap='round'
                    />
                  </svg>
                  <span className='font-medium text-gray-900'>
                    Contact filters
                  </span>
                </div>
                {/* Conditional rendering for Edit/Delete or Add button */}
                <div className='flex items-center gap-2'>
                  {(settings.filterGroups || []).length > 0 ? (
                    <>
                      <button
                        onClick={handleEditFiltersClick}
                        className='rounded-md p-1 text-gray-500 hover:bg-gray-100'
                        title='Edit filters'
                      >
                        <Image
                          src='/images/editsidebar.svg'
                          alt='Edit'
                          width={25}
                          height={25}
                        />
                      </button>
                      <button
                        onClick={handleDeleteFilters}
                        className='rounded-md p-1 text-red-500 hover:bg-red-50'
                        title='Delete filters'
                      >
                        <Image
                          src='/images/trashsidebar.svg'
                          alt='Delete'
                          width={25}
                          height={25}
                        />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={handleEditFiltersClick}
                      className='rounded-[48px] bg-[#FE6434] px-3 py-1 text-sm font-medium text-white'
                    >
                      Add
                    </button>
                  )}
                </div>
              </div>
              <p className='mt-1 text-sm text-gray-600'>
                Define the contacts to include in your automation using filters.
              </p>

              {/* Display filter groups as badges */}
              {(settings.filterGroups || []).length > 0 && (
                <div className='mt-3 flex flex-wrap gap-2'>
                  {settings.filterGroups?.map((group, index) =>
                    group.conditions.map((condition, condIndex) => (
                      <span
                        key={`${index}-${condIndex}`}
                        className='inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600'
                      >
                        {condition.field}
                      </span>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Info Box */}
            <InfoBox
              message='Set up filters for your delay trigger. Contacts matching
                    these filters will take the Yes branch. Everyone else will
                    take the No branch.'
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer onClose={handleCancel} onSave={handleSave} />

      <ContactFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleFiltersApply}
        initialFilters={settings.filterGroups}
      />
    </div>
  )
}
