import { SheetHeader, SheetTitle } from '@/components/ui/sidebarSheet'
import { SheetClose } from '@/components/ui/sidebarSheet'
import { X } from 'lucide-react'

function HelpSidebarHeader() {
  return (
    <SheetHeader className="relative flex flex-row items-center py-3 pt-5 justify-center">
      <SheetTitle className="justfify-center text-center font-inter font-medium text-base">Help & Support</SheetTitle>
      <SheetClose className="absolute -right-3 -translate-x-1/2 bg-gray-100 rounded-3xl w-10 h-10 flex items-center justify-center m-0 p-0 opacity-100 hover:opacity-100 focus:outline-none">
        <X className='h-4 w-4' />
        <span className='sr-only'>Close</span>
      </SheetClose>
    </SheetHeader>
  )
}

export default HelpSidebarHeader