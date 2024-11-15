'use client'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet'
import { Tabs, TabsContent } from '@/components/ui/tabs'
import { useBuilder } from '@/providers/builder/builder-provider'
import clsx from 'clsx'
import React, { useState } from 'react'
// import ComponentsTab from './tabs/components-tab'
import SearchInput from '@/components/shared/SearchInput'

type Props = {
  subaccountId: string
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const LandingBuilderSidebarLeft = ({ subaccountId }: Props) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { state, dispatch } = useBuilder()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <Sheet open={true} modal={false}>
      <Tabs className='w-full' defaultValue='Components'>
        <SheetContent
          showX={false}
          side='left'
          className={clsx(
            'z-[40] mt-[97px] h-full w-80 overflow-hidden bg-background p-0 shadow-none transition-all',
            { hidden: state.builder.previewMode }
          )}
        >
          <div className='grid h-full gap-4 overflow-scroll pb-36'>
            <TabsContent value='Components'>
              <SheetHeader className='p-6 text-left'>
                <SheetTitle>Add</SheetTitle>
                <SearchInput
                  placeholder='Search'
                  wrapperClassName='px-3 py-3'
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </SheetHeader>

              {/* <ComponentsTab searchTerm={searchTerm} /> */}
            </TabsContent>
          </div>
        </SheetContent>
      </Tabs>
    </Sheet>
  )
}

export default LandingBuilderSidebarLeft
