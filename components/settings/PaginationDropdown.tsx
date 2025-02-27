import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface DropdownProps {
  value: number
  options: number[]
  disabled: boolean
  onChange: (value: number) => void
}

const PaginationDropdown: React.FC<DropdownProps> = ({
  value,
  options,
  disabled,
  onChange
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <div ref={dropdownRef} className='relative'>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className='flex cursor-pointer items-center gap-1'
      >
        <div>{value}</div>
        <ChevronDown className='h-4 w-4' />
      </div>
      {isOpen && (
        <div className='absolute -left-2 z-10 mt-1 w-12 rounded border bg-white'>
          {options.map(option => (
            <div
              key={option}
              onClick={() => {
                if (disabled) {
                  return
                }
                onChange(option)
                setIsOpen(false)
              }}
              className='cursor-pointer px-2 py-1 hover:bg-gray-200'
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PaginationDropdown
