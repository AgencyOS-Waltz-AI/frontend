import { availabilityApi } from '@/components/calcom/api/availability'
import AvailabilitySummary from '@/components/calcom/availability/AvailabilitySummary'
import Label from '@/components/ui/Label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useEffect, useState, useCallback, useMemo } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useCal } from '../UnifiedCalProvider'
import { DAY_NAMES } from '../availability/constants'
import { IDayAvailability, ISchedule } from '../types/availability'
import { IEventTypeFormData } from '../types/event'
import { Loading } from '../ui/loading'
import { formatTime24to12 } from '../utils/formatTime24to12'

const EventAvailabilityTab = ({
  form
}: {
  form: UseFormReturn<IEventTypeFormData>
}) => {
  const [isLoadingSchedules, setIsLoadingSchedules] = useState<boolean>(false)
  const { setSchedules, schedules, singleEvent } = useCal()
  const { setValue, watch } = form
  const formValues = watch()

  const transformedDays = useCallback(
    (schedule: ISchedule): IDayAvailability[] => {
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
    },
    []
  )

  const currentScheduleId = useMemo(
    () =>
      formValues.scheduleId ||
      singleEvent?.scheduleId ||
      schedules.find(s => s.isDefault)?.id ||
      schedules[0]?.id,
    [formValues.scheduleId, singleEvent?.scheduleId, schedules]
  )

  const handleScheduleChange = useCallback(
    (scheduleId: string) => {
      setValue('scheduleId', Number(scheduleId))
    },
    [setValue]
  )

  const currentSchedule = useMemo(
    () => schedules.find(schedule => schedule.id === currentScheduleId),
    [schedules, currentScheduleId]
  )

  useEffect(() => {
    const fetchSchedules = async () => {
      setIsLoadingSchedules(true)
      try {
        const response = await availabilityApi.getSchedules()
        setSchedules(response.data)
      } catch (error) {
        console.error('Error fetching schedules:', error)
      } finally {
        setIsLoadingSchedules(false)
      }
    }

    fetchSchedules()
  }, [setSchedules])

  if (isLoadingSchedules) {
    return <Loading />
  }

  return (
    <div className='mx-auto w-full p-0 lg:p-10'>
      <div className='mb-4 rounded-xl border border-gray-200 bg-white p-6'>
        <h3 className='mb-4 text-lg font-semibold'>Availability</h3>
        <p className='mb-4 text-sm text-gray-500'>
          Configure when this event type is available for booking.
        </p>
        <div className='m-4 rounded-[8px] border border-[#E3E5E8]'>
          <div className='px-7'>
            {/* Availability select */}
            <Label
              htmlFor='availability'
              className='mb-2 block pt-6 text-sm font-medium text-gray-900'
              text='Availability'
            />
            <Select
              value={String(currentScheduleId)}
              onValueChange={handleScheduleChange}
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

          {currentSchedule && (
            <AvailabilitySummary
              key={currentSchedule.id}
              days={transformedDays(currentSchedule)}
              location={currentSchedule.locations || ''}
              scheduleId={currentSchedule.id}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default EventAvailabilityTab
