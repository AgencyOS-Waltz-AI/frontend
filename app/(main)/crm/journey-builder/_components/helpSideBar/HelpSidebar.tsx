import { Sheet, SheetContent, SheetFooter } from '@/components/ui/sidebarSheet'
import HelpSidebarHeader from './HelpSidebarHeader'
import SearchBar from './SearchBar'
import QAList from './QAList'
import Button from '@/components/ui/Button'
import { useState } from 'react'

interface HelpSidebarProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function HelpSidebar({ open, onOpenChange }: HelpSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex flex-col h-full p-0  !max-w-[37%]"
        overlayClassName='bg-transparent'
        hideCloseButton
      >
        <HelpSidebarHeader />
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
        />

        <div className="flex-1 overflow-auto">
          <QAList searchQuery={searchQuery} />
        </div>
        <SheetFooter className="bg-gray-100 !justify-center py-4">
          <Button
            variant="cta"
            size="cta"
            className="rounded-full bg-white px-6 py-2 text-base font-normal text-neutral-600 border border-gray-200 shadow-none"
          >
            Contact Us
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default HelpSidebar