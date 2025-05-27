import Button from '@/components/ui/Button'
import { cn } from '@/lib/classMerge'
import { Share2Icon } from 'lucide-react'
import React from 'react'

type Props = {
  variant: 'delete' | 'share'
  onClick: () => void
  label: string
}

const ActionButton = ({ variant, onClick, label }: Props) => {
  return (
    <Button
      onClick={onClick}
      className={cn(
        variant === 'share' &&
          'flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100',
        variant === 'delete' &&
          'w-84 rounded-full bg-[#EB0004] px-4 py-2 text-sm font-medium text-white hover:bg-red-700'
      )}
    >
      {variant === 'share' && <Share2Icon size={15} />}
      {label}
    </Button>
  )
}

export default ActionButton
