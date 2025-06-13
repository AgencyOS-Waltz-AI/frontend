import { PenLine, Trash2 } from 'lucide-react'
import { AddFieldFormData } from '@/context/crm-context/types'
import { useCRM } from '@/context/crm-context/CRMContext'

interface CustomFieldsListProps {
  fields: AddFieldFormData[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // register: UseFormRegister<any>
}

export function CustomFieldsList({ fields }: CustomFieldsListProps) {
  const { crmDispatch } = useCRM()

  const handleDelete = (fieldName: string) => {
    if (confirm('Are you sure you want to delete this field?')) {
      crmDispatch({ type: 'DELETE_FIELD', payload: fieldName })
    }
  }

  const handleEdit = (field: AddFieldFormData) => {
    crmDispatch({
      type: 'SET_FIELD_TO_EDIT',
      payload: field
    })
    crmDispatch({
      type: 'SET_IS_ADDING_FIELD',
      payload: true
    })
  }

  // const renderFieldInput = (field: AddFieldFormData) => {
  //   switch (field.fieldType) {
  //     case 'text':
  //       return (
  //         <input
  //           type='text'
  //           {...register(field.fieldName)}
  //           placeholder={field.fieldPlaceholder}
  //           className='w-full rounded-lg border border-gray-200 p-3 pr-20 text-[15px] placeholder:text-gray-400'
  //         />
  //       )
  //     case 'dateTime':
  //       return (
  //         <input
  //           type='datetime-local'
  //           {...register(field.fieldName)}
  //           className='w-full rounded-lg border border-gray-200 p-3 pr-20 text-[15px]'
  //         />
  //       )
  //     case 'dateRange':
  //       return (
  //         <div className='flex gap-2'>
  //           <div className='relative flex-1'>
  //             <input
  //               type='date'
  //               {...register(`${field.fieldName}_start`)}
  //               className='w-full rounded-lg border border-gray-200 p-3 pr-20 text-[15px]'
  //             />
  //           </div>
  //           <div className='relative flex-1'>
  //             <input
  //               type='date'
  //               {...register(`${field.fieldName}_end`)}
  //               className='w-full rounded-lg border border-gray-200 p-3 pr-20 text-[15px]'
  //             />
  //           </div>
  //         </div>
  //       )
  //     case 'number':
  //       return (
  //         <input
  //           type='number'
  //           {...register(field.fieldName)}
  //           placeholder={field.fieldPlaceholder}
  //           className='w-full rounded-lg border border-gray-200 p-3 pr-20 text-[15px] placeholder:text-gray-400'
  //         />
  //       )
  //     case 'location':
  //       return (
  //         <input
  //           type='text'
  //           {...register(field.fieldName)}
  //           placeholder={field.fieldPlaceholder}
  //           className='w-full rounded-lg border border-gray-200 p-3 pr-20 text-[15px] placeholder:text-gray-400'
  //         />
  //       )
  //     case 'link':
  //       return (
  //         <input
  //           type='url'
  //           {...register(field.fieldName)}
  //           placeholder={field.fieldPlaceholder}
  //           className='w-full rounded-lg border border-gray-200 p-3 pr-20 text-[15px] placeholder:text-gray-400'
  //         />
  //       )
  //     case 'image':
  //       return (
  //         <input
  //           type='file'
  //           accept='image/*'
  //           {...register(field.fieldName)}
  //           className='w-full rounded-lg border border-gray-200 p-3 pr-20 text-[15px]'
  //         />
  //       )
  //     default:
  //       return null
  //   }
  // }

  const renderCustomField = (field: AddFieldFormData) => {
    return (
      <div className='relative'>
        {/* {renderFieldInput(field)} */}
        <div className='absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2'>
          <button
            type='button'
            onClick={() => handleEdit(field)}
            className='rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600'
          >
            <PenLine className='h-4 w-4' />
          </button>
          <button
            type='button'
            onClick={() => handleDelete(field.fieldName)}
            className='rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-red-600'
          >
            <Trash2 className='h-4 w-4' />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='border-b border-[#E3E5E8] pb-6'>
      {/* <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <h3 className='text-[15px] font-medium text-gray-900'>
            Custom Fields
          </h3>
          <Info className='h-4 w-4 text-gray-400' />
        </div>
      </div> */}
      <div className=' border border-[#E3E5E8] rounded-xl '>
        <table className='w-full border border-[#E3E5E8] rounded-xl overflow-hidden text-sm'>
          <thead>
            <tr className='bg-[#F6F6F6] text-[#9BA2AB] uppercase'>
              <th className='px-4 py-2 text-left'>Name</th>
              <th className='px-4 py-2 text-left'>Type</th>
              <th className='px-4 py-2'></th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field, index) => (
              <tr key={index} className='border-t border-[#E3E5E8] text-sm'>
                <td className='px-4 py-2'>{field.fieldName}</td>
                <td className='px-4 py-2'>{field.fieldType}</td>
                <td className='px-4 py-2'>{renderCustomField(field)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* <div className='grid gap-4'>
        {fields.map((field, index) => (
          <div key={index} className='space-y-2'>
            <label className='text-sm font-medium text-gray-700'>
              {field.fieldLabel}
            </label>
            {renderCustomField(field)}
          </div>
        ))}
      </div> */}
    </div>
  )
}
