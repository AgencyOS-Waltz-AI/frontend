import { useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

type Option = { label: string; value: string }

interface SingleSelectProps {
  options: string[] | Option[]
  onChange?: (value: string) => void
  placeholder?: string
  className?: string
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  selectedType: string | Option | null
  setSelectedType: (type: string | Option | null) => void
  inputClass?: string
  optionsClass?: string
}
export default function SingleSelect({
  options,
  onChange,
  placeholder = 'Select an option',
  setIsOpen,
  isOpen,
  selectedType,
  setSelectedType,
  inputClass,
  optionsClass
}: SingleSelectProps) {
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className='relative' ref={dropdownRef}>
      {/* Select Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full items-center justify-between rounded-md border px-4 py-2 text-gray-700 focus:ring-2 focus:ring-[#FE6434] ${inputClass}`}
      >
        {selectedType ? (
          typeof selectedType === 'string' ? (
            selectedType
          ) : (
            <span className='text-gray-400'>{selectedType.label}</span>
          )
        ) : (
          <span className='text-gray-400'>{placeholder}</span>
        )}
        <ChevronDown size={18} className='text-gray-500' />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className={`absolute left-0 z-10 mt-1 w-full rounded-md border bg-white shadow-lg ${optionsClass}`}
        >
          {options?.map(option => (
            <button
              key={typeof option === 'string' ? option : option.value}
              onClick={() => {
                if (onChange) {
                  onChange(typeof option === 'string' ? option : option.value)
                }
                setSelectedType(option)
                setIsOpen(false)
              }}
              className={`flex w-full items-center px-4 py-2 transition hover:bg-blue-50 ${selectedType === option
                ? 'bg-blue-100 text-[#FE6434]'
                : 'text-gray-700'
                }`}
            >
              {/* Custom Radio Button */}
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition ${selectedType === option
                  ? 'border-[#FE6434]'
                  : 'border-gray-300'
                  }`}
              >
                {selectedType === option && (
                  <div className='h-2.5 w-2.5 rounded-full bg-[#FE6434]' />
                )}
              </div>
              <span className='ml-3'>
                {typeof option === 'string' ? option : option.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
