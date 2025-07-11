'use client'

import { useCal } from '@/components/calcom/UnifiedCalProvider'
import { calcomApi } from '@/components/calcom/api/client'
import EventTypeEditForm from '@/components/calcom/event-types/EventTypeEditForm'
import LimitsSettings from '@/components/calcom/limits/LimitsSettings'
import { IEventType } from '@/components/calcom/types/event'
import BinIcon from '@/components/icons/BinIcon'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Switch } from '@/components/ui/switch'
import { toast } from '@/hooks/use-toast'
import { handleApiError } from '@/utils/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import dayjs from 'dayjs'
import { AlertCircle, ArrowLeft, ChevronRight } from 'lucide-react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Loading } from '../ui/loading'
import {
  convertBookingLimitsToArray,
  convertDurationLimitsToArray
} from '../utils/limitSettings'
import { processSlug } from '../utils/slugUtils'
import EventAvailabilityTab from './EventAvailabilityTab'
import { CopyButton, eventTypeSchema, PreviewButton, TABS } from './constants'

export function EditEventTypePage() {
  const params = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const eventTypeId = params?.id ? Number(params.id) : undefined
  const tabName = searchParams.get('tabName') || 'setup'

  const [showDeleteId, setShowDeleteId] = useState<number | null>(null)
  const [isTogglingVisibility, setIsTogglingVisibility] =
    useState<boolean>(false)
  const [isSaving, setIsSaving] = useState<boolean>(false)

  // Add ref for LimitsSettings component
  const limitsSettingsRef = useRef<{ handleSave: () => void } | null>(null)

  const {
    updateEventType,
    singleEvent,
    isLoadingEvent,
    fetchSingleEvent,
    setSingleEvent,
    sanitizeUserName,
    fetchConferencing
  } = useCal()

  const form = useForm<z.infer<typeof eventTypeSchema>>({
    resolver: zodResolver(eventTypeSchema),
    defaultValues: {
      title: '',
      description: '',
      length: 30,
      slug: '',
      locations: [],
      hidden: false,
      bookingFields: [],
      beforeEventBuffer: 0,
      afterEventBuffer: 0,
      minimumBookingNotice: 0,
      slotInterval: null,
      onlyShowFirstAvailableSlot: false,
      bookingLimits: null,
      durationLimits: null,
      periodType: 'UNLIMITED',
      periodDays: 30,
      periodStartDate: undefined,
      periodEndDate: undefined,
      periodCountCalendarDays: false,
      scheduleId: undefined,
      // Limits settings specific fields
      limitFreq: false,
      limitFreqList: [],
      limitDuration: false,
      limitDurationList: [],
      limitFuture: false,
      futureDays: '30',
      isRollingWindow: false,
      showDateRange: false,
      dateStart: new Date().toISOString().split('T')[0],
      dateEnd: new Date().toISOString().split('T')[0],
      selectedEndDate: dayjs()
    }
  })

  const handleVisibilityToggle = useCallback(
    async (event: IEventType | null) => {
      if (event === null) {
        return
      }
      setIsTogglingVisibility(true)
      try {
        await calcomApi.updateEventTypeAPI(event.id, {
          ...event,
          hidden: !event.hidden,
          bookingFields: []
        })

        updateEventType(event.id, {
          ...event,
          hidden: !event.hidden
        })

        toast({
          variant: 'success',
          title: !event.hidden ? 'Event visible' : 'Event hidden'
        })
      } catch (error) {
        toast({
          title: 'Failed to update event visibility',
          variant: 'destructive'
        })
        handleApiError(error, 'Failed to update event visibility')
      } finally {
        setIsTogglingVisibility(false)
      }
    },
    [calcomApi, updateEventType, toast, handleApiError]
  )

  const handleDelete = async (id: number) => {
    try {
      await calcomApi.deleteEventType(id)
      setShowDeleteId(null)
      router.push('/cal/event-types')
      toast({ variant: 'success', title: 'Event type deleted.' })
    } catch (error) {
      handleApiError(error, 'Failed to delete event type')
    }
  }

  const onSubmit = async (data: z.infer<typeof eventTypeSchema>) => {
    if (!singleEvent?.id) {
      console.error('No singleEvent ID found')
      return
    }

    const rawSlug = data.slug || ''
    const slugResult = processSlug(rawSlug)
    if (!slugResult.isValid) {
      return
    }

    setIsSaving(true)
    try {
      const updatedEventType: Partial<IEventType> = {
        ...data,
        id: singleEvent.id,
        bookingFields: [],
        locations:
          data.locations?.map(
            (loc: { type?: string; value?: string; integration?: string }) => ({
              type: loc.type || '',
              value: loc.value || '',
              integration: loc.integration || ''
            })
          ) || []
      }

      await calcomApi.updateEventTypeAPI(singleEvent.id, updatedEventType)
      updateEventType(singleEvent.id, updatedEventType)
      setSingleEvent((prev: IEventType | null) =>
        prev ? { ...prev, ...updatedEventType } : null
      )
      toast({ title: 'Event type updated successfully' })
    } catch (error) {
      console.error('Error updating event type:', error)
      toast({
        title: 'Failed to update event type',
        variant: 'destructive'
      })
    } finally {
      setIsSaving(false)
    }
  }

  // Reset form when singleEvent loads
  useEffect(() => {
    if (singleEvent) {
      form.reset({
        title: singleEvent.title || '',
        description: singleEvent.description || '',
        length: singleEvent.length || 30,
        slug: singleEvent.slug || '',
        locations: singleEvent.locations || [],
        hidden: singleEvent.hidden || false,
        bookingFields: singleEvent.bookingFields || [],
        beforeEventBuffer: singleEvent.beforeEventBuffer || 0,
        afterEventBuffer: singleEvent.afterEventBuffer || 0,
        minimumBookingNotice: singleEvent.minimumBookingNotice || 0,
        slotInterval: singleEvent.slotInterval || null,
        onlyShowFirstAvailableSlot:
          singleEvent.onlyShowFirstAvailableSlot || false,
        bookingLimits: singleEvent.bookingLimits || null,
        durationLimits: singleEvent.durationLimits || null,
        periodType: singleEvent.periodType || 'UNLIMITED',
        periodDays: singleEvent.periodDays || 30,
        periodStartDate: singleEvent.periodStartDate || undefined,
        periodEndDate: singleEvent.periodEndDate || undefined,
        periodCountCalendarDays: singleEvent.periodCountCalendarDays || false,
        scheduleId: singleEvent.scheduleId || undefined,
        // Limits settings specific fields
        limitFreq: !!singleEvent.bookingLimits,
        limitFreqList: singleEvent.bookingLimits
          ? convertBookingLimitsToArray(singleEvent.bookingLimits)
          : [],
        limitDuration: !!singleEvent.durationLimits,
        limitDurationList: singleEvent.durationLimits
          ? convertDurationLimitsToArray(singleEvent.durationLimits)
          : [],
        limitFuture: singleEvent.periodType !== 'UNLIMITED',
        futureDays: String(singleEvent.periodDays || '30'),
        isRollingWindow: singleEvent.periodType === 'ROLLING_WINDOW',
        showDateRange: singleEvent.periodType === 'RANGE',
        dateStart:
          singleEvent.periodStartDate || new Date().toISOString().split('T')[0],
        dateEnd:
          singleEvent.periodEndDate || new Date().toISOString().split('T')[0],
        selectedEndDate: singleEvent.periodEndDate
          ? dayjs(singleEvent.periodEndDate)
          : dayjs()
      })
    }
  }, [singleEvent, form])

  useEffect(() => {
    if (typeof eventTypeId === 'number' && !isNaN(eventTypeId)) {
      fetchSingleEvent(eventTypeId).then(() => {
        fetchConferencing()
      })
    }
  }, [eventTypeId])

  if (isLoadingEvent) {
    return <Loading />
  }

  return (
    <div className='flex max-h-[calc(100vh-66px)] w-full flex-col'>
      {/* Header Bar (above sidebar and main content) */}
      <div className='sticky top-0 z-20 flex flex-col items-center justify-between gap-4 bg-white px-4 py-4 pb-[15px] sm:flex-row sm:gap-0 sm:px-8 sm:py-6'>
        <div className='flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-start'>
          <Button
            variant='clear'
            onClick={() => router.back()}
            className='rounded-full p-1 hover:bg-gray-100'
            title='Back'
          >
            <ArrowLeft size={20} className='mr-1 h-4 w-4' />
          </Button>
          <span className='max-w-[200px] truncate text-xl font-bold sm:max-w-none sm:text-2xl'>
            {singleEvent?.title}
          </span>
        </div>
        <div className='flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto'>
          <Switch
            checked={!singleEvent?.hidden}
            onCheckedChange={() => handleVisibilityToggle(singleEvent)}
            disabled={isTogglingVisibility}
          />
          <hr className='mx-2 hidden h-4 w-[1px] bg-[#E3E5E8] sm:block' />
          <PreviewButton
            slug={singleEvent?.slug || ''}
            userName={sanitizeUserName}
          />
          <CopyButton
            slug={singleEvent?.slug || ''}
            userName={sanitizeUserName}
          />
          <Button
            variant='clear'
            onClick={() => setShowDeleteId(singleEvent?.id || null)}
            className='rounded-full p-1 hover:bg-gray-100'
            title='Delete'
          >
            <BinIcon />
          </Button>
          <hr className='mx-2 hidden h-4 w-[1px] bg-[#E3E5E8] sm:block' />
          <Button
            variant='primary'
            size='primary'
            className='!rounded-full px-5 py-1 text-base font-semibold'
            type='button'
            onClick={() => {
              form.handleSubmit(onSubmit)()
            }}
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </div>
      {/* Main layout */}
      <div className='flex w-full flex-1 flex-col lg:flex-row'>
        <div className='flex w-full flex-col bg-white px-4 py-4 lg:w-64 lg:py-7 lg:pr-0'>
          <div className='grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-1'>
            {TABS.map(tab => (
              <Button
                key={tab.value}
                variant='clear'
                onClick={() =>
                  router.replace(
                    `/cal/event-types/${eventTypeId}/edit?tabName=${tab.value}`
                  )
                }
                className={`flex items-center justify-between whitespace-nowrap rounded-xl px-2 py-3 transition-colors ${tabName === tab.value ? 'bg-[#E3E5E8]' : 'hover:bg-gray-50'}`}
              >
                <div className='flex flex-1 items-center gap-2'>
                  <span className=''>{tab.icon}</span>
                  <div className='flex flex-col text-left'>
                    <span
                      className={`text-sm font-semibold leading-[22px] ${tabName === tab.value ? 'text-[#1D2126]' : 'text-gray-800'}`}
                    >
                      {tab.label}
                    </span>
                    <span className='hidden text-xs leading-[18px] text-[#5C6167] sm:block'>
                      {tab.description}
                    </span>
                  </div>
                </div>
                <ChevronRight className='hidden h-6 w-6 text-gray-400 sm:block' />
              </Button>
            ))}
          </div>
        </div>
        {/* Main content */}
        <div className='flex flex-1 flex-col p-4 lg:p-0'>
          <form
            id='event-type-form'
            onSubmit={form.handleSubmit(onSubmit)}
            style={{ display: 'none' }}
          >
            {/* Hidden form for submission */}
          </form>

          {tabName === 'setup' && <EventTypeEditForm form={form} />}
          {tabName === 'availability' && <EventAvailabilityTab form={form} />}
          {tabName === 'limits' && (
            <LimitsSettings ref={limitsSettingsRef} form={form} />
          )}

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
