import { cn } from '@/lib/classMerge'
import React from 'react'

interface ISearchInputProps {
  placeholder?: string
  wrapperClassName?: string
  className?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const InputField: React.FC<ISearchInputProps> = ({
  placeholder = 'Search',
  wrapperClassName,
  className,
  onChange
}) => {
  return (
    <div
      className={cn(
        'flex w-full items-center rounded-md border pl-1 pr-2',
        wrapperClassName
      )}
    >
      <input
        type='search'
        placeholder={placeholder}
        onChange={onChange}
        className={cn(
          'w-full bg-transparent py-3 pl-2.5 pr-4 text-base font-medium outline-none focus:border-blue-500',
          className
        )}
      />
    </div>
  )
}

export default InputField
