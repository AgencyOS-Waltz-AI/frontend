import React from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { X } from 'lucide-react'

interface Condition {
  field: string
  operator: string
  value: string
}

interface IfElseSettings {
  type: 'if_else'
  conditions: Condition[]
}

interface IfElseConfigProps {
  nodeId: string
  initialSettings?: IfElseSettings
  onClose: () => void
}

export const IfElseConfig: React.FC<IfElseConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings] = React.useState<IfElseSettings>(
    initialSettings || {
      type: 'if_else',
      conditions: []
    }
  )

  const handleSave = () => {
    updateNodeSettings(nodeId, {
      actionType: 'if_else',
      configuration: settings,
      nodeId
    })
    onClose()
  }

  const handleAddCondition = () => {
    // This will be implemented in a separate modal or drawer
    console.log('Add condition clicked')
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-orange-100'>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 7V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V7C3 4 4.5 2 8 2H16C19.5 2 21 4 21 7Z"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.5 4.5V6.5C14.5 7.6 15.4 8.5 16.5 8.5H18.5"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 13H12"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 17H16"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                If / Else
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
            Splits your automation into two paths based on the criteria you define. Contacts who meet the rule go down the <span className='font-medium'>Yes</span> branch; everyone else takes the <span className='font-medium'>No</span> branch.
          </p>

          {/* If/Else Conditions Section */}
          <div className='rounded-lg border border-gray-200 p-4'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M2.5 6.66667H17.5M6.66667 10H13.3333M9.16667 13.3333H10.8333" 
                    stroke="currentColor" strokeWidth="1.67" strokeLinecap="round"/>
                </svg>
                <span className='font-medium text-gray-900'>If / Else conditions</span>
              </div>
              <button 
                onClick={handleAddCondition}
                className='rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700'
              >
                Add
              </button>
            </div>
            {settings.conditions.length === 0 ? (
              <div className='mt-4 text-center text-sm text-gray-500'>
                No conditions added yet. Click &ldquo;Add&rdquo; to create your first condition.
              </div>
            ) : (
              <div className='mt-4'>
                {/* Render conditions here */}
              </div>
            )}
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
            onClick={handleSave}
            className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}