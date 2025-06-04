import { tableHeaders } from "@/constants/data"

export function TableHeader() {
  return (
    <thead className="bg-gray-20">
      <tr>
        {tableHeaders.map(({ label }, idx) => (
          <th key={idx} scope="col" className="py-3 text-left text-xs font-medium text-gray-500 capitalize">
            {label.toUpperCase()}
          </th>
        ))}
      </tr>
    </thead>
  )
}