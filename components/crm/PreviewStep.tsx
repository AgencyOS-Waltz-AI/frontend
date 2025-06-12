"use client"

import { useImport } from "@/context/crm-context/importContactsContext"


export function PreviewStep() {
  const { columnMappings, countContacts } = useImport()

  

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
    <>
    <p className="pb-2 text-sm"><strong>{countContacts} contacts </strong> are ready for import</p>
    <div className="overflow-x-auto outline outline-1 outline-gray-50 rounded-lg">
       
      <table className="w-full divide-y divide-gray-200">
        <thead className="bg-gray-30">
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
            <tr key={rowIndex} className="hover:bg-gray-30">  
              {mappedColumns.map((column, colIndex) => (
                  <td 
                  key={colIndex}
                  className="px-6 py-4 whitespace-nowrap text-xs text-gray-500"
                >
                  {column.header.toLowerCase() === 'tags' ? (
                    <span className="bg-primary-50  block w-[50px] h-[24px] text-center py-1 rounded-full">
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
    </>
  )
}

