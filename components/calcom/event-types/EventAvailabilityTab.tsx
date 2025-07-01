import { availabilityApi } from '@/components/calcom/api/availability'
import AvailabilitySummary from '@/components/calcom/availability/AvailabilitySummary'
import {
  IDayAvailability,
  ISchedule
} from '@/components/calcom/types/availability'
import { IEventType } from '@/components/calcom/types/event'
import { useCal } from '@/components/calcom/UnifiedCalProvider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { handleApiError } from '@/utils/utils'
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react'
import { formatTime24to12 } from '../utils/formatTime24to12'

import Label from '@/components/ui/Label'
import { toast } from '@/hooks/use-toast'
import { calcomApi } from '../api/client'
import { DAY_NAMES } from '../availability/constants'
import { Loading } from '../ui/loading'

interface EventAvailabilityTabProps {
  singleEvent: IEventType | null
  eventTypeId?: number
  updateEventType: (id: number, data: Partial<IEventType>) => void
}
export interface EventAvailabilityTabRef {
  handleSave: () => Promise<void>
}
// TODO we need update that function when no availibality there we need to show some text
const EventAvailabilityTab = forwardRef<
  EventAvailabilityTabRef,
  EventAvailabilityTabProps
>(function EventAvailabilityTab(
  { singleEvent, eventTypeId, updateEventType },
  ref
) {
  const [isLoadingSchedules, setIsLoadingSchedules] = useState(false)
  const { setSchedules, schedules } = useCal()

  const fetchSchedules = async () => {
    try {
      setIsLoadingSchedules(true)
      const response = await availabilityApi.getSchedules()
      setSchedules(response.data)
    } catch (error: unknown) {
      handleApiError(error, 'Failed to fetch availability')
    } finally {
      setIsLoadingSchedules(false)
    }
  }

  const handleSave = async () => {
    if (singleEvent && eventTypeId) {
      try {
        await calcomApi.updateEventTypeAPI(eventTypeId, singleEvent)
        updateEventType(eventTypeId, singleEvent)
        toast({
          variant: 'success',
          title: 'Availability updated successfully'
        })
      } catch (error) {
        handleApiError(error, 'Failed to update availability')
        toast({
          title: 'Failed to update availability',
          variant: 'destructive'
        })
      }
    }
  }

  useImperativeHandle(ref, () => ({
    handleSave
  }))

  const transformedDays = (schedule: ISchedule): IDayAvailability[] => {
    return DAY_NAMES.map((dayName, idx) => {
      const dayAvailability = schedule.availability[idx]
      const available =
        Array.isArray(dayAvailability) && dayAvailability.length > 0

      return {
        name: dayName,
        available,
        start: dayAvailability?.[0]?.start
          ? formatTime24to12(dayAvailability?.[0]?.start)
          : undefined,
        end: dayAvailability?.[0]?.end
          ? formatTime24to12(dayAvailability?.[0]?.end)
          : undefined
      }
    })
  }
  useEffect(() => {
    fetchSchedules()
  }, [])

  if (isLoadingSchedules) {
    return <Loading />
  }
  return (
    <div className='m-4 rounded-[8px] border border-[#E3E5E8]'>
      <div className='px-7'>
        {/* Availability select */}
        <Label
          htmlFor='availability'
          className='mb-2 block pt-6 text-sm font-medium text-gray-900'
          text='Availability'
        />
        <Select
          value={String(
            singleEvent?.scheduleId ||
              schedules.find(s => s.isDefault)?.id ||
              schedules[0]?.id
          )}
          onValueChange={value => {
            const scheduleId = Number(value)
            const selectedSchedule = schedules.find(s => s.id === scheduleId)
            if (selectedSchedule && eventTypeId) {
              updateEventType(eventTypeId, {
                ...singleEvent,
                scheduleId: scheduleId
              })
            }
          }}
        >
          <SelectTrigger className='mb-6 w-full rounded-lg border px-4 py-2'>
            <SelectValue placeholder='Select availability' />
          </SelectTrigger>
          <SelectContent>
            {schedules.map(schedule => (
              <SelectItem key={schedule.id} value={String(schedule.id)}>
                {schedule.name}
                {schedule.isDefault ? ' (Default)' : ''}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {schedules.map(schedule => {
        if (
          schedule.id ===
          (singleEvent?.scheduleId ||
            schedules.find(s => s.isDefault)?.id ||
            schedules[0]?.id)
        ) {
          return (
            <AvailabilitySummary
              key={schedule.id}
              days={transformedDays(schedule)}
              location={schedule.timeZone || ''}
              scheduleId={schedule.id}
            />
          )
        }
        return null
      })}
    </div>
  )
})
export default EventAvailabilityTab
