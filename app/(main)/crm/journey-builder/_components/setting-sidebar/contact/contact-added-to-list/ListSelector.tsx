import FormSelect from '@/components/ui/Forms/FormSelect'
import { useForm, FieldValues } from 'react-hook-form'
import { useEffect } from 'react'

interface ListSelectorProps {
  value: string[]
  onChange: (value: string[]) => void
}

export const ListSelector = ({ value, onChange }: ListSelectorProps) => {
  const { control, watch } = useForm<FieldValues>({
    defaultValues: { lists: value }
  })

  useEffect(() => {
    const subscription = watch(value => onChange(value.lists || []))
    return () => subscription.unsubscribe()
  }, [watch, onChange])

  return (
    <div>
      <FormSelect
        id='lists'
        name='lists'
        control={control}
        label='Lists'
        isMulti={true}
        options={[
          { value: 'general1', text: 'General' }
        ]}
      />
    </div>
  )
}
