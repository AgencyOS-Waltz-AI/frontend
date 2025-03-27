
import React from 'react'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger
  } from '@/components/ui/tooltip'
import { TooltipProps } from '@/utils/interfaces';

const TooltipC = ({tooltipText , children}: TooltipProps) => {
  return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
                {children}
            </TooltipTrigger>
            <TooltipContent>
              <p>{tooltipText}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
export default TooltipC