import { cn } from '@/lib/classMerge'

interface ILabelCreate {
  text: string
  className?: string
}

export default function Label({ text, className }: ILabelCreate) {
  return (
    <label
      className={cn('mb-2 block text-sm font-semibold text-ui-gray', className)}
    >
      {text}
    </label>
  )
}
