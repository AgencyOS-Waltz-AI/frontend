'use client'

import * as React from 'react'
import * as SwitchPrimitives from '@radix-ui/react-switch'
import { cn } from '@/lib/classMerge'
import { Skeleton } from './skeleton'

interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> {
  className?: string
  skeleton?: boolean
  yesLabel?: string
  noLabel?: string
  uncheckedBgColor?: string
  showLabels?: boolean
}

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  SwitchProps
>(({ className, skeleton = false, disabled, checked, yesLabel = 'Yes', noLabel = 'No', uncheckedBgColor = '#35373B', showLabels = false, ...props }, ref) => {
  if (skeleton) {
    return (
      <Skeleton className="h-5 w-11 rounded-full bg-gray-700 opacity-40" />
    )
  }

  return (
    <SwitchPrimitives.Root
      className={cn(
        `peer inline-flex relative h-5 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors
        focus-visible:outline-none focus-visible:ring-2 bg-primary-500 focus-visible:ring-[#A259FF] focus-visible:ring-offset-2 focus-visible:ring-offset-background
        disabled:cursor-not-allowed disabled:opacity-50
        data-[state=checked]:bg-primary-500 data-[state=unchecked]:bg-[#35373B]
        data-[state=checked]:hover:bg-[#f68d59] data-[state=unchecked]:hover:bg-[#47494e]
        data-[state=checked]:border-[#F37A3C] data-[state=unchecked]:border-[#35373B]`,
        className
      )}
 
      ref={ref}
      disabled={disabled}
      checked={checked}
      {...props}
    >
      {showLabels && (
        <>
          {/* Yes Label */}
          <span
            className={cn(
              `absolute left-1 text-xs font-medium transition-opacity duration-200 select-none`,
              checked
                ? 'opacity-100 text-white'
                : 'opacity-0 pointer-events-none',
              'z-10'
            )}
          >
            {yesLabel}
          </span>
          {/* No Label */}
          <span
            className={cn(
              `absolute right-1.5 text-xs font-medium transition-opacity duration-200 select-none`,
              !checked
                ? 'opacity-100 text-white'
                : 'opacity-0 pointer-events-none',
              'z-10'
            )}
          >
            {noLabel}
          </span>
        </>
      )}
      <SwitchPrimitives.Thumb
        className={cn(
          `pointer-events-none block h-4 w-4 rounded-full bg-white shadow-lg ring-0 transition-transform
          data-[state=checked]:translate-x-6 data-[state=unchecked]:translate-x-0
          border-2`,
          checked ? `border-primary-500` : `border-[${uncheckedBgColor}]`
        )}
      />
    </SwitchPrimitives.Root>
  )
})
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }