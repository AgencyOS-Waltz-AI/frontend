'use client'

import { useParams, useSearchParams, useRouter } from 'next/navigation'
import React, { useEffect, useRef } from 'react'
import { useCal } from '@/components/calcom/UnifiedCalProvider'
import EventTypeEditForm from '@/components/calcom/event-types/EventTypeEditForm'
import { ChevronRight, AlertCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Switch } from '@/components/ui/switch'
import LimitsSettings from '@/components/calcom/limits/LimitsSettings'
import BinIcon from '@/components/icons/BinIcon'
import { calcomApi } from '@/components/calcom/api/client'
import { toast } from '@/hooks/use-toast'
import { handleApiError } from '@/utils/utils'
import Modal from '@/components/shared/Modal'
import { IEventType } from '@/components/calcom/types/event'
import { PreviewButton, CopyButton, TABS } from './constants'
import { Loading } from '../ui/loading'
import EventAvailabilityTab, {
  EventAvailabilityTabRef
} from './EventAvailabilityTab'

export function EditEventTypePage() {
  const params = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const eventTypeId = params?.id ? Number(params.id) : undefined
  const tabName = searchParams.get('tabName') || 'setup'

  const [showDeleteId, setShowDeleteId] = React.useState<number | null>(null)
  const [isTogglingVisibility, setIsTogglingVisibility] = React.useState(false)

  // Add ref for LimitsSettings component
  const limitsSettingsRef = useRef<{ handleSave: () => void } | null>(null)
  const availabilityTabRef = useRef<EventAvailabilityTabRef>(null)

  const { updateEventType, singleEvent, isLoadingEvent, fetchSingleEvent } =
    useCal()

  const handleVisibilityToggle = async (event: IEventType | null) => {
    if (event === null) {
      return
    }
    setIsTogglingVisibility(true)
    try {
      await calcomApi.updateEventTypeAPI(event.id, {
        ...event,
        hidden: !event.hidden,
        // add todo booking fields we have to check with adil
        bookingFields: []
      })

      updateEventType(event.id, {
        ...event,
        hidden: !event.hidden
      })

      toast({ title: !event.hidden ? 'Event visible' : 'Event hidden' })
    } catch (error) {
      toast({
        title: 'Failed to update event visibility',
        variant: 'destructive'
      })
      handleApiError(error, 'Failed to update event visibility')
    } finally {
      setIsTogglingVisibility(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await calcomApi.deleteEventType(id)
      setShowDeleteId(null)
      router.push('/cal/event-types')
      toast({ title: 'Event type deleted.' })
    } catch (error) {
      handleApiError(error, 'Failed to delete event type')
    }
  }
  const handleTabSave = async () => {
    switch (tabName) {
      case 'limits':
        if (limitsSettingsRef.current) {
          limitsSettingsRef.current.handleSave()
        }
        break
      case 'availability':
        if (availabilityTabRef.current) {
          await availabilityTabRef.current.handleSave()
        }
        break
      case 'setup':
        // Setup tab uses form submission, no need for explicit handling
        break
      default:
        break
    }
  }
  useEffect(() => {
    if (typeof eventTypeId === 'number' && !isNaN(eventTypeId)) {
      fetchSingleEvent(eventTypeId)
    }
  }, [eventTypeId])

  if (isLoadingEvent) {
    return <Loading />
  }
  return (
    <div className='flex max-h-[calc(100vh-66px)] w-full flex-col'>
      {/* Header Bar (above sidebar and main content) */}
      <div className='sticky top-0 z-20 flex items-center justify-between bg-white px-8 py-6 pb-[15px]'>
        <div className='flex items-center gap-4'>
          <button
            onClick={() => router.back()}
            className='rounded-full p-1 hover:bg-gray-100'
            title='Back'
          >
            <svg
              width='24'
              height='24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='lucide lucide-arrow-left'
            >
              <path d='M19 12H5' />
              <path d='M12 19l-7-7 7-7' />
            </svg>
          </button>
          <span className='text-2xl font-bold'>{singleEvent?.title}</span>
        </div>
        <div className='flex items-center gap-2'>
          <Switch
            checked={!singleEvent?.hidden}
            onCheckedChange={() => handleVisibilityToggle(singleEvent)}
            disabled={isTogglingVisibility}
          />
          <hr className='mx-2 h-4 w-[1px] bg-[#E3E5E8]' />
          <PreviewButton slug={singleEvent?.slug || ''} />
          <CopyButton slug={singleEvent?.slug || ''} />
          <button
            onClick={() => setShowDeleteId(singleEvent?.id || null)}
            className='rounded-full p-1 hover:bg-gray-100'
            title='Delete'
          >
            <BinIcon />
          </button>
          <hr className='mx-2 h-4 w-[1px] bg-[#E3E5E8]' />
          <Button
            variant='primary'
            size='primary'
            className='!rounded-full px-5 py-1 text-base font-semibold'
            type={tabName === 'setup' ? 'submit' : 'button'}
            form={tabName === 'setup' ? 'event-edit-form' : undefined}
            onClick={handleTabSave}
          >
            Save
          </Button>
        </div>
      </div>
      {/* Main layout */}
      <div className='flex w-full flex-1'>
        <div className='flex w-64 flex-col bg-white px-4 py-7 pr-0'>
          <div className='flex flex-col gap-2'>
            {TABS.map(tab => (
              <button
                key={tab.value}
                onClick={() =>
                  router.replace(
                    `/cal/event-types/${eventTypeId}/edit?tabName=${tab.value}`
                  )
                }
                className={`flex items-center justify-between rounded-xl px-2 py-3 transition-colors ${tabName === tab.value ? 'bg-[#E3E5E8]' : 'hover:bg-gray-50'} `}
              >
                <div className='flex flex-1 items-center gap-2'>
                  <span className=''>{tab.icon}</span>
                  <div className='flex flex-col text-left'>
                    <span
                      className={`text-sm font-semibold leading-[22px] ${tabName === tab.value ? 'text-[#1D2126]' : 'text-gray-800'}`}
                    >
                      {tab.label}
                    </span>
                    <span className='text-xs leading-[18px] text-[#5C6167]'>
                      {tab.description}
                    </span>
                  </div>
                </div>
                <ChevronRight className='h-6 w-6 text-gray-400' />
              </button>
            ))}
          </div>
        </div>
        {/* Main content */}
        <div className='flex flex-1 flex-col p-0'>
          {tabName === 'setup' && (
            <EventTypeEditForm
              event={singleEvent || null}
              eventTypeId={eventTypeId}
              tabName={tabName}
              updateEventType={updateEventType}
            />
          )}
          {tabName === 'availability' && (
            <EventAvailabilityTab
              singleEvent={singleEvent}
              eventTypeId={eventTypeId}
              updateEventType={updateEventType}
              ref={availabilityTabRef}
            />
          )}
          {tabName === 'limits' && <LimitsSettings ref={limitsSettingsRef} />}

          {showDeleteId === singleEvent?.id && (
            <Modal
              onClose={() => setShowDeleteId(null)}
              title='Delete event type?'
              TitleIcon={AlertCircle}
              className='fixed left-1/2 top-20 flex w-[90%] -translate-x-1/2 transform flex-col items-center sm:w-auto'
              hideHeaderMargin={true}
              headerClassName='[&_.lucide-circle-alert]:text-primary'
            >
              <div className='flex w-full flex-col text-center'>
                <p className='mb-6 mt-2 text-sm text-gray-500'>
                  Anyone who you&apos;ve shared this link with will no longer be
                  able to book using it.
                </p>
                <div className='mt-4 flex justify-end gap-4'>
                  <Button
                    variant='clear'
                    size='primary'
                    className='px-4 py-1.5'
                    onClick={() => setShowDeleteId(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant='oppositeDanger'
                    size='primary'
                    className='rounded-[28px] px-4 py-1.5'
                    onClick={() => handleDelete(singleEvent?.id)}
                  >
                    Yes, delete
                  </Button>
                </div>
              </div>
            </Modal>
          )}
        </div>
      </div>
    </div>
  )
}
