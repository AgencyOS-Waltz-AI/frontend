import Image from "next/image"
import { ColumnStatus } from "@/context/crm-context/types"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'

interface StatusIconProps {
  status: ColumnStatus
}

export function StatusIcon({ status }: StatusIconProps) {
  const getStatusIcon = (status: ColumnStatus) => {
    switch (status) {
      case "mapped":
        return "/images/tick-circle.svg"
      case "skipped":
        return "/images/close-circle.svg"
      default:
        return "/images/info.png"
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div>
            <Image src={getStatusIcon(status)} alt="" width={18} height={18} />
          </div>
        </TooltipTrigger>
        <TooltipContent 
          side="right" 
          className="capitalize bg-black text-white border-0 text-xs py-1 px-2 [&>*]:text-white [&>*]:m-0 [&>*]:p-0 relative data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 after:content-[''] after:absolute after:border-[4px] after:border-transparent after:border-r-[6px] after:border-r-black after:left-[-10px] after:top-[50%] after:-translate-y-1/2"
          sideOffset={0}
        >
          <p>{status}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}