import { ColumnMapping, CustomField } from "@/context/crm-context/types"
import { Checkbox } from "@/components/ui/checkbox"
import Image from "next/image"
import { StatusIcon } from "./StatusIcon"
import { FieldSelector } from "./FieldSelector"
import { useImport } from "@/context/crm-context/importContactsContext"


interface TableRowProps {
  column: ColumnMapping
  index: number
  onFieldMapping: (index: number, fieldId: string | null) => void
  onSkipColumn: (index: number, skip: boolean) => void

}

export function TableRow({ column, index, onFieldMapping, onSkipColumn }: TableRowProps) {
  const { customFields } = useImport()

  return (
    <tr className="hover:bg-[#F9FAFA]">
      <td className="pl-4 whitespace-nowrap text-sm">
        <StatusIcon status={column.status} />
      </td>
      <td className="whitespace-nowrap text-md text-sm font-medium">{column.columnName}</td>
      <td className="whitespace-nowrap text-sm max-w-[200px] truncate">
        {/* {column.sampleData} */}
        {column.sampleData.split(' ').slice(0, 8).join(' ')}
        {column.sampleData.split(' ').length > 8 ? '...' : ''}
      </td>
      <td className="whitespace-nowrap text-center">
        <Image src="/images/arrow-right.svg" alt="" width={22} height={16}/>
      </td>
      <td className="px-2 py-2 whitespace-nowrap">
        <FieldSelector
          value={column.mappedTo || ""}
          onValueChange={(value) => onFieldMapping(index, value)}
          disabled={column.status === "skipped"}

        />
      </td>
      <td className="px-4 whitespace-nowrap text-center">
        <span className="flex items-center gap-2">
          <Checkbox
            id={`skip-${index}`}
            checked={column.status === "skipped"}
            onCheckedChange={(checked) => onSkipColumn(index, checked === true)}
            className="bg-[#DBDEE1] outline-none border-none data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white"
          />
          <span className="text-xs">Skip Column</span>
        </span>
      </td>
    </tr>
  )
}
