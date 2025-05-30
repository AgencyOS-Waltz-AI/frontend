"use client"

import { useImport } from "@/context/crm-context/importContactsContext"
import {Column} from "@/context/crm-context/types"

export function PreviewStep() {
  const { columnMappings } = useImport()

  

  // Filter only mapped columns and transform the structure
  const mappedColumns = Array.isArray(columnMappings) 
    ? columnMappings
        .filter(mapping => mapping.mappedTo !== null && mapping.status === "mapped")
        .map(mapping => ({
          header: mapping.mappedTo!, // The mapped field becomes the header
          columnName: mapping.columnName,
          sampleData: mapping.sampleData.split(", ") // Split sample data into array
        }))
    : [];

      // Get the count of contacts from the first mapped column's sample data
  const contactCount = mappedColumns[0]?.sampleData.length || 0;

  return (
    <div className="overflow-x-auto">
           <p className="pb-2 text-sm"><strong>{contactCount} contacts </strong> are ready for import</p>
      <table className="min-w-full divide-y divide-gray-200 border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {mappedColumns.map((column, index) => (
              <th 
                key={index}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {/* Create rows based on sample data */}
          {[...Array(3)].map((_, rowIndex) => (
            <tr key={rowIndex}>
              {mappedColumns.map((column, colIndex) => (
                  <td 
                  key={colIndex}
                  className="px-6 py-4 whitespace-nowrap text-xs text-gray-500"
                >
                  {column.header.toLowerCase() === 'tags' ? (
                    <span className="bg-[#E0F4FF] text-blue-900 block w-[50px] h-[24px] text-center py-1 rounded-full">
                      {column.sampleData[rowIndex] || 'N/A'}
                    </span>
                  ) : (
                    column.sampleData[rowIndex] || '-'
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

