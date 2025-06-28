import { useEffect, useMemo, useState , useRef } from 'react'
import { Search, ChevronDown, X, Check, Minus } from 'lucide-react'
import { ICustomField } from '@/hooks/business-logic-hooks/useCustomFields'

interface Tag {
  id: string
  name: string
}

interface TagSelectorProps {
  selectedTags: Tag[] // Now stores objects instead of just names
  onTagSelect: (tags: Tag[]) => void
  tagsList: Tag[]
  isLoading?: boolean
}

export function TagSelector({
  selectedTags,
  onTagSelect,
  tagsList = [],
  isLoading = false,
}: TagSelectorProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const dropdownRef = useRef<HTMLDivElement>(null)

  const filteredTags =  useMemo(() => tagsList?.filter(tag =>
    tag?.name.toLowerCase().includes(searchQuery.toLowerCase())
  ),[tagsList,searchQuery])

  const handleTagSelect = (tag: Tag) => {
    const isSelected = selectedTags.some(t => t.id === tag.id)

    if (isSelected) {
      onTagSelect(selectedTags.filter(t => t.id !== tag.id))
    } else {
      onTagSelect([...selectedTags, tag])
    }
  }

  const handleSelectAll = () => {
    if (selectedTags.length === tagsList?.length) {
      onTagSelect([])
    } else {
      onTagSelect([...tagsList])
    }
  }

  const removeTag = (tagToRemove: Tag) => {
    onTagSelect(selectedTags.filter(tag => tag.id !== tagToRemove.id))
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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
      <button
        type='button'
        onClick={() => setIsOpen(!isOpen)}
        className='flex min-h-[40px] w-full items-start justify-between rounded-lg border border-[#D3D6DA] bg-white px-3 py-2 text-sm focus:border-[#FE6434] focus:outline-none'
      >
        <div className='flex flex-wrap gap-2'>
          {selectedTags.length === 0 ? (
            <span className='text-gray-500'>Select tags from list</span>
          ) : (
            <>
              {selectedTags?.slice(0, 3)?.map(tag => (
                <div
                  key={tag.id}
                  className='flex items-center gap-1 rounded-lg bg-[#DBDEE1] px-2 py-1 '
                >
                  <span className='text-xs font-medium text-[#42474D] max-w-[120px] overflow-hidden text-ellipsis whitespace-nowrap' title={tag?.name}>
                    {tag?.name}
                  </span>
                  <button
                    type='button'
                    onClick={e => {
                      e.stopPropagation()
                      removeTag(tag)
                    }}
                    className='text-[#42474D] hover:text-[#42474D]/90'
                  >
                    <X className='h-3 w-3' />
                  </button>
                </div>
              ))}
              {selectedTags.length > 3 && (
                <div className='flex items-center gap-1 rounded-lg px-2 py-1'>
                  <span className='text-xs font-medium text-blue-600'>...</span>
                </div>
              )}
            </>
          )}
        </div>
        <ChevronDown className='mt-1 h-4 w-4 flex-shrink-0 text-gray-400' />
      </button>
      {isOpen && isLoading && (
        <div className='absolute z-10 mt-1 w-full rounded-lg border border-[#FE6434] bg-white py-1 shadow-lg'>
          <div className='px-3 py-2'>
            <div className='w-full text-center text-sm text-gray-500'>
              Loading...
            </div>
          </div>
        </div>
      )}
      {isOpen && !isLoading && (
        <div className='absolute z-10 mt-1 w-full rounded-lg border border-gray-200 bg-white py-1 shadow-lg'>
          <div className='px-3 py-2'>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
              <input
                type='text'
                placeholder='Search by tag'
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className='w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-[#FE6434] focus:outline-none'
              />
            </div>
          </div>

          <div className='mt-1 max-h-[145px] overflow-auto'>
            <button
              type='button'
              onClick={handleSelectAll}
              className='flex w-full items-center px-3 py-2 hover:bg-[#FFF0EB]'
            >
              <div
                className={`mr-2 flex h-4 w-4 items-center justify-center rounded border ${
                  selectedTags.length === tagsList.length
                    ? 'border-[#FFF0EB] bg-[#FFF0EB]'
                    : 'border-gray-200'
                }`}
              >
                {selectedTags.length === tagsList.length && (
                  <div className='text-white bg-[#FE6434]'>
                    <Minus size={14} />
                  </div>
                )}
              </div>
              <span className='text-sm text-[#5C6167]-400'>Select All</span>
            </button>

            {filteredTags?.map(tag => (
              <button
                key={tag.id}
                type='button'
                onClick={() => handleTagSelect(tag)}
                className='flex w-full items-center px-3 py-2 hover:bg-gray-50'
              >
                <div
                  className={`mr-2 flex h-4 w-4 items-center justify-center rounded border ${
                    selectedTags.some(t => t.id === tag.id)
                      ? 'border-[#FFF0EB] bg-[#FFF0EB]'
                      : 'border-gray-200'
                  }`}
                >
                  {selectedTags.some(t => t.id === tag.id) && (
                    <div className='text-white bg-[#FE6434]'>
                      <Check size={14} />
                    </div>
                  )}
                </div>
                <span className='text-sm text-[#5C6167]-400'>{tag.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
