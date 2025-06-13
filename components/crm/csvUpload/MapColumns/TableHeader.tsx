import { tableHeaders } from "@/constants/data"

export function TableHeader() {
  return (
    <thead className="bg-[#F9FAFA]">
      <tr>
        {tableHeaders.map(({ label }, idx) => (
          <th key={idx} scope="col" className="py-3 text-left text-sm font-medium text-[#9BA2AB] uppercase">
            {label}
          </th>
        ))}
      </tr>
    </thead>
  )
}