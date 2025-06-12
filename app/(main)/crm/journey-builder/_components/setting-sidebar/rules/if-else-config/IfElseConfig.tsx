import React from 'react'
import { IfElseConfigProps } from './types'
import { useIfElseSettings } from './useIfElseSettings'
import { Header } from './Header'
import { Footer } from './Footer'
import { ConditionDisplay } from './ConditionDisplay'

export const IfElseConfig: React.FC<IfElseConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { settings, setIsModalOpen, handleSave, filterGroups } =
    useIfElseSettings(nodeId, initialSettings, onClose)
  console.log('settings: ', settings)

  return (
    <div className='flex h-full flex-col'>
      <Header nodeId={nodeId} onClose={onClose} />

      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Splits your automation into two paths based on the criteria you
            define. Contacts who meet the rule go down the{' '}
            <span className='font-medium'>Yes</span> branch; everyone else takes
            the <span className='font-medium'>No</span> branch.
          </p>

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
                  If / Else conditions
                </span>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className='rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700'
              >
                Add
              </button>
            </div>
            <ConditionDisplay filterGroups={filterGroups} />
          </div>
        </div>
      </div>

      <Footer onClose={onClose} onSave={handleSave} />
    </div>
  )
}
