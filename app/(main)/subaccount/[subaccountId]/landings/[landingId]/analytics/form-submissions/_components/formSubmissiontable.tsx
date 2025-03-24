'use client'

// import { FormSubmission } from '@prisma/client'
import React from 'react'

const FormSubmissionTable = ({
  submissions
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  submissions: any[]
}) => {
  const parsedFormData = submissions.map(submission => ({
    id: submission.formSubmissionId,
    data: submission.formData as { [key: string]: string | number }
  }))

  // Extract unique headers from the parsed data
  const headers = Array.from(
    new Set(parsedFormData.flatMap(item => Object.keys(item.data)))
  )

  return (
    <div className='overflow-x-auto'>
      <table className='w-full table-auto border border-gray-200'>
        <thead className='bg-gray-100'>
          <tr>
            {headers.map(header => (
              <th key={header} className='border px-4 py-2'>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {parsedFormData.map(submission => (
            <tr key={submission.id} className='border-t'>
              {headers.map(header => (
                <td key={header} className='border px-4 py-2'>
                  {submission.data[header] || 'N/A'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default FormSubmissionTable
