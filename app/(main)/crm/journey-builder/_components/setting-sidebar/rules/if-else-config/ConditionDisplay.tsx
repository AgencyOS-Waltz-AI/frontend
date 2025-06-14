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
      <div className='text-center text-sm text-gray-500'>
        No conditions added yet. Click the edit icon to create your first
        condition.
      </div>
    )
  }

  const getReadableFieldName = (field: string) => {
    // Convert camelCase to display text (e.g., 'firstName' -> 'First name')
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
              className='rounded-[24px] bg-blue-100 px-3 py-2 text-sm font-medium text-[#2E6CFF]'
            >
              {getReadableFieldName(condition.field)}
            </div>
          ))}
        </React.Fragment>
      ))}
    </div>
  )
}
