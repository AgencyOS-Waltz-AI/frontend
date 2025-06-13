"use client"

import { useImport } from "@/context/crm-context/importContactsContext"
import { Column } from "@/context/crm-context/types"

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
    <div className="overflow-x-auto">

      <p className="pb-4 text-medium"><strong>You can review your contacts before </strong></p>

      <p className="pb-3 text-sm"><strong>{contactCount} contacts </strong> are ready for import</p>
      <div className="rounded-lg border border-[#E3E5E8] overflow-hidden">
        <table className="min-w-full divide-y divide-[#E3E5E8]">
          <thead className="bg-[#F9FAFA]">
            <tr>
              {mappedColumns.map((column, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-sm font-medium text-[#9BA2AB] uppercase tracking-wider"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[#E3E5E8]">
            {/* Create rows based on sample data */}
            {[...Array(3)].map((_, rowIndex) => (
              <tr key={rowIndex}>
                {mappedColumns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-6 py-4 whitespace-nowrap text-sm text-[#1D2126]"
                  >
                    {column.header.toLowerCase() === 'tags' ? (
                      <span className="bg-[#E0F4FF] text-blue-900 px-3 py-1 rounded-full text-xs">
                        {column.sampleData[rowIndex] || 'Label'}
                      </span>
                    ) : column.header.toLowerCase() === 'source' ? (
                      <span className="text-[#FE6434]">
                        {column.sampleData[rowIndex] || 'landingpage.com'}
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
    </div>
  )
}

