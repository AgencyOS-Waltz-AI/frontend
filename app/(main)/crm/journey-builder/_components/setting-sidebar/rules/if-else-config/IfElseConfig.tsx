import React, { useState } from 'react'
import { IfElseConfigProps } from './types'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { ConditionDisplay } from './ConditionDisplay'
import { IfElseFiltersModal } from '../../modals/if-else-filters-modal/IfElseFiltersModal'
import { FilterGroup } from './types'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import Image from 'next/image'

export const IfElseConfig: React.FC<IfElseConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)

  const [filterGroups, setFilterGroups] = useState<FilterGroup[]>(
    initialSettings?.filterGroups || []
  )

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleFiltersApply = (filters: any) => {
    // console.log('Filters applied:', filters)
    setFilterGroups(filters)
    setIsFiltersModalOpen(false)

    saveFiltersToNode(filters)
  }

  const saveFiltersToNode = (filters: FilterGroup[]) => {
    updateNodeSettings(nodeId, {
      nodeId,
      actionType: 'if_else',
      ruleType: 'if_else',
      filterGroups: filters
    })
  }

  const handleSaveClick = () => {
    saveFiltersToNode(filterGroups)
    onClose?.()
  }

  const handleDeleteFilters = () => {
    setFilterGroups([])
    saveFiltersToNode([])
  }

  const handleCloseClick = () => {
    onClose()
  }

  return (
    <div className='flex h-full flex-col'>
      <Header
        title='IF Else'
        icon='/images/fork.svg'
        onClose={handleCloseClick}
      />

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
                <svg width='24' height='24' viewBox='0 0 24 24' fill='none'>
                  <path
                    d='M3 8H21M8 12H16M11 16H13'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                  />
                </svg>
                <span className='font-medium text-gray-900'>
                  If / Else conditions
                </span>
              </div>

              {filterGroups.length > 0 ? (
                <div className='flex gap-2'>
                  <button
                    onClick={() => setIsFiltersModalOpen(true)}
                    className='text-gray-500 hover:text-gray-700'
                  >
                    <Image
                      src={'/images/edit-template.svg'}
                      alt='Edit'
                      width={30}
                      height={30}
                    />
                  </button>
                  <button
                    onClick={handleDeleteFilters}
                    className='text-red-500 hover:text-red-700'
                  >
                    <Image
                      src={'/images/trash.svg'}
                      alt='Delete'
                      width={25}
                      height={25}
                    />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsFiltersModalOpen(true)}
                  className='rounded-[48px] bg-[#FE6434] px-4 py-2 text-sm font-medium text-white'
                >
                  Add
                </button>
              )}
            </div>

            <div className='mt-2'>
              <ConditionDisplay filterGroups={filterGroups} />
            </div>
          </div>
        </div>
      </div>

      <Footer onClose={handleCloseClick} onSave={handleSaveClick} />

      <IfElseFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleFiltersApply}
        initialFilters={filterGroups}
      />
    </div>
  )
}
