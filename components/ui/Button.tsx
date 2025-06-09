import { cn } from '@/lib/classMerge'
import { cva, VariantProps } from 'class-variance-authority'
import { ComponentProps } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  TooltipArrow,
} from '@/components/ui/tooltip'

const buttonStyles = cva([''], {
  variants: {
    variant: {
      default: ['bg-secondary', 'hover:bg-secondary-hover'],
      ghost: ['hover:bg-gray-100'],
      cta: ['font-medium', 'text-ui-darkGray', 'bg-ui-lightGray'],
      black: [
        'bg-ui-black',
        'text-white',
        'font-semibold',
        'border',
        'border-ui-black',
        'hover:bg-white',
        'duration-200',
        'ease-in-out',
        'hover:text-ui-black'
      ],
      plain: [
        'text-center text-base text-neutral-700 font-medium border border-gray-200 transition ease-in-out hover:border-ui-orange hover:text-ui-orange disabled:opacity-50 disabled:cursor-not-allowed'
      ],
      plainBlue: [
        'text-center text-base text-white font-medium bg-ui-orange border border-ui-orange transition ease-in-out hover:bg-transparent hover:text-ui-orange disabled:opacity-50 disabled:cursor-not-allowed'
      ],
      plainOrangeOutlined: [
        'text-center text-base text-neutral-700 font-medium border border-gray-200 transition ease-in-out hover:border-ui-orange hover:text-ui-orange disabled:opacity-50 disabled:cursor-not-allowed'
      ],
      plainOrange: [
        'text-center text-base text-white font-medium bg-ui-orange border border-ui-orange transition ease-in-out hover:bg-transparent hover:text-ui-orange disabled:opacity-50 disabled:cursor-not-allowed'
      ],
      plainBlueOpposite: [
        'text-center text-base text-ui-plainBlue font-medium bg-transparent border border-ui-plainBlue transition ease-in-out hover:bg-ui-plainBlue hover:text-white disabled:opacity-50 disabled:cursor-not-allowed'
      ],
      danger: [
        'text-center text-base text-ui-cinnabar font-medium bg-transparent border border-ui-cinnabar transition ease-in-out hover:bg-ui-cinnabar hover:text-white disabled:opacity-50 disabled:cursor-not-allowed'
      ],
      oppositeDanger: [
        'text-center text-base text-white font-medium bg-ui-cinnabar border border-ui-cinnabar transition ease-in-out hover:bg-white hover:text-ui-cinnabar disabled:opacity-50 disabled:cursor-not-allowed'
      ],
      primary: [
        'border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary bg-primary-500 text-white border rounded-[40px]'
      ],
      orange: [
        'bg-primary-500 text-white font-inter text-base font-semibold text-center capitalize border border-primary-500 transition ease-in-out hover:bg-primary-500/90 focus:ring-2 focus:ring-primary-500/50 rounded-[28px] disabled:opacity-50 disabled:cursor-not-allowed'
      ],
      secondary: [
        'border-[#EDEDED]',
        'focus:border-[#EDEDED]',
        'focus:ring-1',
        'focus:ring-[#EDEDED]',
        'bg-[#ffffff]',
        'text-gray-500',
        'border',
        'rounded-[40px]'
      ],
      back: [
        'text-gray-500',
        'hover:text-gray-700',
        'transition-colors',
        'bg-transparent',
        'border-none',
        'p-0'
      ],

      clear: ['']
    },
    size: {
      default: ['rounded', 'p-2'],
      icon: [
        'rounded-full',
        'w-10',
        'h-10',
        'flex',
        'items-center',
        'justify-center',
        'p-2.5'
      ],
      cta: ['px-[25.5px]', 'py-[14px]', 'rounded-[32px]'],
      black: ['px-6', 'py-4', 'rounded-lg'],
      plain: ['py-3 px-5 rounded-[40px]'],
      primary: ['px-6', 'py-4'],
      orange: ['py-3', 'px-6'],
      secondary: ['px-6', 'py-4', 'rounded-[40px]'],

      clear: ['']
    }
  },
  defaultVariants: {
    variant: 'default',
    size: 'default'
  }
})

type ButtonProps = VariantProps<typeof buttonStyles> & ComponentProps<'button'> & {
  tooltip?: string;
  tooltipSide?: 'top' | 'right' | 'bottom' | 'left';
  tooltipAlign?: 'start' | 'center' | 'end';
}

export default function Button({
  variant,
  size,
  className,
  tooltip,
  tooltipSide = 'top',
  tooltipAlign = 'center',
  ...props
}: ButtonProps) {
  const button = (
    <button
      {...props}
      className={cn(
        buttonStyles({ variant, size }),
        className,
        props.disabled && 'cursor-not-allowed opacity-50 hover:opacity-50'
      )}
    />
  );

  if (tooltip) {
    return (
      <TooltipProvider>
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            {button}
          </TooltipTrigger>
          <TooltipContent 
            side={tooltipSide} 
            align={tooltipAlign}
            sideOffset={5}
            className="z-50 overflow-hidden rounded-md bg-[#1C1C1C] px-3 py-1.5 text-sm text-white shadow-md transition-all duration-200 ease-in-out animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
          >
            {tooltip}
            <TooltipArrow className="fill-[#1C1C1C] transition-all duration-200 ease-in-out" />
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return button;
}