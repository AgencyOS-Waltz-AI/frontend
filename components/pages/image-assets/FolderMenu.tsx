import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { MoreHorizontal } from 'lucide-react'

export default function FolderMenu({
  onEdit,
  options
}: {
  onEdit: (value?: string) => void
  options: string[]
}) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className='rounded-md p-2 text-gray-500 hover:bg-gray-100'>
          <MoreHorizontal size={16} />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className='z-50 w-32 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5'
          side='bottom'
          align='end'
        >
          {options.map((option, index) => (
            <DropdownMenu.Item
              key={index}
              onClick={() => onEdit(option)}
              className='cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
            >
              {option}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
