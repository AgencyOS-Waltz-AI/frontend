import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import Image from 'next/image'
import { Copy, Edit, Trash2 } from 'lucide-react'

interface MenuDropdownProps {
  onEdit: () => void
  onDuplicate: () => void
  onDelete: () => void
  isDuplicating: boolean
}

const MenuDropdown = ({
  onEdit,
  onDuplicate,
  onDelete,
  isDuplicating
}: MenuDropdownProps) => (
  <DropdownMenu>
    <DropdownMenuTrigger>
      <div className='h-5 w-5 cursor-pointer'>
        <Image src='/images/menuIcons.svg' alt='Menu' width={20} height={20} />
      </div>
    </DropdownMenuTrigger>
    <DropdownMenuContent align='end' className='w-52'>
      <DropdownMenuItem className='cursor-pointer' onClick={onEdit}>
        <Edit className='mr-2 h-4 w-4' />
        <span>Edit name</span>
      </DropdownMenuItem>

      <DropdownMenuItem
        className='cursor-pointer'
        onClick={onDuplicate}
        disabled={isDuplicating}
      >
        <Copy className='mr-2 h-4 w-4' />
        <span>{isDuplicating ? 'Duplicating...' : 'Duplicate'}</span>
      </DropdownMenuItem>

      <DropdownMenuItem className='cursor-pointer' onClick={onDelete}>
        <Trash2 className='mr-2 h-4 w-4' />
        <span>Delete journey</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
)

export default MenuDropdown
