'use client'

import * as React from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'

import { cn } from '@/lib/classMerge'
import { useIsMobile } from '@/hooks/use-mobile'

const TooltipProvider = TooltipPrimitive.Provider

const Tooltip = TooltipPrimitive.Root

const TooltipTrigger = TooltipPrimitive.Trigger

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> & {
    variant?: 'default' | 'custom'
    sideOffset?: number
    className?: string
  }
>(({ className, sideOffset = 4, variant = 'default', ...props }, ref) => {
  const isMobile = useIsMobile()

  return (
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      onPointerDown={isMobile ? (e) => e.preventDefault() : undefined}
      className={cn(
        variant === 'default'
          ? 'z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2'
          : 'font-inter relative z-50 ml-[276px] mt-1 w-auto max-w-[300px] h-auto rounded-[4px] border border-slate-200 bg-[#F6F6F6] px-3 py-2 text-[14px] font-normal leading-[20px] text-[#646363] animate-in fade-in-0 zoom-in-95 after:absolute after:left-[10px] after:top-[-4px] after:h-2 after:w-2 after:rotate-45 after:border-l after:border-t after:border-slate-200 after:bg-[#F6F6F6] after:content-[""] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
        className
      )}
      {...props}
    />
  )
})
TooltipContent.displayName = TooltipPrimitive.Content.displayName

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
