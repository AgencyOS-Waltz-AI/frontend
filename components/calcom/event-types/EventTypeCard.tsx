import { useCal } from '@/components/calcom/UnifiedCalProvider'
import BinIcon from '@/components/icons/BinIcon'
import Clock3 from '@/components/icons/Clock3'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Switch } from '@/components/ui/switch'
import {
  AlertCircle,
  Copy as DuplicateIcon,
  MoreVertical,
  Pen
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'
import { IEventType } from '../types/event'
import { CopyButton, PreviewButton } from './constants'

interface EventTypeCardProps {
  event: IEventType
  onDelete: (id: number) => void
  onDuplicate: (event: IEventType) => void
  onVisibilityToggle: (event: IEventType) => void
  togglingVisibility: number[]
  showDeleteId: number | null
  setShowDeleteId: (id: number | null) => void
}

export default function EventTypeCard({
  event,
  onDelete,
  onDuplicate,
  onVisibilityToggle,
  togglingVisibility,
  showDeleteId,
  setShowDeleteId
}: EventTypeCardProps) {
  const router = useRouter()
  const { sanitizeUserName } = useCal()

  return (
    <div
      key={event.id}
      className='relative flex flex-col rounded-xl border border-gray-200 bg-white px-3 py-3 shadow-sm transition sm:px-4 sm:py-4 md:px-6'
      onDoubleClick={() => router.push(`/cal/event-types/${event.id}/edit`)}
      style={{ cursor: 'pointer' }}
    >
      <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4'>
        <div className='flex flex-col gap-1'>
          <div className='flex flex-wrap items-center gap-1 sm:gap-2'>
            <span className='text-sm font-semibold sm:text-base'>
              {event.title}
            </span>
            <span className='text-xs text-gray-400 sm:text-sm'>
              /{event.slug}
            </span>
          </div>
          <span className='text-xs text-gray-500 sm:text-sm'>
            {event.description}
          </span>
        </div>
        <div className='flex items-center gap-2'>
          {event.hidden && (
            <span className='rounded bg-gray-200 px-1.5 py-0.5 text-[10px] text-gray-500 sm:px-2 sm:text-xs'>
              Hidden
            </span>
          )}
          <Switch
            className='mr-1 sm:mr-2'
            checked={!event.hidden}
            onCheckedChange={() => onVisibilityToggle(event)}
            disabled={togglingVisibility.includes(event.id)}
          />
          <div className='flex items-center gap-1'>
            <PreviewButton slug={event.slug} userName={sanitizeUserName} />
            <CopyButton slug={event.slug} userName={sanitizeUserName} />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div
                  className='flex h-8 w-8 cursor-pointer items-center justify-center rounded-full p-0.5 hover:bg-gray-100 sm:h-9 sm:w-9'
                  title='More actions'
                >
                  <MoreVertical size={18} className='sm:h-5 sm:w-5' />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuItem
                  className='cursor-pointer text-sm'
                  onClick={() =>
                    router.push(`/cal/event-types/${event.id}/edit`)
                  }
                >
                  <Pen size={14} className='mr-2 sm:h-4 sm:w-4' /> Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className='cursor-pointer text-sm'
                  onClick={() => onDuplicate(event)}
                >
                  <DuplicateIcon size={14} className='mr-2 sm:h-4 sm:w-4' />{' '}
                  Duplicate
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setShowDeleteId(event.id)}
                  className='cursor-pointer text-sm text-red-600'
                >
                  <BinIcon className='mr-2 h-4 w-4' /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
      <div className='mt-2 flex w-fit items-center gap-3 rounded-[6px] bg-[#DBDEE1] px-1.5 py-0.5 sm:gap-4 sm:px-2 sm:py-1'>
        <span className='flex items-center gap-1 text-xs font-medium text-[#42474D] sm:text-sm'>
          <Clock3 size={14} className='sm:h-4 sm:w-4' />
          {event.length}m
        </span>
      </div>
      {/* Delete confirmation modal */}
      {showDeleteId === event.id && (
        <Modal
          onClose={() => setShowDeleteId(null)}
          title='Delete event type?'
          TitleIcon={AlertCircle}
          className='fixed left-1/2 top-20 flex w-[90%] -translate-x-1/2 transform flex-col items-center sm:w-auto'
          hideHeaderMargin={true}
          headerClassName='[&_.lucide-circle-alert]:text-primary'
        >
          <div className='flex w-full flex-col text-center'>
            <p className='mb-4 mt-2 text-xs text-gray-500 sm:mb-6 sm:text-sm'>
              Anyone who you&apos;ve shared this link with will no longer be
              able to book using it.
            </p>
            <div className='mt-4 flex justify-end gap-3 sm:gap-4'>
              <Button
                variant='clear'
                size='primary'
                className='px-3 py-1 text-sm sm:px-4 sm:py-1.5 sm:text-base'
                onClick={() => setShowDeleteId(null)}
              >
                Cancel
              </Button>
              <Button
                variant='oppositeDanger'
                size='primary'
                className='rounded-[28px] px-3 py-1 text-sm sm:px-4 sm:py-1.5 sm:text-base'
                onClick={() => onDelete(event.id)}
              >
                Yes, delete
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
