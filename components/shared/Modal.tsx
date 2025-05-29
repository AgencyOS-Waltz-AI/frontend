import { cn } from '@/lib/classMerge'
import Title from '@/components/ui/Title'
import { X, LucideIcon } from 'lucide-react'
import React from 'react'

interface IModalProps {
  title?: string
  TitleIcon?: LucideIcon
  onClose: () => void
  children: React.ReactNode
  className?: string
  headerClassName?: string
  hideHeaderMargin?: boolean
}

export default function Modal({
  title,
  TitleIcon,
  onClose,
  children,
  className,
  headerClassName,
  hideHeaderMargin = false
}: IModalProps) {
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
    <div className='fixed left-0 top-[-32px] z-[999] flex h-[105%] w-screen items-center justify-center bg-black bg-opacity-50'>
      <div
        ref={modalRef}
        className={`w-[95%] max-w-[600px] rounded-2xl bg-white p-6 ${className}`}
      >
        <div
          className={cn(
            `flex w-full items-center ${headerClassName}`,
            title ? 'justify-between' : 'justify-end',
            !hideHeaderMargin && 'mb-10'
          )}
        >
          {!!title && (
            <div className='flex items-center gap-2'>
              {TitleIcon && <TitleIcon size={24} />}
              <Title
                tag='h3'
                text={title}
                className='text-darkGray mr-3 !text-2xl'
              />
            </div>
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
