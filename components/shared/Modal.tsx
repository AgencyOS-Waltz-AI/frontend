import { cn } from '@/lib/classMerge'
import Title from '@/components/ui/Title'
import { X } from 'lucide-react'
import React from 'react'

interface IModalProps {
  title?: string
  onClose: () => void
  children: React.ReactNode
}

export default function Modal({ title, onClose, children }: IModalProps) {
  const modalRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [onClose])

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    window.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('mousedown', handleClickOutside)
    }
  }, [onClose])

  return (
    <div className='z-100 fixed left-0 top-0 flex h-screen w-screen items-center justify-center bg-black bg-opacity-50'>
      <div ref={modalRef} className='min-w-[600px] rounded-2xl bg-white p-6'>
        <div
          className={cn(
            'mb-10 flex w-full items-center',
            title ? 'justify-between' : 'justify-end'
          )}
        >
          {!!title && (
            <Title tag='h3' text={title} className='text-darkGray !text-2xl' />
          )}
          <button onClick={onClose}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
