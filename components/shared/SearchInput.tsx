import * as React from 'react'
import { Search as SearchIcon } from 'lucide-react'
import { cn } from '@/lib/classMerge'
import Button from '@/components/ui/Button'

interface ISearchInputProps {
  placeholder?: string
  iconPosition?: 'start' | 'end'
  wrapperClassName?: string
  className?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function SearchInput({
  placeholder = 'Search',
  iconPosition = 'start',
  wrapperClassName,
  className,
  onChange
}: ISearchInputProps) {
  return (
    <form  onSubmit={(e) => e.preventDefault()} className={cn('rounded-2xl bg-ui-lightGray', wrapperClassName)}>
      <div className='flex w-full items-center pl-1 pr-2'>
        {iconPosition === 'start' && (
          <Button variant='clear' size='clear'>
            <SearchIcon className='ml-4 text-ui-gray' />
          </Button>
        )}
        <input
          type='search'
          placeholder={placeholder}
          className={cn(
            'w-full bg-transparent py-3 pl-2.5 pr-4 text-base font-medium outline-none focus:border-blue-500',
            className
          )}
          onChange={onChange}
        />
        {iconPosition === 'end' && (
          <Button variant='clear' size='clear'>
            <SearchIcon className='ml-4 text-ui-gray' />
          </Button>
        )}
      </div>
    </form>
  )
}
