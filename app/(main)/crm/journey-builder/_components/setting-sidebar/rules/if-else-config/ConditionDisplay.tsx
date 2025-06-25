import React from 'react'
import { FilterGroup } from './types'

interface ConditionDisplayProps {
  filterGroups: FilterGroup[]
}

export const ConditionDisplay: React.FC<ConditionDisplayProps> = ({
  filterGroups
}) => {

  const getReadableFieldName = (field: string) => {
    return field
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim()
  }

  return (
    <div className='flex flex-wrap gap-2'>
      {filterGroups.map((group, groupIndex) => (
        <React.Fragment key={groupIndex}>
          {group.conditions.map((condition, condIndex) => (
            <div
              key={`${groupIndex}-${condIndex}`}
              className='rounded-[6px] bg-[#E5F1FF] px-2 py-1 text-sm font-medium text-[#2E6CFF]'
            >
              {getReadableFieldName(condition.field)}
            </div>
          ))}
        </React.Fragment>
      ))}
    </div>
  )
}
