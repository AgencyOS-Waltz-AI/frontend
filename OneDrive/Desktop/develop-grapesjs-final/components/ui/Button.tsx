import { cn } from '@/lib/classMerge'
import { cva, VariantProps } from 'class-variance-authority'
import { ComponentProps } from 'react'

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
      clear: ['']
    }
  },
  defaultVariants: {
    variant: 'default',
    size: 'default'
  }
})

type ButtonProps = VariantProps<typeof buttonStyles> & ComponentProps<'button'>

export default function Button({
  variant,
  size,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        buttonStyles({ variant, size }),
        className,
        props.disabled && 'cursor-not-allowed opacity-50 hover:opacity-50'
      )}
    />
  )
}
