// app/(main)/crm/journey-builder/_components/setting-sidebar/modals/if-else-filters-modal/FilterCondition.tsx
import React from 'react'
import { X } from 'lucide-react'
import { FIELD_OPTIONS } from './constants'
import { FilterCondition } from './types'
import { FieldSelector } from '../../modals/contact-filters/FieldSelector'
import { OperatorSelector } from '../../modals/contact-filters/OperatorSelector'
import { TimeControls } from '../../modals/contact-filters/TimeControls'
import { TimePeriodSelector } from '../../modals/contact-filters/TimePeriodSelector'
import { ValuesInput } from '../../modals/contact-filters/ValuesInput'

interface FilterConditionProps {
  condition: FilterCondition
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onUpdate: (field: string, value: any) => void
  onRemove: () => void
}

export const FilterConditionComponent: React.FC<FilterConditionProps> = ({
  condition,
  onUpdate,
  onRemove
}) => {
  const selectedField = FIELD_OPTIONS.find(f => f.value === condition.field)
  const isEmailType = selectedField?.type === 'email'
  const isLinkClicked = condition.field === 'link_clicked'

  return (
    <div className='mt-2 flex items-center gap-2'>
      <FieldSelector
        value={condition.field}
        onValueChange={value => onUpdate('field', value)}
      />

      <OperatorSelector
        isEmailType={isEmailType}
        value={condition.operator}
        onValueChange={value => onUpdate('operator', value)}
      />

      {isLinkClicked && (
        <TimeControls
          timeOperator={condition.timeOperator || ''}
          numberValue={condition.numberValue || 0}
          onTimeOperatorChange={value => onUpdate('timeOperator', value)}
          onNumberValueChange={value => onUpdate('numberValue', value)}
        />
      )}

      {isEmailType && (
        <TimePeriodSelector
          value={condition.timeValue || ''}
          onValueChange={value => onUpdate('timeValue', value)}
        />
      )}

      {!isEmailType && (
        <ValuesInput
          values={condition.values ?? []}
          onUpdate={values => onUpdate('values', values)}
        />
      )}

      <button onClick={onRemove} className='text-gray-500 hover:text-gray-700'>
        <X className='h-4 w-4' />
      </button>
    </div>
  )
}