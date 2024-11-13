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
import React, { useMemo } from 'react'
import SettingsTab from './tabs/settings-tab'

type Props = {
  subaccountId: string
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const LandingBuilderSidebarRight = ({ subaccountId }: Props) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { state, dispatch } = useBuilder() // Helper function to format the title with a default value of 'Page Settings'

  const formatTitle = (type: string = '') => {
    const titles: Record<string, string> = {
      '': 'Page Settings',
      __body: 'Page Settings',
      contactForm: 'Contact Form',
      '2Col': '2 Columns',
      '3Col': '3 Columns',
      '4Col': '4 Columns',
      '2Row': '2 Rows',
      '3Row': '3 Rows',
      '4Row': '4 Rows'
    }
    return titles[type] || type.charAt(0).toUpperCase() + type.slice(1)
  }

  // Memoize the title with conditional formatting
  const elementTitle = useMemo(() => {
    return formatTitle(state.builder.selectedElement.type || 'Styles')
  }, [state.builder.selectedElement.type])

  return (
    <Sheet open={true} modal={false}>
      <Tabs className='w-full' defaultValue='Settings'>
        <SheetContent
          showX={false}
          side='right'
          className={clsx(
            'z-[40] mt-[97px] h-full w-80 overflow-hidden bg-background p-0 shadow-none transition-all',
            { hidden: state.builder.previewMode }
          )}
        >
          <div className='grid h-full gap-4 overflow-scroll pb-36'>
            <TabsContent value='Settings'>
              <SheetHeader className='p-6 text-left'>
                {/* Dynamically set the title based on the selected element type */}
                <SheetTitle>{elementTitle}</SheetTitle>
              </SheetHeader>
              <SettingsTab />
            </TabsContent>
          </div>
        </SheetContent>
      </Tabs>
    </Sheet>
  )
}

export default LandingBuilderSidebarRight
