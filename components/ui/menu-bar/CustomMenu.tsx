import React from 'react'
import { LucideIcon } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '../dropdown-menu'

interface IOption {
  label: string
  action: () => void
  icon: LucideIcon
  divider?: boolean
  disabled?: boolean
}

interface ICustomMenu {
  open: boolean
  onOpenHandle: () => void
  TriggerIcon: LucideIcon
  menuOptions: IOption[]
}

const CustomMenu: React.FC<ICustomMenu> = ({
  open,
  onOpenHandle,
  TriggerIcon,
  menuOptions
}) => {
  // console.log(open)
  return (
    <DropdownMenu open={open} onOpenChange={onOpenHandle}>
      <DropdownMenuTrigger
        onClick={onOpenHandle}
        className='rounded-md p-2 hover:bg-gray-100 focus:outline-none'
      >
        <TriggerIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-40 rounded-lg border border-gray-200 bg-[#EDEDED] shadow-lg'>
        {menuOptions.map((option, index) => (
          <React.Fragment key={index}>
            <DropdownMenuItem
              disabled={option?.disabled || false}
              onSelect={(e) => {
                e.preventDefault() // Prevent default to ensure action fires
                option.action()
              }}
              className='flex cursor-pointer items-center gap-2 px-3 py-2 text-sm text-[#646363] hover:bg-gray-100'
            >
              <option.icon className='h-4 w-4' />
              {option.label}
            </DropdownMenuItem>
            {option.divider && <DropdownMenuSeparator />}
          </React.Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default CustomMenu
