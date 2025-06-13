import { useState } from 'react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DynamicFormPaginator = ({ tagAndLeads }: any) => {
  const formData = tagAndLeads
    ? [...tagAndLeads].sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      )[0]?.formData || {}
    : {}
  const allFields = Object.entries(formData).filter(
    ([key]) => key !== 'customFields'
  )
  const [currentPage, setCurrentPage] = useState(0)
  const fieldsPerPage = 4
  const totalPages = Math.ceil(allFields.length / fieldsPerPage)

  const startIdx = currentPage * fieldsPerPage
  const currentFields = allFields.slice(startIdx, startIdx + fieldsPerPage)

  const nextPage = () =>
    setCurrentPage(prev => Math.min(prev + 1, totalPages - 1))
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 0))

  const formatFieldName = (name: string) => {
    return name
      .replace(/-/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  const getValidationScore = (fieldName: string, fieldValue: string) => {
    const value = fieldValue?.toString().trim()

    if (!value) return '0/10'

    if (fieldName.toLowerCase().includes('email')) {
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      return isValid ? '1/1' : '0/1'
    }

    if (fieldName.toLowerCase().includes('phone')) {
      const digits = value.replace(/\D/g, '').length
      return digits >= 10 ? '2/2' : digits >= 5 ? '1/2' : '0/2'
    }

    if (fieldName.toLowerCase().includes('name')) {
      const score = Math.min(Math.floor(value.length / 2), 10)
      return `${score}/10`
    }

    return value ? '1/1' : '0/1'
  }

  return (
    <div className='relative flex max-h-[260px] min-h-[260px] flex-col justify-between'>
      <div className='px-5 pb-2 pt-4 text-xs md:text-sm lg:text-sm'>
        {currentFields.length === 0 ? (
          <div className='py-10 text-center text-gray-500'>
            No form data available.
          </div>
        ) : (
          currentFields.map(([fieldName, fieldValue], index) => (
            <div
              key={`${fieldName}-${index}`}
              className={`flex items-center justify-between ${index < currentFields.length - 1 ? 'border-b border-[#E3E5E8]' : ''} py-3`}
            >
              <div className='text-[#5C6167]'>{formatFieldName(fieldName)}</div>
              <div className='text-[#5C6167]' title={fieldValue?.toString()}>
                {fieldValue
                  ? fieldValue.toString().length > 25
                    ? fieldValue.toString().slice(0, 25) + '...'
                    : fieldValue.toString()
                  : 'N/A'}
              </div>
              <div className=''>
                {getValidationScore(fieldName, fieldValue as string)}
              </div>
            </div>
          ))
        )}
      </div>

      {allFields.length > fieldsPerPage && (
        <div className='flex justify-between px-5 py-3'>
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className={`rounded px-3 py-1 ${currentPage === 0 ? 'bg-gray-200 text-gray-500' : 'bg-[#FE6434] text-white'}`}
          >
            Previous
          </button>

          <span className='text-sm text-gray-600'>
            Page {currentPage + 1} of {totalPages}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages - 1}
            className={`rounded px-3 py-1 ${currentPage === totalPages - 1 ? 'bg-gray-200 text-gray-500' : 'bg-[#FE6434] text-white'}`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default DynamicFormPaginator
