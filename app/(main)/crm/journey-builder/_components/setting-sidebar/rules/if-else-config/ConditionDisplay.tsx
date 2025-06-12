// ConditionDisplay.tsx
import React from 'react'
import { FilterGroup } from './types'

interface ConditionDisplayProps {
  filterGroups: FilterGroup[]
}

export const ConditionDisplay: React.FC<ConditionDisplayProps> = ({
  filterGroups
}) => {
  if (!filterGroups?.length) {
    return (
      <div className='mt-4 text-center text-sm text-gray-500'>
        No conditions added yet. Click &ldquo;Add&rdquo; to create your first
        condition.
      </div>
    )
  }

  return (
    <div className='mt-4'>
      {filterGroups.map((group, groupIndex) => (
        <React.Fragment key={groupIndex}>
          <div className='mb-4'>
            {group.conditions.map((condition, condIndex) => (
              <React.Fragment key={condIndex}>
                <div className='rounded-lg bg-[#F6F6F6] p-4'>
                  <div className='flex items-center gap-2'>
                    <span className='text-sm'>{condition.field}</span>
                    <span className='text-sm text-gray-500'>
                      {condition.operator}
                    </span>
                    {condition.values.length > 0 && (
                      <span className='rounded-[4px] bg-[#4B4E52] px-2 py-1 text-sm text-white'>
                        {condition.values.map(v => v.label).join(', ')}
                      </span>
                    )}
                    {condition.timeOperator && condition.numberValue && (
                      <span className='text-sm'>
                        {condition.timeOperator} {condition.numberValue} times{' '}
                        {condition.timeValue}
                      </span>
                    )}
                  </div>
                </div>
                {condIndex < group.conditions.length - 1 && (
                  <div className='my-2 text-center text-sm font-bold text-gray-600'>
                    AND
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          {groupIndex < filterGroups.length - 1 && (
            <div className='my-2 text-center text-sm font-bold text-gray-600'>
              OR
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
