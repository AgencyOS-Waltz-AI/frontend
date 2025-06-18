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
        // Get all data for this column
        allData: mapping.allData || mapping.sampleData.split(", ")
      }))
    : [];

    return (
      <div className="overflow-x-auto">
        <p className="pb-4 text-medium"><strong>You can review your contacts before </strong></p>
        <p className="pb-3 text-sm"><strong>{countContacts} contacts </strong> are ready for import</p>
        {/* Wrapper div for the table with fixed height and scroll */}
        <div className="rounded-lg border border-[#E3E5E8]">
          <div className="max-h-[500px] overflow-y-auto">
            <table className="min-w-full divide-y divide-[#E3E5E8] table-fixed">
              <thead className="bg-[#F9FAFA] sticky top-0 z-10">
                <tr>
                  {mappedColumns.map((column, index) => (
                    <th
                      key={index}
                      className="px-6 py-3 text-left text-sm font-medium text-[#9BA2AB] uppercase tracking-wider bg-[#F9FAFA]"
                    >
                      {column.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#E3E5E8]">
                {Array.from({ length: countContacts }).map((_, rowIndex) => (
                  <tr key={rowIndex}>
                    {mappedColumns.map((column, colIndex) => (
                      <td
                        key={colIndex}
                        className="px-6 py-4 whitespace-nowrap text-sm text-[#1D2126]"
                      >
                        {column.header.toLowerCase() === 'tags' ? (
                          <span className="bg-[#E0F4FF] text-blue-900 px-3 py-1 rounded-full text-xs">
                            {column.allData[rowIndex] || 'Label'}
                          </span>
                        ) : column.header.toLowerCase() === 'source' ? (
                          <span className="text-[#FE6434]">
                            {column.allData[rowIndex] || 'landingpage.com'}
                          </span>
                        ) : (
                          column.allData[rowIndex] || '-'
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )
}