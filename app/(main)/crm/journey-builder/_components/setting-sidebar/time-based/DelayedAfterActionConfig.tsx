import React, { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { Info, X } from 'lucide-react'
import { FilterGroup } from '../modals/contact-filters/types'
import { ContactFiltersModal } from '../modals/contact-filters/ContactFiltersModal'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'

interface DelayedAfterActionSettings {
  type: 'delayed_after_action'
  actionType: string
  delayDuration: number
  delayUnit: 'minutes' | 'hours' | 'days' | 'weeks'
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
  const [settings, setSettings] = React.useState<DelayedAfterActionSettings>(
    initialSettings || {
      type: 'delayed_after_action',
      actionType: '',
      delayDuration: 1,
      delayUnit: 'hours'
    }
  )

  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(nodeId, settings.filterGroups)

  const handleFiltersApply = (filters: FilterGroup[]) => {
    updateFiltersForNode(nodeId, filters)
    const newSettings = { ...settings, filterGroups: filters }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'delayed_after_action',
      actionType: newSettings.actionType,
      delayDuration: newSettings.delayDuration,
      delayUnit: newSettings.delayUnit,
      filterGroups: newSettings.filterGroups
    })
    setIsFiltersModalOpen(false)
  }

  const handleSettingsChange = (
    newSettings: Partial<DelayedAfterActionSettings>
  ) => {
    const updatedSettings = {
      ...settings,
      ...newSettings
    }
    setSettings(updatedSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'delayed_after_action',
      actionType: updatedSettings.actionType,
      delayDuration: updatedSettings.delayDuration,
      delayUnit: updatedSettings.delayUnit,
      filterGroups: updatedSettings.filterGroups
    })
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-pink-100'>
              <svg
                width='24'
                height='24'
                viewBox='0 0 24 24'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M12 8V13M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z'
                  stroke='#9E1D4C'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                Delayed after action
              </h2>
              <p className='text-sm text-gray-500'>Step ID #{nodeId}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className='rounded-full bg-gray-100 p-2 hover:bg-gray-200'
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>
      </div>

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
                  handleSettingsChange({ actionType: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='send_email'>Send Email</SelectItem>
                  <SelectItem value='update_contact'>Update Contact</SelectItem>
                  <SelectItem value='add_to_list'>Add to List</SelectItem>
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
                  value={settings.delayDuration}
                  onChange={e =>
                    handleSettingsChange({
                      delayDuration: parseInt(e.target.value)
                    })
                  }
                  min={1}
                  className='w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 focus:border-blue-500 focus:outline-none'
                />
                <Select
                  value={settings.delayUnit}
                  onValueChange={(
                    value: 'minutes' | 'hours' | 'days' | 'weeks'
                  ) => handleSettingsChange({ delayUnit: value })}
                >
                  <SelectTrigger className='w-[180px]'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='minutes'>Minutes</SelectItem>
                    <SelectItem value='hours'>Hours</SelectItem>
                    <SelectItem value='days'>Days</SelectItem>
                    <SelectItem value='weeks'>Weeks</SelectItem>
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
                <button
                  onClick={() => setIsFiltersModalOpen(true)}
                  className='rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700'
                >
                  {(settings.filterGroups || []).length > 0 ? 'Edit' : 'Add'}
                </button>
              </div>
              <p className='mt-1 text-sm text-gray-600'>
                Define the contacts to include in your automation using filters.
              </p>

              {(settings.filterGroups || []).length > 0 && (
                <div className='mt-2 text-sm text-gray-600'>
                  {(settings.filterGroups || []).length} filter group(s) applied
                </div>
              )}
            </div>

            {/* Info Box */}
            <div className='rounded-md bg-blue-50 p-4'>
              <div className='flex'>
                <div className='flex-shrink-0'>
                  <Info className='h-5 w-5 text-blue-400' />
                </div>
                <div className='ml-3'>
                  <p className='text-sm text-blue-700'>
                    Set up filters for delayed after action. Contacts matching
                    these filters will take the Yes branch. Everyone else will
                    take the No branch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className='border-t bg-white p-4'>
        <div className='flex justify-end gap-3'>
          <button
            onClick={onClose}
            className='rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
          >
            Save
          </button>
        </div>
      </div>

      <ContactFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleFiltersApply}
        initialFilters={settings.filterGroups}
      />
    </div>
  )
}
